-- Housekeeping functions: backend only.
REVOKE EXECUTE ON FUNCTION public.cleanup_stale_realtime_visitors() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.cleanup_stale_realtime_visitors() TO service_role;

REVOKE EXECUTE ON FUNCTION public.expire_inactive_visitors() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.expire_inactive_visitors() TO service_role;

-- Booking lookup: the caller must be signed in with a confirmed email equal to the booking email.
-- NULL-safe throughout, so a missing email can never fall through to "allowed".
CREATE OR REPLACE FUNCTION public.verify_booking_access(booking_email text, booking_id_param text DEFAULT NULL::text)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  caller_id uuid;
  jwt_email text;
  confirmed_email text;
  booking_exists boolean;
  rate_limit_check integer;
BEGIN
  caller_id := auth.uid();
  IF caller_id IS NULL THEN
    RETURN false;
  END IF;

  IF booking_email IS NULL OR btrim(booking_email) = '' THEN
    RETURN false;
  END IF;

  jwt_email := get_jwt_email();
  IF jwt_email IS NULL OR jwt_email IS DISTINCT FROM booking_email THEN
    RETURN false;
  END IF;

  -- The email must be the account's own confirmed address, not just a token claim.
  SELECT u.email INTO confirmed_email
  FROM auth.users u
  WHERE u.id = caller_id
    AND u.email_confirmed_at IS NOT NULL;

  IF confirmed_email IS NULL OR lower(confirmed_email) IS DISTINCT FROM lower(booking_email) THEN
    RETURN false;
  END IF;

  IF booking_id_param IS NOT NULL THEN
    SELECT EXISTS(
      SELECT 1 FROM public.bookings
      WHERE email = booking_email AND booking_id = booking_id_param
    ) INTO booking_exists;

    IF NOT COALESCE(booking_exists, false) THEN
      RETURN false;
    END IF;
  END IF;

  SELECT COUNT(*) INTO rate_limit_check
  FROM public.booking_audit_log
  WHERE user_email = jwt_email
    AND action_type = 'view'
    AND created_at > now() - INTERVAL '1 minute';

  IF rate_limit_check > 10 THEN
    INSERT INTO public.security_alerts (alert_type, severity, details, user_id)
    VALUES ('excessive_booking_queries', 'medium', jsonb_build_object(
      'email', jwt_email,
      'query_count', rate_limit_check
    ), caller_id);

    RETURN false;
  END IF;

  INSERT INTO public.booking_audit_log (
    booking_id, action_type, user_email, accessed_fields
  ) VALUES (
    (SELECT id FROM public.bookings WHERE email = booking_email AND (booking_id_param IS NULL OR booking_id = booking_id_param) LIMIT 1),
    'view', jwt_email, ARRAY['email', 'booking_details']
  );

  RETURN true;
END;
$function$;

CREATE OR REPLACE FUNCTION public.get_masked_booking_data(user_email text, booking_id_param text DEFAULT NULL::text)
 RETURNS TABLE(id uuid, booking_id text, check_in date, check_out date, guests integer, subtotal integer, taxes integer, total_amount integer, created_at timestamp with time zone, updated_at timestamp with time zone, confirmed_at timestamp with time zone, cancelled_at timestamp with time zone, guest_name text, email text, whatsapp_number text, room_type text, booking_status text, payment_status text, address text, city text, state text, pincode text, emergency_contact text, special_requests text, source text)
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
BEGIN
  -- Only an explicit TRUE opens the lookup; NULL or FALSE returns nothing.
  IF user_email IS NULL OR verify_booking_access(user_email, booking_id_param) IS NOT TRUE THEN
    RETURN;
  END IF;
  RETURN QUERY
  SELECT
    b.id,
    b.booking_id,
    b.check_in,
    b.check_out,
    b.guests,
    b.subtotal,
    b.taxes,
    b.total_amount,
    b.created_at,
    b.updated_at,
    b.confirmed_at,
    b.cancelled_at,
    b.guest_name,
    CASE
      WHEN is_admin_or_staff() THEN b.email
      ELSE REGEXP_REPLACE(b.email, '(.{2}).*@', '\1***@', 'g')
    END as email,
    CASE
      WHEN is_admin_or_staff() THEN b.whatsapp_number
      ELSE REGEXP_REPLACE(b.whatsapp_number, '(.{2}).*(.{2})$', '\1***\2', 'g')
    END as whatsapp_number,
    b.room_type,
    b.booking_status,
    b.payment_status,
    CASE
      WHEN is_admin_or_staff() THEN b.address
      ELSE LEFT(COALESCE(b.address, ''), 20) || CASE WHEN LENGTH(COALESCE(b.address, '')) > 20 THEN '...' ELSE '' END
    END as address,
    b.city,
    b.state,
    b.pincode,
    CASE
      WHEN is_admin_or_staff() THEN b.emergency_contact
      ELSE REGEXP_REPLACE(COALESCE(b.emergency_contact, ''), '(.{2}).*(.{2})$', '\1***\2', 'g')
    END as emergency_contact,
    b.special_requests,
    b.source
  FROM public.bookings b
  WHERE b.email = user_email
    AND (booking_id_param IS NULL OR b.booking_id = booking_id_param);
END;
$function$;

REVOKE EXECUTE ON FUNCTION public.verify_booking_access(text, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.verify_booking_access(text, text) TO authenticated, service_role;

REVOKE EXECUTE ON FUNCTION public.get_masked_booking_data(text, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_masked_booking_data(text, text) TO authenticated, service_role;