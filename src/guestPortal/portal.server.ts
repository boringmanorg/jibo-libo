import { createHash } from 'node:crypto';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';
import { PORTAL_TOKEN_PATTERN, portalLinkActive, type PortalBooking } from './model';
import { propertyForKind } from '@/admin/sales';
import { findRoomType } from '@/booking/catalogue';

type Db = SupabaseClient<Database>;
export const portalTokenHash = (token: string) => createHash('sha256').update(token).digest('hex');
export async function claimPortalInvitation(db: Db, userId: string, token: string) {
  if (!PORTAL_TOKEN_PATTERN.test(token)) throw new Error('This invitation is unavailable. Ask the desk for a new link.');
  const hash = portalTokenHash(token);
  const { data: link, error } = await db.from('be_guest_portal_links').select('enquiry_id,guest_account_id,revoked_at,expires_at').eq('token_hash', hash).maybeSingle();
  if (error || !link || !portalLinkActive(link, Date.now()) || (link.guest_account_id && link.guest_account_id !== userId)) throw new Error('This invitation is unavailable. Ask the desk for a new link.');
  // Compare-and-set: two accounts cannot claim the same invitation concurrently.
  let q = db.from('be_guest_portal_links').update({ guest_account_id: userId }).eq('enquiry_id', link.enquiry_id).eq('token_hash', hash).is('revoked_at', null).gt('expires_at', new Date().toISOString());
  q = link.guest_account_id ? q.eq('guest_account_id', userId) : q.is('guest_account_id', null);
  const saved = await q.select('enquiry_id').maybeSingle();
  if (saved.error || !saved.data) throw new Error('This invitation is unavailable. Ask the desk for a new link.');
}

export async function readPortalBookings(db: Db, userId: string): Promise<PortalBooking[]> {
  const links = await db.from('be_guest_portal_links').select('enquiry_id,property_id').eq('guest_account_id', userId).is('revoked_at', null).gt('expires_at', new Date().toISOString()).order('created_at', { ascending: false }).limit(100);
  if (links.error) throw new Error('Your stays are temporarily unavailable.');
  if (!links.data?.length) return [];
  const ids = links.data.map((l) => l.enquiry_id);
  const [enquiries, invoices, payments] = await Promise.all([
    db.from('be_enquiries').select('id,reference,kind,guest_name,check_in,check_out,guests,status,estimate_rupees,room_selections').in('id', ids).order('check_in', { ascending: false }).limit(100),
    db.from('be_sales_invoices').select('enquiry_id,property_id,number,total_rupees').in('enquiry_id', ids).order('issued_at', { ascending: false }).limit(100),
    db.from('be_sales_payments').select('enquiry_id,property_id,amount_rupees,method,paid_on').in('enquiry_id', ids).order('paid_on', { ascending: false }).limit(2000),
  ]);
  if (enquiries.error || invoices.error || payments.error) throw new Error('Your stays are temporarily unavailable.');
  const rows = (enquiries.data ?? []).filter((e) => links.data?.some((l) => l.enquiry_id === e.id && l.property_id === propertyForKind(e.kind)));
  const refs = rows.map((e) => e.reference);
  const checkins = refs.length ? await db.from('be_self_check_ins').select('property_id,booking_reference,allocated_units').in('booking_reference', refs).order('created_at', { ascending: false }).limit(200) : { data: [], error: null };
  if (checkins.error) throw new Error('Your room assignment is temporarily unavailable.');
  return rows.map((e) => {
    const propertyId = propertyForKind(e.kind);
    const invoice = invoices.data?.find((i) => i.enquiry_id === e.id && i.property_id === propertyId);
    const checkin = checkins.data?.find((c) => c.booking_reference === e.reference && c.property_id === propertyId);
    const selections = Array.isArray(e.room_selections) ? e.room_selections : [];
    const roomTypes = selections.flatMap((s) => {
      if (!s || typeof s !== 'object' || Array.isArray(s) || typeof s['roomTypeId'] !== 'string') return [];
      const room = findRoomType(s['roomTypeId']);
      return room ? [room.name] : [];
    });
    return { reference: e.reference, guestName: e.guest_name, propertyName: propertyId === 'XTSY-SHN-CAMP' ? 'Shnonpedeng Riverside Camping by XTSY' : 'XTSY Travellers Hostel', status: e.status, checkIn: e.check_in, checkOut: e.check_out, guests: e.guests, rooms: Array.isArray(checkin?.allocated_units) ? checkin.allocated_units.filter((r): r is string => typeof r === 'string') : [], roomTypes, invoiceNumber: invoice?.number ?? null, total: Number(invoice?.total_rupees ?? e.estimate_rupees), isEstimate: !invoice, payments: (payments.data ?? []).filter((p) => p.enquiry_id === e.id && p.property_id === propertyId).map((p) => ({ amount: Number(p.amount_rupees), method: p.method, paidOn: p.paid_on })) };
  });
}