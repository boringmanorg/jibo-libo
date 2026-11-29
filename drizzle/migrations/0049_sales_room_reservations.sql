ALTER TABLE public.be_enquiries ADD COLUMN room_selections jsonb NOT NULL DEFAULT '[]'::jsonb;
ALTER TABLE public.console_inventory_overrides ADD COLUMN reservation_reference text;
CREATE INDEX be_enquiries_reference_idx ON public.be_enquiries(reference);
CREATE INDEX console_inventory_reservation_idx ON public.console_inventory_overrides(reservation_reference) WHERE reservation_reference IS NOT NULL;

CREATE FUNCTION public.be_inventory_free(p_engine text, p_console text, p_from date, p_to date, p_capacity integer, p_exclude uuid[] DEFAULT '{}', p_reference text DEFAULT NULL)
RETURNS integer LANGUAGE plpgsql SECURITY INVOKER SET search_path = public AS $$
DECLARE n date; v bigint; base integer; blocked integer; result integer := p_capacity;
BEGIN
  IF p_to <= p_from OR p_capacity < 1 THEN RETURN 0; END IF;
  SELECT max(version) INTO v FROM public.be_sheet_availability WHERE version <= floor(extract(epoch from now()) / 60);
  IF v IS NULL THEN RETURN 0; END IF;
  FOR n IN SELECT generate_series(p_from, p_to - 1, interval '1 day')::date LOOP
    SELECT least(free, p_capacity) INTO base FROM public.be_sheet_availability WHERE version = v AND room_type_id = p_engine AND night = n;
    IF base IS NULL THEN RETURN 0; END IF;
    SELECT coalesce(sum(coalesce(b.units, p_capacity)), 0)::integer INTO blocked
    FROM public.console_inventory_overrides b
    WHERE b.property_id = 'XTSY-SHL-HOSTEL' AND b.unit_type_id IN (p_engine, p_console)
      AND b.state = 'blocked' AND b.start_date <= n AND b.end_date >= n
      AND NOT (b.id = ANY(p_exclude)) AND (p_reference IS NULL OR b.reservation_reference IS DISTINCT FROM p_reference)
      AND (b.reservation_reference IS NOT NULL OR NOT EXISTS (
        SELECT 1 FROM public.console_inventory_overrides o
        WHERE o.property_id = b.property_id AND o.unit_type_id IN (p_engine, p_console)
          AND o.state = 'open' AND o.start_date <= n AND o.end_date >= n AND o.created_at > b.created_at));
    result := least(result, greatest(0, base - blocked));
  END LOOP;
  RETURN result;
END $$;
REVOKE ALL ON FUNCTION public.be_inventory_free(text,text,date,date,integer,uuid[],text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.be_inventory_free(text,text,date,date,integer,uuid[],text) TO authenticated, service_role;

CREATE FUNCTION public.be_reserve_sales_invoice() RETURNS trigger LANGUAGE plpgsql SECURITY INVOKER SET search_path = public AS $$
DECLARE e public.be_enquiries%ROWTYPE; r jsonb; need integer; cap integer; engine text; console_id text;
BEGIN
  IF NEW.property_id <> 'XTSY-SHL-HOSTEL' THEN RETURN NEW; END IF;
  PERFORM pg_advisory_xact_lock(hashtextextended(NEW.property_id, 0));
  SELECT * INTO e FROM public.be_enquiries WHERE id = NEW.enquiry_id;
  IF e.kind <> 'stay' OR e.status <> 'confirmed' OR jsonb_array_length(coalesce(NEW.folio->'roomSelections','[]'::jsonb)) = 0 THEN
    RAISE EXCEPTION 'Choose the booked room types before issuing this invoice.';
  END IF;
  IF EXISTS (SELECT 1 FROM public.be_self_check_ins WHERE property_id = NEW.property_id AND booking_reference = e.reference AND allocation_override_id IS NOT NULL) THEN RETURN NEW; END IF;
  FOR r IN SELECT value FROM jsonb_array_elements(NEW.folio->'roomSelections') LOOP
    engine := r->>'roomTypeId'; console_id := r->>'consoleUnitId'; need := (r->>'units')::integer; cap := (r->>'capacity')::integer;
    IF need < 1 OR need > cap OR public.be_inventory_free(engine,console_id,e.check_in,e.check_out,cap) < need THEN
      RAISE EXCEPTION 'The selected room type is no longer available for every booked night.';
    END IF;
    INSERT INTO public.console_inventory_overrides(property_id,unit_type_id,start_date,end_date,state,units,reason,reservation_reference,created_by)
    VALUES(NEW.property_id,console_id,e.check_in,e.check_out - 1,'blocked',need,'Invoice ' || NEW.number || ' · awaiting staff allocation',e.reference,NEW.issued_by);
  END LOOP;
  RETURN NEW;
END $$;
REVOKE ALL ON FUNCTION public.be_reserve_sales_invoice() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.be_reserve_sales_invoice() TO authenticated, service_role;
CREATE TRIGGER be_sales_invoice_reservation AFTER INSERT ON public.be_sales_invoices FOR EACH ROW EXECUTE FUNCTION public.be_reserve_sales_invoice();

CREATE FUNCTION public.be_commit_checkin_allocation(p_id uuid, p_engine text, p_console text, p_units text[], p_checkout date, p_capacity integer, p_actor uuid)
RETURNS uuid LANGUAGE plpgsql SECURITY INVOKER SET search_path = public AS $$
DECLARE c public.be_self_check_ins%ROWTYPE; hold_id uuid;
BEGIN
  SELECT * INTO c FROM public.be_self_check_ins WHERE id = p_id FOR UPDATE;
  IF NOT FOUND OR c.property_id <> 'XTSY-SHL-HOSTEL' THEN RAISE EXCEPTION 'Check-in not found.'; END IF;
  PERFORM pg_advisory_xact_lock(hashtextextended(c.property_id, 0));
  IF p_checkout <= c.check_in_date OR cardinality(p_units) < 1 THEN RAISE EXCEPTION 'Check the allocation dates and units.'; END IF;
  IF EXISTS (SELECT 1 FROM public.be_self_check_ins o WHERE o.id <> c.id AND o.property_id = c.property_id
    AND o.allocated_room_type_id = p_engine AND o.check_in_date < p_checkout AND o.check_out_date > c.check_in_date
    AND o.allocated_units && p_units) THEN RAISE EXCEPTION 'A selected bed or room is already allocated.'; END IF;
  IF public.be_inventory_free(p_engine,p_console,c.check_in_date,p_checkout,p_capacity,
    array_remove(ARRAY[c.allocation_override_id],NULL),c.booking_reference) < cardinality(p_units) THEN
    RAISE EXCEPTION 'Not enough availability for every night of this stay.';
  END IF;
  DELETE FROM public.console_inventory_overrides WHERE id = c.allocation_override_id OR
    (reservation_reference = c.booking_reference AND property_id = c.property_id);
  INSERT INTO public.console_inventory_overrides(property_id,unit_type_id,start_date,end_date,state,units,reason,reservation_reference,created_by)
  VALUES(c.property_id,p_console,c.check_in_date,p_checkout-1,'blocked',cardinality(p_units),'Check-in ' || c.guest_name || ' · ' || array_to_string(p_units,', '),coalesce(c.booking_reference,'checkin:' || c.id),p_actor) RETURNING id INTO hold_id;
  UPDATE public.be_self_check_ins SET check_out_date=p_checkout,allocated_room_type_id=p_engine,allocated_units=p_units,
    allocation_override_id=hold_id,allocated_at=now(),status='checked_in' WHERE id=c.id;
  RETURN hold_id;
END $$;
REVOKE ALL ON FUNCTION public.be_commit_checkin_allocation(uuid,text,text,text[],date,integer,uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.be_commit_checkin_allocation(uuid,text,text,text[],date,integer,uuid) TO service_role;

CREATE FUNCTION public.be_release_checkin_allocation(p_id uuid) RETURNS void LANGUAGE plpgsql SECURITY INVOKER SET search_path = public AS $$
DECLARE c public.be_self_check_ins%ROWTYPE;
BEGIN
  SELECT * INTO c FROM public.be_self_check_ins WHERE id=p_id FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'Check-in not found.'; END IF;
  PERFORM pg_advisory_xact_lock(hashtextextended(c.property_id,0));
  DELETE FROM public.console_inventory_overrides WHERE id=c.allocation_override_id;
  UPDATE public.be_self_check_ins SET allocated_room_type_id=NULL,allocated_units='{}',allocation_override_id=NULL,allocated_at=NULL,status='checked_out' WHERE id=c.id;
END $$;
REVOKE ALL ON FUNCTION public.be_release_checkin_allocation(uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.be_release_checkin_allocation(uuid) TO service_role;