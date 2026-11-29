DROP POLICY IF EXISTS be_booking_lines_admin_update ON public.be_booking_lines;
DROP POLICY IF EXISTS be_booking_lines_admin_write ON public.be_booking_lines;
CREATE POLICY be_booking_lines_admin_update ON public.be_booking_lines FOR UPDATE TO authenticated
  USING ((SELECT public.be_is_console_admin())) WITH CHECK ((SELECT public.be_is_console_admin()));
CREATE POLICY be_booking_lines_admin_write ON public.be_booking_lines FOR INSERT TO authenticated
  WITH CHECK ((SELECT public.be_is_console_admin()));