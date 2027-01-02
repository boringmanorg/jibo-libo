/**
 * Owner-set rates for private Kerala and Tamil Nadu tours (25 Dec 2026), in rupees. Every southern tour is worked
 * out from these the way the Meghalaya tours are, so change a rate here and every page follows.
 */
import { MIN_GUESTS, RATES, rupees } from './meghalayaRates';
import type { TourPackage } from './travelData';
import { GROUP_LABEL, quote, TRIP_RATES, type TripPlan } from './tripPricing';

export const SOUTH_RATES = {
  /** 5-seater with driver, a day. */
  cabPerDay: 4500,
  /** Added to the car fare when a tour starts in one state and ends in another. */
  interstate: 0.15,
  /** One private room for two, a night, stay only: the same as the Shillong private room. */
  room: RATES.shillongRoom,
  /** Private houseboat at Alleppey for two, a night, by type of boat. Meals are not included. */
  houseboatFrom: 12000,
  houseboatTo: 28000,
} as const;

type Plan = {
  days: number;
  start: string;
  end?: string;
  /** Starts and ends in different states. */
  interstate?: true;
  houseboats?: 1;
  /** Road tolls for one car over the whole route: an allowance from published 2026 car rates, to be checked with the operator. */
  tolls: number;
};

/** By tour id. Room nights are the days minus one, less any houseboat night. */
export const SOUTH_PLANS: Record<number, Plan> = {
  // Kerala
  71: { days: 5, start: 'Kochi', houseboats: 1, tolls: 300 },
  73: { days: 3, start: 'Kochi', tolls: 200 },
  74: { days: 4, start: 'Kochi', tolls: 200 },
  75: { days: 3, start: 'Kochi', houseboats: 1, tolls: 200 },
  76: { days: 7, start: 'Kochi', houseboats: 1, tolls: 400 },
  77: { days: 4, start: 'Thiruvananthapuram (Trivandrum)', tolls: 300 },
  93: { days: 5, start: 'Kochi', end: 'Thiruvananthapuram (Trivandrum)', tolls: 400 },
  95: { days: 4, start: 'Kozhikode', tolls: 200 },
  96: { days: 5, start: 'Kochi', tolls: 200 },
  97: { days: 5, start: 'Kannur', tolls: 300 },
  98: { days: 4, start: 'Kochi', tolls: 300 },
  // Tamil Nadu
  81: { days: 10, start: 'Chennai', end: 'Madurai', tolls: 1200 },
  82: { days: 9, start: 'Chennai', end: 'Madurai', tolls: 1200 },
  83: { days: 3, start: 'Madurai', tolls: 200 },
  84: { days: 10, start: 'Chennai', end: 'Trichy', tolls: 1200 },
  85: { days: 5, start: 'Madurai', tolls: 200 },
  86: { days: 5, start: 'Coimbatore', tolls: 200 },
  87: { days: 5, start: 'Chennai', tolls: 400 },
  90: { days: 6, start: 'Madurai', end: 'Thiruvananthapuram (Trivandrum)', interstate: true, tolls: 800 },
  91: { days: 5, start: 'Trichy', tolls: 400 },
  92: { days: 6, start: 'Chennai', end: 'Trichy', tolls: 800 },
  100: { days: 8, start: 'Coimbatore', end: 'Kochi', interstate: true, tolls: 600 },
  101: { days: 3, start: 'Madurai', tolls: 400 },
  102: { days: 4, start: 'Chennai', tolls: 400 },
  103: { days: 4, start: 'Trichy', tolls: 400 },
  104: { days: 6, start: 'Chennai', end: 'Thoothukudi or Madurai', tolls: 1000 },
};

const carFare = ({ days, interstate, tolls }: Plan) => Math.round(days * SOUTH_RATES.cabPerDay * (interstate ? 1 + SOUTH_RATES.interstate : 1)) + tolls;
/** The same tour in the calculator's terms: dorm beds at the set rate, or private rooms. */
export const southTrip = (plan: Plan): TripPlan => {
  const boats = plan.houseboats ?? 0;
  return { days: plan.days, nights: { south: plan.days - 1 - boats, houseboat: boats }, region: 'South', basis: 4, tolls: plan.tolls, ...(plan.interstate && { uplift: true as const }) };
};
export const southTripById = (id: number): TripPlan | undefined => (SOUTH_PLANS[id] ? southTrip(SOUTH_PLANS[id]) : undefined);

/** Kerala honeymoon (owner, 25 Dec 2026): 6 days, four room nights and one houseboat night. For the couple, not per person. */
export const KERALA_HONEYMOON_ID = 94;
const HONEYMOON_PLAN: Plan = { days: 6, start: 'Kochi', houseboats: 1, tolls: 300 };
const honeymoon = (houseboat: number) => carFare(HONEYMOON_PLAN) + 4 * SOUTH_RATES.room + houseboat;
export const KERALA_HONEYMOON = { from: honeymoon(SOUTH_RATES.houseboatFrom), to: honeymoon(SOUTH_RATES.houseboatTo) };
export const keralaHoneymoonLine = `${rupees(KERALA_HONEYMOON.from)} to ${rupees(KERALA_HONEYMOON.to)} per couple, depending on the houseboat`;

const EXTRAS = [
  'Entry tickets, boat rides, safaris, shows, classes, spa treatments and guide fees, including those named in the day plan',
  'Special or VIP darshan tickets at temples',
  'Flights or trains to and from the start and end points',
  'Personal expenses and tips',
];
const MEALS = 'Meals; meal plans can be added on request';
const MEALS_WITH_BOAT = 'Meals, including on the houseboat; meal plans can be added on request';

/** Puts the owner's rates, inclusions and price answers on a southern tour; leaves any other tour as it is. */
export function withSouthPrice(tour: TourPackage): TourPackage {
  const forTwo = tour.id === KERALA_HONEYMOON_ID;
  const plan = forTwo ? HONEYMOON_PLAN : SOUTH_PLANS[tour.id];
  if (!plan) return tour;
  const nights = plan.days - 1 - (plan.houseboats ?? 0);
  const trip = southTrip(plan);
  const four = quote(trip, 4).perPerson;
  const topBoat = ((plan.houseboats ?? 0) * (SOUTH_RATES.houseboatTo - TRIP_RATES.houseboat) * 2) / MIN_GUESTS;
  const price = rupees(forTwo ? KERALA_HONEYMOON.from / 2 : four);
  const room = rupees(quote(trip, 4, 'room').perPerson);
  const nightWord = `${nights} night${nights > 1 ? 's' : ''}`;
  const boat = plan.houseboats ? ' and one night on a private houseboat' : '';
  const cost = forTwo
    ? `${keralaHoneymoonLine}. That covers the car, driver, tolls, four room nights and the houseboat night. Meals are extra, on the houseboat too.`
    : `${price} per person for 4 guests with dorm beds and a private cab, or ${room} with private rooms${plan.houseboats ? `, with the standard houseboat; the top type adds ${rupees(topBoat)} each` : ''}. That covers the car, driver, road tolls and ${nightWord}${boat}. Meals are extra. For 7 or more guests, contact us directly for a quote.`;
  return {
    ...tour,
    price,
    ...(!forTwo && { plan: `south-${tour.id}` as const, roomPrice: room, dormWhere: '' }),
    fixedPrice: true,
    pickupDrop: plan.end ? `Starts in ${plan.start}, ends in ${plan.end}` : plan.start,
    groupSize: forTwo ? '2 people (Couples only)' : GROUP_LABEL,
    inclusions: [
      forTwo ? 'Private car with driver for the whole trip, just for the two of you' : 'Private 5-seater cab with driver for the whole trip',
      plan.end ? `Pickup in ${plan.start} and drop in ${plan.end}` : `Pickup and drop in ${plan.start}`,
      'Road tolls on the planned route',
      forTwo ? `${nightWord} in a private room for two, stay only` : `${nightWord}: a dorm bed, or a private room for two at the higher price, stay only`,
      ...(plan.houseboats ? ['One night on a private houseboat at Alleppey'] : []),
    ],
    exclusions: [plan.houseboats ? MEALS_WITH_BOAT : MEALS, ...(forTwo ? ['Room decoration, candlelight dinner and photography; ask the desk for a quote'] : []), ...EXTRAS],
    ...(forTwo && {
      suitePrice: rupees(KERALA_HONEYMOON.to / 2),
      suiteOption: { name: 'the top houseboat type', nights: 'Houseboat night', standard: 'Standard houseboat' },
    }),
    faqs: [
      { q: forTwo ? 'How much does it cost for a couple?' : 'How much does this tour cost?', a: cost },
      { q: 'Can the itinerary be changed?', a: 'Yes. Every trip is private, so days, stays and pace can be adjusted. The price changes with the number of days, and a pickup or drop in another state adds 15% to the car fare.' },
      ...(tour.faqs ?? []).filter((f) => !/^(How much|Who runs|Can the itinerary)/.test(f.q)),
    ],
  };
}
