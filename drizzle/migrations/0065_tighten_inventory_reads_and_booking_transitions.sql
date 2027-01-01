-- Helper: is the property behind a room listing active? Definer, because the public cannot read properties directly.
CREATE OR REPLACE FUNCTION public.property_is_active(p_property_id uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT EXISTS (SELECT 1 FROM public.properties p WHERE p.id = p_property_id AND p.is_active IS TRUE);
$function$;
REVOKE EXECUTE ON FUNCTION public.property_is_active(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.property_is_active(uuid) TO anon, authenticated, service_role;

-- Room listings: only for active properties.
DROP POLICY IF EXISTS "Public can read property room types" ON public.property_room_types;
CREATE POLICY "Public can read property room types" ON public.property_room_types
  FOR SELECT TO anon, authenticated
  USING (
    is_active IS TRUE
    AND base_price >= 0
    AND COALESCE(total_units, 0) >= 0
    AND public.property_is_active(property_id)
  );

-- Blocked dates: only for rooms still on sale (room_types has its own public rule that shows active rooms only).
DROP POLICY IF EXISTS blocked_dates_public_read ON public.blocked_dates;
CREATE POLICY blocked_dates_public_read ON public.blocked_dates
  FOR SELECT TO anon, authenticated
  USING (
    date >= (CURRENT_DATE - 1)
    AND room_type <> ''
    AND EXISTS (
      SELECT 1 FROM public.room_types rt
      WHERE rt.is_active IS TRUE
        AND (rt.id::text = blocked_dates.room_type OR rt.name = blocked_dates.room_type)
    )
    AND (property_id IS NULL OR public.property_is_active(property_id))
  );

-- No-show: once only.
CREATE OR REPLACE FUNCTION public.mark_booking_no_show(p_booking_id uuid, p_admin_id uuid)
 RETURNS json
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_booking RECORD;
  v_hours_since_checkin NUMERIC;
BEGIN
  IF NOT (COALESCE(public.is_admin_or_staff(), false) OR COALESCE(auth.role() = 'service_role', false)) THEN
    RAISE EXCEPTION 'Admin privileges required' USING ERRCODE = '42501';
  END IF;

  IF COALESCE(auth.role(), '') <> 'service_role' AND p_admin_id IS DISTINCT FROM auth.uid() THEN
    RAISE EXCEPTION 'Admin identity must match the signed-in caller' USING ERRCODE = '42501';
  END IF;

  SELECT * INTO v_booking
  FROM bookings
  WHERE id = p_booking_id
  FOR UPDATE;

  IF NOT FOUND THEN
    RETURN json_build_object('success', false, 'error', 'Booking not found');
  END IF;

  IF v_booking.booking_status = 'no_show' THEN
    RETURN json_build_object('success', false, 'error', 'Booking is already marked as no-show');
  END IF;

  v_hours_since_checkin := EXTRACT(EPOCH FROM (NOW() - v_booking.check_in::TIMESTAMP)) / 3600;

  IF v_hours_since_checkin > 48 THEN
    RETURN json_build_object('success', false, 'error', 'No-show can only be marked within 48 hours of check-in');
  END IF;

  IF v_hours_since_checkin < 0 THEN
    RETURN json_build_object('success', false, 'error', 'Cannot mark no-show before check-in date');
  END IF;

  UPDATE bookings
  SET
    booking_status = 'no_show',
    no_show_marked_at = NOW(),
    no_show_marked_by = p_admin_id
  WHERE id = p_booking_id;

  INSERT INTO admin_notifications (type, title, message, booking_id)
  VALUES (
    'booking_no_show',
    'No-Show Marked',
    'Booking ' || v_booking.booking_id || ' marked as no-show.',
    p_booking_id
  );

  RETURN json_build_object('success', true, 'booking_id', v_booking.booking_id);
END;
$function$;

-- Settlement: a settled booking is final apart from a refund; a refunded one is final; no repeats.
CREATE OR REPLACE FUNCTION public.record_settlement_transition(p_booking_id uuid, p_booking_reference text, p_new_status text, p_amount numeric DEFAULT 0, p_notes text DEFAULT NULL::text, p_actor_id uuid DEFAULT NULL::uuid)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
    v_previous_status text;
    v_history_id uuid;
    v_actor_role text;
BEGIN
  IF NOT (COALESCE(public.is_admin_or_staff(), false) OR COALESCE(auth.role() = 'service_role', false)) THEN
    RAISE EXCEPTION 'Admin privileges required' USING ERRCODE = '42501';
  END IF;

  IF COALESCE(auth.role(), '') <> 'service_role' AND p_actor_id IS DISTINCT FROM auth.uid() THEN
    RAISE EXCEPTION 'Actor identity must match the signed-in caller' USING ERRCODE = '42501';
  END IF;

    IF p_new_status IS NULL OR p_new_status NOT IN ('initiated','confirmed','stayed','cancelled','no_show','refund_pending','refunded','settled') THEN
      RAISE EXCEPTION 'Unknown settlement status' USING ERRCODE = '22023';
    END IF;

    SELECT settlement_status INTO v_previous_status
    FROM public.bookings
    WHERE id = p_booking_id
    FOR UPDATE;

    IF NOT FOUND THEN
      RAISE EXCEPTION 'Booking not found' USING ERRCODE = 'P0002';
    END IF;

    IF v_previous_status IS NOT DISTINCT FROM p_new_status THEN
      RAISE EXCEPTION 'Booking already has this settlement status' USING ERRCODE = '22023';
    END IF;

    IF v_previous_status = 'settled' AND p_new_status NOT IN ('refund_pending', 'refunded') THEN
      RAISE EXCEPTION 'A settled booking can only move to a refund' USING ERRCODE = '22023';
    END IF;

    IF v_previous_status = 'refunded' THEN
      RAISE EXCEPTION 'A refunded booking is final' USING ERRCODE = '22023';
    END IF;

    IF v_previous_status = 'refund_pending' AND p_new_status <> 'refunded' THEN
      RAISE EXCEPTION 'A booking awaiting refund can only move to refunded' USING ERRCODE = '22023';
    END IF;

    SELECT COALESCE(
        (SELECT 'admin' WHERE public.has_role(p_actor_id, 'admin'::public.app_role) OR public.has_role(p_actor_id, 'staff'::public.app_role)),
        (SELECT 'franchise' FROM public.franchise_assignments WHERE user_id = p_actor_id AND is_active LIMIT 1),
        'system'
    ) INTO v_actor_role;

    UPDATE public.bookings
    SET
        settlement_status = p_new_status,
        settlement_amount = CASE WHEN p_new_status = 'settled' THEN p_amount ELSE settlement_amount END,
        settled_at = CASE WHEN p_new_status = 'settled' THEN now() ELSE settled_at END,
        settled_by = CASE WHEN p_new_status = 'settled' THEN p_actor_id ELSE settled_by END,
        payout_eligible = CASE WHEN p_new_status = 'settled' THEN true ELSE payout_eligible END,
        updated_at = now()
    WHERE id = p_booking_id;

    INSERT INTO public.booking_settlement_history (
        booking_id, booking_reference, previous_status, new_status,
        amount, notes, actor_id, actor_role
    )
    VALUES (
        p_booking_id, p_booking_reference, v_previous_status, p_new_status,
        p_amount, p_notes, p_actor_id, v_actor_role
    )
    RETURNING id INTO v_history_id;

    RETURN v_history_id;
END;
$function$;