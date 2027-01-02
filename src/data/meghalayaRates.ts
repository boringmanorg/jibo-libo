/**
 * Owner-set rates for private Meghalaya packages (24 Dec 2026), in rupees. Every package price below
 * is worked out from these for the 4-guest minimum, so change a rate here and every page follows.
 * The owner confirmed these are final rates: nothing is added on top. No meals are in any package except
 * the Nongriat night; meal plans are added on request.
 */
import { DRIVING_TERMS } from './drivingHours';

export const RATES = {
  /** 5-seater with driver, all inclusive, a day (4 guests + driver). */
  cabPerDay: 4000,
  /** One private room for two, a night, stay only. */
  shillongRoom: 2600,
  /** One bed in the 6-bed dormitory, a night. */
  shillongBed: 550,
  /** One room for two in Cherrapunji (Sohra), a night, stay only. */
  sohraRoom: 2600,
  /** One room for two in Jowai, a night, stay only; ₹2,900 with breakfast. The only Jaintia Hills stay. */
  jowaiRoom: 2600,
  jowaiRoomWithBreakfast: 2900,
  /** One tent for two at Shnonpedeng, a night, camping only. */
  campTent: 1400,
  /** Nongriat stay per person a night, with dinner and breakfast (MAP). */
  nongriatPerPerson: 1400,
  /** Registered guide between Tyrna and Nongriat, for the whole group, one way. */
  rootBridgeGuideOneWay: 800,
  /** One room for two in Guwahati, a night, stay only; ₹2,900 with breakfast. */
  guwahatiRoom: 2600,
  guwahatiRoomWithBreakfast: 2900,
  /** One bed in an 8-bed dormitory in Guwahati, a night. */
  guwahatiBed: 500,
  /** Kaziranga (owner, 25 Dec 2026): resort room for two with breakfast, a night. */
  kazirangaRoom: 3600,
  /** 5-seater with driver on the day it drives to Kaziranga and the day it leaves (to Guwahati, Shillong or Arunachal). Days near Kaziranga stay at cabPerDay. */
  kazirangaTransferDay: 5500,
  /** One private jeep safari for the group, with hotel pickup and drop. */
  kazirangaSafari: 2500,
  /** Experience by XTSY for two, a night: stay only, and with breakfast. */
  suite: 5400,
  suiteWithBreakfast: 6000,
} as const;

/** Khaddum village and Krem Chympe cave (owner, 24 Dec 2026). Guide and safari are for the group of 4. */
export const KHADDUM = {
  guide: 1200,
  /** Up and down, dropped halfway; about 30 minutes' trek remains. */
  safariHalfway: 2500,
  /** Up and down, the full way. Caving still needs the trek and the guide. */
  safariFull: 4000,
  entryPerPerson: 100,
  lifeJacketPerPerson: 250,
} as const;

export const MIN_GUESTS = 4;

export interface Nights { days: number; shillong: number; sohra?: number; jowai?: number; camp?: number; nongriat?: number; guwahati?: number; /** Guide, safari and fees for the whole group. */ groupExtras?: number }

/** Per-person price for 4 guests: two rooms, two tents, one car. `dorm` swaps Shillong and Guwahati rooms for beds. */
export function packagePrices({ days, shillong, sohra = 0, jowai = 0, camp = 0, nongriat = 0, guwahati = 0, groupExtras = 0 }: Nights): { room: number; dorm: number } {
  const shared = days * RATES.cabPerDay + sohra * 2 * RATES.sohraRoom + jowai * 2 * RATES.jowaiRoom + groupExtras + camp * 2 * RATES.campTent + nongriat * MIN_GUESTS * RATES.nongriatPerPerson;
  return {
    room: (shared + shillong * 2 * RATES.shillongRoom + guwahati * 2 * RATES.guwahatiRoom) / MIN_GUESTS,
    dorm: (shared + MIN_GUESTS * (shillong * RATES.shillongBed + guwahati * RATES.guwahatiBed)) / MIN_GUESTS,
  };
}

export const PLANS = {
  '2d': { days: 2, shillong: 1 },
  '3d': { days: 3, shillong: 2 },
  '3d-dawki': { days: 3, shillong: 1, camp: 1 },
  '5d': { days: 5, shillong: 4 },
  '6d-shillong': { days: 6, shillong: 5 },
  '6d-circuit': { days: 6, shillong: 3, sohra: 1, camp: 1 },
  'krang-suri': { days: 2, shillong: 0, jowai: 1 },
  'phe-phe': { days: 3, shillong: 1, jowai: 1 },
  'waterfalls': { days: 3, shillong: 0, jowai: 2 },
  'khaddum': { days: 4, shillong: 2, jowai: 1, groupExtras: KHADDUM.guide + KHADDUM.safariHalfway + 4 * (KHADDUM.entryPerPerson + KHADDUM.lifeJacketPerPerson) },
  // Guide both ways: down to Nongriat on day 3 and back up on day 4.
  'double-decker': { days: 5, shillong: 2, sohra: 1, nongriat: 1, groupExtras: 2 * RATES.rootBridgeGuideOneWay },
  // Seven touring days with the car; the arrival and departure days in Guwahati have no car.
  'biodiversity': { days: 7, shillong: 2, sohra: 2, camp: 1, jowai: 1, guwahati: 2 },
  // 8 days: 6 at the base cab rate and 2 transfer days (Shillong to Kaziranga, Kaziranga to Guwahati). Starts and ends in Guwahati, so no 15% interstate charge.
  'kaziranga': {
    days: 6, shillong: 3, guwahati: 2,
    groupExtras: 2 * RATES.kazirangaTransferDay + 2 * 2 * RATES.kazirangaRoom + 2 * RATES.kazirangaSafari,
  },
  '7d': { days: 7, shillong: 3, sohra: 2, camp: 1 },
  // 8 days. The Mawsynram and Kongthong nights are at the Cherrapunji room rate (owner, 2 Jan 2027: price it by calculation).
  'ecological': { days: 8, shillong: 3, sohra: 3, nongriat: 1, groupExtras: 2 * RATES.rootBridgeGuideOneWay },
} as const satisfies Record<string, Nights>;

export const rupees = (n: number) => `₹${n.toLocaleString('en-IN')}`;
export const planPrice = (id: keyof typeof PLANS) => packagePrices(PLANS[id]);
/** "₹7,200 per person with dorm beds in Shillong, or ₹10,200 with private rooms": 4 guests, private cab. */
export const priceLine = (id: keyof typeof PLANS) => {
  const p = planPrice(id);
  return `${rupees(p.dorm)} per person with dorm beds in Shillong, or ${rupees(p.room)} with private rooms`;
};

export const PACKAGE_INCLUSIONS = [
  'Private 5-seater cab with driver for the whole trip',
  'Pickup and drop in Guwahati (airport or railway station)',
  'Shillong nights: a bed in the 6-bed dormitory, or a private room for two at the higher price',
  'Cherrapunji nights, where on the route: a room for two',
  'Shnonpedeng nights, where on the route: a riverside tent for two',
];
export const PACKAGE_EXCLUSIONS = [
  'Meals; meal plans can be added on request',
  'Entry tickets, boating, and trek guide fees',
  'Flights or trains to and from Guwahati',
  'Personal expenses and tips',
];
export const PACKAGE_TERMS = `Prices are per person for 4 guests with a private cab. Smaller parties can self-drive, 5 or 6 guests travel in a 7-seater with driver at ₹6,000 a day, and for 7 or more, contact us directly for a quote. Meals are not included; meal plans can be added on request. ${DRIVING_TERMS}`;

const MEALS_EXTRA = PACKAGE_EXCLUSIONS[0];
/** True for the packages sold without meals. */
export const mealsExtra = (exclusions?: string[]) => Boolean(exclusions?.some((x) => x.endsWith('meal plans can be added on request')));
const JOWAI_BREAKFAST = `Breakfast in Jowai: ${rupees((RATES.jowaiRoomWithBreakfast - RATES.jowaiRoom) / 2)} per person a night, if you want it`;

/** Jaintia Hills waterfall tours start and end in Shillong, not Guwahati, and do not go to Dawki. */
export const FROM_SHILLONG = 'Shillong';
export const jaintiaInclusions = (withShillongNight: boolean) => [
  'Private 5-seater cab with driver for the whole trip',
  'Start and finish in Shillong',
  ...(withShillongNight ? ['Shillong night: a bed in the 6-bed dormitory, or a private room for two at the higher price'] : []),
  'Jowai nights: a room for two, stay only',
];
export const JAINTIA_EXCLUSIONS = [
  MEALS_EXTRA,
  JOWAI_BREAKFAST,
  'Travel between Guwahati and Shillong',
  'Dawki, which is not on this route',
  'Entry tickets, boating and guide fees',
  'Personal expenses and tips',
];
export const KHADDUM_INCLUSIONS = [
  'Private 5-seater cab with driver for all 4 days',
  'Pickup and drop in Guwahati (airport or railway station)',
  'Shillong nights: a bed in the 6-bed dormitory, or a private room for two at the higher price',
  'Jowai night: a room for two, stay only',
  'Local guide for the Krem Chympe trek and cave',
  'Safari from Khaddum village, up and down, to the halfway point; about 30 minutes on foot from there',
  'Entry fee and life jacket for each guest',
];
export const KHADDUM_EXCLUSIONS = [
  MEALS_EXTRA,
  JOWAI_BREAKFAST,
  `Safari the full way instead of halfway: ${rupees((KHADDUM.safariFull - KHADDUM.safariHalfway) / MIN_GUESTS)} more per person for 4 guests. Caving still needs the trek and the guide`,
  'Flights or trains to and from Guwahati',
  'Personal expenses and tips',
];

/** Trips for two (owner, 24 Dec 2026): the same rates, private rooms only. Experience by XTSY replaces the Shillong room on request. */
export const COUPLE_PLANS = {
  '5d': { days: 5, shillong: 4 },
  '6d-escape': { days: 6, shillong: 2, sohra: 1, camp: 1, guwahati: 1 },
  '6d-honeymoon': { days: 6, shillong: 3, sohra: 1, camp: 1 },
  '7d': { days: 7, shillong: 2, sohra: 2, camp: 1, guwahati: 1 },
} as const satisfies Record<string, Nights>;
export type CouplePlan = keyof typeof COUPLE_PLANS;

/** Prices for the couple (two guests), not per person. */
export function couplePrice(id: CouplePlan): { room: number; suite: number; suiteWithBreakfast: number } {
  const { days, shillong, sohra = 0, camp = 0, guwahati = 0 }: Nights = COUPLE_PLANS[id];
  const shared = days * RATES.cabPerDay + sohra * RATES.sohraRoom + camp * RATES.campTent + guwahati * RATES.guwahatiRoom;
  return {
    room: shared + shillong * RATES.shillongRoom,
    suite: shared + shillong * RATES.suite,
    suiteWithBreakfast: shared + shillong * RATES.suiteWithBreakfast,
  };
}
/** "₹30,400 per couple with a private room, or ₹41,600 with Experience by XTSY for the Shillong nights" */
export const coupleLine = (id: CouplePlan) => {
  const p = couplePrice(id);
  return `${rupees(p.room)} per couple with a private room, or ${rupees(p.suite)} with Experience by XTSY for the Shillong nights (${rupees(p.suiteWithBreakfast)} with breakfast there)`;
};
export const COUPLE_INCLUSIONS = [
  'Private 5-seater car with driver for the whole trip, just for the two of you',
  'Pickup and drop in Guwahati (airport or railway station)',
  'Shillong nights: a private room for two, or Experience by XTSY at the higher price',
  'Cherrapunji and Guwahati nights, where on the route: a private room for two',
  'Shnonpedeng nights, where on the route: a riverside tent for two',
];
export const COUPLE_EXCLUSIONS = [
  MEALS_EXTRA,
  `Breakfast with Experience by XTSY: ${rupees(RATES.suiteWithBreakfast - RATES.suite)} per couple a night`,
  'Decoration in Experience by XTSY: ₹2,500 once per stay',
  'Candlelight dinner and photography; ask the desk for a quote',
  'Entry tickets, boating, cruise tickets and trek guide fees',
  'Flights or trains to and from Guwahati',
  'Personal expenses and tips',
];

export const GUIDE_LINE = `${rupees(RATES.rootBridgeGuideOneWay)} one way between Tyrna and Nongriat, for the whole group`;
export const DOUBLE_DECKER_INCLUSIONS = [
  'Private 5-seater cab with driver for all 5 days',
  'Pickup and drop in Guwahati (airport or railway station)',
  'Shillong nights: a bed in the 6-bed dormitory, or a private room for two at the higher price',
  'Cherrapunji night: a room for two, stay only',
  'Nongriat night: a village stay with dinner and breakfast',
  'Registered guide for the group, from Tyrna to Nongriat and back up',
];
export const DOUBLE_DECKER_EXCLUSIONS = [
  'Meals outside Nongriat; meal plans can be added on request',
  'Entry tickets and boating',
  'Flights or trains to and from Guwahati',
  'Personal expenses and tips',
];
export const BIODIVERSITY_INCLUSIONS = [
  'Private 5-seater cab with driver for the 7 touring days',
  'Guwahati nights: a bed in an 8-bed dormitory, or a private room for two at the higher price',
  'Shillong nights: a bed in the 6-bed dormitory, or a private room for two at the higher price',
  'Cherrapunji and Jowai nights: a room for two, stay only',
  'Shnonpedeng night: a riverside tent for two',
];
export const BIODIVERSITY_EXCLUSIONS = [
  MEALS_EXTRA,
  `Breakfast in Guwahati or Jowai: ${rupees((RATES.guwahatiRoomWithBreakfast - RATES.guwahatiRoom) / 2)} per person a night with a private room, if you want it`,
  'Naturalist or specialist guides; the desk quotes these for your dates',
  `Root bridge guide: ${GUIDE_LINE}`,
  'Transfers in Guwahati on the arrival and departure days',
  'Entry tickets and boating',
  'Flights or trains to and from Guwahati',
  'Personal expenses and tips',
];

export const KAZIRANGA_INCLUSIONS = [
  'Private 5-seater cab with driver for all 8 days',
  'Pickup and drop in Guwahati (airport or railway station)',
  'Guwahati nights: a bed in an 8-bed dormitory, or a private room for two at the higher price',
  'Shillong nights: a bed in the 6-bed dormitory, or a private room for two at the higher price',
  'Kaziranga nights: a resort room for two, with breakfast',
  'Two private jeep safaris in Kaziranga, with pickup and drop at the hotel',
];
export const KAZIRANGA_EXCLUSIONS = [
  'Meals other than breakfast in Kaziranga; meal plans can be added on request',
  'Kaziranga park entry and camera fees, charged per person',
  `A third safari: ${rupees(RATES.kazirangaSafari)} a ride for the group`,
  'Elephant safari',
  'Other entry tickets, boating and cruise tickets',
  'Flights or trains to and from Guwahati',
  'Personal expenses and tips',
];

export const ECOLOGICAL_INCLUSIONS = [
  'Private 5-seater cab with driver for all 8 days',
  'Pickup and drop in Guwahati (airport or railway station)',
  'Shillong nights: a bed in the 6-bed dormitory, or a private room for two at the higher price',
  'Cherrapunji, Mawsynram and Kongthong nights: a room for two, stay only',
  'Nongriat night: a village stay with dinner and breakfast',
  'Registered guide for the group, from Tyrna to Nongriat and back up',
];
export const ECOLOGICAL_EXCLUSIONS = [
  'Meals outside Nongriat; meal plans can be added on request',
  'Naturalist or specialist guides, and the guide on the Mawryngkhang bamboo trail; the desk quotes these for your dates',
  'Entry tickets',
  'Flights or trains to and from Guwahati',
  'Personal expenses and tips',
];
/** A day trip from Shillong by private cab, each, for 4 guests. */
export const DAY_TRIP_PER_PERSON = RATES.cabPerDay / MIN_GUESTS;
