/**
 * Northeast India permit and road-route guides (owner, 23 Dec 2026). Sikkim is left out (owner rule).
 *
 * Checked 23 Dec 2026, at least two sources each:
 *  - ILP states; Arunachal ₹300 up to 3 days, ₹500 for 4–14 days; Nagaland ₹200 for 30 days; Manipur
 *    ₹100 for 30 days: Curly Tales (27 Sep 2026), Frontier News (Sep 2026), The Palanquin (Oct 2026).
 *    Mizoram up to 15 days: Curly Tales, The Palanquin; its fee had one source, so no figure is given.
 *  - PAP: Ministry of Home Affairs annexure (two or more travellers, recognised agency, Arunachal);
 *    reimposed for Manipur, Mizoram, Nagaland 17 Dec 2024; Nagaland waiver 26 Nov – 15 Dec.
 *  - Meghalaya entry registration planned, not in force mid-Nov 2026: Shillong Times (15 Jul 2026), Breeziah.
 *  - Registered guide for treks, East Khasi Hills: Virthli and KRC Times (1 Jul 2025).
 *  - Highway plan (announced, not built): India TV, Infra News (Sep–Oct 2026).
 * Distances and hours match the planning estimates in src/lib/travel/routing.ts.
 */
import type { SEOPageData } from './seoPages';

type Page = Omit<SEOPageData, 'category' | 'schemaType'> & { quickAnswer: string };
const g = (slug: string) => `/guides/${slug}`;
const wa = (t: string) => `https://wa.me/918837317070?text=${encodeURIComponent(t)}`;
const src = (t: string) => ({ heading: 'Sources', content: `${t} Checked 23 December 2026.`, listItems: [] as string[] });
const PERMITS = 'northeast-india-permits-ilp-pap';
const ROUTES = 'northeast-india-road-trip-routes';

const permits: Page = {
  slug: PERMITS,
  title: 'Northeast India Permits 2026: ILP and PAP by State',
  metaDescription: 'Northeast India permits by state: who needs an ILP or PAP, 2026 fees and validity for Arunachal, Nagaland, Mizoram and Manipur, and where to apply.',
  h1: 'Northeast India Permits: ILP and PAP by State',
  intro: 'Three northeastern states let you travel without a permit, and four do not. Which paper you need depends on your passport: an Inner Line Permit (ILP) is for Indian citizens from outside the state, and a Protected Area Permit (PAP) is for foreign nationals. This guide covers Assam, Meghalaya, Tripura, Arunachal Pradesh, Nagaland, Mizoram and Manipur.',
  quickAnswer: 'Indians need an Inner Line Permit for Arunachal Pradesh, Nagaland, Mizoram and Manipur, applied for online. Foreign nationals need a Protected Area Permit for the same four states. Assam, Meghalaya and Tripura need neither.',
  keyFacts: [
    { k: 'No permit', v: 'Assam, Meghalaya, Tripura' },
    { k: 'Arunachal ILP', v: '₹300 up to 3 days; ₹500 for 4–14 days' },
    { k: 'Nagaland ILP', v: '₹200 for 30 days' },
    { k: 'Manipur ILP', v: '₹100 for up to 30 days' },
    { k: 'Mizoram ILP', v: 'Up to 15 days; fee shown on the portal' },
    { k: 'Foreign nationals', v: 'PAP for all four ILP states' },
  ],
  sections: [
    { heading: 'Indian citizens: the ILP', content: 'Apply online before you travel and carry a printout and the same photo ID you applied with. Fees are for tourists and can change, and portals may add a payment charge.', listItems: [
      'Arunachal Pradesh: ₹300 for up to 3 days, ₹500 for 4 to 14 days; eilp.arunachal.gov.in',
      'Nagaland: ₹200, valid 30 days, and it covers Dimapur too; ilp.nagaland.gov.in',
      'Mizoram: temporary permit for up to 15 days; ilp.mizoram.gov.in',
      'Manipur: temporary permit ₹100, valid up to 30 days; the state’s online ILP portal',
    ] },
    { heading: 'Foreign nationals: the PAP', content: 'A PAP is needed for the whole of Arunachal Pradesh, Nagaland, Mizoram and Manipur. The last three were exempt for years until the Home Ministry brought the rule back in December 2024, so older guides are wrong on this.', listItems: [
      'Arunachal: issued to groups of two or more, sponsored by a recognised travel agency, with a fixed itinerary',
      'Nagaland: waived from 26 November to 15 December, around the Hornbill Festival',
      'An Indian e-Visa does not replace the PAP',
      'Citizens of some countries need prior approval from the Home Ministry; ask before booking',
    ] },
    { heading: 'Meghalaya, Assam and Tripura', content: 'No ILP and no PAP. Carry original photo ID, because your stay registers you. In July 2026 Meghalaya announced a compulsory visitor registration at entry points, starting at Umling on the Guwahati–Shillong road; reports in mid-November 2026 said it was not yet in force.', listItems: [], links: [{ to: g('meghalaya-permit-for-tourists'), label: 'Meghalaya rules in detail' }] },
    { heading: 'A rule people miss: trekking guides', content: 'Since July 2025, a registered guide is compulsory for treks in East Khasi Hills district, Meghalaya. That includes the walk to the double-decker root bridge at Nongriat.', listItems: [], links: [{ to: g('living-root-bridges-meghalaya'), label: 'Living root bridges guide' }] },
    { heading: 'How to plan around permits', content: 'If you have a week and no time for paperwork, stay with Meghalaya and Assam. With two weeks, add one permit state and apply at least a week ahead. Match the permit dates to your real entry date, and leave spare days for hill roads.', listItems: [], links: [{ to: g('northeast-india-itinerary-10-days'), label: '10 days without permits' }, { to: g(ROUTES), label: 'Road routes and drive times' }] },
    { heading: 'Safety', content: 'Check your government’s travel advice for Manipur before applying: in late 2026 the US advised against travel there and the UK against all but essential travel.', listItems: [], links: [{ to: g('is-northeast-india-safe-for-tourists'), label: 'Is Northeast India safe?' }] },
    src('State ILP portals; Ministry of Home Affairs (protected and restricted areas); Curly Tales, September 2026, and The Palanquin, October 2026 (fees); Morung Express, 18 December 2024 (PAP); Northeast Now, 17 November 2026 (Nagaland waiver); The Shillong Times, 15 July 2026 (Umling); KRC Times, 1 July 2025 (guides).'),
  ],
  faqs: [
    { question: 'Which Northeast states need an ILP?', answer: 'Arunachal Pradesh, Nagaland, Mizoram and Manipur. Assam, Meghalaya and Tripura do not.' },
    { question: 'How much is the Arunachal Pradesh ILP for tourists?', answer: '₹300 for up to 3 days and ₹500 for 4 to 14 days, as published in September and October 2026. Check the portal before you pay.' },
    { question: 'Do foreigners need a permit for Meghalaya?', answer: 'No ILP or PAP. You need a passport and a valid Indian visa, and your stay registers you.' },
    { question: 'Do foreigners need a PAP for Nagaland in 2026?', answer: 'Yes, since December 2024, except from 26 November to 15 December, when the requirement is waived.' },
    { question: 'Can a solo foreign traveller visit Arunachal Pradesh?', answer: 'The Home Ministry’s rule is for groups of two or more, through a recognised travel agency. Ask an agency before planning a solo trip.' },
    { question: 'Is an ILP needed for Dimapur?', answer: 'Yes. The Nagaland ILP covers the whole state, including Dimapur.' },
  ],
  keywords: ['northeast india permits', 'inner line permit northeast india', 'ilp states in india', 'protected area permit india', 'arunachal pradesh ilp fee', 'nagaland ilp fee', 'mizoram ilp', 'northeast india permit for foreigners', 'ilp pap northeast'],
  relatedSlugs: ['meghalaya-permit-for-tourists', ROUTES, 'northeast-india-itinerary-10-days', 'northeast-india-itinerary-2-weeks', 'best-time-to-visit-northeast-india'],
  ctaText: 'Ask about permits', ctaLink: wa('Hi XTSY, which permits do I need? States: … Dates: … Nationality: …'),
};

const routes: Page = {
  slug: ROUTES,
  title: 'Northeast India Road Trip Routes: Distances and Times',
  metaDescription: 'Northeast India road trip routes from Guwahati and Shillong: distances, realistic drive times, permits and seasons for Meghalaya, Tawang, Kohima and more.',
  h1: 'Northeast India Road Trip Routes',
  intro: 'Distances in the Northeast look short on a map and take far longer on the road. Nearly every trip starts in Guwahati, which has the region’s busiest airport and railway station. These are the main routes from there and from Shillong, with driving times you can plan around.',
  quickAnswer: 'From Guwahati, allow 3 to 4 hours to Shillong (100 km), 4.5 hours to Kaziranga (195 km), 6.5 hours to Dimapur (280 km) and two days to Tawang. On hill roads plan for 25 to 35 km an hour, start early, and do not drive after dark.',
  keyFacts: [
    { k: 'Guwahati to Shillong', v: 'About 100 km, 3 to 4 hours' },
    { k: 'Shillong to Cherrapunji', v: 'About 55 km, 1¾ hours' },
    { k: 'Shillong to Dawki', v: 'About 80 km, 2¾ hours' },
    { k: 'Guwahati to Kaziranga', v: 'About 195 km, 4½ hours' },
    { k: 'Guwahati to Tawang', v: 'About 515 km, 2 days' },
    { k: 'Dimapur to Kohima', v: 'About 75 km, 2½ hours' },
  ],
  sections: [
    { heading: 'Route 1: Meghalaya loop, 5 to 7 days', content: 'The easiest first trip, with no permits. Apart from the drive up from Guwahati, every leg is under three hours.', listItems: [
      'Guwahati to Shillong: about 100 km, 3 to 4 hours, past Umiam Lake',
      'Shillong to Cherrapunji (Sohra): about 55 km, 1¾ hours',
      'Shillong to Dawki: about 80 km, 2¾ hours; Mawlynnong is on the way',
      'Dawki to Jowai: about 60 km, 2 hours, for Krang Suri Falls',
      'New Shillong to Jowai: about 60 km, 1½ hours',
    ], links: [{ to: g('meghalaya-itinerary'), label: 'Meghalaya itinerary' }] },
    { heading: 'Route 2: Kaziranga and Majuli, 3 to 5 days', content: 'Flat, fast roads on the Assam plains and no permits. Kaziranga’s main ranges usually open from November to April.', listItems: [
      'Guwahati to Kaziranga: about 195 km, 4½ hours',
      'Kaziranga to Jorhat: about 95 km, 2 hours',
      'Jorhat to Majuli: a short drive and a ferry, about 1½ hours',
    ] },
    { heading: 'Route 3: Tawang, 6 to 8 days', content: 'High mountain driving. Break the journey at Dirang or Bomdila to get used to the altitude. The Sela tunnel opened in March 2024, which helps in winter, but snow and landslides can still close the road.', listItems: [
      'Guwahati to Tezpur: about 180 km, 4 hours',
      'Tezpur to Bhalukpong: about 60 km, 1½ hours; permits are checked here',
      'Bhalukpong to Dirang: about 140 km, 4½ hours',
      'Dirang to Tawang: about 135 km, 4½ hours',
    ], links: [{ to: g(PERMITS), label: 'Arunachal permit' }] },
    { heading: 'Route 4: Nagaland, 4 to 6 days', content: 'Dimapur has the state’s airport and railway station, so many travellers skip the long drive. Hornbill Festival is from 1 to 10 December; book far ahead.', listItems: [
      'Guwahati to Dimapur: about 280 km, 6½ hours',
      'Kaziranga to Dimapur: about 160 km, 3½ hours',
      'Dimapur to Kohima: about 75 km, 2½ hours',
    ] },
    { heading: 'Route 5: south to Silchar, Aizawl and Agartala', content: 'For experienced drivers with time. The road south from Jowai carries heavy trucks and suffers in the monsoon; flying from Guwahati is usually quicker.', listItems: [
      'Jowai to Silchar: about 155 km, 5 hours',
      'Silchar to Aizawl: about 180 km, 6 hours; Mizoram ILP needed',
      'Silchar to Agartala: about 260 km, 8 hours',
    ] },
    { heading: 'New highways: not yet', content: 'In September 2026 the government announced a 630 km Siliguri–Guwahati–Shillong corridor, including a shorter Guwahati–Shillong road and a new Shillong–Silchar highway. It is a plan, not an open road, so use today’s times.', listItems: [] },
    { heading: 'Cars, bikes and drivers', content: 'In Meghalaya, private vehicles cannot be rented out to tourists; use a licensed operator, and carry the vehicle papers and permission letter. A local driver is the better choice for your first hill trip and in the monsoon. The XTSY desk arranges cars with drivers, and rentals through licensed partner agencies.', listItems: [], links: [{ to: '/tours/xtsy-rentals', label: 'XTSY Rentals' }, { to: '/tours', label: 'Tours with transport' }] },
    { heading: 'Driving safely', content: 'June to September brings landslides, fog and flooding. Check road and weather warnings each morning.', listItems: [
      'Leave by 7 AM and finish before dark; it is dark by about 5 PM in winter',
      'Fill up in the last big town, and carry cash',
      'Keep one spare day in any trip that includes Arunachal or Nagaland',
      'Download offline maps; signal drops in the hills',
    ] },
    src('Distances and times are XTSY planning estimates for normal conditions, not live traffic. Highway plan: India TV, 29 September 2026, and Infra News, October 2026. Vehicle rental rule: Northeast Now, 16 June 2025, and The Northeast Post, 25 May 2026.'),
  ],
  faqs: [
    { question: 'What is the best road trip in Northeast India for beginners?', answer: 'The Meghalaya loop from Guwahati: Shillong, Cherrapunji, Dawki and Jowai. The legs are short, the main roads are good, and no permit is needed.' },
    { question: 'How long does it take to drive from Guwahati to Tawang?', answer: 'Two days, about 515 km. Spend a night at Dirang or Bomdila to acclimatise.' },
    { question: 'Can I drive from Shillong to Kaziranga in a day?', answer: 'Yes. Allow a full day, about 300 km, because the usual route goes back down towards Guwahati first.' },
    { question: 'Is it safe to drive at night in the Northeast?', answer: 'Avoid it on hill roads. Fog, trucks and landslides are harder to see, and help is far away.' },
    { question: 'Which routes need permits?', answer: 'Any route into Arunachal Pradesh, Nagaland, Mizoram or Manipur. Meghalaya, Assam and Tripura do not.' },
  ],
  keywords: ['northeast india road trip', 'northeast india road trip routes', 'guwahati to tawang distance', 'northeast road trip itinerary', 'seven sisters road trip', 'guwahati to kaziranga distance', 'dimapur to kohima distance', 'northeast india by road'],
  relatedSlugs: [PERMITS, 'meghalaya-itinerary', 'northeast-india-itinerary-2-weeks', 'guwahati-to-shillong', 'best-time-to-visit-northeast-india'],
  ctaText: 'Plan a road trip', ctaLink: wa('Hi XTSY, please help me plan a Northeast road trip. Route: … Dates: … People: …'),
};

export const NORTHEAST_PLANNING_PAGES: SEOPageData[] = [permits, routes].map((p) => ({ ...p, category: 'travel-guides', schemaType: 'TravelGuide' }) as SEOPageData);
export const NORTHEAST_PLANNING_SLUGS = NORTHEAST_PLANNING_PAGES.map((p) => p.slug);
