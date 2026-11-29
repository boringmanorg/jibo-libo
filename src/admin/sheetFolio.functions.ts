import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { requirePropertyAdmin } from './adminAuth';
import { assertPropertyScope, HOSTEL_ID } from './consoleScope';
import { isIsoDate } from '@/booking/dates';
import { dobProblem, phoneKey } from '@/checkin/guestDob';
import { sheetGuestStays } from './sheetGuestRoster';
import { sheetFolioReference } from './sheetFolio';

/** Staff turn a Sheet stay (today or later) into a confirmed console booking so it gets a guest folio. Holds no extra inventory: the Sheet already counts it. */
export const createFolioFromSheet = createServerFn({ method: 'POST' })
  .middleware([requirePropertyAdmin])
  .inputValidator(z.object({
    sheetStayId: z.string().min(8).max(300), phone: z.string().min(10).max(20),
    email: z.string().email().max(200).optional().or(z.literal('')), dob: z.string().optional().or(z.literal('')),
    guests: z.number().int().min(1).max(40),
  }))
  .handler(async ({ data, context }): Promise<{ reference: string; key: string; created: boolean }> => {
    assertPropertyScope(context.isSuperAdmin, HOSTEL_ID);
    const key = phoneKey(data.phone);
    if (key.length !== 10) throw new Error('Enter the guest’s 10-digit mobile number.');
    if (data.dob && (!isIsoDate(data.dob) || dobProblem(data.dob, new Date()))) throw new Error('Check the date of birth.');
    const links = await context.supabase.from('be_sheet_links').select('guest_roster').eq('status', 'active').order('guest_roster_synced_at', { ascending: false, nullsFirst: false }).limit(1);
    if (links.error) throw new Error('Could not read the Sheet guests.');
    const cells = z.array(z.object({ roomNo: z.string(), night: z.string().refine(isIsoDate), note: z.string() })).safeParse(links.data?.[0]?.guest_roster);
    const stay = cells.success ? sheetGuestStays(cells.data).find((s) => s.id === data.sheetStayId) : undefined;
    if (!stay) throw new Error('That Sheet stay is no longer in the latest Sheet data. Refresh Sheet guests and try again.');
    const today = new Date(Date.now() + 5.5 * 3600_000).toISOString().slice(0, 10);
    if (stay.checkOut < today) throw new Error('Guest folios are created only for stays from today onwards.');
    const reference = sheetFolioReference(stay.id);
    const { getServiceClient } = await import('./serviceClient.server');
    const db = getServiceClient();
    if (!db) throw new Error('The console server is not configured.');
    const existing = await db.from('be_enquiries').select('guest_phone').eq('reference', reference).maybeSingle();
    if (existing.data) return { reference, key: phoneKey(existing.data.guest_phone), created: false };
    const { error } = await db.from('be_enquiries').insert({
      reference, kind: 'stay', status: 'confirmed', guest_name: stay.name, guest_phone: key,
      check_in: stay.checkIn, check_out: stay.checkOut, guests: data.guests, estimate_rupees: 0,
      summary: `From Google Sheet · ${stay.units.join(', ')}${stay.channel ? ` · ${stay.channel}` : ''} · “${stay.note}”`,
      room_selections: stay.roomTypeIds[0] ? [{ roomTypeId: stay.roomTypeIds[0], quantity: 1 }] : [],
      guest_email: data.email ? data.email.trim().toLowerCase() : null, guest_dob: data.dob || null,
      desk_note: `${today}: guest folio created from the Sheet record by staff.`,
    });
    if (error) throw new Error('Could not create the guest folio.');
    return { reference, key, created: true };
  });
