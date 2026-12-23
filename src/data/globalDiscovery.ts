/**
 * Global discovery pages (owner, 22 Dec 2026): searches travellers make worldwide, answered with
 * Meghalaya and Northeast India first. Sikkim is left out (excluded from search engines, 10 Dec 2026);
 * Manipur is left out of itineraries while the US advises "do not travel" and the UK "all but
 * essential travel" there.
 *
 * Facts checked 21–22 Dec 2026, sourced on each page:
 *  - Travel + Leisure: India is Destination of the Year 2027 (12 Nov 2026; Euronews report).
 *  - Skyscanner Travel Trends 2027 (PTI, 8 Oct 2026): Rupsi, Assam +502%; Pokhara +166%.
 *  - Permits: ILP for Indians in Arunachal Pradesh, Nagaland, Mizoram and Manipur; PAP for foreigners
 *    in those four (reimposed in Manipur, Mizoram and Nagaland, Dec 2024); Nagaland waives PAP for
 *    foreigners 26 Nov – 15 Dec every year (Hornbill Festival).
 *  - Advisories: US State Dept (16 Jun 2025): Manipur Level 4, Northeastern states Level 3, "no recent
 *    reports of violence" in Assam, Nagaland, Arunachal Pradesh, Mizoram, Tripura. UK FCDO (7 Oct 2026):
 *    all but essential travel to Manipur; no advice against the other Northeast states.
 *  - Air: CREA's monthly snapshot of CPCB data ranked Shillong India's cleanest city for August 2025
 *    (average PM2.5 3 µg/m³); IQAir/CPCB rankings on 25 Nov 2025 had Shillong 5th (AQI 17).
 *  - Nepal: Indians need no visa (passport, voter ID and some other IDs; not Aadhaar); land offices
 *    issuing tourist visas: Kakarvitta, Birgunj, Belahiya, Jamunaha, Mohana, Gaddachauki (+ Kodari, China).
 */
import type { SEOPageData } from './seoPages';
import { DESTINATIONS, MONTHS, SEASON_OF_MONTH, XTSY_REGIONS, type Destination } from './indiaDiscoveryCatalogue';
import { SATURDAY_GROUP_TOUR } from './saturdayGroupTour';
import { GOOGLE_RATING } from './brandFacts';

type Page = Omit<SEOPageData, 'category' | 'schemaType'> & { quickAnswer: string };

const CHECKED = '22 Dec 2026';
const WA = 'https://wa.me/918837317070?text=Hi%2C%20I%27d%20like%20help%20planning%20a%20Northeast%20India%20trip';
const g = (slug: string) => `/guides/${slug}`;
const HUB = 'where-to-travel-in-india-right-now';

const PERMITS_INDIANS = 'Indian citizens need an Inner Line Permit (ILP) for Arunachal Pradesh, Nagaland, Mizoram and Manipur, applied for online. Assam, Meghalaya and Tripura need no permit.';
const PERMITS_FOREIGNERS = 'Foreign nationals need a Protected Area Permit (PAP) for Arunachal Pradesh, Nagaland, Mizoram and Manipur (reimposed for the last three in December 2024), usually arranged through a registered tour operator. Nagaland waives the PAP every year from 26 November to 15 December for the Hornbill Festival. Assam, Meghalaya and Tripura need no permit.';
const SRC_PERMITS = 'Permits: state ILP portals (e.g. ilp.nagaland.gov.in); Business Today, 17 Oct 2026 (ILP states); Morung Express, 18 Dec 2024 (PAP reimposed); Northeast Now, 17 Nov 2026 (Nagaland PAP waiver).';
const SRC_ADVISORY = 'Advisories: US State Department India Travel Advisory (16 Jun 2025); UK FCDO India travel advice (updated 7 Oct 2026).';
const PLAN = {
  heading: 'Plan it with XTSY',
  content: `XTSY Travellers Hostel in New Shillong Township is a base for Meghalaya (${GOOGLE_RATING.value}★ from ${GOOGLE_RATING.count} Google reviews), and the XTSY desk plans Northeast India trips with transport and hotels from its network. Message the desk with your dates.`,
  listItems: [
    `Meghalaya & Guwahati Saturday group tour: ${SATURDAY_GROUP_TOUR.duration}, ₹${SATURDAY_GROUP_TOUR.pricePerPerson.toLocaleString('en-IN')} per person, ${SATURDAY_GROUP_TOUR.schedule} (minimum ${SATURDAY_GROUP_TOUR.minGroup} guests)`,
    'Multi-day Northeast tours with a car and driver, hotels included',
    'Car and bike rentals from Guwahati through licensed partner agencies',
  ],
  links: [{ to: '/stays/best-hostel-in-shillong', label: 'Stay at XTSY in Shillong' }, { to: '/tours', label: 'XTSY tours' }],
};
const src = (text: string) => ({ heading: 'Sources', content: `${text} Checked ${CHECKED}.`, listItems: [] as string[] });

const neAndRegions = (d: Destination) => XTSY_REGIONS.has(d.region);
const inMonth = (m: number) => DESTINATIONS.filter((d) => d.months.includes(m) && !d.avoid?.months.includes(m));

// ── 1. Where to go in India in 2027 ─────────────────────────────────────────────────────────────
const where2027: Page = {
  slug: 'where-to-go-in-india-2027',
  title: 'Where to Go in India in 2027: Destination of the Year Picks',
  metaDescription: 'Travel + Leisure named India its Destination of the Year 2027. Where to go: their picks, the trending places of 2027, and Meghalaya and the Northeast.',
  h1: 'Where to Go in India in 2027',
  intro: 'Travel + Leisure named India its Destination of the Year for 2027, an editors’ pick made every year since 2014. Their picks lean on the classics; the places Indian travellers are searching most for 2027 lean east. Here is both, with Meghalaya and the Northeast as the part most visitors still miss.',
  quickAnswer: 'For 2027, go to Udaipur, Delhi and Agra, Madhya Pradesh’s tiger reserves, Lakshadweep and Chettinad (Travel + Leisure’s picks), and to the Northeast: Meghalaya’s living root bridges and clear rivers, Kaziranga, and Rupsi in Assam, the fastest-rising Indian destination in Skyscanner’s 2027 trends.',
  sections: [
    { heading: 'Travel + Leisure’s 2027 picks', content: 'Named in the Destination of the Year announcement (12 November 2026):', listItems: ['Udaipur: lakes, the City Palace and the Taj Lake Palace', 'Delhi, with Qutb Minar and Humayun’s Tomb, and the Taj Mahal in Agra', 'Madhya Pradesh: India’s largest tiger population, and temples', 'Lakshadweep: coral islands with limited permits each year', 'Chettinad, Tamil Nadu: mansions and its own cuisine'] },
    { heading: 'Trending for 2027', content: 'Skyscanner’s 2027 Travel Trends (October 2026) measured the largest rises in Indian travellers’ interest:', listItems: ['Rupsi, Assam: up 502%, second worldwide; it has its own airport in western Assam', 'Malvan, Maharashtra: up 258%, Konkan beaches and Sindhudurg fort', 'Pokhara, Nepal: up 166%, lakes and the Annapurna views; an easy add-on from India by road or air'], links: [{ to: g('pokhara-travel-guide'), label: 'Pokhara travel guide' }, { to: g('india-to-nepal-by-road'), label: 'India to Nepal by road' }] },
    { heading: 'Why the Northeast in 2027', content: 'Eight states between Bhutan, Myanmar and Bangladesh, and the part of India first-time visitors see least. In Meghalaya alone you get living root bridges, the clear Umngot River at Dawki, some of the wettest places on earth, and in Shillong some of the cleanest city air in India.', listItems: ['Meghalaya: Shillong, Cherrapunji (Sohra), Dawki, Mawlynnong; no permit needed', 'Assam: Kaziranga’s one-horned rhinos, Majuli river island, tea estates', 'Arunachal Pradesh: Tawang monastery and Sela Pass, Ziro valley (permit needed)', 'Nagaland: the Hornbill Festival every 1–10 December, Dzükou valley treks'], links: [{ to: g('northeast-india-travel-guide-for-first-timers'), label: 'Northeast India for first-timers' }, { to: g('northeast-india-itinerary-10-days'), label: '10-day Northeast itinerary' }] },
    { heading: 'When to go in 2027', content: 'October to April suits most of India and the Northeast; the high Himalaya is best June to September. Each month has its own list:', listItems: [], links: [{ to: g(HUB), label: 'Where to travel in India right now' }, { to: g('best-time-to-visit-india'), label: 'Best time to visit India' }, { to: g('long-weekends-2027-india-trips'), label: 'Long weekends 2027' }] },
    PLAN,
    src('Travel + Leisure Destination of the Year 2027, as reported by Euronews (12 Nov 2026); Skyscanner Travel Trends 2027, as reported by PTI/The Tribune (8 Oct 2026); CREA monthly air-quality snapshot of CPCB data (August 2025).'),
  ],
  faqs: [
    { question: 'Why is India the destination of the year for 2027?', answer: 'Travel + Leisure named India its Destination of the Year 2027 on 12 November 2026, an editors’ pick made every year since 2014. Their picks include Udaipur, Delhi and Agra, Madhya Pradesh, Lakshadweep and Chettinad.' },
    { question: 'What are the trending places in India for 2027?', answer: 'In Skyscanner’s 2027 Travel Trends, Rupsi in Assam rose 502% in Indian travellers’ interest and Malvan in Maharashtra 258%; Pokhara in Nepal rose 166%.' },
    { question: 'Is the Northeast worth visiting in 2027?', answer: 'Yes, especially October to April. Meghalaya and Assam need no permits; Arunachal Pradesh and Nagaland need an ILP for Indians or a PAP for foreigners. Manipur is under US and UK travel warnings.' },
  ],
  keywords: ['where to go in india 2027', 'india destination of the year 2027', 'best places to visit in india 2027', 'india travel 2027', 'trending destinations india 2027'],
  relatedSlugs: [HUB, 'northeast-india-travel-guide-for-first-timers', 'offbeat-places-in-india-2027', 'india-itinerary-2-weeks'],
  ctaText: 'Plan a 2027 trip on WhatsApp', ctaLink: WA,
};

// ── 2–3. Northeast India itineraries ────────────────────────────────────────────────────────────
const neItin10: Page = {
  slug: 'northeast-india-itinerary-10-days',
  title: 'Northeast India Itinerary 10 Days: Meghalaya to Majuli',
  metaDescription: 'Northeast India itinerary, 10 days from Guwahati: Shillong, Cherrapunji, the root bridges, Dawki, Kaziranga and Majuli, with no permits needed.',
  h1: 'Northeast India Itinerary: 10 Days',
  intro: 'Ten days is enough for Meghalaya and Assam without rushing, and neither state needs a permit, so it works for Indian and foreign travellers alike. Start and end in Guwahati, which has the region’s main airport and railway station.',
  quickAnswer: 'Days 1–6 Meghalaya (Shillong, Cherrapunji and the double-decker root bridge, Dawki and Mawlynnong), days 7–8 Kaziranga for rhino safaris, day 9 Majuli river island, day 10 back to Guwahati or out from Jorhat. Best October to April.',
  sections: [
    { heading: 'Day by day', content: 'Road distances are from Guwahati by the usual routes (OSRM); hill roads are slow, so allow more time than the distance suggests.', listItems: [
      'Day 1: Guwahati to Shillong (about 100 km). Ward’s Lake and Police Bazaar in the evening',
      'Day 2: Shillong: Laitlum Canyons at sunrise, Elephant Falls, Shillong Peak (not on Wednesdays)',
      'Day 3: To Cherrapunji (Sohra): Nohkalikai Falls, Mawsmai Cave, Seven Sisters Falls',
      'Day 4: Trek down to Nongriat for the double-decker living root bridge and Rainbow Falls (thousands of steps each way; allow a full day)',
      'Day 5: Dawki and Shnongpdeng for the clear Umngot River, then Mawlynnong village; back to Shillong',
      'Day 6: Shillong at leisure, cafés and markets; or Mawphlang sacred forest',
      'Day 7: Shillong to Kaziranga (a long day by road via Guwahati). Evening by the park',
      'Day 8: Kaziranga: morning jeep safari in the Central range, afternoon in the Western range',
      'Day 9: To Majuli by road and ferry from Jorhat: satras (monasteries) and mask-making',
      'Day 10: Fly out of Jorhat, or drive back to Guwahati',
    ], links: [{ to: g('living-root-bridges-meghalaya'), label: 'Living root bridges' }, { to: '/destinations/meghalaya/dawki', label: 'Dawki' }] },
    { heading: 'Where to stay', content: 'Shillong for days 1–2 and 6, Cherrapunji for days 3–4 (or Nongriat village for the night after the trek), Shillong or Dawki for day 5, near Kaziranga for days 7–8, Majuli for day 9. XTSY Travellers Hostel in New Shillong Township is on the road out to Cherrapunji and Dawki.', listItems: [] },
    { heading: 'Permits and when to go', content: 'No permit is needed for Meghalaya or Assam. Go October to April: Kaziranga’s core ranges usually open from November to April and close for the monsoon. June to September brings the fullest waterfalls but also landslides and leeches on the trek.', listItems: [] },
    { heading: 'Make it two weeks', content: 'Add Arunachal Pradesh (Tawang and Sela Pass) or Nagaland (Kohima and Dzükou valley) for four more days.', listItems: [], links: [{ to: g('northeast-india-itinerary-2-weeks'), label: '2-week Northeast itinerary' }] },
    PLAN,
    src('Road distances: OSRM. Kaziranga seasons: Assam Forest Department notices. ' + SRC_PERMITS),
  ],
  faqs: [
    { question: 'Is 10 days enough for Northeast India?', answer: 'For Meghalaya and Assam, yes. Covering Arunachal Pradesh or Nagaland as well needs about two weeks, because the roads are long and slow.' },
    { question: 'Do I need a permit for this itinerary?', answer: 'No. Meghalaya and Assam need no permit for Indian or foreign travellers.' },
    { question: 'Where should a Northeast India trip start?', answer: 'Guwahati: it has the region’s busiest airport and railway station, and Shillong is about 100 km away by road.' },
  ],
  keywords: ['northeast india itinerary 10 days', 'north east india itinerary', '10 day northeast india trip', 'meghalaya assam itinerary', 'northeast india trip plan'],
  relatedSlugs: ['northeast-india-itinerary-2-weeks', '10-day-meghalaya-itinerary', 'best-time-to-visit-northeast-india', 'northeast-india-travel-guide-for-first-timers'],
  ctaText: 'Get this itinerary priced on WhatsApp', ctaLink: WA,
};

const neItin14: Page = {
  slug: 'northeast-india-itinerary-2-weeks',
  title: 'Northeast India Itinerary 2 Weeks: Meghalaya, Assam, Tawang',
  metaDescription: 'Northeast India itinerary for 2 weeks: Meghalaya, Kaziranga, Tawang and Sela Pass, and Majuli, with permits, road times and the best months.',
  h1: 'Northeast India Itinerary: 2 Weeks',
  intro: 'Two weeks lets you add Arunachal Pradesh, the high monasteries and passes on the Bhutan border, to Meghalaya and Assam. Arunachal needs a permit, so apply before you go. Nagaland is the alternative for the same four days.',
  quickAnswer: 'Days 1–5 Meghalaya (Shillong, Cherrapunji, the root bridges, Dawki), days 6–7 Kaziranga, days 8–12 Arunachal (Bhalukpong, Dirang, Tawang, Sela Pass), day 13 Tezpur, day 14 Guwahati. Indians need an ILP and foreigners a PAP for Arunachal.',
  sections: [
    { heading: 'Day by day', content: 'Start and end in Guwahati. Mountain roads in Arunachal are slow and can close in snow or landslides; keep a spare day.', listItems: [
      'Day 1: Guwahati to Shillong',
      'Day 2: Laitlum Canyons, Elephant Falls, Shillong Peak',
      'Day 3: Cherrapunji: Nohkalikai Falls, Mawsmai Cave',
      'Day 4: Nongriat trek to the double-decker root bridge',
      'Day 5: Dawki, Shnongpdeng and Mawlynnong',
      'Days 6–7: Kaziranga: two safaris',
      'Day 8: Kaziranga to Bhalukpong or Tezpur, the gateway to Arunachal',
      'Day 9: To Dirang, via Bomdila',
      'Day 10: Over Sela Pass to Tawang',
      'Day 11: Tawang monastery, and a day trip towards Bum La or Madhuri lake if your permit allows',
      'Day 12: Tawang back to Dirang',
      'Day 13: Down to Tezpur',
      'Day 14: Tezpur to Guwahati (about 160 km) and out',
    ] },
    { heading: 'The Nagaland option (days 8–12)', content: 'Swap Arunachal for Nagaland: Kohima and the Kisama heritage village, a two-day trek to Dzükou valley, and Khonoma, known as India’s first green village. Time it for the Hornbill Festival (1–10 December), when foreigners need no PAP.', listItems: [] },
    { heading: 'Permits', content: `${PERMITS_INDIANS} ${PERMITS_FOREIGNERS}`, listItems: [] },
    { heading: 'Best time', content: 'October to April. Sela Pass and Tawang can get snow from December to March; the road usually stays open, but hire a driver used to snow. Avoid June to September for Arunachal, when landslides close roads.', listItems: [], links: [{ to: g('best-time-to-visit-northeast-india'), label: 'Best time to visit Northeast India' }] },
    PLAN,
    src('Road distances: OSRM. ' + SRC_PERMITS),
  ],
  faqs: [
    { question: 'How many days are enough for Northeast India?', answer: 'Two weeks covers Meghalaya, Assam and either Arunachal Pradesh or Nagaland. Ten days covers Meghalaya and Assam.' },
    { question: 'Do I need a permit for Tawang?', answer: 'Yes. Indians need an Arunachal Pradesh ILP (apply online) and foreign nationals a Protected Area Permit, usually through a registered tour operator.' },
    { question: 'Can I include Sikkim or Manipur?', answer: 'This plan leaves both out: Sikkim is reached from Siliguri, not Guwahati, and Manipur is under US and UK travel warnings.' },
  ],
  keywords: ['northeast india itinerary 2 weeks', 'northeast india 14 days itinerary', 'two weeks in northeast india', 'meghalaya tawang itinerary', 'north east india trip 15 days'],
  relatedSlugs: ['northeast-india-itinerary-10-days', 'guwahati-to-tawang', 'is-northeast-india-safe-for-tourists', 'best-time-to-visit-northeast-india'],
  ctaText: 'Get this itinerary priced on WhatsApp', ctaLink: WA,
};

// ── 4. First-timer guide ────────────────────────────────────────────────────────────────────────
const firstTimers: Page = {
  slug: 'northeast-india-travel-guide-for-first-timers',
  title: 'Northeast India Travel Guide for First-Timers',
  metaDescription: 'Northeast India travel guide for first-timers: where to start, which states need permits, getting around, when to go, and a first route.',
  h1: 'Northeast India for First-Timers',
  intro: 'Northeast India is eight states joined to the rest of India by a narrow corridor near Siliguri. It feels different from the rest of the country: hills, forests, matrilineal Khasi villages, Naga tribes, Buddhist monasteries. For a first trip, start with Meghalaya and Assam: no permits, good roads by hill standards, and the most to see within a day of Guwahati.',
  quickAnswer: 'Fly or take the train to Guwahati, spend 4–6 days in Meghalaya (Shillong, Cherrapunji, Dawki) and 2–3 in Assam (Kaziranga, Majuli). Go October to April. Meghalaya and Assam need no permit; Arunachal, Nagaland, Mizoram and Manipur do.',
  sections: [
    { heading: 'Where to start', content: 'Guwahati, Assam’s largest city, has the busiest airport and railway station in the Northeast, with direct flights from most Indian cities. Shillong is about 100 km by road; shared taxis run all day.', listItems: [], links: [{ to: '/travel-guide/guwahati-to-shillong-transport', label: 'Guwahati to Shillong' }] },
    { heading: 'The states at a glance', content: 'What each is known for, and whether you need a permit:', listItems: [
      'Meghalaya: root bridges, waterfalls, Dawki’s clear river, Shillong’s cafés and music. No permit',
      'Assam: Kaziranga rhinos, Majuli, tea estates, Kamakhya temple. No permit',
      'Arunachal Pradesh: Tawang, Sela Pass, Ziro, Mechuka. Permit needed',
      'Nagaland: Hornbill Festival, Dzükou valley, Khonoma. Permit needed (foreigners exempt 26 Nov – 15 Dec)',
      'Mizoram: Aizawl and green hills. Permit needed',
      'Tripura: Unakoti rock carvings, Neermahal water palace. No permit',
      'Manipur: under US and UK travel warnings; check advice before planning',
    ] },
    { heading: 'Permits', content: `${PERMITS_INDIANS} ${PERMITS_FOREIGNERS}`, listItems: [] },
    { heading: 'Getting around', content: 'There are few trains beyond Guwahati and the hills, so most travellers hire a car with a driver or use shared taxis (Sumos). Drive in daylight on hill roads. Mobile signal and ATMs thin out in the villages; carry some cash.', listItems: [] },
    { heading: 'When to go', content: 'October to April is dry and clear. The monsoon (June–September) fills the waterfalls but brings landslides; Cherrapunji and Mawsynram are among the wettest places on earth.', listItems: [], links: [{ to: g('best-time-to-visit-northeast-india'), label: 'Best time to visit Northeast India' }] },
    { heading: 'Respect and customs', content: 'Many villages charge a small entry or parking fee that funds upkeep; pay it. Ask before photographing people. Sunday is a quiet day in Christian-majority Meghalaya, Nagaland and Mizoram, with many shops closed.', listItems: [] },
    { heading: 'A first route', content: 'Ten days through Meghalaya and Assam, no permits:', listItems: [], links: [{ to: g('northeast-india-itinerary-10-days'), label: '10-day Northeast itinerary' }, { to: g('is-northeast-india-safe-for-tourists'), label: 'Is Northeast India safe?' }] },
    PLAN,
    src(`${SRC_PERMITS} ${SRC_ADVISORY}`),
  ],
  faqs: [
    { question: 'Which Northeast state is best for a first visit?', answer: 'Meghalaya: no permit, about 3 hours by road from Guwahati airport, and the most varied sights within a day’s drive.' },
    { question: 'Do Indians need a permit for Northeast India?', answer: 'Only for Arunachal Pradesh, Nagaland, Mizoram and Manipur (an Inner Line Permit, applied for online). Assam, Meghalaya and Tripura need none.' },
    { question: 'Can foreigners visit Northeast India?', answer: 'Yes. Assam, Meghalaya and Tripura need no extra permit. Arunachal Pradesh, Nagaland, Mizoram and Manipur need a Protected Area Permit, usually through a registered tour operator.' },
  ],
  keywords: ['northeast india travel guide', 'northeast india for first timers', 'north east india travel tips', 'how to plan northeast india trip', 'northeast india permits'],
  relatedSlugs: ['northeast-india-itinerary-10-days', 'is-northeast-india-safe-for-tourists', 'backpacking-northeast-india', 'north-east-trip-guide'],
  ctaText: 'Ask the XTSY desk', ctaLink: WA,
};

// ── 5. Safety ───────────────────────────────────────────────────────────────────────────────────
const safety: Page = {
  slug: 'is-northeast-india-safe-for-tourists',
  title: 'Is Northeast India Safe for Tourists? 2026–27 Guide',
  metaDescription: 'Is Northeast India safe? What the US and UK advise state by state, why Manipur is the exception, and tips on roads, monsoon and women travellers.',
  h1: 'Is Northeast India Safe for Tourists?',
  intro: 'For most visitors, yes, with one clear exception. Meghalaya, Assam, Arunachal Pradesh, Nagaland, Mizoram and Tripura see steady tourist traffic. Manipur is different: both the US and UK governments advise against travel there. The bigger everyday risks are hill roads, the monsoon and remote areas with little phone signal.',
  quickAnswer: 'Most of Northeast India is visited safely by tourists every year. The US advises "do not travel" to Manipur and "reconsider travel" for the Northeast as a whole, while noting no recent reports of violence in Assam, Nagaland, Arunachal Pradesh, Mizoram or Tripura. The UK advises against all but essential travel to Manipur only.',
  sections: [
    { heading: 'What governments advise', content: 'Official advice, as published:', listItems: [
      'United States (16 June 2025): Manipur Level 4, do not travel; Northeastern states Level 3, reconsider travel; no recent reports of violence in Assam, Nagaland, Arunachal Pradesh, Mizoram or Tripura',
      'United Kingdom (updated 7 October 2026): against all but essential travel to Manipur, including Imphal; no advice against the other Northeast states',
      'Travel insurance can be void in areas your government advises against; check your policy',
    ] },
    { heading: 'State by state', content: 'In practice:', listItems: [
      'Meghalaya: the most visited hill state; busy with Indian tourists year-round. Main risks: wet trails, cliff edges with no railings, and road landslides in the monsoon',
      'Assam: Guwahati is a big, busy city; Kaziranga and Majuli are well set up for visitors',
      'Arunachal Pradesh: permits required; high passes like Sela can close in snow',
      'Nagaland: permits required; busiest during the Hornbill Festival in December',
      'Mizoram and Tripura: fewer visitors, quiet and welcoming',
      'Manipur: leave it out until the advice changes',
    ] },
    { heading: 'For women travellers', content: 'Khasi and Jaintia society in Meghalaya is matrilineal, and women run shops, markets and homes visibly. Solo women travel the region often. Use the same care as anywhere: avoid isolated roads after dark, share live location, and choose stays with women-only dorms or good reviews from women guests. XTSY has a 4-bed women-only dorm in Shillong.', listItems: [], links: [{ to: g('safest-places-in-india-for-solo-female-travellers'), label: 'Places in India solo women travellers choose' }] },
    { heading: 'Practical safety', content: '', listItems: [
      'Drive hill roads in daylight; landslides and fog are common June–September',
      'Carry cash: ATMs and card payments thin out beyond towns',
      'Mobile signal is patchy in valleys; download maps offline',
      'Strikes (bandhs) occasionally close roads; ask your stay the day before a long drive',
      'Get permits before you travel to Arunachal Pradesh, Nagaland or Mizoram',
    ] },
    PLAN,
    src(`${SRC_ADVISORY} ${SRC_PERMITS}`),
  ],
  faqs: [
    { question: 'Is Meghalaya safe for tourists?', answer: 'Yes, it is among the most visited states in the Northeast. The US and UK do not single it out; the main risks are wet trails and monsoon landslides.' },
    { question: 'Is it safe to travel to Northeast India now?', answer: 'For most states, tourists travel normally. The US and UK both advise against travel to Manipur; the US also asks visitors to reconsider travel to the Northeast in general while reporting no recent violence in Assam, Nagaland, Arunachal Pradesh, Mizoram or Tripura.' },
    { question: 'Is Northeast India safe for solo female travellers?', answer: 'Many women travel the region alone. Meghalaya’s Khasi and Jaintia communities are matrilineal, and women are visible in everyday public life. Take the usual care after dark and on isolated roads.' },
  ],
  keywords: ['is northeast india safe', 'is northeast india safe for tourists', 'is meghalaya safe', 'northeast india travel advisory', 'is it safe to travel to northeast india'],
  relatedSlugs: ['northeast-india-travel-guide-for-first-timers', 'safest-places-in-india-for-solo-female-travellers', 'northeast-india-itinerary-10-days', 'meghalaya-permit-for-tourists'],
  ctaText: 'Ask the XTSY desk', ctaLink: WA,
};

// ── 6–7. India itineraries, Meghalaya and the Northeast first ───────────────────────────────────
const india2w: Page = {
  slug: 'india-itinerary-2-weeks',
  title: 'India Itinerary 2 Weeks: Delhi, Meghalaya and the Northeast',
  metaDescription: 'India itinerary for 2 weeks beyond the usual circuit: Delhi and Agra, then Meghalaya’s root bridges and waterfalls, Kaziranga and Majuli.',
  h1: 'India in Two Weeks: Delhi, Meghalaya and the Northeast',
  intro: 'Most two-week India itineraries are the Golden Triangle and Rajasthan. This one gives you the Taj Mahal and then flies east, to the hills, forests and river islands of Meghalaya and Assam: a side of India most first-time visitors never see. No permits are needed on this route.',
  quickAnswer: 'Days 1–3 Delhi and Agra, day 4 fly Delhi to Guwahati and drive to Shillong, days 5–9 Meghalaya (Cherrapunji, the root bridges, Dawki), days 10–11 Kaziranga, day 12 Majuli, days 13–14 Guwahati and fly home via Delhi or Kolkata.',
  sections: [
    { heading: 'Day by day', content: '', listItems: [
      'Days 1–2: Delhi: Old Delhi, Humayun’s Tomb, Qutb Minar',
      'Day 3: Day trip to Agra for the Taj Mahal (about 200 km each way)',
      'Day 4: Fly Delhi to Guwahati (about 2.5 hours), drive to Shillong',
      'Day 5: Shillong: Laitlum Canyons, Elephant Falls',
      'Day 6: Cherrapunji: Nohkalikai Falls, Mawsmai Cave',
      'Day 7: Nongriat trek to the double-decker living root bridge',
      'Day 8: Dawki and Shnongpdeng, Mawlynnong village',
      'Day 9: Shillong at leisure',
      'Days 10–11: Kaziranga: rhino safaris',
      'Day 12: Majuli river island',
      'Days 13–14: Back to Guwahati (Kamakhya temple, a Brahmaputra sunset cruise) and fly out',
    ], links: [{ to: g('northeast-india-itinerary-10-days'), label: 'The Northeast part in detail' }] },
    { heading: 'Why this route', content: 'You see the India everyone expects, then one that surprises: cool hills instead of desert heat, and village-run sights instead of crowds. Shillong also has some of the cleanest city air in India, a relief after Delhi in winter.', listItems: [] },
    { heading: 'Best time', content: 'October to April. Delhi is best November to March; Meghalaya is clear and dry from October; Kaziranga’s core ranges usually open November to April.', listItems: [], links: [{ to: g('best-time-to-visit-india'), label: 'Best time to visit India' }] },
    PLAN,
    src('Road distances: OSRM. Shillong air: CREA snapshot of CPCB data (August 2025).'),
  ],
  faqs: [
    { question: 'Is two weeks enough for India?', answer: 'For one region plus Delhi and Agra, yes. This plan pairs the Taj Mahal with Meghalaya and Assam in the Northeast.' },
    { question: 'How do I get from Delhi to Meghalaya?', answer: 'Fly Delhi to Guwahati (about 2.5 hours), then drive about 100 km to Shillong.' },
  ],
  keywords: ['india itinerary 2 weeks', '2 weeks in india', 'two week india itinerary', 'india itinerary 14 days', 'india off the beaten path itinerary'],
  relatedSlugs: ['india-itinerary-3-weeks', 'northeast-india-itinerary-10-days', 'where-to-go-in-india-2027', 'best-time-to-visit-india'],
  ctaText: 'Plan your India trip on WhatsApp', ctaLink: WA,
};

const india3w: Page = {
  slug: 'india-itinerary-3-weeks',
  title: 'India Itinerary 3 Weeks: Delhi, Meghalaya, Assam and Tawang',
  metaDescription: 'India itinerary for 3 weeks with the Northeast at its heart: Delhi and Agra, Meghalaya, Kaziranga, Majuli, then Tawang and Sela Pass.',
  h1: 'India in Three Weeks: Delhi to the Eastern Himalaya',
  intro: 'Three weeks lets you go deep into the Northeast after Delhi and Agra: Meghalaya’s root bridges, Assam’s rhinos and river island, and the high monasteries of Tawang on the Bhutan border. Arunachal Pradesh needs a permit; apply when you book.',
  quickAnswer: 'Days 1–3 Delhi and Agra, days 4–9 Meghalaya, days 10–11 Kaziranga, day 12 Majuli, days 13–18 Arunachal Pradesh (Dirang, Sela Pass, Tawang), days 19–21 Guwahati and fly home.',
  sections: [
    { heading: 'Day by day', content: '', listItems: [
      'Days 1–3: Delhi and Agra',
      'Day 4: Fly to Guwahati, drive to Shillong',
      'Days 5–9: Meghalaya: Shillong, Cherrapunji, the Nongriat root bridges, Dawki, Mawlynnong',
      'Days 10–11: Kaziranga',
      'Day 12: Majuli',
      'Day 13: Majuli to Tezpur',
      'Day 14: Tezpur to Dirang',
      'Day 15: Over Sela Pass to Tawang',
      'Day 16: Tawang monastery and around',
      'Days 17–18: Back down via Dirang to Tezpur',
      'Days 19–21: Guwahati and fly out, with a spare day for weather',
    ], links: [{ to: g('northeast-india-itinerary-2-weeks'), label: 'The Northeast part in detail' }] },
    { heading: 'Permits', content: `${PERMITS_INDIANS} ${PERMITS_FOREIGNERS}`, listItems: [] },
    { heading: 'Best time', content: 'October to April; March–April brings rhododendrons around Tawang, December–February the chance of snow at Sela Pass.', listItems: [] },
    PLAN,
    src(SRC_PERMITS),
  ],
  faqs: [
    { question: 'What is the best 3-week India itinerary?', answer: 'For a trip off the usual circuit: Delhi and Agra, then Meghalaya, Kaziranga, Majuli and Tawang in the Northeast.' },
    { question: 'Do foreigners need a permit for Tawang?', answer: 'Yes, a Protected Area Permit for Arunachal Pradesh, usually arranged through a registered tour operator.' },
  ],
  keywords: ['india itinerary 3 weeks', '3 weeks in india', 'three week india itinerary', 'india 21 days itinerary', 'northeast india 3 weeks'],
  relatedSlugs: ['india-itinerary-2-weeks', 'northeast-india-itinerary-2-weeks', 'is-northeast-india-safe-for-tourists', 'guwahati-to-tawang'],
  ctaText: 'Plan your India trip on WhatsApp', ctaLink: WA,
};

// ── 8. Best time to visit India (weather by month; Shillong; air quality) ────────────────────────
const SEASON_WORD: Record<string, string> = { winter: 'Winter: dry and clear on the plains, cold in the hills', summer: 'Summer: hot plains, pleasant hills', monsoon: 'Monsoon: rain across most of India; dry in Ladakh and Spiti', postmonsoon: 'After the rains: green, clear and festive' };
const bestTimeIndia: Page = {
  slug: 'best-time-to-visit-india',
  title: 'Best Time to Visit India: Weather by Month and Where to Go',
  metaDescription: 'Best time to visit India, with the weather by month and where to go: winter plains, summer hills, the monsoon, and clean-air Shillong.',
  h1: 'Best Time to Visit India, Month by Month',
  intro: 'India is big enough to have good weather somewhere every month. October to March is the main season for most of the country; April to June belongs to the hills; the monsoon (June–September) suits Ladakh and Spiti, and green, rainy places like Meghalaya for those who like waterfalls. Shillong, at about 1,500 m, stays mild all year and has some of the cleanest city air in India.',
  quickAnswer: 'October to March is the best time for most of India. Go to the hills from April to June (Shillong, Darjeeling, Kashmir, the Nilgiris), and to Ladakh and Spiti from June to September. Shillong is mild year-round; CREA’s analysis of CPCB data ranked it India’s cleanest city in August 2025.',
  sections: [
    { heading: 'India weather by month', content: 'What each month is like, and three places at their best:', listItems: MONTHS.map((name, i) => {
      const m = i + 1;
      // One pick from XTSY's regions (Northeast, Nepal, Bhutan, Kerala, Tamil Nadu), two from the rest of India.
      const ok = inMonth(m);
      const picks = [...ok.filter(neAndRegions).slice(0, 1), ...ok.filter((d) => !neAndRegions(d)).slice(0, 2)].map((d) => d.name).join('; ');
      return `${name}: ${SEASON_WORD[SEASON_OF_MONTH[i]]}. Go to ${picks}`;
    }), links: MONTHS.map((name) => ({ to: g(`places-to-visit-in-india-in-${name.toLowerCase()}`), label: name })) },
    { heading: 'Shillong: mild all year, and clean air', content: 'Shillong sits at about 1,500 m in the Khasi Hills. Summers are cool, winters are crisp with cold nights, and the heaviest rain falls June to September. On air quality it is consistently among the cleanest cities India monitors:', listItems: [
      'August 2025: ranked India’s cleanest city, average PM2.5 of 3 µg/m³ (CREA’s monthly snapshot of CPCB monitoring data)',
      '25 November 2025: 5th cleanest city in India, AQI 17, "Good" (CPCB and IQAir rankings)',
      'Winter, when north India’s air is at its worst, is Shillong’s clearest, driest season',
    ], links: [{ to: '/stays/best-hostel-in-shillong', label: 'Stay in Shillong' }] },
    { heading: 'By season', content: '', listItems: [
      'Winter (December–February): Rajasthan, Goa, Kerala, Meghalaya, the Rann of Kutch. Fog can delay flights and trains in the north',
      'Summer (March–May): the hills: Shillong, Darjeeling, Kashmir, Ooty, Munnar, Tawang',
      'Monsoon (June–September): Ladakh, Spiti and the Valley of Flowers; Cherrapunji, Coorg and Munnar for rain lovers',
      'After the rains (October–November): almost everywhere, and the festival season',
    ], links: [{ to: g('places-to-visit-in-india-in-winter'), label: 'Winter' }, { to: g('places-to-visit-in-india-in-summer'), label: 'Summer' }, { to: g('places-to-visit-in-india-in-monsoon'), label: 'Monsoon' }] },
    PLAN,
    src('Air quality: CREA Monthly Ambient Air Quality Snapshot for India, August 2025, as reported by Hub Network (8 Sep 2025); CPCB/IQAir city rankings, 25 Nov 2025, as reported by Adda247. Seasons: XTSY editorial.'),
  ],
  faqs: [
    { question: 'What is the best month to visit India?', answer: 'November to February for most of the country: dry, sunny and comfortable on the plains, with cold nights in the hills.' },
    { question: 'Which Indian city has the best air quality?', answer: 'Rankings change month to month. Shillong is regularly among the cleanest: CREA’s analysis of CPCB data ranked it India’s cleanest city in August 2025, and on 25 November 2025 it was 5th with an AQI of 17.' },
    { question: 'Where should I go in India in summer?', answer: 'The hills: Shillong, Darjeeling, Kashmir, Ooty, Munnar and Tawang stay pleasant while the plains are hot.' },
  ],
  keywords: ['best time to visit india', 'india weather by month', 'when to visit india', 'best month to visit india', 'cleanest air city in india', 'shillong weather'],
  relatedSlugs: [HUB, 'best-time-to-visit-northeast-india', 'places-to-visit-in-india-in-winter', 'where-to-go-in-india-2027'],
  ctaText: 'Plan your trip on WhatsApp', ctaLink: WA,
};

// ── 9. Best time to visit Northeast India ───────────────────────────────────────────────────────
const bestTimeNE: Page = {
  slug: 'best-time-to-visit-northeast-india',
  title: 'Best Time to Visit Northeast India: Month by Month',
  metaDescription: 'The best time to visit Northeast India is October to April. Month by month: festivals, Kaziranga’s season, snow at Tawang, and when Meghalaya’s waterfalls peak.',
  h1: 'Best Time to Visit Northeast India',
  intro: 'October to April is the best time for most of Northeast India: dry roads, clear views and the festival season. The monsoon (June–September) is spectacular in Meghalaya, with waterfalls at their fullest, but brings landslides and closes Kaziranga’s core ranges.',
  quickAnswer: 'October to April. October–November for clear skies and festivals; December for the Hornbill Festival and Christmas in Shillong; January–February for cold, clear days and snow near Tawang; March–April for rhododendrons; June–September only for waterfall lovers.',
  sections: [
    { heading: 'Month by month', content: '', listItems: [
      'January: cold, clear and dry; Kaziranga safaris; Magh Bihu in Assam',
      'February: still dry; good for treks and Arunachal',
      'March: warming up; rhododendrons begin in Arunachal; Chapchar Kut in Mizoram',
      'April: Rongali Bihu in Assam; Shad Suk Mynsiem in Shillong; Kaziranga’s season ends',
      'May: pre-monsoon showers; still good in the hills',
      'June: monsoon arrives; Dzükou valley lilies in Nagaland',
      'July: peak rain in Cherrapunji; Behdienkhlam festival in Jowai',
      'August: waterfalls at their fullest; landslide risk on roads',
      'September: rain eases late in the month; Ziro Festival of Music',
      'October: clear skies return; Durga Puja in Guwahati',
      'November: Cherry Blossom Festival in Shillong; Wangala in the Garo Hills; Kaziranga reopens',
      'December: Hornbill Festival in Kohima (1–10 Dec); Christmas in Shillong',
    ], links: [{ to: g('christmas-in-shillong'), label: 'Christmas in Shillong' }] },
    { heading: 'By state', content: '', listItems: [
      'Meghalaya: October–April for clear days; June–September for waterfalls',
      'Assam: November–April (Kaziranga’s season)',
      'Arunachal Pradesh: October–April; avoid the monsoon for Tawang and Mechuka',
      'Nagaland: October–May; December for Hornbill',
    ], links: [{ to: g('best-time-to-visit-india'), label: 'Best time to visit India' }] },
    { heading: 'Permits', content: `${PERMITS_INDIANS} ${PERMITS_FOREIGNERS}`, listItems: [] },
    PLAN,
    src(`Festival dates: state tourism calendars (lunar-calendar festivals move each year). ${SRC_PERMITS}`),
  ],
  faqs: [
    { question: 'Which month is best for Northeast India?', answer: 'October and November: clear skies after the monsoon, green hills and festivals. December to February is also excellent, and colder.' },
    { question: 'Is the monsoon a good time to visit Meghalaya?', answer: 'For waterfalls, yes: they peak July to September. Expect heavy rain, slippery trails and landslides on roads.' },
  ],
  keywords: ['best time to visit northeast india', 'northeast india weather', 'best month to visit northeast india', 'when to visit north east india', 'northeast india in december'],
  relatedSlugs: ['northeast-india-itinerary-10-days', 'best-time-to-visit-india', 'northeast-india-travel-guide-for-first-timers', 'christmas-in-shillong'],
  ctaText: 'Plan your trip on WhatsApp', ctaLink: WA,
};

// ── 10. India to Nepal overland ─────────────────────────────────────────────────────────────────
const nepalOverland: Page = {
  slug: 'india-to-nepal-by-road',
  title: 'India to Nepal by Road: Border Crossings, Documents, Routes',
  metaDescription: 'India to Nepal by road: the main border crossings, where foreigners get a Nepal visa, documents Indians need, and the route from the Northeast.',
  h1: 'India to Nepal by Road: Border Crossings',
  intro: 'India and Nepal share an open border: Indian citizens need no visa, only an accepted ID. Foreign travellers can get a Nepal tourist visa at the main land crossings, but must leave India through an official immigration post and hold a visa that allows it.',
  quickAnswer: 'The main crossings are Panitanki–Kakarvitta (nearest the Northeast and Darjeeling), Raxaul–Birgunj (for Kathmandu), Sunauli–Belahiya (for Pokhara and Lumbini), and Rupaidiha–Nepalgunj, Gauriphanta–Dhangadhi and Banbasa–Mahendranagar in the west. Indians carry a passport or voter ID; Aadhaar is not accepted.',
  sections: [
    { heading: 'The border crossings', content: 'Nepal’s immigration offices that issue tourist visas at the India border, with the Indian town opposite:', listItems: [
      'Kakarvitta (Jhapa) – Panitanki, West Bengal: nearest Siliguri and the Northeast',
      'Birgunj (Parsa) – Raxaul, Bihar: the main road to Kathmandu',
      'Belahiya, Bhairahawa (Rupandehi) – Sunauli, Uttar Pradesh: for Lumbini, Pokhara and Kathmandu',
      'Jamunaha, Nepalgunj (Banke) – Rupaidiha, Uttar Pradesh',
      'Mohana, Dhangadhi (Kailali) – Gauriphanta, Uttar Pradesh',
      'Gaddachauki, Mahendranagar (Kanchanpur) – Banbasa, Uttarakhand',
    ] },
    { heading: 'Documents for Indians', content: 'No visa. Carry one accepted ID to enter and leave Nepal: a valid passport or an Election Commission voter ID card; Nepal also lists a PAN card, and for some age groups other photo IDs. Aadhaar is not accepted. Under-18s can use a school ID card issued by the principal; check Nepal’s list for your case.', listItems: [], links: [{ to: g('nepal-trip-from-india'), label: 'Nepal trip from India' }] },
    { heading: 'For foreign travellers', content: 'Nepal issues tourist visas at these land offices for US$30 (15 days), US$50 (30 days) or US$125 (90 days). Get your Indian exit stamp at the Indian immigration post first, and if you will return to India, make sure your Indian visa allows land entry at that post.', listItems: [] },
    { heading: 'From Northeast India', content: 'From Guwahati or Shillong, head west to Siliguri (overnight train from Guwahati to New Jalpaiguri, or a long day by road), then about 35 km to Panitanki. From Kakarvitta, buses and flights from nearby Bhadrapur go on to Kathmandu.', listItems: [], links: [{ to: g('kathmandu-to-pokhara'), label: 'Kathmandu to Pokhara' }, { to: g('pokhara-travel-guide'), label: 'Pokhara travel guide' }] },
    { heading: 'Taking your own vehicle', content: 'Indian-registered cars and motorbikes can enter Nepal with their papers; you pay a daily customs permit (bhansar) at the Nepal border post.', listItems: [] },
    PLAN,
    src('Nepal Tourism Board (tourist visa page: fees, documents for Indians); Embassy of Nepal (land border immigration offices).'),
  ],
  faqs: [
    { question: 'Do Indians need a passport for Nepal by road?', answer: 'No. A valid passport or an Election Commission voter ID is enough; Aadhaar is not accepted.' },
    { question: 'Which border is best for Kathmandu?', answer: 'Raxaul–Birgunj in Bihar is on the most direct road to Kathmandu. From the Northeast or Darjeeling, Panitanki–Kakarvitta is nearest.' },
    { question: 'Can foreigners cross from India to Nepal by road?', answer: 'Yes, at the main crossings, where Nepal issues tourist visas (US$30 for 15 days). Leave India through the official immigration post.' },
  ],
  keywords: ['india to nepal by road', 'india nepal border crossing', 'india to nepal overland', 'nepal border crossing points', 'kakarvitta border', 'sunauli border crossing'],
  relatedSlugs: ['nepal-trip-from-india', 'kathmandu-to-pokhara', 'pokhara-travel-guide', 'bhutan-trip-from-india'],
  ctaText: 'Plan Nepal from India on WhatsApp', ctaLink: WA,
};

// ── 11. Offbeat places 2027, Meghalaya and the Northeast first ──────────────────────────────────
const offbeat: Page = {
  slug: 'offbeat-places-in-india-2027',
  title: 'Offbeat Places in India 2027: Northeast Hidden Gems',
  metaDescription: 'Offbeat places in India for 2027, Meghalaya and the Northeast first: Nongjrong, Shnongpdeng, Jakrem, Mechuka, Dzükou, Majuli, Unakoti, and trending Rupsi.',
  h1: 'Offbeat Places in India for 2027',
  intro: 'India’s quietest corners are in the Northeast, and 2027 is a good year to see them before they fill up. Skyscanner’s 2027 trends already put Rupsi in Assam at the top of Indian travellers’ rising searches. These are fifteen places most visitors still miss, starting in Meghalaya.',
  quickAnswer: 'In Meghalaya: Nongjrong’s cloud views, Shnongpdeng’s clear river, Jakrem hot springs, Mawlyngbna and Krang Suri Falls. Further out: Mechuka and Ziro in Arunachal, Dzükou and Khonoma in Nagaland, Majuli in Assam, Unakoti in Tripura, and Rupsi in Assam, the fastest-rising Indian destination for 2027.',
  sections: [
    { heading: 'Meghalaya', content: 'All within a day of Shillong; no permit needed.', listItems: [
      'Nongjrong: a cliff-edge village with sunrise views over clouds and the Umiam valley',
      'Shnongpdeng: the clear Umngot River without Dawki’s crowds; kayaking, cliff jumping, riverside camping',
      'Jakrem hot springs: sulphur springs in the West Khasi Hills',
      'Mawlyngbna: fossils in the rocks, waterfalls and a quiet village',
      'Krang Suri Falls: a turquoise plunge pool near Jowai',
      'Mawphlang sacred forest: a forest protected by Khasi tradition for centuries',
      'Laitlum Canyons at sunrise, before the day visitors',
    ], links: [{ to: g('shillong-to-nongjrong'), label: 'Shillong to Nongjrong' }, { to: '/destinations/meghalaya/nongstoin/jakrem-hot-springs', label: 'Jakrem hot springs' }, { to: g('offbeat-meghalaya'), label: 'More offbeat Meghalaya' }] },
    { heading: 'The rest of the Northeast', content: '', listItems: [
      'Rupsi, Assam: up 502% in Skyscanner’s 2027 trends; a quiet base in western Assam with its own airport',
      'Majuli, Assam: one of the world’s largest river islands, with Vaishnavite monasteries',
      'Mechuka, Arunachal Pradesh: a high valley near the Tibet border (permit needed)',
      'Ziro, Arunachal Pradesh: rice terraces of the Apatani people; music festival in September (permit needed)',
      'Dzükou valley and Khonoma, Nagaland: a valley of lilies in summer, and a village known as India’s first green village (permit needed)',
      'Unakoti, Tripura: giant rock-cut carvings in the forest',
      'Haflong, Assam: Assam’s only hill station',
    ], links: [{ to: g('mechuka-travel-guide'), label: 'Mechuka travel guide' }] },
    { heading: 'Before you go', content: `${PERMITS_INDIANS} Roads to these places are slow; plan fewer stops per day than on the plains.`, listItems: [], links: [{ to: g('northeast-india-travel-guide-for-first-timers'), label: 'Northeast for first-timers' }] },
    PLAN,
    src(`Skyscanner Travel Trends 2027, as reported by PTI/The Tribune (8 Oct 2026). ${SRC_PERMITS}`),
  ],
  faqs: [
    { question: 'What are the most offbeat places in India for 2027?', answer: 'In the Northeast: Nongjrong and Shnongpdeng in Meghalaya, Mechuka and Ziro in Arunachal, Dzükou in Nagaland, Majuli and Rupsi in Assam, and Unakoti in Tripura.' },
    { question: 'Why is Rupsi trending in 2027?', answer: 'Skyscanner’s 2027 Travel Trends found a 502% rise in Indian travellers’ interest in Rupsi, Assam, the second-largest rise worldwide. It has its own airport in western Assam.' },
  ],
  keywords: ['offbeat places in india 2027', 'hidden gems in india', 'offbeat places in northeast india', 'offbeat places in meghalaya', 'unexplored places in india'],
  relatedSlugs: ['offbeat-meghalaya', 'where-to-go-in-india-2027', 'northeast-india-itinerary-10-days', 'mechuka-travel-guide'],
  ctaText: 'Plan an offbeat trip on WhatsApp', ctaLink: WA,
};

// ── 12. Solo female travellers ──────────────────────────────────────────────────────────────────
const soloWomen: Page = {
  slug: 'safest-places-in-india-for-solo-female-travellers',
  title: 'Safest Places in India for Solo Female Travellers: 10 Picks',
  metaDescription: 'Safest places in India for solo female travellers: Meghalaya first, then Kerala, Pondicherry, Rishikesh and Udaipur, with tips and women-only dorms.',
  h1: 'Places in India for Solo Female Travellers',
  intro: 'There is no official safety ranking of Indian destinations. These are ten places solo women travellers choose again and again, for their established tourist routes, women-only dorms and stays, and everyday public life where women are visible. Meghalaya is first: Khasi and Jaintia society is matrilineal, and women run much of daily life.',
  quickAnswer: 'Meghalaya (Shillong and Cherrapunji), Kerala (Kochi and Munnar), Pondicherry, Rishikesh, Udaipur, Hampi, Darjeeling, Ziro, Gokarna and Mysore are popular with solo women. Choose stays with women-only dorms or strong reviews from women, avoid isolated roads after dark, and share your live location.',
  sections: [
    { heading: '10 places', content: '', listItems: [
      'Shillong and Cherrapunji, Meghalaya: matrilineal Khasi society, a backpacker scene, women-only dorms (XTSY has a 4-bed one)',
      'Kochi and Munnar, Kerala: easy transport, homestays, a long-established tourist trail',
      'Pondicherry: walkable French Quarter and cafés',
      'Rishikesh: yoga schools and a large community of solo travellers',
      'Udaipur: compact old city with many guesthouses',
      'Hampi: a small village among the ruins; cycle between sites',
      'Darjeeling: tea estates and the toy train',
      'Ziro, Arunachal Pradesh: Apatani villages and homestays (permit needed)',
      'Gokarna: quieter beaches than Goa',
      'Mysore: palaces, markets and yoga',
    ], links: [{ to: '/stays/female-travellers', label: 'Women-only dorm at XTSY' }] },
    { heading: 'Tips', content: '', listItems: [
      'Book the first and last nights before you arrive, and arrive in daylight',
      'Pick stays with women-only dorms or reviews from women guests',
      'Share live location with someone at home; keep a local SIM',
      'Use app cabs or taxis your stay arranges, especially at night',
      'Dress for the place: covered shoulders and knees at temples and in villages',
    ] },
    { heading: 'In the Northeast', content: 'Meghalaya is the easiest start: no permits, and about 3 hours by road from Guwahati airport. Read the advice for the region before planning further.', listItems: [], links: [{ to: g('is-northeast-india-safe-for-tourists'), label: 'Is Northeast India safe?' }, { to: g('best-solo-trips-in-india'), label: 'Best solo trips in India' }] },
    PLAN,
    src('XTSY editorial; no official ranking of destination safety exists. ' + SRC_ADVISORY),
  ],
  faqs: [
    { question: 'Which is the safest place in India for a solo female traveller?', answer: 'No official ranking exists. Places solo women choose often include Meghalaya (Shillong), Kerala, Pondicherry, Rishikesh and Udaipur, for their tourist infrastructure and women-friendly stays.' },
    { question: 'Is Meghalaya good for solo female travellers?', answer: 'Many women travel it alone. Khasi and Jaintia society is matrilineal, Shillong has women-only dorms, and no permit is needed. Take the usual care after dark.' },
  ],
  keywords: ['safest places in india for solo female travellers', 'solo female travel india', 'safe places for women to travel alone in india', 'solo female travel meghalaya', 'best places for solo female travellers india'],
  relatedSlugs: ['best-solo-trips-in-india', 'is-northeast-india-safe-for-tourists', 'solo-trip-meghalaya', 'solo-travel-hostel-shillong'],
  ctaText: 'Ask the XTSY desk', ctaLink: WA,
};

const PAGES: Page[] = [where2027, neItin10, neItin14, firstTimers, safety, india2w, india3w, bestTimeIndia, bestTimeNE, nepalOverland, offbeat, soloWomen];

export const GLOBAL_DISCOVERY_PAGES: SEOPageData[] = PAGES.map((p) => ({ ...p, category: 'travel-guides', schemaType: 'TravelGuide' }) as SEOPageData);
export const GLOBAL_DISCOVERY_SLUGS = PAGES.map((p) => p.slug);
const GLOBAL_SET = new Set(GLOBAL_DISCOVERY_SLUGS);
export const isGlobalDiscoverySlug = (slug: string) => GLOBAL_SET.has(slug);
