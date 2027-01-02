/**
 * Answer-first FAQs for tour pages that have none of their own (Search Console review, 10 Dec 2026:
 * several tour pages were crawled but not indexed, with only four generic questions). Every answer is
 * built from the tour's own data or from sitewide facts; nothing here is specific to a tour it can't see.
 */
import type { TourPackage } from './travelData';
import { hasDriver } from './drivingHours';
import { RATES, rupees } from './meghalayaRates';
import { SOUTH_RATES, southTripById } from './southRates';
import { CAR_FROM } from './rentalFleet';
import { priceFaqs, TRIPS, type TripId, type TripPlan } from './tripPricing';

const PERMITS: Record<string, string> = {
  'Arunachal Pradesh': 'Yes. Indian nationals need an Arunachal Inner Line Permit (ILP); foreign nationals need a Protected Area Permit. The XTSY desk helps with the paperwork once you book.',
  Nagaland: 'Indian nationals need a Nagaland Inner Line Permit, issued online. Foreign nationals register on arrival. The XTSY desk helps with the paperwork once you book.',
  Mizoram: 'Indian nationals need a Mizoram Inner Line Permit. The XTSY desk helps with the paperwork once you book.',
  Meghalaya: 'No Inner Line Permit is needed for Meghalaya. Carry a government photo ID; foreign nationals should carry their passport and visa.',
  Assam: 'No Inner Line Permit is needed for Assam. Carry a government photo ID; foreign nationals should carry their passport and visa.',
  Nepal: 'Indian citizens need no visa for Nepal: carry a passport or an Election Commission voter ID (Aadhaar is not accepted). Most other nationalities get a visa on arrival.',
  Bhutan: 'Indian citizens need no visa, but need an entry permit and pay the Sustainable Development Fee of ₹1,200 per person a night. Other nationalities need a visa arranged through a licensed operator.',
  Tripura: 'No Inner Line Permit is needed for Tripura. Carry a government photo ID.',
};

const ABROAD: Record<string, string> = { Nepal: 'Kathmandu', Bhutan: 'Paro' };

/** What a tour without its own list covers. Ride-yourself trips have no driver, and New Shillong is only on Meghalaya routes. */
export function defaultInclusions(tour: TourPackage): string[] {
  const shillong = tour.location === 'Meghalaya' || tour.location === 'Northeast India';
  return [
    shillong ? 'Hotel nights on twin sharing (XTSY Travellers Hostel for nights in New Shillong)' : 'Hotel nights on twin sharing',
    'Daily breakfast',
    hasDriver(tour.title) ? 'Vehicle with driver for the itinerary' : 'Route plan; the motorcycle, riding gear and any back-up vehicle are as listed in your quote',
    'Trip planning and WhatsApp support from the XTSY desk',
  ];
}
export function defaultExclusions(tour: TourPackage): string[] {
  return [
    'Lunch and dinner, unless listed',
    'Entry tickets, permits and activity fees, unless listed',
    ...(tour.location === 'Bhutan' ? ['Sustainable Development Fee, ₹1,200 per person a night for Indian citizens, unless your quote includes it'] : []),
    'Flights or trains to and from the start point',
    'Personal expenses, tips and travel insurance',
  ];
}

export function tourFaqs(tour: TourPackage, pickupDrop?: string): { q: string; a: string }[] {
  const name = tour.title;
  const faqs: { q: string; a: string }[] = [];
  const perPerson = /\d/.test(tour.price) ? `${tour.price} per person` : 'quoted on request';
  faqs.push({ q: `How much does the ${name} cost?`, a: `${perPerson[0].toUpperCase()}${perPerson.slice(1)}${tour.groupSize ? ` (${tour.groupSize})` : ''}${tour.roomPrice && tour.roomPrice !== tour.price ? ` with dorm beds, or ${tour.roomPrice} with private rooms` : ''}, for ${tour.duration.toLowerCase()}. The desk confirms the final quote for your dates on WhatsApp before you pay.` });
  faqs.push({ q: `What is included in the ${name}?`, a: tour.inclusions?.length ? `${tour.inclusions.join('; ')}.` : `${defaultInclusions(tour).join('; ')}. Lunch, dinner, entry tickets and permits are extra unless listed.` });
  faqs.push({ q: `Where does the ${name} start?`, a: pickupDrop ? `Pickup and drop are at ${pickupDrop}.` : ABROAD[tour.location] ? `It starts and ends in ${ABROAD[tour.location]}. Travel from India to ${ABROAD[tour.location]} is not included; the desk can help you plan it.` : 'Most XTSY tours start and end in Guwahati (airport or railway station) or at XTSY Travellers Hostel in New Shillong; the desk sets the pickup point with you.' });
  faqs.push({ q: `When is the best time for the ${name}?`, a: `${tour.bestSeason}. ${ABROAD[tour.location] ? 'Mountain weather' : 'Weather in the Northeast'} changes fast, so the desk checks road and weather conditions before you travel.` });
  const permit = PERMITS[tour.location];
  if (permit) faqs.push({ q: `Do I need a permit for the ${name}?`, a: permit });
  if (!/fixed group departures/i.test(tour.groupSize ?? '')) faqs.push({ q: 'Is it a private trip, and can I change the plan?', a: 'Yes. XTSY plans tours for you and your own travel companions on your dates, and the route, pace and hotels can be adjusted. Ask the desk on WhatsApp.' });
  return faqs;
}

/** The calculator plan behind a tour, if it has one. */
export const planOf = (tour: Pick<TourPackage, 'plan'>): TripPlan | undefined =>
  !tour.plan ? undefined : tour.plan.startsWith('south-') ? southTripById(Number(tour.plan.slice(6))) : TRIPS[tour.plan as TripId];

/** Couple trips have one price; the cab still comes off if the couple would rather drive (owner, 2 Jan 2027). */
const coupleTransport = (tour: TourPackage) => {
  const south = tour.location === 'Kerala';
  return { q: 'Can I drive myself instead of taking the private cab?', a: `Yes. The price includes a private cab at ${rupees(south ? SOUTH_RATES.cabPerDay : RATES.cabPerDay)} a day. If you would rather drive, tell the desk and the cab fare comes off your quote.${south ? '' : ` XTSY Rentals has self-drive cars from ${rupees(CAR_FROM)} a day, subject to availability and a valid licence.`}` };
};

/** The questions on a tour page and in its structured data. */
export function faqsFor(tour: TourPackage, pickupDrop?: string): { q: string; a: string }[] {
  const plan = planOf(tour);
  const own = tour.faqs ?? tourFaqs(tour, pickupDrop);
  return [...own, ...(plan ? priceFaqs(plan) : tour.suitePrice ? [coupleTransport(tour)] : [])];
}
