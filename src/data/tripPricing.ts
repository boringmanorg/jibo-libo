/**
 * One price calculator for every tour (owner, 2 Jan 2027). Tour pages, cards, the booking form and the AI helpline
 * all read from here. The basic price by party size:
 *   1 guest: dorm bed and a self-drive Royal Enfield.    2 or 3 guests: dorm beds and a self-drive car.
 *   4 guests: dorm beds and a private cab with driver.   5 or 6 guests: dorm beds and a 7-seater with driver.
 *   Couple packages: a private room and a private cab (COUPLE_PLANS in meghalayaRates.ts).
 *   7 or more: no price, the desk quotes.
 * Outside Meghalaya, 15% is added to transport with a driver, never to self-drive. Places without a dorm in the
 * Meghalaya rates (Cherrapunji, Jowai, Shnonpedeng, Nongriat, Kaziranga) use their set stay rate either way.
 */
import { KHADDUM, PLANS, RATES, rupees, type Nights } from './meghalayaRates';
import { BIKE_FROM, CAR_FROM, CARS } from './rentalFleet';

export const TRIP_RATES = {
  /** 7-seater with driver, a day, for 5 or 6 guests. */
  sevenSeaterPerDay: 6000,
  /** Added to transport with a driver outside Meghalaya. */
  driverUplift: 0.15,
  /** Where no other rate is set: a dorm bed per person, and a private room for two, a night. */
  otherBed: 600,
  otherRoom: 2400,
  /** A tent to yourself at Shnonpedeng. */
  soloTent: 900,
  southCabPerDay: 4500,
  houseboat: 12000,
} as const;
/** More for the day the car drives to Kaziranga and the day it leaves. */
export const TRANSFER_EXTRA = RATES.kazirangaTransferDay - RATES.cabPerDay;
const SEVEN_SEATER_SELF_DRIVE = Math.min(...CARS.filter((c) => c.specs.includes('7 seats')).map((c) => c.price ?? Infinity));
export const MAX_PRICED = 6;

type Place = 'shillong' | 'sohra' | 'jowai' | 'camp' | 'nongriat' | 'guwahati' | 'kaziranga' | 'other' | 'south' | 'houseboat';
export type Stay = 'dorm' | 'room';
export type Drive = 'bike' | 'car' | 'cab' | 'own';
export interface TripPlan {
  /** Days with a vehicle. */
  days: number;
  nights: Partial<Record<Place, number>>;
  region: 'Meghalaya' | 'Northeast' | 'South' | 'Sikkim';
  /** Party size the headline price is for. */
  basis: 1 | 4;
  uplift?: true;
  transferDays?: number;
  tolls?: number;
  /** For the whole party, for each group of up to 4, and for each guest. */
  perGroup?: number;
  perFour?: number;
  perPerson?: number;
  /** Everyone rides their own motorcycle. */
  bikeTrip?: true;
}

const BEDS: Partial<Record<Place, number>> = { shillong: RATES.shillongBed, guwahati: RATES.guwahatiBed, other: TRIP_RATES.otherBed, south: TRIP_RATES.otherBed };
const ROOMS: Partial<Record<Place, number>> = {
  shillong: RATES.shillongRoom, sohra: RATES.sohraRoom, jowai: RATES.jowaiRoom, guwahati: RATES.guwahatiRoom, kaziranga: RATES.kazirangaRoom,
  other: TRIP_RATES.otherRoom, south: RATES.shillongRoom, houseboat: TRIP_RATES.houseboat,
};
const nightCost = (place: Place, guests: number, stay: Stay): number => {
  if (place === 'nongriat') return guests * RATES.nongriatPerPerson;
  if (place === 'camp') return Math.floor(guests / 2) * RATES.campTent + (guests % 2) * TRIP_RATES.soloTent;
  const bed = BEDS[place];
  return stay === 'dorm' && bed ? guests * bed : Math.ceil(guests / 2) * ROOMS[place]!;
};

const meghalaya = (id: keyof typeof PLANS, extra: Partial<TripPlan> = {}): TripPlan => {
  const { days, groupExtras: _, ...nights }: Nights = PLANS[id];
  return { days, nights, region: 'Meghalaya', basis: 4, ...extra };
};
const northeast = (days: number, extra: Partial<TripPlan> = {}): TripPlan => ({ days, nights: { other: days - 1 }, region: 'Northeast', basis: 4, uplift: true, ...extra });
const GUIDE_BOTH_WAYS = 2 * RATES.rootBridgeGuideOneWay;

export const TRIPS = {
  '2d': meghalaya('2d'), '3d': meghalaya('3d'), '3d-dawki': meghalaya('3d-dawki'), '5d': meghalaya('5d'),
  '6d-shillong': meghalaya('6d-shillong'), '6d-circuit': meghalaya('6d-circuit'), '7d': meghalaya('7d'),
  'krang-suri': meghalaya('krang-suri'), 'phe-phe': meghalaya('phe-phe'), waterfalls: meghalaya('waterfalls'), biodiversity: meghalaya('biodiversity'),
  khaddum: meghalaya('khaddum', { perGroup: KHADDUM.guide, perFour: KHADDUM.safariHalfway, perPerson: KHADDUM.entryPerPerson + KHADDUM.lifeJacketPerPerson }),
  'double-decker': meghalaya('double-decker', { perGroup: GUIDE_BOTH_WAYS }),
  ecological: meghalaya('ecological', { perGroup: GUIDE_BOTH_WAYS }),
  kaziranga: { days: 8, transferDays: 2, nights: { shillong: 3, guwahati: 2, kaziranga: 2 }, region: 'Northeast', basis: 4, perGroup: 2 * RATES.kazirangaSafari },
  // Solo and motorcycle trips.
  'solo-5d': { days: 5, nights: { shillong: 2, sohra: 1, camp: 1 }, region: 'Meghalaya', basis: 1 },
  'meghalaya-bike': { days: 6, nights: { shillong: 3, sohra: 1, camp: 1 }, region: 'Meghalaya', basis: 1, bikeTrip: true },
  'arunachal-bike': northeast(8, { basis: 1, bikeTrip: true }),
  // Arunachal Pradesh, Nagaland and Assam. The Assam tour starts and ends in Guwahati, so it has no 15%.
  'tawang-6d': northeast(6), 'arunachal-7d': northeast(7), 'tawang-8d': northeast(8), 'arunachal-festival': northeast(6),
  'nagaland-5d': northeast(5), 'kohima-4d': northeast(4),
  'assam-6d': { days: 6, transferDays: 2, nights: { kaziranga: 2, other: 2, guwahati: 1 }, region: 'Northeast', basis: 4, perGroup: 2 * RATES.kazirangaSafari },
  'sikkim-4d': northeast(4, { region: 'Sikkim' }), 'sikkim-7d': northeast(7, { region: 'Sikkim' }),
} satisfies Record<string, TripPlan>;
export type TripId = keyof typeof TRIPS;

/** XTSY Rentals hands vehicles over from Guwahati, so self-drive is priced in Meghalaya and the Northeast only. */
export const selfDrive = (p: TripPlan) => p.region === 'Meghalaya' || p.region === 'Northeast';

const transportCost = (p: TripPlan, guests: number, drive: Drive): number => {
  if (drive === 'own') return 0;
  if (drive === 'bike') return p.days * BIKE_FROM * (p.bikeTrip ? guests : 1);
  if (drive === 'car') return p.days * (guests > 4 ? SEVEN_SEATER_SELF_DRIVE : CAR_FROM);
  const perDay = guests > 4 ? TRIP_RATES.sevenSeaterPerDay : p.region === 'South' ? TRIP_RATES.southCabPerDay : RATES.cabPerDay;
  return Math.round((p.days * perDay + (p.transferDays ?? 0) * TRANSFER_EXTRA) * (p.uplift ? 1 + TRIP_RATES.driverUplift : 1)) + (p.tolls ?? 0);
};

/** The transport in the basic price for a party of this size. */
export const basicDrive = (p: TripPlan, guests: number): Drive => (p.bikeTrip ? 'bike' : !selfDrive(p) || guests >= 4 ? 'cab' : guests === 1 ? 'bike' : 'car');
/** Every way a party of this size can travel. */
export const driveOptions = (p: TripPlan, guests: number): Drive[] =>
  p.bikeTrip ? ['bike'] : !selfDrive(p) ? ['cab', 'own'] : guests <= 2 ? ['bike', 'car', 'cab'] : ['car', 'cab'];
export const driveLabel = (drive: Drive, guests: number): string =>
  drive === 'bike' ? 'Self-drive Royal Enfield' : drive === 'own' ? 'Your own vehicle' : drive === 'car' ? (guests > 4 ? 'Self-drive 7-seater' : 'Self-drive car') : guests > 4 ? '7-seater with driver' : 'Private cab with driver';

export interface Quote { total: number; perPerson: number }
export function quote(p: TripPlan, guests: number, stay: Stay = 'dorm', drive: Drive = basicDrive(p, guests)): Quote {
  const stays = (Object.entries(p.nights) as [Place, number][]).reduce((sum, [place, n]) => sum + n * nightCost(place, guests, stay), 0);
  const total = stays + transportCost(p, guests, drive) + (p.perGroup ?? 0) + (p.perFour ?? 0) * Math.ceil(guests / 4) + (p.perPerson ?? 0) * guests;
  return { total, perPerson: Math.round(total / guests) };
}
/** True when some night has both a dorm bed and a private room to choose from. */
export const hasDorm = (p: TripPlan) => (Object.keys(p.nights) as Place[]).some((k) => p.nights[k] && BEDS[k]);

export const fromPrice = (id: TripId) => rupees(quote(TRIPS[id], TRIPS[id].basis).perPerson);
export const roomPrice = (id: TripId) => rupees(quote(TRIPS[id], TRIPS[id].basis, 'room').perPerson);

export const GROUP_LABEL = '1 to 6 guests; price shown for 4';
export const SOLO_LABEL = 'Price shown for 1 guest; up to 6';
export const SELF_DRIVE_TERMS = 'Fuel, tolls and any security deposit are extra on self-drive. Vehicles are handed over in Guwahati free; elsewhere there is a delivery charge. Drivers must be 18 or over with a valid licence.';

/** Cab and 7-seater day rates on this trip, with the 15% where it applies. */
export const driverDayRates = (p: TripPlan) => {
  const up = (n: number) => Math.round(n * (p.uplift ? 1 + TRIP_RATES.driverUplift : 1));
  return { cab: up(p.region === 'South' ? TRIP_RATES.southCabPerDay : RATES.cabPerDay), seven: up(TRIP_RATES.sevenSeaterPerDay) };
};

const each = (p: TripPlan, g: number, stay?: Stay, drive?: Drive) => rupees(quote(p, g, stay, drive).perPerson);
/** Questions whose answers are the calculator's own figures. */
export function priceFaqs(p: TripPlan): { q: string; a: string }[] {
  const day = driverDayRates(p);
  const sizes = p.bikeTrip
    ? `${each(p, 1)} a rider, each on a Royal Enfield`
    : selfDrive(p)
      ? `1 guest ${each(p, 1)} on a self-drive Royal Enfield; 2 guests ${each(p, 2)} each and 3 guests ${each(p, 3)} each in a self-drive car; 4 guests ${each(p, 4)} each with a private cab and driver; 6 guests ${each(p, 6)} each in a 7-seater with driver`
      : `2 guests ${each(p, 2)} each and 4 guests ${each(p, 4)} each with a private cab and driver; 6 guests ${each(p, 6)} each in a 7-seater with driver`;
  const room = hasDorm(p) ? ` These are with dorm beds${p.region === 'Meghalaya' ? ' where the route has a dorm' : ''}; with private rooms, ${p.basis === 1 ? `1 guest pays ${each(p, 1, 'room')}` : `4 guests pay ${each(p, 4, 'room')} each`}.` : '';
  const faqs = [{ q: 'What does it cost for 1, 2, 4 or 6 people?', a: `Per person: ${sizes}.${room} For 7 or more guests, contact us directly for a quote.` }];
  if (p.bikeTrip) return faqs;
  faqs.push(selfDrive(p)
    ? { q: 'Can I drive myself instead of taking the private cab?', a: `Yes, at any party size. XTSY Rentals has self-drive cars from ${rupees(CAR_FROM)} a day, 7-seaters from ${rupees(SEVEN_SEATER_SELF_DRIVE)} and Royal Enfields from ${rupees(BIKE_FROM)}, subject to availability. With a driver, the 5-seater cab is ${rupees(day.cab)} a day and the 7-seater ${rupees(day.seven)}. Two guests in a self-drive car pay ${each(p, 2)} each, or ${each(p, 2, 'dorm', 'cab')} each with the cab. ${SELF_DRIVE_TERMS}` }
    : { q: 'Can I drive myself instead of taking the private cab?', a: `Yes. The cab is ${rupees(day.cab)} a day and is charged only if you take it. With your own or a locally rented vehicle you pay for the stays only: ${each(p, 2, 'dorm', 'own')} each with dorm beds.` });
  return faqs;
}

/** "1 guest: ₹9,000 (self-drive Royal Enfield, dorm beds)" and so on, for guides. */
export const partySizes = (id: TripId): string[] => [
  ...[1, 2, 4, 6].map((g) => `${g} guest${g > 1 ? 's' : ''}: ${rupees(quote(TRIPS[id], g).perPerson)} per person (${driveLabel(basicDrive(TRIPS[id], g), g).toLowerCase()}, dorm beds)`),
  '7 or more guests: contact us directly for a quote',
];
export const partyLine = (id: TripId) => `Other party sizes, per person: ${[1, 2, 6].map((g) => `${g} guest${g > 1 ? 's' : ''} ${rupees(quote(TRIPS[id], g).perPerson)} (${driveLabel(basicDrive(TRIPS[id], g), g).toLowerCase()})`).join('; ')}. Do not divide the four-guest price by a different number.`;
