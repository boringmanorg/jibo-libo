/**
 * Shillong hostels compared: XTSY Travellers Hostel and Zostel Shillong, side by side.
 * Owner, 12 Dec 2026: "compete with zostel shillong", answering "Yes, factual comparison". This
 * replaces the 4–5 Dec rule for this one page only; no other page names another hostel.
 * Facts about Zostel come only from public pages (checked 12 Dec 2026) and are sourced on the page;
 * nothing negative is said about either hostel beyond published policies. Different rating
 * scales stay on their own scales.
 */
import type { SEOPageData } from './seoPages';
import { GOOGLE_RATING, PROPERTY_CHECK_IN, PROPERTY_CHECK_OUT } from './brandFacts';
import { publicRate } from './publicRates';
import { SATURDAY_GROUP_TOUR } from './saturdayGroupTour';
import { DINE_IN_DISCOUNT, ID_DINE_IN_DISCOUNT } from './tabBistroOffer';
import { BOOKING_URL } from './booking';

export const HOSTEL_COMPARISON_SLUG = 'hostels-in-shillong-compared';
const CHECKED = '12 Dec 2026';
const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`;
const t12 = (hhmm: string) => { const h = Number(hhmm.slice(0, 2)); return `${h % 12 || 12} ${h < 12 ? 'AM' : 'PM'}`; };

const ROWS: [string, string, string][] = [
  ['Location', 'New Shillong Township, in pine forest near NEIGRIHMS, NEIAH and IIM Shillong; 12 km from Police Bazar', 'Pine Villa, Golf Club Lumshyiap, near Golf Links; about 2–3 km from the city centre'],
  ['Dorms', `6- and 8-bed mixed dorms and a 4-bed women-only dorm; 8-bed dorm from ${inr(publicRate('8-bed-mixed-dorm'))} a night`, '2- to 8-bed dorms, including a women-only dorm'],
  ['Private rooms', `King and triple rooms with mountain views (king from ${inr(publicRate('king-double-room'))}), and Experience by XTSY, a glass suite`, 'Private rooms'],
  ['Groups', 'Group stays for 4 to 20 or more; whole dorms can be booked', 'Up to 6 per group, per its house rules'],
  ['Pets', 'Cats and birds welcome; dogs depending on breed and size', 'No pets'],
  ['Age', 'Main guest 18+; children in private rooms only, free under 5', '18+ only'],
  ['Bonfire', 'A bonfire every night for in-house guests', 'Available as a paid extra'],
  ['Food on site', `TAB Bistro: ${DINE_IN_DISCOUNT}% off dine-in, ${ID_DINE_IN_DISCOUNT}% with a student or staff ID from a nearby institution`, 'In-house café'],
  ['Breakfast and laundry', 'Breakfast at TAB Bistro; ask the desk about laundry', 'Paid extras'],
  ['Check-in / check-out', `${t12(PROPERTY_CHECK_IN)} / ${t12(PROPERTY_CHECK_OUT)}`, '1 PM / 10 AM'],
  ['Ratings', `${GOOGLE_RATING.value}/5 on Google from ${GOOGLE_RATING.count} reviews`, '8.2/10 on Hostelz (201 reviews); 8.7/10 on Hostelworld (25 reviews)'],
  ['Group trips', `Meghalaya & Guwahati Saturday group tour: ${SATURDAY_GROUP_TOUR.duration}, ${inr(SATURDAY_GROUP_TOUR.pricePerPerson)} per person, ${SATURDAY_GROUP_TOUR.schedule}`, 'Zo Trips Meghalaya, from ₹19,999 per person'],
];

const page: Omit<SEOPageData, 'category' | 'schemaType'> & { quickAnswer: string } = {
  slug: HOSTEL_COMPARISON_SLUG,
  title: 'Hostels in Shillong Compared: XTSY and Zostel Side by Side',
  metaDescription: 'XTSY Travellers Hostel and Zostel Shillong side by side: location, dorms, groups, pets, bonfire, food, check-in times, ratings and group trips.',
  h1: 'Hostels in Shillong Compared: XTSY and Zostel',
  intro: `Two backpacker hostels in Shillong, 7.4 km apart by road. Zostel Shillong is near Golf Links, a short ride from Police Bazar; XTSY Travellers Hostel is in New Shillong Township, in pine forest 12 km from Police Bazar. This page sets out the published facts for each, checked ${CHECKED}, so you can pick the one that suits your trip.`,
  quickAnswer: `Pick Zostel Shillong to stay close to Golf Links and the city centre. Pick XTSY Travellers Hostel for groups larger than 6, for travelling with a cat or dog, for a bonfire every night, or for a quieter stay near NEIGRIHMS and IIM Shillong with TAB Bistro on site.`,
  sections: [
    { heading: 'At a glance', content: 'Each line gives XTSY first, then Zostel:', listItems: ROWS.map(([k, x, z]) => `${k}: XTSY: ${x}. Zostel: ${z}.`) },
    { heading: 'Choose XTSY Travellers Hostel if', content: '', listItems: [
      'You are a group of more than 6, or want to book a whole dorm',
      'You are travelling with a cat, a bird or (depending on breed and size) a dog',
      'You want a bonfire every night and a restaurant on site',
      'You are visiting NEIGRIHMS, NEIAH, IIM Shillong or the New Assembly area',
      `You want a short group trip: the Saturday tour is ${inr(SATURDAY_GROUP_TOUR.pricePerPerson)} per person for ${SATURDAY_GROUP_TOUR.duration}`,
    ] },
    { heading: 'Choose Zostel Shillong if', content: '', listItems: [
      'You want to be close to Golf Links and a short ride from Police Bazar',
      'You prefer a 2- or 4-bed dorm',
      'You already travel with Zostel elsewhere in India',
    ] },
    { heading: 'Getting between them', content: 'The two hostels are 7.4 km apart by road, about 20–30 minutes by taxi depending on traffic. Police Bazar is about 12 km from XTSY.', listItems: [] },
    { heading: 'Sources', content: `XTSY: its own booking site and policies; Google rating as shown on its listing. Zostel Shillong: zostel.com property page and house rules; ratings from Hostelz and Hostelworld; Zo Trips prices from zostel.com. All checked ${CHECKED}; policies and prices can change, so confirm with each hostel before booking.`, listItems: [] },
  ],
  faqs: [
    { question: 'Which is better, Zostel Shillong or XTSY?', answer: 'It depends on the trip. Zostel is closer to Golf Links and the city centre; XTSY takes groups larger than 6 and pets, has a bonfire every night and TAB Bistro on site, and is quieter, in New Shillong Township.' },
    { question: 'How far is Zostel Shillong from XTSY Travellers Hostel?', answer: '7.4 km by road, about 20–30 minutes by taxi.' },
    { question: 'Does Zostel Shillong allow pets?', answer: 'No, its house rules say no pets. XTSY Travellers Hostel welcomes cats and birds, and dogs depending on breed and size.' },
    { question: 'Can a group of more than 6 stay at Zostel Shillong?', answer: 'Its house rules allow up to 6 per group. XTSY takes group stays of 4 to 20 or more, including whole dorms.' },
    { question: 'Which Shillong hostel has a bonfire?', answer: 'XTSY has a bonfire every night for in-house guests; at Zostel Shillong a bonfire is a paid extra.' },
  ],
  keywords: ['zostel shillong', 'zostel shillong vs xtsy', 'hostels in shillong', 'best hostel in shillong', 'backpacker hostel shillong', 'shillong hostel comparison'],
  relatedSlugs: ['hostel-near-zostel-shillong', 'group-stay-shillong', 'solo-travel-hostel-shillong', 'best-solo-trips-in-india'],
  ctaText: 'Check availability at XTSY', ctaLink: BOOKING_URL,
};

export const HOSTEL_COMPARISON_PAGES: SEOPageData[] = [{ ...page, category: 'hostels', schemaType: 'TravelGuide' } as SEOPageData];
