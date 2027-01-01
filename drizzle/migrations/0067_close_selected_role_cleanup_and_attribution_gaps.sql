-- 1. Admin role must never follow an unproven email claim. The function has no trigger attached.
DROP FUNCTION IF EXISTS public.auto_assign_admin_role();

-- 2. Housekeeping deletes are backend-only.
REVOKE ALL ON FUNCTION public.cleanup_expired_rate_limits() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.cleanup_rate_limits() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.cleanup_old_traffic_data() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.cleanup_expired_cache() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.cleanup_expired_rate_limits() TO service_role;
GRANT EXECUTE ON FUNCTION public.cleanup_rate_limits() TO service_role;
GRANT EXECUTE ON FUNCTION public.cleanup_old_traffic_data() TO service_role;
GRANT EXECUTE ON FUNCTION public.cleanup_expired_cache() TO service_role;

-- 3. Invoices are issued under the caller's own identity.
ALTER POLICY be_sales_invoices_insert ON public.be_sales_invoices
  WITH CHECK (
    (SELECT public.be_can_manage_property(be_sales_invoices.property_id))
    AND issued_by IS NOT NULL
    AND issued_by = (SELECT auth.uid())
  );

-- 4. Public submissions cannot choose their own timestamp.
ALTER POLICY restaurant_reviews_public_insert ON public.restaurant_reviews
  WITH CHECK (
    approved = false
    AND owner_reply IS NULL
    AND verified = false
    AND rating >= 1 AND rating <= 5
    AND created_at >= now() - interval '1 minute'
    AND created_at <= now() + interval '1 minute'
  );

ALTER POLICY "Anyone can record loader events" ON public.analytics_loader_events
  WITH CHECK (
    tag = ANY (ARRAY['contentsquare'::text, 'hotjar'::text])
    AND status = ANY (ARRAY['loaded'::text, 'blocked'::text, 'failed'::text, 'skipped'::text])
    AND COALESCE(length(source_url), 0) <= 2048
    AND COALESCE(length(error_message), 0) <= 1000
    AND COALESCE(attempts, 0) >= 0 AND COALESCE(attempts, 0) <= 10
    AND COALESCE(duration_ms, 0) >= 0 AND COALESCE(duration_ms, 0) <= 120000
    AND created_at >= now() - interval '1 minute'
    AND created_at <= now() + interval '1 minute'
  );

-- 5. Booking lookup requires the account's own confirmed email.
CREATE OR REPLACE FUNCTION public.get_user_bookings_secure()
 RETURNS TABLE(id uuid, booking_id text, check_in date, check_out date, guests integer, subtotal integer, taxes integer, total_amount integer, created_at timestamp with time zone, updated_at timestamp with time zone, confirmed_at timestamp with time zone, cancelled_at timestamp with time zone, guest_name text, email text, whatsapp_number text, room_type text, booking_status text, payment_status text, address text, city text, state text, pincode text, emergency_contact text, special_requests text, source text)
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  jwt_email text;
  user_id_from_jwt uuid;
  confirmed_email text;
BEGIN
  jwt_email := get_jwt_email();
  user_id_from_jwt := auth.uid();
  IF user_id_from_jwt IS NULL OR jwt_email IS NULL THEN
    RETURN;
  END IF;

  -- The email must be the account's own confirmed address, not just a token claim.
  SELECT u.email INTO confirmed_email
  FROM auth.users u
  WHERE u.id = user_id_from_jwt
    AND u.email_confirmed_at IS NOT NULL;

  IF confirmed_email IS NULL
     OR LOWER(TRIM(confirmed_email)) IS DISTINCT FROM LOWER(TRIM(jwt_email)) THEN
    RETURN;
  END IF;

  RETURN QUERY
  SELECT 
    b.id, b.booking_id, b.check_in, b.check_out, b.guests,
    b.subtotal, b.taxes, b.total_amount, b.created_at, b.updated_at,
    b.confirmed_at, b.cancelled_at, b.guest_name,
    CASE 
      WHEN is_admin_or_staff() THEN b.email
      ELSE jwt_email
    END as email,
    CASE 
      WHEN is_admin_or_staff() THEN b.whatsapp_number
      ELSE REGEXP_REPLACE(b.whatsapp_number, '(.{3}).*(.{2})$', '\1***\2', 'g')
    END as whatsapp_number,
    b.room_type, b.booking_status, b.payment_status,
    CASE 
      WHEN is_admin_or_staff() THEN b.address
      ELSE LEFT(COALESCE(b.address, ''), 30) || CASE WHEN LENGTH(COALESCE(b.address, '')) > 30 THEN '...' ELSE '' END
    END as address,
    b.city, b.state, b.pincode,
    CASE 
      WHEN is_admin_or_staff() THEN b.emergency_contact
      ELSE REGEXP_REPLACE(COALESCE(b.emergency_contact, ''), '(.{3}).*(.{2})$', '\1***\2', 'g')
    END as emergency_contact,
    b.special_requests, b.source
  FROM public.bookings b
  WHERE LOWER(TRIM(b.email)) = LOWER(TRIM(confirmed_email))
    AND verify_booking_owner_only(b.email);
END;
$function$;

-- 6. Only a confirmed booking can become a no-show.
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

  IF v_booking.booking_status IS DISTINCT FROM 'confirmed' OR v_booking.cancelled_at IS NOT NULL THEN
    RETURN json_build_object('success', false, 'error', 'Only a confirmed booking can be marked as no-show');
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