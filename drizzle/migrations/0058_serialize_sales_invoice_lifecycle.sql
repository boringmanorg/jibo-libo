CREATE FUNCTION public.be_check_sales_invoice_state() RETURNS trigger LANGUAGE plpgsql SECURITY INVOKER SET search_path=public AS $$
DECLARE e public.be_enquiries%ROWTYPE;
BEGIN
 SELECT * INTO e FROM public.be_enquiries WHERE id=NEW.enquiry_id FOR UPDATE;
 IF NOT FOUND OR e.status<>'confirmed' OR e.cancellation IS NOT NULL THEN RAISE EXCEPTION 'Only active confirmed bookings can be invoiced.'; END IF;
 IF NEW.property_id IS DISTINCT FROM (CASE WHEN e.kind='camp' THEN 'XTSY-SHN-CAMP' ELSE 'XTSY-SHL-HOSTEL' END) THEN RAISE EXCEPTION 'Invoice property does not match the booking.'; END IF;
 RETURN NEW;
END $$;
CREATE TRIGGER be_check_sales_invoice_state BEFORE INSERT ON public.be_sales_invoices FOR EACH ROW EXECUTE FUNCTION public.be_check_sales_invoice_state();
CREATE OR REPLACE FUNCTION public.be_guard_payment_removal() RETURNS trigger LANGUAGE plpgsql SECURITY INVOKER SET search_path=public AS $$
DECLARE e public.be_enquiries%ROWTYPE;
BEGIN
 IF auth.role()='service_role' THEN RETURN OLD; END IF;
 SELECT * INTO e FROM public.be_enquiries WHERE id=OLD.enquiry_id FOR UPDATE;
 IF e.cancellation IS NOT NULL OR EXISTS(SELECT 1 FROM public.be_sales_invoices WHERE enquiry_id=OLD.enquiry_id) THEN RAISE EXCEPTION 'Keep this payment history; record a refund rather than removing a payment.'; END IF;
 RETURN OLD;
END $$;