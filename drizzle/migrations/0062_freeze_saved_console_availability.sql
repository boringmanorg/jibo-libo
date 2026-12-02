ALTER TABLE public.be_settings ADD COLUMN availability_frozen boolean NOT NULL DEFAULT true;
COMMENT ON COLUMN public.be_settings.availability_frozen IS 'Owner-requested temporary freeze of saved Sheet availability until the replacement booking system is ready. Unlock only on explicit owner instruction.';
CREATE FUNCTION public.be_guard_frozen_inventory() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
 IF coalesce((SELECT availability_frozen FROM public.be_settings WHERE id=1),true) THEN
  RAISE EXCEPTION 'Saved availability is frozen until the new booking system is ready.' USING ERRCODE='55000';
 END IF;
 RETURN NULL;
END $$;
REVOKE ALL ON FUNCTION public.be_guard_frozen_inventory() FROM PUBLIC,anon,authenticated;
CREATE TRIGGER be_frozen_sheet_availability BEFORE INSERT OR UPDATE OR DELETE ON public.be_sheet_availability FOR EACH STATEMENT EXECUTE FUNCTION public.be_guard_frozen_inventory();
CREATE TRIGGER be_frozen_console_inventory BEFORE INSERT OR UPDATE OR DELETE ON public.console_inventory_overrides FOR EACH STATEMENT EXECUTE FUNCTION public.be_guard_frozen_inventory();
CREATE TRIGGER be_frozen_booking_holds BEFORE INSERT OR UPDATE OR DELETE ON public.be_holds FOR EACH STATEMENT EXECUTE FUNCTION public.be_guard_frozen_inventory();
CREATE TRIGGER be_frozen_ota_inventory BEFORE INSERT OR UPDATE OR DELETE ON public.be_ota_bookings FOR EACH STATEMENT EXECUTE FUNCTION public.be_guard_frozen_inventory();
CREATE TRIGGER be_frozen_sheet_writes BEFORE INSERT OR UPDATE OR DELETE ON public.be_sheet_writes FOR EACH STATEMENT EXECUTE FUNCTION public.be_guard_frozen_inventory();
CREATE FUNCTION public.be_guard_frozen_sheet_metadata() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
 IF coalesce((SELECT availability_frozen FROM public.be_settings WHERE id=1),true) AND (NEW.last_sync_at IS DISTINCT FROM OLD.last_sync_at OR NEW.last_sync_rows IS DISTINCT FROM OLD.last_sync_rows OR NEW.guest_roster IS DISTINCT FROM OLD.guest_roster OR NEW.guest_roster_synced_at IS DISTINCT FROM OLD.guest_roster_synced_at) THEN
  RAISE EXCEPTION 'Saved availability is frozen until the new booking system is ready.' USING ERRCODE='55000';
 END IF;
 RETURN NEW;
END $$;
REVOKE ALL ON FUNCTION public.be_guard_frozen_sheet_metadata() FROM PUBLIC,anon,authenticated;
CREATE TRIGGER be_frozen_sheet_metadata BEFORE UPDATE ON public.be_sheet_links FOR EACH ROW EXECUTE FUNCTION public.be_guard_frozen_sheet_metadata();