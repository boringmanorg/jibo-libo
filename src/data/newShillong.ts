/**
 * New Shillong, in full (owner, 5 Dec 2026): one record per real place from New Shillong Township out to
 * Mawpat, Laitumkhrah and Shillong Airport. Every page in this cluster is built from these records, so a
 * new place is one new entry. Facts come only from the sources named on each record; road distances from
 * XTSY Travellers Hostel were confirmed by the owner on 5 Dec 2026.
 * No homestays (owner), no stays offered outside New Shillong; the desk can help find hotels elsewhere.
 */
import type { SEOPageData } from './seoPages';
import { BOOKING_URL } from './booking';
import { inr, lowestDormPrice, roomPrice } from '@/components/v2/pricing';
import { BISTRO_HOURS_SENTENCE } from './tabBistroHours';

export type PlaceStatus = 'open' | 'under construction' | 'planned';
export interface NSPlace {
  id: string;
  name: string;
  short: string;
  kind: 'institute' | 'hospital' | 'college' | 'government' | 'transport' | 'locality' | 'landmark';
  locality: string;
  address?: string;
  status: PlaceStatus;
  /** Road km from XTSY (OSRM), only where the place has published coordinates. */
  roadKm?: number;
  facts: string[];
  sources: { label: string; url: string }[];
}

export const NS_CHECKED = '2026-12-05';

export const NS_PLACES: NSPlace[] = [
  {
    id: 'iim', name: 'IIM Shillong', short: 'IIM Shillong', kind: 'institute', locality: 'Umsawli, New Shillong Township',
    address: 'Umsawli, Shillong 793018', status: 'open', roadKm: 3.1,
    facts: ['Indian Institute of Management Shillong has a 120-acre campus at Umsawli.', 'Police Bazar is about 13 km from the campus.'],
    sources: [{ label: 'IIM Shillong: campus', url: 'https://www.iimshillong.ac.in/campus-tour/' }, { label: 'IIM Shillong: contact', url: 'https://iimshillong.ac.in/contact-us' }],
  },
  {
    id: 'nift', name: 'NIFT Shillong', short: 'NIFT Shillong', kind: 'institute', locality: 'Umsawli, New Shillong Township',
    status: 'open', roadKm: 1.6,
    facts: ['The National Institute of Fashion Technology has a 20-acre permanent campus at Umsawli.', 'On-campus hostels for boys and girls; a second girls\' hostel at Nongthymmai, about 10 km away, linked by NIFT buses.'],
    sources: [{ label: 'NIFT Shillong', url: 'https://www.nift.ac.in/shillong/' }, { label: 'NIFT Shillong: hostels', url: 'https://www.nift.ac.in/shillong/Hostels' }],
  },
  {
    id: 'neigrihms', name: 'NEIGRIHMS', short: 'NEIGRIHMS', kind: 'hospital', locality: 'Mawdiangdiang, New Shillong',
    address: 'Mawdiangdiang, Shillong 793018', status: 'open', roadKm: 2.2,
    facts: ['North Eastern Indira Gandhi Regional Institute of Health and Medical Sciences, established 1987.', 'Its emergency unit runs 24x7; OPD appointments can be booked online through ors.gov.in.'],
    sources: [{ label: 'NEIGRIHMS', url: 'https://neigrihms.gov.in/' }, { label: 'NEIGRIHMS: emergency', url: 'https://neigrihms.gov.in/emergencyservice.html' }],
  },
  {
    id: 'neiah', name: 'NEIAH', short: 'NEIAH', kind: 'hospital', locality: 'Mawdiangdiang, New Shillong',
    address: 'Mawdiangdiang, Shillong 793018, next to NEIGRIHMS', status: 'open', roadKm: 1.2,
    facts: ['North Eastern Institute of Ayurveda and Homoeopathy, inaugurated 22 December 2016, with OPD services since 1 June 2015.', 'A 100-bed Ayurvedic and a 50-bed Homoeopathic hospital, Panchakarma, and a city OPD at Nongrim Hills.'],
    sources: [{ label: 'NEIAH: introduction', url: 'https://neiah.nic.in/introduction.html' }, { label: 'NEIAH: about', url: 'https://neiah.nic.in/aboutus.html' }],
  },
  {
    id: 'secretariat', name: 'New Meghalaya Secretariat', short: 'the new Secretariat', kind: 'government', locality: 'Umsawli, New Shillong Township',
    status: 'under construction',
    facts: ['The new Secretariat complex at Umsawli (53 acres, ₹1,188 crore) had its foundation stone laid on 21 January 2025.', 'It is under construction, with completion targeted for 2027.'],
    sources: [{ label: 'New Shillong (Wikipedia)', url: 'https://en.wikipedia.org/wiki/New_Shillong' }, { label: 'Hub Network, 27 Aug 2026', url: 'https://hubnetwork.in/new-shillong-northeast-indias-ambitious-new-urban-and-knowledge-hub/' }],
  },
  {
    id: 'assembly', name: 'New Meghalaya Legislative Assembly', short: 'the new Assembly', kind: 'government', locality: 'New Shillong Township',
    status: 'under construction', roadKm: 0.85,
    facts: ['The new Legislative Assembly building is under construction in New Shillong Township, alongside the new Secretariat, with completion targeted for 2027.'],
    sources: [{ label: 'Hub Network, 27 Aug 2026', url: 'https://hubnetwork.in/new-shillong-northeast-indias-ambitious-new-urban-and-knowledge-hub/' }],
  },
  {
    id: 'tech-park', name: 'Shillong Technology Park', short: 'Shillong Technology Park', kind: 'government', locality: 'Umsawli, New Shillong Township',
    status: 'open', roadKm: 1.8,
    facts: ['Meghalaya\'s IT park, inaugurated in February 2022 after 25 months of construction, with plug-and-play offices and incubation space.', 'IT and software companies have opened offices here since, including firms announced in 2024 and 2025.'],
    sources: [{ label: 'Meghalaya CM Office, Feb 2022', url: 'https://cm.meghalaya.gov.in/meghalaya-cm-inaugurates-the-prestigious-shillong-technology-park/' }, { label: 'India Today NE, May 2025', url: 'https://www.indiatodayne.in/meghalaya/story/meghalaya-us-based-software-company-establishes-operations-at-shillong-it-park-1214300-2025-05-16' }],
  },
  {
    id: 'nielit', name: 'NIELIT Shillong', short: 'NIELIT Shillong', kind: 'institute', locality: 'New Shillong Township',
    status: 'open', roadKm: 2.9,
    facts: ['National Institute of Electronics and Information Technology, under the Ministry of Electronics and IT, offering IT and computer courses.'],
    sources: [{ label: 'NIELIT Shillong', url: 'https://nielit.gov.in/shillong/index.php' }],
  },
  {
    id: 'mlcu-sti', name: 'MLCU Science, Technology and Innovation Hub', short: 'the MLCU STI Hub', kind: 'college', locality: 'Mawkasiang, New Shillong',
    status: 'open', roadKm: 3.8,
    facts: ['Run by Martin Luther Christian University with Department of Science and Technology (SEED) funding; opened in February 2022 to support food processing and rural entrepreneurship.'],
    sources: [{ label: 'Syllad, 23 Feb 2022', url: 'https://www.syllad.com/al-hek-inaugurated-science-and-technology-innovation-hub-in-umsawli' }],
  },
  {
    id: 'nehu', name: 'North-Eastern Hill University (NEHU)', short: 'NEHU', kind: 'college', locality: 'Mawkynroh-Umshing, Shillong',
    status: 'open', roadKm: 12.2,
    facts: ['A central university established on 19 July 1973 under the North-Eastern Hill University Act, with its main campus at Mawkynroh-Umshing.'],
    sources: [{ label: 'North-Eastern Hill University (Wikipedia)', url: 'https://en.wikipedia.org/wiki/North-Eastern_Hill_University' }],
  },
  {
    id: 'police-bazar', name: 'Police Bazar', short: 'Police Bazar', kind: 'locality', locality: 'Shillong city centre',
    status: 'open', roadKm: 12,
    facts: ['Shillong\'s busy commercial centre, where most of the city\'s hotels, shops and many restaurants are.'],
    sources: [{ label: 'Wikivoyage: Shillong', url: 'https://en.wikivoyage.org/wiki/Shillong' }],
  },
  // Other stays named only as distance landmarks, at the owner's request (5 Dec 2026). No comparison.
  {
    id: 'windermere', name: 'Windermere Resort, Shillong', short: 'Windermere Resort', kind: 'landmark', locality: 'Shillong',
    status: 'open', roadKm: 5.2, facts: [], sources: [{ label: 'Distance confirmed by XTSY', url: 'https://xtsy.one/guides/new-shillong-township-guide' }],
  },
  {
    id: 'zostel', name: 'Zostel Shillong', short: 'Zostel Shillong', kind: 'landmark', locality: 'Shillong',
    status: 'open', roadKm: 7.4, facts: [], sources: [{ label: 'Distance confirmed by XTSY', url: 'https://xtsy.one/guides/new-shillong-township-guide' }],
  },
  {
    id: 'knowledge-city', name: 'New Shillong Knowledge City', short: 'the Knowledge City', kind: 'government', locality: 'Mawpdang and Mawkhanu, New Shillong',
    status: 'planned',
    facts: ['About 807 acres at Mawpdang and Mawkhanu are planned for colleges, research and cultural institutions.', 'The Ummir–Mawkhanu road linking the administrative and knowledge areas is complete.'],
    sources: [{ label: 'New Shillong (Wikipedia)', url: 'https://en.wikipedia.org/wiki/New_Shillong' }, { label: 'Lokmat Times, 8 May 2025', url: 'https://www.lokmattimes.com/national/new-shillong-township-cm-sangma-reviews-development-to-decongest-city/amp' }],
  },
  {
    id: 'mlcu', name: 'Martin Luther Christian University', short: 'MLCU', kind: 'college', locality: 'Dongktieh, Nongrah',
    address: 'Block I, Dongktieh, Nongrah, Shillong (main campus)', status: 'open', roadKm: 9.6,
    facts: ['A private university at Dongktieh, Nongrah, on the eastern side of Shillong between the city and New Shillong.'],
    sources: [{ label: 'East Khasi Hills district: colleges', url: 'https://eastkhasihills.gov.in/public-utility-category/colleges/' }],
  },
  {
    id: 'laitumkhrah', name: 'Laitumkhrah', short: 'Laitumkhrah', kind: 'locality', locality: 'Laitumkhrah, Shillong',
    status: 'open', roadKm: 8.8,
    facts: ['A Shillong neighbourhood with St. Edmund\'s College (1924), St. Anthony\'s College, the NIT Meghalaya temporary campus at Bijni Complex, Nazareth Hospital and the Cathedral of Mary Help of Christians.', 'Laitumkhrah market (Iew Shyllong) and many of the city\'s cafés are here.'],
    sources: [{ label: 'Laitumkhrah (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Laitumkhrah' }, { label: 'St. Edmund\'s College (Wikipedia)', url: 'https://en.wikipedia.org/wiki/St._Edmund%27s_College,_Shillong' }, { label: 'NIT Meghalaya (Wikipedia)', url: 'https://en.wikipedia.org/wiki/National_Institute_of_Technology,_Meghalaya' }],
  },
  {
    id: 'airport', name: 'Shillong Airport (Umroi)', short: 'Shillong Airport', kind: 'transport', locality: 'Umroi, Ri Bhoi',
    status: 'open', roadKm: 42,
    facts: ['Shillong Airport is at Umroi, about 35 km from Shillong city centre, with a 1,829 m runway.', 'Flights include Alliance Air, IndiGo and SpiceJet; Guwahati (GAU) has far more flights.'],
    sources: [{ label: 'Shillong Airport (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Shillong_Airport' }],
  },
];

const P = Object.fromEntries(NS_PLACES.map((p) => [p.id, p])) as Record<string, NSPlace>;
/** Where XTSY is relative to the place: "about 3.5 km by road from IIM Shillong". */
const fmtKm = (k: number) => (k < 1 ? `${Math.round(k * 1000)} m` : `${k} km`);
export const POLICE_BAZAR_KM = 12;
const away = (p: NSPlace) => (p.roadKm ? `${fmtKm(p.roadKm)} by road from ${p.short}` : `in the same township as ${p.short}`);
const dorm = () => inr(lowestDormPrice());
const king = () => inr(roomPrice('king-double-room').now);
const triple = () => inr(roomPrice('triple-room').now);
const suite = () => inr(roomPrice('xtsy-270').now);
const roomsSlug = (p: NSPlace) => `rooms-near-${ROOMS_SLUG_BASE[p.id]}`;
/** Places that get a private-rooms page (owner, 5 Dec 2026). Zostel's searchers want a hostel, so it has none. */
const ROOMS_SLUG_BASE: Record<string, string> = {
  iim: 'iim-shillong', nift: 'nift-shillong', neigrihms: 'neigrihms', neiah: 'neiah-shillong', mlcu: 'mlcu-shillong',
  nielit: 'nielit-shillong', 'tech-park': 'shillong-technology-park', nehu: 'nehu', laitumkhrah: 'laitumkhrah-shillong',
  'police-bazar': 'police-bazar-shillong', airport: 'shillong-airport', assembly: 'meghalaya-assembly', 'mlcu-sti': 'mlcu-sti-hub',
  windermere: 'windermere-resort-shillong',
};
const wa = (t: string) => `https://wa.me/918837317070?text=${encodeURIComponent(t)}`;
const sourcesLine = (p: NSPlace) => `Sources: ${p.sources.map((s) => s.label).join('; ')}. Checked ${NS_CHECKED}.`;

type Page = Pick<SEOPageData, 'slug' | 'title' | 'metaDescription' | 'h1' | 'intro' | 'quickAnswer' | 'sections' | 'faqs' | 'keywords' | 'relatedSlugs' | 'ctaText' | 'ctaLink'>;

const CLUSTER = ['new-shillong-township-guide', 'stay-near-iim-shillong', 'stay-near-nift-shillong', 'stay-near-neigrims', 'stay-near-neiah', 'stay-near-shillong-technology-park', 'stay-near-nielit-shillong', 'stay-near-mlcu-shillong', 'stay-near-laitumkhrah-shillong', 'hostel-near-meghalaya-assembly', 'hostel-near-police-bazar-shillong', 'hostel-near-shillong-airport', 'restaurants-in-new-shillong-township'];
const related = (self: string, extra: string[] = []) => [...extra, ...CLUSTER].filter((s, i, a) => s !== self && a.indexOf(s) === i).slice(0, 6);

function stayPage(slug: string, p: NSPlace, who: string, extraFaq: { question: string; answer: string }[] = []): Page {
  const near = p.roadKm && p.roadKm <= 3;
  return {
    slug,
    title: [`Hostel near ${p.short}: Dorms & Rooms | XTSY New Shillong`, `Hostel near ${p.short} | XTSY New Shillong`, `Hostel near ${p.short} | XTSY`].find((t) => t.length <= 60)!,
    metaDescription: `XTSY Travellers Hostel is ${away(p)} (${p.locality}). Dorm beds from ${dorm()}, King Room ${king()}, TAB Bistro on site.`,
    h1: `Hostel near ${p.name}`,
    intro: `${p.kind === 'landmark' ? '' : `${p.name} is in ${p.locality}. `}XTSY Travellers Hostel on Mawdiangdiang Road, New Shillong Township, is ${away(p)}${near ? ', one of the closest places to stay' : ''}. ${who}`,
    quickAnswer: `XTSY Travellers Hostel is ${away(p)}. Dorm beds from ${dorm()} and the King Room at ${king()} a night, with TAB Bistro on site and pay-at-hotel booking.`,
    sections: [
      { heading: `About ${p.name}`, content: p.facts.length ? p.facts.join(' ') : `${p.name} is ${fmtKm(p.roadKm!)} by road from XTSY Travellers Hostel.`, listItems: [] },
      { heading: 'Staying at XTSY', content: `XTSY Travellers Hostel is XTSY's own stay, on Mawdiangdiang Road in New Shillong Township.`, listItems: [
        `Distance: ${away(p)}`,
        `Dorm beds from ${dorm()} a night, including a women-only dorm`,
        `King Room with Mountain View: ${king()} a night`,
        'TAB Bistro on site; a bonfire every night for in-house guests',
        'Check-in 12 PM, check-out 11 AM; pay at the hotel',
        ...(ROOMS_SLUG_BASE[p.id] ? [`Want a private room instead? See private rooms near ${p.short} (/guides/${roomsSlug(p)})`] : []),
      ] },
      { heading: 'Sources', content: sourcesLine(p), listItems: [] },
    ],
    faqs: [
      { question: `How far is XTSY from ${p.short}?`, answer: `XTSY Travellers Hostel is ${away(p)}. Taxis in Shillong are not metered, so agree the fare first.` },
      ...(p.kind === 'landmark' ? [] : [{ question: `Where is ${p.name}?`, answer: `${p.locality}${p.address ? ` (${p.address})` : ''}.` }]),
      ...extraFaq,
    ],
    keywords: [`hostel near ${p.short.toLowerCase()}`, `stay near ${p.short.toLowerCase()}`, `rooms near ${p.short.toLowerCase()}`, 'new shillong township stay'],
    relatedSlugs: related(slug, p.id === 'neigrihms' ? ['neigrihms-medical-travel-assistance', 'neigrihms-opd-timings-and-departments'] : []),
    ctaText: 'Check rooms and book', ctaLink: BOOKING_URL,
  };
}

function restaurantPage(slug: string, p: NSPlace): Page {
  return {
    slug,
    title: `Restaurant near ${p.short}: TAB Bistro, New Shillong`,
    metaDescription: `TAB Bistro by XTSY is ${away(p)}. Breakfast and dinner daily, lunch by pre-order; tandoor, biryani and Indo-Chinese.`,
    h1: `Restaurant near ${p.name}: TAB Bistro by XTSY`,
    intro: `TAB Bistro by XTSY is at XTSY Travellers Hostel on Mawdiangdiang Road, New Shillong Township, ${away(p)} (${p.locality}). ${BISTRO_HOURS_SENTENCE}`,
    quickAnswer: `TAB Bistro by XTSY is ${away(p)}. ${BISTRO_HOURS_SENTENCE} It serves tandoor, dum biryani and Indo-Chinese, and leaves local dishes to local kitchens.`,
    sections: [
      { heading: 'Hours', content: BISTRO_HOURS_SENTENCE, listItems: [] },
      { heading: `About ${p.name}`, content: p.facts.join(' '), listItems: [] },
      { heading: 'Sources', content: sourcesLine(p), listItems: [] },
    ],
    faqs: [
      { question: `How far is TAB Bistro from ${p.short}?`, answer: `TAB Bistro is at XTSY Travellers Hostel, ${away(p)}.` },
      { question: 'Is TAB Bistro open for lunch?', answer: 'Lunch is by pre-order only; walk-in service is breakfast and dinner.' },
    ],
    keywords: [`restaurant near ${p.short.toLowerCase()}`, `food near ${p.short.toLowerCase()}`, 'tab bistro new shillong'],
    relatedSlugs: related(slug, ['restaurants-in-new-shillong-township']),
    ctaText: 'See TAB Bistro', ctaLink: '/tab-bistro',
  };
}


/**
 * Private rooms near a place: for travellers who want their own room, a family room or meals on site rather
 * than a dorm. Owner, 5 Dec 2026: reach those searches without calling XTSY a homestay or guest house.
 */
function roomsPage(p: NSPlace): Page {
  const slug = roomsSlug(p);
  return {
    slug,
    title: [`Private Rooms near ${p.short}: Family & Couple Stays | XTSY`, `Private Rooms near ${p.short} | XTSY New Shillong`, `Rooms near ${p.short} | XTSY`].find((t) => t.length <= 60)!,
    metaDescription: `Private rooms ${p.roadKm ? `${fmtKm(p.roadKm)} from ${p.short}` : `near ${p.short}`}: King Room ${king()}, Triple Room ${triple()} for families, meals at TAB Bistro on site.`,
    h1: `Private rooms near ${p.name}`,
    intro: `Need your own room near ${p.name}? XTSY Travellers Hostel on Mawdiangdiang Road, New Shillong Township, is ${away(p)} and has private rooms for two or three, a glass suite for couples, and TAB Bistro on site for breakfast and dinner. It is on the quiet, green side of Shillong.`,
    quickAnswer: `XTSY Travellers Hostel is ${away(p)}. Private rooms: King Room with Mountain View ${king()} (2 guests), Triple Room with Mountain View ${triple()} (3 guests) and the Experience by XTSY glass suite ${suite()} (2 guests, stay only), with TAB Bistro on site.`,
    sections: [
      { heading: 'Private rooms', content: 'Prices are per room per night from the live booking inventory.', listItems: [
        `King Room with Mountain View: ${king()}, for 2 guests`,
        `Triple Room with Mountain View: ${triple()}, for 3 guests, suited to families and friends`,
        `Experience by XTSY glass suite: ${suite()}, for 2 guests, stay only`,
      ] },
      { heading: 'Meals on site', content: `TAB Bistro by XTSY is in the same building. ${BISTRO_HOURS_SENTENCE} Breakfast is chosen from the menu.`, listItems: [] },
      { heading: 'Longer stays', content: 'For a week or a month, the workation plans at /stays/workation include breakfast from the TAB Bistro menu, with stable business internet and daily housekeeping.', listItems: [] },
      { heading: 'Good to know', content: `${p.name}: ${p.facts.length ? p.facts[0] : `${fmtKm(p.roadKm!)} by road from XTSY.`}`, listItems: [
        `Distance: ${away(p)}`,
        'Check-in 12 PM, check-out 11 AM; pay at the hotel',
        'Cats and birds welcome; dogs depending on breed and size',
        'A bonfire every night for in-house guests',
      ] },
      { heading: 'Sources', content: sourcesLine(p), listItems: [] },
    ],
    faqs: [
      { question: `Is there a private room near ${p.short}?`, answer: `Yes. XTSY Travellers Hostel is ${away(p)} and has the King Room with Mountain View (${king()}, 2 guests), the Triple Room with Mountain View (${triple()}, 3 guests) and the Experience by XTSY glass suite (${suite()}).` },
      { question: 'Can a family of three stay together?', answer: `Yes, in the Triple Room with Mountain View, ${triple()} a night for 3 guests.` },
      { question: 'Is food available where I stay?', answer: `Yes. TAB Bistro by XTSY is on site. ${BISTRO_HOURS_SENTENCE}` },
      { question: 'Can I stay for a week or a month?', answer: 'Yes. The workation plans at XTSY include breakfast from the TAB Bistro menu, stable business internet and daily housekeeping.' },
    ],
    keywords: [`private room near ${p.short.toLowerCase()}`, `rooms near ${p.short.toLowerCase()}`, `family room near ${p.short.toLowerCase()}`, `stay near ${p.short.toLowerCase()}`, `accommodation near ${p.short.toLowerCase()}`],
    relatedSlugs: related(slug, p.id === 'neigrihms' ? ['neigrihms-medical-travel-assistance', 'neigrihms-opd-timings-and-departments', 'neigrihms-international-patients'] : [p.id === 'airport' ? 'hostel-near-shillong-airport' : '']).filter(Boolean),
    ctaText: 'Check rooms and book', ctaLink: BOOKING_URL,
  };
}

export const NEW_SHILLONG_PAGES: Page[] = [
  {
    slug: 'new-shillong-township-guide',
    title: 'New Shillong Township Guide: Institutes, Projects & Stays',
    metaDescription: 'New Shillong Township explained: IIM, NIFT, NEIGRIHMS and NEIAH, the new Secretariat (due 2027), the Knowledge City, distances, where to stay and eat.',
    h1: 'New Shillong Township: A Local Guide',
    intro: 'New Shillong Township is Meghalaya\'s planned new city on the eastern side of Shillong, around Mawdiangdiang and Umsawli. It already has IIM Shillong, NIFT Shillong, NEIGRIHMS and NEIAH, and the state\'s new Secretariat and Assembly are being built there. XTSY Travellers Hostel and TAB Bistro are on Mawdiangdiang Road.',
    quickAnswer: 'New Shillong Township covers Mawdiangdiang, Umsawli, Mawkasiang, Mawpdang and Mawkhanu, east of Shillong. Open now: IIM Shillong, NIFT Shillong, Shillong Technology Park, NIELIT, NEIGRIHMS and NEIAH. Being built: the new Secretariat and Legislative Assembly, due in 2027. Planned: an 807-acre Knowledge City at Mawpdang and Mawkhanu.',
    sections: [
      { heading: 'Areas of New Shillong', content: 'The township spreads across several Khasi villages and sectors.', listItems: [
        'Mawdiangdiang: NEIGRIHMS, NEIAH and XTSY Travellers Hostel',
        'Umsawli: IIM Shillong, NIFT Shillong and the new Secretariat site',
        'Mawpdang and Mawkhanu: the planned Knowledge City',
        'Mawdiangdiang falls in the Mawpat community development block; Nongrah and Laitumkhrah are on the Shillong city side',
      ] },
      { heading: 'Open now', content: 'Institutions running in the township today.', listItems: [P.iim, P.nift, P['tech-park'], P.nielit, P['mlcu-sti'], P.neigrihms, P.neiah].map((p) => `${p.name} (${p.locality}): ${p.facts[0]}`) },
      { heading: 'Being built and planned', content: 'Government projects, with their status as reported.', listItems: [P.assembly, P.secretariat, P['knowledge-city']].map((p) => `${p.name} — ${p.status}: ${p.facts.join(' ')}`) },
      { heading: 'Distances from XTSY by road', content: 'Road distances from XTSY Travellers Hostel on Mawdiangdiang Road; allow extra time in traffic and rain.', listItems: [
        ...NS_PLACES.filter((p) => p.roadKm).sort((a, b) => a.roadKm! - b.roadKm!).map((p) => `${p.name}: ${fmtKm(p.roadKm!)}`),
      ] },
      { heading: 'Where to stay and eat', content: `XTSY Travellers Hostel is XTSY's own stay here: dorm beds from ${dorm()}, the King Room at ${king()} and the Experience by XTSY glass suite. TAB Bistro by XTSY is on site. ${BISTRO_HOURS_SENTENCE} For stays elsewhere, the XTSY desk can help find a hotel through its accommodation network.`, listItems: [] },
      { heading: 'Sources', content: `New Shillong (Wikipedia); Hub Network, 27 Aug 2026; Lokmat Times, 8 May 2025; IIM Shillong, NIFT Shillong, NEIGRIHMS and NEIAH official sites. Road distances confirmed by XTSY. Checked ${NS_CHECKED}.`, listItems: [] },
    ],
    faqs: [
      { question: 'Where is New Shillong Township?', answer: 'On the eastern side of Shillong, around Mawdiangdiang and Umsawli, with the Knowledge City planned at Mawpdang and Mawkhanu.' },
      { question: 'When will the new Meghalaya Secretariat open?', answer: 'The Secretariat and Assembly at Umsawli are under construction, with completion targeted for 2027 as reported in August 2026. The foundation stone was laid on 21 January 2025.' },
      { question: 'How far is XTSY from Zostel Shillong and Windermere Resort?', answer: `By road, XTSY Travellers Hostel is ${fmtKm(P.zostel.roadKm!)} from Zostel Shillong and ${fmtKm(P.windermere.roadKm!)} from Windermere Resort, Shillong.` },
      { question: 'Which institutes are in New Shillong?', answer: 'IIM Shillong and NIFT Shillong at Umsawli, and NEIGRIHMS and NEIAH at Mawdiangdiang.' },
      { question: 'How far is New Shillong from Police Bazar?', answer: `XTSY on Mawdiangdiang Road is ${POLICE_BAZAR_KM} km from Police Bazar by road.` },
    ],
    keywords: ['new shillong township', 'new shillong', 'mawdiangdiang', 'umsawli', 'new shillong secretariat', 'new shillong knowledge city'],
    relatedSlugs: related('new-shillong-township-guide'),
    ctaText: 'Book XTSY in New Shillong', ctaLink: BOOKING_URL,
  },
  stayPage('stay-near-iim-shillong', P.iim, 'Useful for candidates for interviews, visiting faculty, parents and executive-education participants.'),
  stayPage('stay-near-nift-shillong', P.nift, 'Useful for parents on admission and convocation days, jury members and visiting designers.'),
  stayPage('stay-near-neigrims', P.neigrihms, 'Useful for families visiting the hospital and medical conference delegates.', [{ question: 'Is NEIGRIHMS emergency open at night?', answer: 'Yes. NEIGRIHMS runs its emergency unit 24x7, according to the institute.' }]),
  stayPage('stay-near-neiah', P.neiah, 'Useful for visitors to the Ayurveda and Homoeopathy hospital and its OPD.'),
  stayPage('stay-near-mlcu-shillong', P.mlcu, 'Useful for parents, exam candidates and visiting faculty.'),
  stayPage('stay-near-nielit-shillong', P.nielit, 'Useful for students on short courses, exam candidates and visiting trainers.'),
  stayPage('stay-near-shillong-technology-park', P['tech-park'], 'Useful for visiting engineers, clients and new joiners at the IT park; the hostel has stable business internet.'),
  stayPage('stay-near-nehu', P.nehu, 'For NEHU visits, XTSY is a quieter base on the New Shillong side of the city.'),
  stayPage('stay-near-laitumkhrah-shillong', P.laitumkhrah, 'For college visits in Laitumkhrah, XTSY is a quieter base on the New Shillong side.'),
  stayPage('hostel-near-meghalaya-assembly', P.assembly, 'Useful for officials, journalists and contractors working around the new Assembly and Secretariat sites.'),
  stayPage('hostel-near-mlcu-sti-hub', P['mlcu-sti'], 'Useful for fellows, trainers and visitors to the hub.'),
  stayPage('hostel-near-police-bazar-shillong', P['police-bazar'], 'XTSY is away from the city-centre traffic, on the quieter New Shillong side.'),
  stayPage('hostel-near-windermere-resort-shillong', P.windermere, 'XTSY Travellers Hostel offers dorm beds, a women-only dorm and private rooms on the New Shillong side.'),
  stayPage('hostel-near-zostel-shillong', P.zostel, 'XTSY Travellers Hostel offers dorm beds, a women-only dorm and private rooms on the New Shillong side.'),
  { ...stayPage('hostel-near-shillong-airport', P.airport, 'Shillong Airport is at Umroi, north of the city; most travellers still fly into Guwahati, which has far more flights.'),
    title: 'Hostel near Shillong Airport (Umroi): XTSY, New Shillong',
    h1: 'Hostel near Shillong Airport (Umroi)' },
  restaurantPage('restaurant-near-iim-shillong', P.iim),
  restaurantPage('restaurant-near-nift-shillong', P.nift),
  restaurantPage('restaurant-near-neigrims-shillong', P.neigrihms),
  restaurantPage('restaurant-near-neiah-shillong', P.neiah),
  restaurantPage('restaurant-near-mlcu-shillong', P.mlcu),
];

export const ROOMS_PAGES = Object.keys(ROOMS_SLUG_BASE).map((id) => roomsPage(P[id]));
NEW_SHILLONG_PAGES.push(...ROOMS_PAGES);

/**
 * Private rooms in Shillong (owner, 10 Dec 2026): wins back the searches for family and couple rooms
 * in Shillong ("homestay in Shillong", "Shillong homestay price") without using that word, since
 * XTSY is not a homestay. The old homestay addresses for Shillong now 301 here (removedPages.ts).
 */
NEW_SHILLONG_PAGES.push({
  slug: 'private-rooms-in-shillong',
  title: 'Private Rooms in Shillong: Family & Couple Rooms | XTSY',
  metaDescription: `Private rooms in Shillong with mountain views: King Room ${king()} for 2, Triple Room ${triple()} for 3, glass suite ${suite()}. Food on site, pets welcome.`,
  h1: 'Private Rooms in Shillong',
  intro: `Looking for a quiet, homely room in Shillong for your family or the two of you? XTSY Travellers Hostel on Mawdiangdiang Road, New Shillong Township, has private rooms with mountain views among the pines, TAB Bistro in the same building, a bonfire every night and a desk that plans your day trips. It is about 12 km from Police Bazaar, on the green side of the city.`,
  quickAnswer: `Private rooms at XTSY in New Shillong: King Room with Mountain View ${king()} a night for 2 guests, Triple Room with Mountain View ${triple()} for 3, and the Experience by XTSY glass suite ${suite()} for 2 (stay only). Dorm beds start at ${dorm()}. Pay at the hotel; check-in 12 PM, check-out 11 AM.`,
  sections: [
    { heading: 'Rooms and prices', content: 'Per room per night, from the live booking inventory. Breakfast is ordered from the TAB Bistro menu.', listItems: [
      `King Room with Mountain View: ${king()}, 2 guests`,
      `Triple Room with Mountain View: ${triple()}, 3 guests, for families and friends`,
      `Experience by XTSY glass suite: ${suite()}, 2 guests, stay only`,
      `Travelling alone on a smaller spend? Dorm beds from ${dorm()}, including a women-only dorm`,
    ] },
    { heading: 'Why families and couples pick it', content: 'A small, friendly place rather than a big hotel.', listItems: [
      'Mountain views and pine forest around the building',
      'TAB Bistro on site for breakfast and dinner, with lunch on pre-order',
      'A bonfire every night for guests',
      'Cats and birds welcome; dogs depending on breed and size',
      'The desk arranges cabs and day trips to Cherrapunji, Dawki and Laitlum',
    ] },
    { heading: 'Location', content: 'Mawdiangdiang Road, New Shillong Township: 2.2 km from NEIGRIHMS, 3.1 km from IIM Shillong, 12 km from Police Bazaar and 42 km from Shillong Airport. It suits people visiting the institutes and hospital in New Shillong, and anyone who wants a quiet base outside the city centre.', listItems: [] },
    { heading: 'Longer stays', content: 'Staying a week or a month? The workation plans include breakfast from the TAB Bistro menu, stable business internet and daily housekeeping.', listItems: [] },
  ],
  faqs: [
    { question: 'How much is a private room in Shillong at XTSY?', answer: `King Room with Mountain View ${king()} a night for 2 guests, Triple Room with Mountain View ${triple()} for 3, and the Experience by XTSY glass suite ${suite()} for 2, stay only.` },
    { question: 'Is there a family room in Shillong?', answer: `Yes. The Triple Room with Mountain View sleeps 3 at ${triple()} a night. Larger families can book two rooms side by side; ask the desk.` },
    { question: 'Is there a room in Shillong under ₹1,000?', answer: `Private rooms start at ${king()}. For under ₹1,000 a night, XTSY's dorm beds start at ${dorm()}, with a women-only dorm.` },
    { question: 'Is food available?', answer: `Yes. TAB Bistro by XTSY is in the same building. ${BISTRO_HOURS_SENTENCE}` },
    { question: 'Is it in Police Bazaar?', answer: 'No. XTSY is in New Shillong Township, about 12 km from Police Bazaar. The desk can book a cab into the city.' },
    { question: 'Are pets allowed?', answer: 'Cats and birds are welcome; dogs depending on breed and size. Ask the desk about any extra charge.' },
  ],
  keywords: ['private rooms in shillong', 'family room in shillong', 'couple room shillong', 'rooms in shillong with mountain view', 'shillong room price', 'stay in shillong for family'],
  relatedSlugs: related('private-rooms-in-shillong', ['rooms-near-iim-shillong', 'stay-near-iim-shillong', 'shillong-dormitory']).filter(Boolean),
  ctaText: 'Check rooms and book', ctaLink: BOOKING_URL,
} as Page);

export const NEW_SHILLONG_NEW_SLUGS = [...ROOMS_PAGES.map((p) => p.slug), 'private-rooms-in-shillong', 'new-shillong-township-guide', 'stay-near-neiah', 'stay-near-mlcu-shillong', 'stay-near-laitumkhrah-shillong', 'stay-near-nielit-shillong', 'stay-near-shillong-technology-park', 'hostel-near-meghalaya-assembly', 'hostel-near-mlcu-sti-hub', 'hostel-near-windermere-resort-shillong', 'hostel-near-zostel-shillong'];
export const NEW_SHILLONG_NEW_PAGES: SEOPageData[] = NEW_SHILLONG_PAGES.filter((p) => NEW_SHILLONG_NEW_SLUGS.includes(p.slug)).map((p) => ({
  // The hub sits with accommodation; stay and rooms pages with hostels, inside the category caps.
  ...p, category: p.slug === 'new-shillong-township-guide' ? 'accommodation' : 'hostels', schemaType: 'Article',
}) as SEOPageData);
export { wa as nsWhatsApp };
