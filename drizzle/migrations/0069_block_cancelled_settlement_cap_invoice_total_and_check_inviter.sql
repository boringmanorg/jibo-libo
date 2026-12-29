CREATE OR REPLACE FUNCTION public.record_settlement_transition(p_booking_id uuid, p_booking_reference text, p_new_status text, p_amount numeric DEFAULT 0, p_notes text DEFAULT NULL::text, p_actor_id uuid DEFAULT NULL::uuid)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
    v_previous_status text;
    v_booking_status text;
    v_cancelled_at timestamptz;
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

    SELECT settlement_status::text, booking_status::text, cancelled_at
    INTO v_previous_status, v_booking_status, v_cancelled_at
    FROM public.bookings
    WHERE id = p_booking_id
    FOR UPDATE;

    IF NOT FOUND THEN
      RAISE EXCEPTION 'Booking not found' USING ERRCODE = 'P0002';
    END IF;

    IF v_previous_status IS NOT DISTINCT FROM p_new_status THEN
      RAISE EXCEPTION 'Booking already has this settlement status' USING ERRCODE = '22023';
    END IF;

    IF p_new_status = 'settled'
       AND (v_previous_status = 'cancelled' OR v_booking_status = 'cancelled' OR v_cancelled_at IS NOT NULL) THEN
      RAISE EXCEPTION 'A cancelled booking cannot be settled' USING ERRCODE = '22023';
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

CREATE OR REPLACE FUNCTION public.be_check_sales_invoice_state()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path TO 'public'
AS $function$
DECLARE e public.be_enquiries%ROWTYPE;
BEGIN
 SELECT * INTO e FROM public.be_enquiries WHERE id=NEW.enquiry_id FOR UPDATE;
 IF NOT FOUND OR e.status<>'confirmed' OR e.cancellation IS NOT NULL THEN RAISE EXCEPTION 'Only active confirmed bookings can be invoiced.'; END IF;
 IF NEW.property_id IS DISTINCT FROM (CASE WHEN e.kind='camp' THEN 'XTSY-SHN-CAMP' ELSE 'XTSY-SHL-HOSTEL' END) THEN RAISE EXCEPTION 'Invoice property does not match the booking.'; END IF;
 IF NEW.total_rupees IS NULL OR NEW.total_rupees <= 0 THEN RAISE EXCEPTION 'Invoice total must be more than zero.'; END IF;
 IF current_user IN ('anon','authenticated')
    AND NOT EXISTS (SELECT 1 FROM public.be_my_console_access() a WHERE a.role = 'super')
    AND NEW.total_rupees IS DISTINCT FROM e.estimate_rupees THEN
   RAISE EXCEPTION 'Invoice total must match the booking estimate. Ask the owner to approve a different price.';
 END IF;
 RETURN NEW;
END $function$;

CREATE OR REPLACE FUNCTION public.process_franchise_invite()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  invite_record RECORD;
BEGIN
  SELECT * INTO invite_record
  FROM public.franchise_invites
  WHERE email = NEW.email
    AND is_used = false
    AND expires_at > now()
  LIMIT 1;
  IF FOUND
     AND invite_record.invited_by IS NOT NULL
     AND public.has_role(invite_record.invited_by, 'admin'::public.app_role) THEN
    INSERT INTO public.user_roles (user_id, role)
    VALUES (NEW.id, 'franchise')
    ON CONFLICT (user_id, role) DO NOTHING;
    INSERT INTO public.franchise_assignments (user_id, property_id, assigned_by)
    VALUES (NEW.id, invite_record.property_id, invite_record.invited_by);
    UPDATE public.franchise_invites
    SET is_used = true, accepted_at = now()
    WHERE id = invite_record.id;
  END IF;
  RETURN NEW;
END;
$function$;