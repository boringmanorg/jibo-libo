/**
 * Experience by XTSY and the shared enquiry quote.
 *
 * No tax is added to any price (owner, 3 Dec 2026): the listed price is what the guest pays.
 * The decoration add-on is ₹2,500, once per stay.
 * Rates come from the booking-engine catalogue through src/data/publicRates.ts.
 */
import { publicRate } from '@/data/publicRates';

export const PANORAMA_STAY_ONLY = publicRate('xtsy-270');
/* Breakfast is no longer a fixed per-person price: guests pick items from the TAB Bistro menu
   (src/data/breakfastMenu.ts), at menu prices. */

/** The name guests see for the glass suite. */
export const PANORAMA_DISPLAY_NAME = 'Experience by XTSY';

/**
 * Name to show guests for a room. The database still stores the glass suite as
 * "XTSY 270° Panorama Glass Ensuite" and booking quotes match on that, so keep using the stored
 * name for matching and pass it through here only when showing it.
 */
export function displayRoomName(name: string): string {
  return /panorama\s*glass\s*ensuite|270\s*°?\s*glass\s*suite/i.test(name) ? PANORAMA_DISPLAY_NAME : name;
}

/** The enquiry catalogue is static now, so the catalogue rate is the current rate. */
export function currentRoomRate(_roomId: string, basePrice: number): number {
  return Number(basePrice);
}
export const PANORAMA_DECORATION = 2500;

export interface QuoteLine { nightlyRate: number; quantity: number }

/** total = rooms + decoration + breakfast: what the guest pays (before any payment gateway charge). */
export function quoteStay(lines: QuoteLine[], nights: number, decoration = false, breakfastAmount = 0) {
  const roomsNet = lines.reduce((s, l) => s + l.nightlyRate * l.quantity * nights, 0);
  const decorationNet = decoration ? PANORAMA_DECORATION : 0;
  const total = roomsNet + decorationNet + breakfastAmount;
  return { roomsNet, decorationNet, breakfastAmount, subtotal: total, total };
}

/** Experience by XTSY quote (stay only; decoration optional). */
export function panoramaQuote(nights: number, decoration: boolean) {
  const q = quoteStay([{ nightlyRate: PANORAMA_STAY_ONLY, quantity: 1 }], nights, decoration);
  return { nightly: PANORAMA_STAY_ONLY, ...q };
}
