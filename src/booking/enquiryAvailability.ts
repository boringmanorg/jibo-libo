/** Shared client/server guards for the room types and nights requested by a hostel guest. */
import { findRoomType } from './catalogue';
import { isIsoDate, stayNights } from './dates';
import { staticDateProblem } from './staticSearch';
import type { SheetAvailability } from './sheetAvailability';
import { LIVE_AVAILABILITY_ON_BOOK } from './liveAvailability';

export interface EnquiryRoom { roomTypeId: string; units: number; guests: number }
/** With live availability off (see liveAvailability.ts) only the dates, room types and guests are checked. */
export function enquiryAvailabilityProblem(input: { checkIn: string; checkOut: string; guests: number; rooms: EnquiryRoom[] }, available: { id: string; freeForStay: number }[], sheet: SheetAvailability, hidden: string[] = [], now = new Date(), checkCounts = LIVE_AVAILABILITY_ON_BOOK): string | null {
  if (!isIsoDate(input.checkIn) || !isIsoDate(input.checkOut)) return 'Choose valid check-in and check-out dates.';
  const dates = staticDateProblem(input.checkIn, input.checkOut, now);
  if (dates) return dates;
  if (!input.rooms.length) return 'Choose at least one available room type.';
  const seen = new Set<string>();
  let guests = 0;
  for (const r of input.rooms) {
    const type = findRoomType(r.roomTypeId);
    if (!type || hidden.includes(r.roomTypeId) || seen.has(r.roomTypeId)) return 'Choose an available room type once only.';
    seen.add(r.roomTypeId);
    if (!Number.isInteger(r.units) || !Number.isInteger(r.guests) || r.units < 1 || r.guests < 1 || r.guests > r.units * type.maxGuestsPerUnit) return 'Check the guest count for your selected beds or rooms.';
    if (checkCounts && stayNights(input.checkIn, input.checkOut).some((n) => sheet[r.roomTypeId]?.[n] === undefined)) return 'Availability could not be confirmed for these dates. Choose another stay or try again.';
    if (checkCounts && (available.find((a) => a.id === r.roomTypeId)?.freeForStay ?? 0) < r.units) return `${type.name} is no longer available for your whole stay. Please choose another room or dates.`;
    guests += r.guests;
  }
  return guests === input.guests ? null : 'Check the total number of guests.';
}