DROP POLICY IF EXISTS be_payments_admin_write ON public.be_payments;
DROP POLICY IF EXISTS be_payments_admin_update ON public.be_payments;

-- Property staff may only open a payment link (status 'created'); only the payment provider
-- (server webhook/settlement with the service client) or the console super admin can mark it paid.
CREATE POLICY be_payments_admin_write ON public.be_payments FOR INSERT TO authenticated
WITH CHECK (
  (SELECT public.be_is_console_admin())
  OR (status = 'created' AND COALESCE(settled_paise, 0) = 0 AND payment_id IS NULL
      AND EXISTS (SELECT 1 FROM public.be_bookings b WHERE b.id = be_payments.booking_id AND public.be_can_manage_property(b.property_id)))
);

CREATE POLICY be_payments_admin_update ON public.be_payments FOR UPDATE TO authenticated
USING ((SELECT public.be_is_console_admin()))
WITH CHECK ((SELECT public.be_is_console_admin()));