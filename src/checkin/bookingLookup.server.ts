/**
 * Self check-in: a guest with a paid booking fetches it by mobile number + date of birth (no code is sent).
 * Server only, service role. Failed tries are throttled per visitor and per phone; one answer for every mismatch.
 */
import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import { dobProblem, phoneKey } from './guestDob';
import type { CheckInPropertyId } from './checkInModel';

type Db = any;
export const LOOKUP_FAILS_PER_VISITOR_HOUR = 6;
export const LOOKUP_FAILS_PER_PHONE_HOUR = 5;
export const LOOKUP_NOT_FOUND = 'We couldn’t find a paid booking for that mobile number and date of birth. Check both, or continue without it and the desk will match your booking.';
export const LOOKUP_LOCKED = 'Too many tries. Please wait an hour, or continue without fetching and the desk will match your booking.';
export class LookupError extends Error {}

export interface FetchedBooking {
  reference: string; guestName: string; checkIn: string; checkOut: string; guests: number;
  roomTypeId: string | null; email: string | null; lookupToken: string;
}

const salt = () => process.env['ENQUIRY_HASH_SALT'] ?? 'xtsy-check-in';
const sha = (v: string) => createHash('sha256').update(v).digest('hex');
export const lookupToken = (reference: string, propertyId: string, phone: string, dob: string) =>
  createHmac('sha256', salt()).update(`${reference.toUpperCase()}|${propertyId}|${phoneKey(phone)}|${dob}`).digest('hex');
export function lookupTokenValid(token: string | undefined, reference: string, propertyId: string, phone: string, dob: string): boolean {
  if (!token || !/^[0-9a-f]{64}$/.test(token) || !reference) return false;
  const want = Buffer.from(lookupToken(reference, propertyId, phone, dob), 'hex');
  return timingSafeEqual(want, Buffer.from(token, 'hex'));
}

export async function findPaidBooking(db: Db, input: { propertyId: CheckInPropertyId; phone: string; dob: string }, ip: string | undefined, now = new Date()): Promise<FetchedBooking> {
  if (!db) throw new LookupError('Booking lookup is unavailable right now. Continue without it and the desk will match your booking.');
  const key = phoneKey(input.phone);
  if (key.length !== 10 || dobProblem(input.dob, now)) throw new LookupError(LOOKUP_NOT_FOUND);
  const day = now.toISOString().slice(0, 10);
  const visitor = sha(`${ip ?? 'unknown'}|${day}|${salt()}`).slice(0, 32);
  const phoneTag = `CI-${sha(`${key}|${salt()}`).slice(0, 16)}`;
  const since = new Date(now.getTime() - 3600_000).toISOString();
  const [byVisitor, byPhone] = await Promise.all([
    db.from('be_guest_lookups').select('id', { count: 'exact', head: true }).eq('visitor_hash', visitor).eq('ok', false).gte('created_at', since),
    db.from('be_guest_lookups').select('id', { count: 'exact', head: true }).eq('reference', phoneTag).eq('ok', false).gte('created_at', since),
  ]);
  if (byVisitor.error || byPhone.error) throw new LookupError('Booking lookup is unavailable right now. Continue without it and the desk will match your booking.');
  if ((byVisitor.count ?? 0) >= LOOKUP_FAILS_PER_VISITOR_HOUR || (byPhone.count ?? 0) >= LOOKUP_FAILS_PER_PHONE_HOUR) throw new LookupError(LOOKUP_LOCKED);

  const kind = input.propertyId === 'XTSY-SHN-CAMP' ? 'camp' : 'stay';
  const [enq, web] = await Promise.all([
    db.from('be_enquiries').select('id,reference,guest_name,guest_phone,guest_email,check_in,check_out,guests,room_selections')
      .eq('guest_dob', input.dob).eq('status', 'confirmed').eq('kind', kind).gte('check_out', day).limit(20),
    db.from('be_bookings').select('reference,guest_name,guest_phone,guest_email,check_in,check_out,guests,be_booking_lines(room_type_id)')
      .eq('guest_dob', input.dob).eq('status', 'confirmed').eq('property_id', input.propertyId).gte('check_out', day).limit(20),
  ]);
  if (enq.error || web.error) throw new LookupError('Booking lookup is unavailable right now. Continue without it and the desk will match your booking.');
  const enquiries = (enq.data ?? []).filter((e: any) => phoneKey(e.guest_phone ?? '') === key);
  let paidIds = new Set<string>();
  if (enquiries.length) {
    const pays = await db.from('be_sales_payments').select('enquiry_id,amount_rupees').in('enquiry_id', enquiries.map((e: any) => e.id));
    if (pays.error) throw new LookupError('Booking lookup is unavailable right now. Continue without it and the desk will match your booking.');
    const sums = new Map<string, number>();
    for (const p of pays.data ?? []) sums.set(p.enquiry_id, (sums.get(p.enquiry_id) ?? 0) + Number(p.amount_rupees));
    paidIds = new Set([...sums].filter(([, v]) => v > 0).map(([k]) => k));
  }
  const candidates = [
    ...enquiries.filter((e: any) => paidIds.has(e.id)).map((e: any) => ({ reference: e.reference, guestName: e.guest_name, checkIn: e.check_in, checkOut: e.check_out, guests: e.guests, roomTypeId: (e.room_selections?.[0]?.roomTypeId as string) ?? null, email: e.guest_email ?? null })),
    ...(web.data ?? []).filter((b: any) => phoneKey(b.guest_phone ?? '') === key).map((b: any) => ({ reference: b.reference, guestName: b.guest_name, checkIn: b.check_in, checkOut: b.check_out, guests: b.guests, roomTypeId: b.be_booking_lines?.[0]?.room_type_id ?? null, email: b.guest_email ?? null })),
  ].sort((a, b) => a.checkIn.localeCompare(b.checkIn));
  const found = candidates[0];
  await db.from('be_guest_lookups').insert({ visitor_hash: visitor, reference: phoneTag, ok: !!found });
  if (!found) throw new LookupError(LOOKUP_NOT_FOUND);
  return { ...found, lookupToken: lookupToken(found.reference, input.propertyId, input.phone, input.dob) };
}
