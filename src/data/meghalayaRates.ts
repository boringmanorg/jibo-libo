/**
 * Owner-set rates for private Meghalaya packages (24 Dec 2026), in rupees. Every package price below
 * is worked out from these for the 4-guest minimum, so change a rate here and every page follows.
 * No meals are in any package; meal plans are added on request.
 */
export const RATES = {
  /** 5-seater with driver, all inclusive, a day (4 guests + driver). */
  cabPerDay: 4000,
  /** One private room for two, a night, stay only. */
  shillongRoom: 2600,
  /** One bed in the 6-bed dormitory, a night. */
  shillongBed: 550,
  /** One room for two in Cherrapunji (Sohra), a night, stay only. */
  sohraRoom: 2600,
  /** One tent for two at Shnonpedeng, a night, camping only. */
  campTent: 1400,
} as const;

export const MIN_GUESTS = 4;

export interface Nights { days: number; shillong: number; sohra?: number; camp?: number }

/** Per-person price for 4 guests: two rooms, two tents, one car. `dorm` swaps Shillong rooms for beds. */
export function packagePrices({ days, shillong, sohra = 0, camp = 0 }: Nights): { room: number; dorm: number } {
  const shared = days * RATES.cabPerDay + sohra * 2 * RATES.sohraRoom + camp * 2 * RATES.campTent;
  return {
    room: (shared + shillong * 2 * RATES.shillongRoom) / MIN_GUESTS,
    dorm: (shared + shillong * MIN_GUESTS * RATES.shillongBed) / MIN_GUESTS,
  };
}

export const PLANS = {
  '2d': { days: 2, shillong: 1 },
  '3d': { days: 3, shillong: 2 },
  '3d-dawki': { days: 3, shillong: 1, camp: 1 },
  '5d': { days: 5, shillong: 4 },
  '6d-shillong': { days: 6, shillong: 5 },
  '6d-circuit': { days: 6, shillong: 3, sohra: 1, camp: 1 },
  '7d': { days: 7, shillong: 3, sohra: 2, camp: 1 },
} as const satisfies Record<string, Nights>;

export const rupees = (n: number) => `₹${n.toLocaleString('en-IN')}`;
export const planPrice = (id: keyof typeof PLANS) => packagePrices(PLANS[id]);
/** "₹10,200 per person with private rooms, or ₹7,200 with dorm beds" */
export const priceLine = (id: keyof typeof PLANS) => {
  const p = planPrice(id);
  return `${rupees(p.room)} per person with private rooms, or ${rupees(p.dorm)} with dorm beds in Shillong`;
};

export const PACKAGE_INCLUSIONS = [
  'Private 5-seater car with driver for the whole trip',
  'Pickup and drop in Guwahati (airport or railway station)',
  'Shillong nights: private room for two, or a bed in the 6-bed dormitory',
  'Cherrapunji nights, where on the route: a room for two',
  'Shnonpedeng nights, where on the route: a riverside tent for two',
];
export const PACKAGE_EXCLUSIONS = [
  'Meals; meal plans can be added on request',
  'Entry tickets, boating, and trek guide fees',
  'Flights or trains to and from Guwahati',
  'Personal expenses and tips',
];
export const PACKAGE_TERMS = 'Prices are per person for 4 guests, the minimum for a tour package. For more guests, ask the desk for a quote. Meals are not included; meal plans can be added on request.';
