CREATE OR REPLACE FUNCTION public.be_guard_sales_lifecycle() RETURNS trigger LANGUAGE plpgsql SECURITY INVOKER SET search_path=public AS $$
DECLARE property text; paid numeric; by_who text;
BEGIN
 property:=CASE WHEN OLD.kind='camp' THEN 'XTSY-SHN-CAMP' ELSE 'XTSY-SHL-HOSTEL' END;
 IF OLD.cancellation IS NOT NULL AND (NEW.status IS DISTINCT FROM OLD.status OR NEW.cancellation IS DISTINCT FROM OLD.cancellation OR NEW.payment_request IS NOT NULL) THEN RAISE EXCEPTION 'Cancelled bookings retain their history and cannot be reopened.'; END IF;
 IF OLD.cancellation IS NULL AND NEW.cancellation IS NOT NULL THEN
  IF NOT public.be_can_manage_property(property) OR NOT EXISTS(SELECT 1 FROM public.be_my_console_access() a WHERE a.role IN ('super','property_admin') AND (a.role='super' OR a.property_id=property)) THEN RAISE EXCEPTION 'Forbidden'; END IF;
  PERFORM pg_advisory_xact_lock(hashtextextended(property,0));
  IF EXISTS(SELECT 1 FROM public.be_self_check_ins WHERE property_id=property AND booking_reference=OLD.reference AND (status='checked_in' OR allocation_override_id IS NOT NULL)) THEN RAISE EXCEPTION 'Check out and release the assigned room before cancelling this booking.'; END IF;
  by_who:=NEW.cancellation->>'by';
  IF by_who NOT IN ('guest','property') OR by_who IS NULL OR length(trim(coalesce(NEW.cancellation->>'reason','')))<5 THEN RAISE EXCEPTION 'Choose who cancelled and write a reason.'; END IF;
  SELECT coalesce(sum(amount_rupees),0) INTO paid FROM public.be_sales_payments WHERE enquiry_id=OLD.id AND property_id=property;
  NEW.cancellation:=jsonb_build_object('by',by_who,'reason',left(trim(NEW.cancellation->>'reason'),500),'at',now(),'paid',paid,'refundDue',CASE WHEN by_who='property' THEN paid ELSE 0 END);
  NEW.status:='lost'; NEW.payment_request:=NULL;
  DELETE FROM public.console_inventory_overrides WHERE property_id=property AND reservation_reference=OLD.reference;
 END IF;
 IF OLD.status='confirmed' AND NEW.status<>'confirmed' AND NEW.cancellation IS NULL AND (EXISTS(SELECT 1 FROM public.be_sales_payments WHERE enquiry_id=OLD.id) OR EXISTS(SELECT 1 FROM public.be_sales_invoices WHERE enquiry_id=OLD.id) OR EXISTS(SELECT 1 FROM public.console_inventory_overrides WHERE reservation_reference=OLD.reference)) THEN RAISE EXCEPTION 'Use Cancel booking to preserve payments and release inventory.'; END IF;
 RETURN NEW;
END $$;
CREATE FUNCTION public.be_clear_paid_request() RETURNS trigger LANGUAGE plpgsql SECURITY INVOKER SET search_path=public AS $$
BEGIN
 UPDATE public.be_enquiries SET payment_request=NULL WHERE id=NEW.enquiry_id AND payment_request IS NOT NULL;
 RETURN NEW;
END $$;
CREATE TRIGGER be_clear_paid_request AFTER INSERT ON public.be_sales_payments FOR EACH ROW EXECUTE FUNCTION public.be_clear_paid_request();
CREATE FUNCTION public.be_guard_payment_removal() RETURNS trigger LANGUAGE plpgsql SECURITY INVOKER SET search_path=public AS $$
DECLARE e public.be_enquiries%ROWTYPE;
BEGIN
 SELECT * INTO e FROM public.be_enquiries WHERE id=OLD.enquiry_id FOR UPDATE;
 IF e.cancellation IS NOT NULL OR EXISTS(SELECT 1 FROM public.be_sales_invoices WHERE enquiry_id=OLD.enquiry_id) THEN RAISE EXCEPTION 'Keep this payment history; record a refund rather than removing a payment.'; END IF;
 RETURN OLD;
END $$;
CREATE TRIGGER be_guard_payment_removal BEFORE DELETE ON public.be_sales_payments FOR EACH ROW EXECUTE FUNCTION public.be_guard_payment_removal();