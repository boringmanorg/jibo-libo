/**
 * Owner-set rates for private Kerala and Tamil Nadu tours (25 Dec 2026), in rupees. The new southern tours are
 * worked out from these the way the Meghalaya tours are, so change a rate here and every page follows.
 */
import { MIN_GUESTS, RATES, rupees } from './meghalayaRates';

export const SOUTH_RATES = {
  /** 5-seater with driver, a day. */
  cabPerDay: 4500,
  /** One private room for two, a night, stay only: the same as the Shillong private room. */
  room: RATES.shillongRoom,
  /** Private houseboat at Alleppey for two, a night, by type of boat. */
  houseboatFrom: 12000,
  houseboatTo: 28000,
} as const;

/** Tours sold per person for 4 guests, by tour id. Nights are always days minus one. */
export const SOUTH_PLANS: Record<number, { days: number; from: string }> = {
  95: { days: 4, from: 'Kozhikode' },
  96: { days: 5, from: 'Kochi' },
  97: { days: 5, from: 'Kannur; ends in Kannur or Mangaluru' },
  98: { days: 4, from: 'Kochi' },
  100: { days: 8, from: 'Coimbatore; ends in Kochi' },
  101: { days: 3, from: 'Madurai' },
  102: { days: 4, from: 'Chennai' },
  103: { days: 4, from: 'Tiruchirappalli (Trichy)' },
  104: { days: 6, from: 'Chennai; ends in Thoothukudi or Madurai' },
};

/** Tours that cross from one state into another, which carry the 15% interstate rise (owner, 25 Dec 2026). */
export const INTERSTATE_SOUTH = new Set([100]);

/** Per person for 4 guests: one car and two rooms. */
export const southPrice = (days: number) => (days * SOUTH_RATES.cabPerDay + (days - 1) * 2 * SOUTH_RATES.room) / MIN_GUESTS;

/** Kerala honeymoon (owner, 25 Dec 2026): 6 days, four room nights and one houseboat night. For the couple, not per person. */
export const KERALA_HONEYMOON_ID = 94;
const honeymoon = (houseboat: number) => 6 * SOUTH_RATES.cabPerDay + 4 * SOUTH_RATES.room + houseboat;
export const KERALA_HONEYMOON = { from: honeymoon(SOUTH_RATES.houseboatFrom), to: honeymoon(SOUTH_RATES.houseboatTo) };
export const keralaHoneymoonLine = `${rupees(KERALA_HONEYMOON.from)} to ${rupees(KERALA_HONEYMOON.to)} per couple, depending on the houseboat`;

export const SOUTH_INCLUSIONS = [
  'Private 5-seater car with driver for the whole trip',
  'Pickup and drop at the start and end points of the tour',
  'A private room for two each night, stay only',
];
export const SOUTH_EXCLUSIONS = [
  'Meals; meal plans can be added on request',
  'Entry tickets, boat rides, safaris and guide fees',
  'Special or VIP darshan tickets at temples',
  'Flights or trains to and from the start and end points',
  'Personal expenses and tips',
];
export const HONEYMOON_INCLUSIONS = [
  'Private car with driver for the whole trip, just for the two of you',
  'Pickup and drop in Kochi (airport or railway station)',
  'Four nights in a private room for two, stay only',
  'One night on a private houseboat at Alleppey, with lunch, dinner and breakfast on board',
];
export const HONEYMOON_EXCLUSIONS = [
  'Meals away from the houseboat; meal plans can be added on request',
  'Room decoration, candlelight dinner and photography; ask the desk for a quote',
  ...SOUTH_EXCLUSIONS.slice(1),
];
