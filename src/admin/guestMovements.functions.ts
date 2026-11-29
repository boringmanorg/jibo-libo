import { createServerFn } from '@tanstack/react-start';
import { setResponseHeader } from '@tanstack/react-start/server';
import { z } from 'zod';
import { requirePropertyAdmin } from './adminAuth';
import { assertPropertyScope, HOSTEL_ID } from './consoleScope';
import { propertyForKind } from './sales';
import type { MovementGuest } from './guestMovements';
import { isIsoDate } from '@/booking/dates';
import { rosterForDay } from './sheetGuestRoster';
import { sheetFolioReference } from './sheetFolio';

export const getInventoryGuests = createServerFn({ method: 'GET' })
  .middleware([requirePropertyAdmin])
  .inputValidator(z.object({ day: z.string().refine(isIsoDate), propertyId: z.enum(['XTSY-SHL-HOSTEL', 'XTSY-SHN-CAMP']).optional(), roomTypeId: z.string().max(60).optional() }))
  .handler(async ({ data, context }): Promise<MovementGuest[]> => {
    setResponseHeader('Cache-Control', 'no-store');
    const property = data.propertyId ?? (context.isSuperAdmin ? undefined : HOSTEL_ID);
    if (property) assertPropertyScope(context.isSuperAdmin, property);
    const rows = new Map<string, MovementGuest>();
    for (let offset = 0; ; offset += 500) {
      let query = context.supabase.from('be_enquiries').select('id,reference,kind,guest_name,guest_phone,guests,check_in,check_out,status,room_selections')
        .eq('status', 'confirmed').lte('check_in', data.day).gte('check_out', data.day).order('id').range(offset, offset + 499);
      if (property) query = query.eq('kind', property === HOSTEL_ID ? 'stay' : 'camp');
      const { data: enquiries, error } = await query;
      if (error) throw new Error('Could not load booked guests.');
      const ids = (enquiries ?? []).map((e) => e.id);
      const inv = ids.length ? await context.supabase.from('be_sales_invoices').select('id,number,enquiry_id').in('enquiry_id', ids) : { data: [], error: null };
      if (inv.error) throw new Error('Could not load guest invoices.');
      for (const e of enquiries ?? []) {
        const rooms = z.array(z.object({ roomTypeId: z.string() })).safeParse(e.room_selections);
        const invoice = inv.data?.find((i) => i.enquiry_id === e.id);
        const propertyId = propertyForKind(e.kind);
        rows.set(`${propertyId}:${e.reference}`, { id: e.id, propertyId, reference: e.reference, name: e.guest_name, phone: e.guest_phone,
          guests: e.guests, checkIn: e.check_in, checkOut: e.check_out, status: 'confirmed', roomTypeIds: rooms.success ? rooms.data.map((r) => r.roomTypeId) : [], units: [],
          ...(invoice ? { invoiceId: invoice.id, invoiceNumber: invoice.number } : {}),
        });
      }
      if ((enquiries?.length ?? 0) < 500) break;
    }
    for (let offset = 0; ; offset += 500) {
      let query = context.supabase.from('be_self_check_ins').select('id,property_id,booking_reference,guest_name,phone,total_guests,check_in_date,check_out_date,status,room_type_id,allocated_room_type_id,allocated_units')
        .lte('check_in_date', data.day).gte('check_out_date', data.day).order('id').range(offset, offset + 499);
      if (property) query = query.eq('property_id', property);
      const { data: checkins, error } = await query;
      if (error) throw new Error('Could not load in-house guests.');
      for (const c of checkins ?? []) {
        const key = `${c.property_id}:${c.booking_reference || c.id}`;
        const booking = rows.get(key);
        rows.set(key, { ...booking, id: c.id, propertyId: c.property_id, reference: c.booking_reference ?? '', name: c.guest_name, phone: c.phone,
          guests: c.total_guests, checkIn: c.check_in_date, checkOut: c.check_out_date ?? '', status: c.status,
          roomTypeIds: c.allocated_room_type_id ? [c.allocated_room_type_id] : [c.room_type_id], units: c.allocated_units ?? [],
        });
      }
      if ((checkins?.length ?? 0) < 500) break;
    }
    if (!property || property === HOSTEL_ID) {
      const links = await context.supabase.from('be_sheet_links').select('guest_roster').eq('status', 'active').order('guest_roster_synced_at', { ascending: false, nullsFirst: false }).limit(1);
      if (links.error) throw new Error('Could not load Sheet guest notes.');
      const parsed = z.array(z.object({ roomNo: z.string(), night: z.string().refine(isIsoDate), note: z.string() })).safeParse(links.data?.[0]?.guest_roster);
      // A Sheet stay that already has a console folio is shown once, as the folio.
      if (parsed.success) for (const guest of rosterForDay(parsed.data, data.day)) { if (!rows.has(`${HOSTEL_ID}:${sheetFolioReference(guest.id)}`)) rows.set(guest.id, guest); }
    }
    return [...rows.values()].filter((r) => !data.roomTypeId || r.roomTypeIds.includes(data.roomTypeId)).sort((a, b) => a.name.localeCompare(b.name));
  });