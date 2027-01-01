/**
 * Public room rates for marketing and enquiry pages, read from the booking engine's catalogue
 * (src/booking/catalogue.ts, owner-confirmed 19 Nov 2026) so every page shows the same price.
 * Rates are per night, per bed or room and EXCLUDE breakfast and payment gateway charges.
 */
import { findRoomType } from '@/booking/catalogue';

/** Site room ids (older pages and the enquiry flow) → booking-engine room type ids. */
export const ENGINE_ROOM_ID: Record<string, string> = {
  'xtsy-270': 'experience-by-xtsy',
  'king-double-room': 'king-room-with-mountain-view',
  'triple-room': 'triple-room-with-mountain-view',
  '4-bed-female-only-dorm': 'bed-in-4-bed-female-deluxe-dormitory',
  '6-bed-mixed-dorm': 'bed-in-6-bed-mixed-dormitory',
  '6-bed-standard-dorm': 'bed-in-6-bed-standard-dormitory',
  '8-bed-mixed-dorm': 'bed-in-8-bed-mixed-dormitory',
};

/**
 * Rooms with no beds left for now (owner, 1 Jan 2027: the women-only dorm is sold out everywhere). Empty the list to
 * sell them again; the wording on the pages follows.
 */
export const SOLD_OUT_ROOMS: readonly string[] = ['4-bed-female-only-dorm'];
export const isSoldOut = (siteRoomId: string): boolean => SOLD_OUT_ROOMS.includes(siteRoomId);
const WOMEN_DORM = /\b((?:4|four)[- ]bed )?(women-only|female-only|female deluxe|female) (dormitory|dorms?)\b(?! \((?:currently )?sold out)/i;
/**
 * Adds "(currently sold out)" after the first mention of our women-only dorm, while it is sold out. General advice about
 * "women-only dorms" in other places is left alone unless the text is about XTSY.
 */
export const markSoldOut = (text: string): string =>
  isSoldOut('4-bed-female-only-dorm') && !/sold out/i.test(text)
    ? text.replace(WOMEN_DORM, (m) => (/dorms$/i.test(m) && !/XTSY/.test(text) ? m : `${m} (currently sold out)`))
    : text;

/** Nightly rate in whole rupees,. */
export function publicRate(siteRoomId: string): number {
  const room = findRoomType(ENGINE_ROOM_ID[siteRoomId] ?? siteRoomId);
  if (!room) throw new Error(`No booking-engine rate for room ${siteRoomId}`);
  return room.rate / 100;
}

/** Units sold per night (beds for dorms, rooms otherwise). */
export function publicUnits(siteRoomId: string): number {
  return findRoomType(ENGINE_ROOM_ID[siteRoomId] ?? siteRoomId)?.units ?? 0;
}

/** Lowest and highest nightly rate, as schema priceRange ("₹min - ₹max"); follows ZimmerStack via the rate file. */
export function priceRange(): string {
  const all = Object.keys(ENGINE_ROOM_ID).map(publicRate);
  const fmt = (n: number) => `₹${n.toLocaleString('en-IN')}`;
  return `${fmt(Math.min(...all))} - ${fmt(Math.max(...all))}`;
}

/** One phrase for how rates are quoted, wherever a price appears. */
export const RATE_BASIS = '';
export const RATE_BASIS_LONG = 'Rates exclude breakfast and payment gateway charges.';

/** Weekly and monthly stays: 5% off every room type except the 8-bed dorm, stay only, without meals (owner, 1 Jan 2027). */
export const LONG_STAY = { minNights: 7, percent: 5, excluded: '8-bed-mixed-dorm' } as const;
export const stayTotal = (siteRoomId: string, nights: number) => {
  const off = nights >= LONG_STAY.minNights && siteRoomId !== LONG_STAY.excluded ? LONG_STAY.percent : 0;
  return Math.round((publicRate(siteRoomId) * nights * (100 - off)) / 100);
};
const rupees = (n: number) => `₹${n.toLocaleString('en-IN')}`;
const LONG_STAY_ROOMS: [string, string][] = [
  ['8-bed-mixed-dorm', '8-bed mixed dorm bed'], ['6-bed-standard-dorm', '6-bed standard dorm bed'], ['6-bed-mixed-dorm', '6-bed mixed dorm bed'],
['king-double-room', 'King Room'], ['triple-room', 'Triple Room'], ['xtsy-270', 'Experience by XTSY'],
];
export const longStayList = (nights: number) => LONG_STAY_ROOMS.map(([id, name]) => `${name} ${rupees(stayTotal(id, nights))}`);
/** The offer in one line, for every page that mentions long stays. */
export const LONG_STAY_OFFER = `Stays of ${LONG_STAY.minNights} nights or more get ${LONG_STAY.percent}% off the nightly rate on every room type except the 8-bed mixed dorm.`;
/** One answer for weekly and monthly rates, worked out from the nightly rates wherever it appears. */
export const longStayAnswer = () =>
  `${LONG_STAY_OFFER} The 8-bed dorm stays at its nightly rate. Prices are for the stay only, without meals. For 7 nights: ${longStayList(7).join(', ')}. For 30 nights: ${longStayList(30).join(', ')}. Nightly rates can change with the season, so message the XTSY desk on WhatsApp before you book to confirm your dates and get the discount.`;
