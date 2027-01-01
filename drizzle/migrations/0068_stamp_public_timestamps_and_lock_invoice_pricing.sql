-- 1. Server-set creation time for publicly writable rows
CREATE OR REPLACE FUNCTION public.stamp_public_created_at()
RETURNS trigger
LANGUAGE plpgsql
SET search_path TO 'public'
AS $fn$
BEGIN
  IF current_user IN ('anon','authenticated') THEN
    IF TG_OP = 'INSERT' THEN
      NEW.created_at := now();
    ELSE
      NEW.created_at := OLD.created_at;
    END IF;
  END IF;
  RETURN NEW;
END
$fn$;

REVOKE ALL ON FUNCTION public.stamp_public_created_at() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.stamp_public_created_at() TO anon, authenticated, service_role;

-- Names start with "a_" so they run before the limit checks (BEFORE triggers fire in name order).
DROP TRIGGER IF EXISTS a_stamp_created_at ON public.traffic_sessions;
CREATE TRIGGER a_stamp_created_at BEFORE INSERT OR UPDATE ON public.traffic_sessions
  FOR EACH ROW EXECUTE FUNCTION public.stamp_public_created_at();

DROP TRIGGER IF EXISTS a_stamp_created_at ON public.tour_enquiries;
CREATE TRIGGER a_stamp_created_at BEFORE INSERT ON public.tour_enquiries
  FOR EACH ROW EXECUTE FUNCTION public.stamp_public_created_at();

DROP TRIGGER IF EXISTS a_stamp_created_at ON public.catering_enquiries;
CREATE TRIGGER a_stamp_created_at BEFORE INSERT ON public.catering_enquiries
  FOR EACH ROW EXECUTE FUNCTION public.stamp_public_created_at();

-- 2. Price-defining enquiry fields: only the owner may change them
CREATE OR REPLACE FUNCTION public.be_guard_enquiry_pricing()
RETURNS trigger
LANGUAGE plpgsql
SET search_path TO 'public'
AS $fn$
BEGIN
  IF current_user IN ('anon','authenticated')
     AND NOT EXISTS (SELECT 1 FROM public.be_my_console_access() a WHERE a.role = 'super')
     AND (NEW.estimate_rupees IS DISTINCT FROM OLD.estimate_rupees
       OR NEW.kind IS DISTINCT FROM OLD.kind
       OR NEW.reference IS DISTINCT FROM OLD.reference
       OR NEW.check_in IS DISTINCT FROM OLD.check_in
       OR NEW.check_out IS DISTINCT FROM OLD.check_out
       OR NEW.guests IS DISTINCT FROM OLD.guests) THEN
    RAISE EXCEPTION 'Only the owner can change a booking''s price, dates, guests or type.';
  END IF;
  RETURN NEW;
END
$fn$;

REVOKE ALL ON FUNCTION public.be_guard_enquiry_pricing() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.be_guard_enquiry_pricing() TO authenticated, service_role;

DROP TRIGGER IF EXISTS a_be_guard_enquiry_pricing ON public.be_enquiries;
CREATE TRIGGER a_be_guard_enquiry_pricing BEFORE UPDATE ON public.be_enquiries
  FOR EACH ROW EXECUTE FUNCTION public.be_guard_enquiry_pricing();

-- 3. Invoice total must cover the booking estimate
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
    AND NEW.total_rupees < e.estimate_rupees THEN
   RAISE EXCEPTION 'Invoice total cannot be lower than the booking estimate. Ask the owner to approve a lower price.';
 END IF;
 RETURN NEW;
END $function$;