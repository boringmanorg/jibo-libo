/**
 * Answer-first FAQs for tour pages that have none of their own (Search Console review, 10 Dec 2026:
 * several tour pages were crawled but not indexed, with only four generic questions). Every answer is
 * built from the tour's own data or from sitewide facts; nothing here is specific to a tour it can't see.
 */
import type { TourPackage } from './travelData';

const PERMITS: Record<string, string> = {
  'Arunachal Pradesh': 'Yes. Indian nationals need an Arunachal Inner Line Permit (ILP); foreign nationals need a Protected Area Permit. The XTSY desk helps with the paperwork once you book.',
  Nagaland: 'Indian nationals need a Nagaland Inner Line Permit, issued online. Foreign nationals register on arrival. The XTSY desk helps with the paperwork once you book.',
  Mizoram: 'Indian nationals need a Mizoram Inner Line Permit. The XTSY desk helps with the paperwork once you book.',
  Meghalaya: 'No Inner Line Permit is needed for Meghalaya. Carry a government photo ID; foreign nationals should carry their passport and visa.',
  Assam: 'No Inner Line Permit is needed for Assam. Carry a government photo ID; foreign nationals should carry their passport and visa.',
  Tripura: 'No Inner Line Permit is needed for Tripura. Carry a government photo ID.',
};

export function tourFaqs(tour: TourPackage, pickupDrop?: string): { q: string; a: string }[] {
  const name = tour.title;
  const faqs: { q: string; a: string }[] = [];
  const perPerson = /\d/.test(tour.price) ? `${tour.price} per person` : 'quoted on request';
  faqs.push({ q: `How much does the ${name} cost?`, a: `${perPerson[0].toUpperCase()}${perPerson.slice(1)}${tour.groupSize ? ` (${tour.groupSize})` : ''}, for ${tour.duration.toLowerCase()}. The desk confirms the final quote for your dates on WhatsApp before you pay.` });
  faqs.push({ q: `What is included in the ${name}?`, a: tour.inclusions?.length ? `${tour.inclusions.slice(0, 4).join('; ')}.` : 'Hotel nights on twin sharing (XTSY Travellers Hostel for nights in New Shillong), daily breakfast, a vehicle with driver for the itinerary, and support from the XTSY desk. Lunch, dinner, entry tickets and permits are extra unless listed.' });
  faqs.push({ q: `Where does the ${name} start?`, a: pickupDrop ? `Pickup and drop are at ${pickupDrop}.` : 'Most XTSY tours start and end in Guwahati (airport or railway station) or at XTSY Travellers Hostel in New Shillong; the desk sets the pickup point with you.' });
  faqs.push({ q: `When is the best time for the ${name}?`, a: `${tour.bestSeason}. Weather in the Northeast changes fast, so the desk checks road and weather conditions before you travel.` });
  const permit = PERMITS[tour.location];
  if (permit) faqs.push({ q: `Do I need a permit for the ${name}?`, a: permit });
  if (!/fixed group departures/i.test(tour.groupSize ?? '')) faqs.push({ q: 'Is it a private trip, and can I change the plan?', a: 'Yes. XTSY plans tours for you and your own travel companions on your dates, and the route, pace and hotels can be adjusted. Ask the desk on WhatsApp.' });
  return faqs;
}
