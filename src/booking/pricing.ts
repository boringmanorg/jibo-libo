/**
 * Price build-up, in this order (owner, 19 Nov 2026; no GST from 3 Dec 2026):
 * room rates and add-ons → gateway charge on the amount being paid now.
 */
import { findRoomType } from './catalogue';
import { breakfastItem, MAX_BREAKFAST_QTY, type BreakfastPick } from '@/data/breakfastMenu';
import { stayNights, type IsoDate } from './dates';
import { applyBps, rupees, type Paise } from './money';
import { splitPayment } from './policy';
import { GST_ON_FEE_BPS, type FeeTable, type PaymentMethod } from './payments/fees';

export interface QuoteRequest {
  checkIn: IsoDate;
  checkOut: IsoDate;
  rooms: { roomTypeId: string; units: number; guests: number }[];
  /** TAB Bistro breakfast dishes and beverages, each served every morning of the stay; empty for none. */
  breakfast: BreakfastPick[];
  /** Nightly rate per unit (the catalogue rate until Stage 2 pricing control). */
  rateFor?: (roomTypeId: string, night: IsoDate) => Paise;
}

export interface QuoteLine { label: string; amount: Paise }

export interface Quote {
  nights: number;
  lines: QuoteLine[];
  /** Rooms and add-ons: the booking total before any gateway charge. */
  total: Paise;
  advance: Paise;
  balance: Paise;
}

export function quoteStay(req: QuoteRequest): Quote {
  const nights = stayNights(req.checkIn, req.checkOut);
  if (nights.length === 0) throw new Error('Check-out must be after check-in.');
  if (nights.length > 30) throw new Error('Stays longer than 30 nights are booked through the desk.');
  const lines: QuoteLine[] = [];

  for (const r of req.rooms) {
    const room = findRoomType(r.roomTypeId);
    if (!room) throw new Error(`Unknown room type: ${r.roomTypeId}`);
    if (!Number.isInteger(r.units) || r.units < 1) throw new Error('Choose at least one bed or room.');
    if (r.guests < 1 || r.guests > r.units * room.maxGuestsPerUnit) {
      throw new Error(`${room.name}: ${r.units} ${room.soldAs === 'bed' ? 'bed' : 'room'}(s) hold up to ${r.units * room.maxGuestsPerUnit} guest(s).`);
    }
    const nightly = nights.map((n) => req.rateFor?.(room.id, n) ?? room.rate);
    const amount = nightly.reduce((s, rate) => s + rate * r.units, 0);
    lines.push({ label: `${room.name} × ${r.units} × ${nights.length} night(s)`, amount });
  }

  const mornings = nights.length;
  const seen = new Set<string>();
  for (const pick of req.breakfast) {
    const item = breakfastItem(pick.item);
    if (!item) throw new Error('That breakfast item is not on the TAB Bistro menu.');
    if (seen.has(item.id)) throw new Error(`${item.name} is listed twice.`);
    seen.add(item.id);
    if (!Number.isInteger(pick.qty) || pick.qty < 1 || pick.qty > MAX_BREAKFAST_QTY) throw new Error(`Choose 1 to ${MAX_BREAKFAST_QTY} of ${item.name}.`);
    const amount = rupees(item.price) * pick.qty * mornings;
    // Labels start with "Breakfast" so invoices and the summary group them as breakfast.
    lines.push({ label: `Breakfast: ${item.name} × ${pick.qty} × ${mornings} morning(s)`, amount });
  }

  const total = lines.reduce((s, l) => s + l.amount, 0);
  return { nights: nights.length, lines, total, ...splitPayment(total) };
}

/**
 * What the guest pays for one payment (advance or balance): the amount, Zoho's charge for the
 * chosen method, and the 18% GST Zoho itself adds on that charge (Zoho's tax on its own fee; XTSY
 * charges no GST). With Zoho's convenience fee switched on, Zoho adds both at its checkout; this
 * figure is what the guest is shown beforehand.
 */
export function chargeFor(amount: Paise, method: PaymentMethod, fees: FeeTable): { amount: Paise; gatewayCharge: Paise; gstOnCharge: Paise; payable: Paise } {
  const gatewayCharge = applyBps(amount, fees[method]?.bps ?? 0);
  const gstOnCharge = applyBps(gatewayCharge, GST_ON_FEE_BPS);
  return { amount, gatewayCharge, gstOnCharge, payable: amount + gatewayCharge + gstOnCharge };
}
