ALTER TABLE public.be_enquiries ADD COLUMN cancellation jsonb, ADD COLUMN payment_request jsonb;
CREATE TABLE public.be_sales_refunds (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), enquiry_id uuid NOT NULL REFERENCES public.be_enquiries(id), property_id text NOT NULL, amount_rupees numeric(12,2) NOT NULL CHECK(amount_rupees>0), method text NOT NULL CHECK(method IN ('cash','upi','card','bank_transfer','other')), refunded_on date NOT NULL, reference text NOT NULL CHECK(length(trim(reference))>=3), recorded_by uuid NOT NULL, created_at timestamptz NOT NULL DEFAULT now());
GRANT SELECT,INSERT ON public.be_sales_refunds TO authenticated;
GRANT ALL ON public.be_sales_refunds TO service_role;
ALTER TABLE public.be_sales_refunds ENABLE ROW LEVEL SECURITY;
CREATE POLICY refund_read ON public.be_sales_refunds FOR SELECT TO authenticated USING ((SELECT public.be_can_manage_property(property_id)));
CREATE POLICY refund_insert ON public.be_sales_refunds FOR INSERT TO authenticated WITH CHECK ((SELECT public.be_can_manage_property(property_id)) AND recorded_by=(SELECT auth.uid()));
CREATE INDEX be_sales_refunds_enquiry_idx ON public.be_sales_refunds(enquiry_id);
CREATE FUNCTION public.be_cancel_sales_booking(p_id uuid,p_by text,p_reason text) RETURNS jsonb LANGUAGE plpgsql SECURITY INVOKER SET search_path=public AS $$
DECLARE e public.be_enquiries%ROWTYPE; property text; paid numeric; metadata jsonb;
BEGIN
 SELECT * INTO e FROM public.be_enquiries WHERE id=p_id FOR UPDATE;
 IF NOT FOUND THEN RAISE EXCEPTION 'Booking not found.'; END IF;
 property:=CASE WHEN e.kind='camp' THEN 'XTSY-SHN-CAMP' ELSE 'XTSY-SHL-HOSTEL' END;
 IF NOT public.be_can_manage_property(property) OR NOT EXISTS(SELECT 1 FROM public.be_my_console_access() a WHERE a.role IN ('super','property_admin') AND (a.role='super' OR a.property_id=property)) THEN RAISE EXCEPTION 'Forbidden'; END IF;
 PERFORM pg_advisory_xact_lock(hashtextextended(property,0));
 IF e.cancellation IS NOT NULL THEN RAISE EXCEPTION 'This booking is already cancelled.'; END IF;
 IF p_by NOT IN ('guest','property') OR length(trim(p_reason))<5 THEN RAISE EXCEPTION 'Choose who cancelled and write a reason.'; END IF;
 IF EXISTS(SELECT 1 FROM public.be_self_check_ins WHERE property_id=property AND booking_reference=e.reference AND (status='checked_in' OR allocation_override_id IS NOT NULL)) THEN RAISE EXCEPTION 'Check out and release the assigned room before cancelling this booking.'; END IF;
 SELECT coalesce(sum(amount_rupees),0) INTO paid FROM public.be_sales_payments WHERE enquiry_id=e.id AND property_id=property;
 metadata:=jsonb_build_object('by',p_by,'reason',trim(p_reason),'at',now(),'paid',paid,'refundDue',CASE WHEN p_by='property' THEN paid ELSE 0 END);
 UPDATE public.be_enquiries SET status='lost',cancellation=metadata,payment_request=NULL,updated_at=now() WHERE id=e.id;
 DELETE FROM public.console_inventory_overrides WHERE property_id=property AND reservation_reference=e.reference;
 RETURN metadata;
END $$;
REVOKE ALL ON FUNCTION public.be_cancel_sales_booking(uuid,text,text) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.be_cancel_sales_booking(uuid,text,text) TO authenticated,service_role;
CREATE FUNCTION public.be_guard_sales_lifecycle() RETURNS trigger LANGUAGE plpgsql SECURITY INVOKER SET search_path=public AS $$
BEGIN
 IF OLD.cancellation IS NOT NULL AND (NEW.status IS DISTINCT FROM OLD.status OR NEW.cancellation IS DISTINCT FROM OLD.cancellation OR NEW.payment_request IS NOT NULL) THEN RAISE EXCEPTION 'Cancelled bookings retain their history and cannot be reopened.'; END IF;
 IF OLD.status='confirmed' AND NEW.status<>'confirmed' AND NEW.cancellation IS NULL AND (EXISTS(SELECT 1 FROM public.be_sales_payments WHERE enquiry_id=OLD.id) OR EXISTS(SELECT 1 FROM public.be_sales_invoices WHERE enquiry_id=OLD.id) OR EXISTS(SELECT 1 FROM public.console_inventory_overrides WHERE reservation_reference=OLD.reference)) THEN RAISE EXCEPTION 'Use Cancel booking to preserve payments and release inventory.'; END IF;
 RETURN NEW;
END $$;
CREATE TRIGGER be_guard_sales_lifecycle BEFORE UPDATE ON public.be_enquiries FOR EACH ROW EXECUTE FUNCTION public.be_guard_sales_lifecycle();
CREATE FUNCTION public.be_guard_sales_financial_entry() RETURNS trigger LANGUAGE plpgsql SECURITY INVOKER SET search_path=public AS $$
DECLARE e public.be_enquiries%ROWTYPE; property text; due numeric; already numeric; total numeric;
BEGIN
 SELECT * INTO e FROM public.be_enquiries WHERE id=NEW.enquiry_id FOR UPDATE;
 IF NOT FOUND THEN RAISE EXCEPTION 'Booking not found.'; END IF;
 property:=CASE WHEN e.kind='camp' THEN 'XTSY-SHN-CAMP' ELSE 'XTSY-SHL-HOSTEL' END;
 IF NEW.property_id<>property OR NOT public.be_can_manage_property(property) OR NOT EXISTS(SELECT 1 FROM public.be_my_console_access() a WHERE a.role IN ('super','property_admin') AND (a.role='super' OR a.property_id=property)) THEN RAISE EXCEPTION 'Forbidden'; END IF;
 IF NEW.recorded_by IS DISTINCT FROM auth.uid() THEN RAISE EXCEPTION 'Record payments using your own console account.'; END IF;
 IF TG_TABLE_NAME='be_sales_refunds' THEN
  IF e.cancellation IS NULL OR e.cancellation->>'by'<>'property' THEN RAISE EXCEPTION 'This booking has no refundable cancellation.'; END IF;
  SELECT coalesce(sum(amount_rupees),0) INTO already FROM public.be_sales_refunds WHERE enquiry_id=e.id;
  due:=coalesce((e.cancellation->>'refundDue')::numeric,0)-already;
  IF NEW.amount_rupees>due THEN RAISE EXCEPTION 'Refund exceeds the amount still owed.'; END IF;
  IF NEW.refunded_on>(now() AT TIME ZONE 'Asia/Kolkata')::date THEN RAISE EXCEPTION 'Refund date cannot be in the future.'; END IF;
 ELSE
  IF e.status<>'confirmed' OR e.cancellation IS NOT NULL THEN RAISE EXCEPTION 'Only active confirmed bookings can receive payments.'; END IF;
  SELECT total_rupees INTO total FROM public.be_sales_invoices WHERE enquiry_id=e.id;
  SELECT coalesce(sum(amount_rupees),0) INTO already FROM public.be_sales_payments WHERE enquiry_id=e.id;
  IF total IS NOT NULL AND already+NEW.amount_rupees>total THEN RAISE EXCEPTION 'Payment exceeds the balance due.'; END IF;
  IF NEW.paid_on>(now() AT TIME ZONE 'Asia/Kolkata')::date THEN RAISE EXCEPTION 'Payment date cannot be in the future.'; END IF;
 END IF;
 RETURN NEW;
END $$;
CREATE TRIGGER be_guard_sales_payment BEFORE INSERT ON public.be_sales_payments FOR EACH ROW EXECUTE FUNCTION public.be_guard_sales_financial_entry();
CREATE TRIGGER be_guard_sales_refund BEFORE INSERT ON public.be_sales_refunds FOR EACH ROW EXECUTE FUNCTION public.be_guard_sales_financial_entry();