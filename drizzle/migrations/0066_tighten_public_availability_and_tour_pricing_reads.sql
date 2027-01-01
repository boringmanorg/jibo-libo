-- Helper: is this room (by id or by name) still on sale at an active property?
-- Definer, so the check does not depend on what the caller may read in room_types or properties.
CREATE OR REPLACE FUNCTION public.room_type_is_on_sale(p_room_type text)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT COALESCE(p_room_type, '') <> '' AND EXISTS (
    SELECT 1 FROM public.room_types rt
    WHERE rt.is_active IS TRUE
      AND (rt.id::text = p_room_type OR rt.name = p_room_type)
      AND (rt.property_id IS NULL OR EXISTS (
        SELECT 1 FROM public.properties p WHERE p.id = rt.property_id AND p.is_active IS TRUE))
  );
$function$;
REVOKE EXECUTE ON FUNCTION public.room_type_is_on_sale(text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.room_type_is_on_sale(text) TO anon, authenticated, service_role;

-- Helper: is the tour behind a price published?
CREATE OR REPLACE FUNCTION public.tour_is_published(p_slug text)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT EXISTS (SELECT 1 FROM public.tours t WHERE t.slug = p_slug AND t.is_published IS TRUE);
$function$;
REVOKE EXECUTE ON FUNCTION public.tour_is_published(text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.tour_is_published(text) TO anon, authenticated, service_role;

-- Daily room counts: only for rooms still on sale.
DROP POLICY IF EXISTS room_inventory_public_read ON public.room_inventory;
CREATE POLICY room_inventory_public_read ON public.room_inventory
  FOR SELECT TO anon, authenticated
  USING (
    date >= (CURRENT_DATE - 1) AND date <= (CURRENT_DATE + 730)
    AND available_count >= 0 AND available_count <= total_count
    AND total_count >= 0
    AND public.room_type_is_on_sale(room_type_id::text)
  );
DROP POLICY IF EXISTS room_inventory_staff_read ON public.room_inventory;
CREATE POLICY room_inventory_staff_read ON public.room_inventory
  FOR SELECT TO authenticated USING (public.is_admin_or_staff());

-- Room availability status: only for rooms still on sale.
DROP POLICY IF EXISTS room_availability_status_public_read ON public.room_availability_status;
CREATE POLICY room_availability_status_public_read ON public.room_availability_status
  FOR SELECT TO anon, authenticated
  USING (
    status = ANY (ARRAY['available'::text, 'limited'::text, 'sold_out'::text, 'blocked'::text, 'unavailable'::text])
    AND public.room_type_is_on_sale(room_type_id)
  );
DROP POLICY IF EXISTS room_availability_status_staff_read ON public.room_availability_status;
CREATE POLICY room_availability_status_staff_read ON public.room_availability_status
  FOR SELECT TO authenticated USING (public.is_admin_or_staff());

-- Saved travel-site availability: only for rooms still on sale.
DROP POLICY IF EXISTS "Anyone can read OTA cache" ON public.ota_availability_cache;
CREATE POLICY "Anyone can read OTA cache" ON public.ota_availability_cache
  FOR SELECT TO anon, authenticated
  USING (
    cache_date >= (CURRENT_DATE - 1) AND cache_date <= (CURRENT_DATE + 730)
    AND available >= 0 AND available <= total
    AND total >= 0
    AND public.room_type_is_on_sale(COALESCE(room_type_id::text, room_type_name))
  );
DROP POLICY IF EXISTS ota_availability_cache_staff_read ON public.ota_availability_cache;
CREATE POLICY ota_availability_cache_staff_read ON public.ota_availability_cache
  FOR SELECT TO authenticated USING (public.is_admin_or_staff());

-- Tour pricing: only active prices of published tours. Staff keep their existing read-all rule.
DROP POLICY IF EXISTS "Public can view active tour pricing" ON public.tour_pricing;
CREATE POLICY "Public can view active tour pricing" ON public.tour_pricing
  FOR SELECT TO anon, authenticated
  USING (is_active IS TRUE AND public.tour_is_published(slug));