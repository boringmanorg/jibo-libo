/**
 * India discovery pages (owner, 12 Dec 2026): "where to travel in India right now" and pages like it,
 * all of India with Sikkim left out. 30 pages, built from indiaDiscoveryCatalogue.ts so every list
 * uses the same seasons and reasons:
 *   - the "right now" hub (the visible list puts the current month first: indiaDiscoveryNow.ts)
 *   - 12 month pages, 3 season pages
 *   - New Year 2026–27 and long weekends 2027 (dates from the DoPT gazetted list, O.M. 16 Jul 2026)
 *   - solo, couples (with honeymoons: honeymoon offers stay Meghalaya-only) and family pages
 *   - weekend getaways from 8 cities (road distances: OSRM, 12 Dec 2026)
 * XTSY regions (Northeast, Nepal, Bhutan, Kerala, Tamil Nadu) lead each list and link to XTSY pages.
 * XTSY owns no stay outside New Shillong Township; elsewhere it plans trips with hotels from its
 * network, or the pages are plain editorial advice.
 */
import type { SEOPageData } from './seoPages';
import { DESTINATIONS, MONTHS, SEASON_OF_MONTH, XTSY_REGIONS, destinationById, type Destination, type Season, type TravellerType } from './indiaDiscoveryCatalogue';
import { SATURDAY_GROUP_TOUR } from './saturdayGroupTour';

type Page = Omit<SEOPageData, 'category' | 'schemaType'> & { quickAnswer: string };

const CHECKED = '12 Dec 2026';
const SITE = 'https://xtsy.one';
const WA = 'https://wa.me/918837317070?text=Hi%2C%20I%27d%20like%20help%20planning%20a%20trip';
export const HUB_SLUG = 'where-to-travel-in-india-right-now';
const monthSlug = (m: number) => `places-to-visit-in-india-in-${MONTHS[m - 1].toLowerCase()}`;
const SEASON_SLUG: Record<'winter' | 'summer' | 'monsoon', string> = {
  winter: 'places-to-visit-in-india-in-winter', summer: 'places-to-visit-in-india-in-summer', monsoon: 'places-to-visit-in-india-in-monsoon',
};
const SOURCES_SEASONAL = `Seasonal advice: XTSY editorial, from each destination’s usual weather and opening seasons; check park and road status before you go. Checked ${CHECKED}.`;
const PLAN_WITH_XTSY = {
  heading: 'Plan it with XTSY',
  content: 'XTSY plans trips in Northeast India, Nepal, Bhutan, Kerala and Tamil Nadu, with hotels from its network and its own hostel in New Shillong Township. Message the desk with your dates.',
  listItems: [
    `Meghalaya & Guwahati Saturday group tour: ${SATURDAY_GROUP_TOUR.duration}, ₹${SATURDAY_GROUP_TOUR.pricePerPerson.toLocaleString('en-IN')} per person, ${SATURDAY_GROUP_TOUR.schedule} (minimum ${SATURDAY_GROUP_TOUR.minGroup} guests)`,
    'Nepal and Bhutan trips from India, planned on WhatsApp',
    'Kerala and Tamil Nadu tours: backwaters, tea hills and temple towns',
    'Car rentals and cars with drivers from Guwahati',
  ],
};

const seasonOf = (m: number): Season => SEASON_OF_MONTH[m - 1];
const g = (slug: string) => `/guides/${slug}`;
/** Links to XTSY pages for the picks that have one (deduplicated, at most 6). */
const xtsyLinks = (ds: Destination[]) => {
  const seen = new Set<string>();
  return ds.filter((d) => d.link && !seen.has(d.link) && seen.add(d.link)).slice(0, 6).map((d) => ({ to: d.link!, label: `${d.name} with XTSY` }));
};
const reason = (d: Destination, s: Season): string => d.why[s] ?? Object.values(d.why)[0] ?? '';
const label = (d: Destination) => `${d.name} (${d.state})`;
const monthList = (ms: number[]) => {
  const sorted = [...ms].sort((a, b) => a - b).map((m) => MONTHS[m - 1].slice(0, 3));
  return sorted.join(', ');
};

/** Up to `n` picks: XTSY regions first (at most `xtsyMax`), then the rest in catalogue order. */
function pick(match: (d: Destination) => boolean, n = 10, xtsyMax = 4): Destination[] {
  const ok = DESTINATIONS.filter(match);
  const ours = ok.filter((d) => XTSY_REGIONS.has(d.region)).slice(0, xtsyMax);
  const rest = ok.filter((d) => !XTSY_REGIONS.has(d.region));
  return [...ours, ...rest].slice(0, n);
}
const picksForMonth = (m: number, n = 10) => pick((d) => d.months.includes(m), n);

/** Recurring festivals and events by month. Dated ones are 2027 central-government dates (DoPT). */
const WHATS_ON: Record<number, string[]> = {
  1: ['Pongal and Makar Sankranti, mid-January (Tamil Nadu, Gujarat kite festival)', 'Republic Day, 26 January 2027 (Tuesday)', 'Rann Utsav season in Kutch'],
  2: ['Jaisalmer Desert Festival, usually February', 'Khajuraho Dance Festival, usually February', 'Goa Carnival, February or March before Lent'],
  3: ['Holi, 23 March 2027 (Tuesday)', 'Chapchar Kut in Mizoram, usually early March', 'International Yoga Festival, Rishikesh, usually March', 'Good Friday, 26 March 2027'],
  4: ['Rongali Bihu in Assam, mid-April', 'Shad Suk Mynsiem dances in Shillong, April', 'Tulip Garden season in Srinagar', 'Paro Tsechu in Bhutan, spring (dates follow the lunar calendar)'],
  5: ['Buddha Purnima, 20 May 2027 (Thursday)', 'Ooty flower show, May', 'Spring trekking season in Nepal'],
  6: ['Monsoon reaches Kerala around 1 June', 'Hemis festival in Ladakh, June or July (lunar calendar)', 'Dzükou lilies in Nagaland'],
  7: ['Behdienkhlam in Jowai, Meghalaya, July', 'Valley of Flowers in bloom', 'Waterfall season in Cherrapunji'],
  8: ['Independence Day, 15 August 2027 (Sunday)', 'Nehru Trophy snake boat race, Alleppey, usually the second Saturday of August', 'Onam, August or September'],
  9: ['Ziro Festival of Music, usually late September', 'Ganesh Chaturthi, August or September', 'Rafting reopens in Rishikesh'],
  10: ['Dussehra, 9 October 2027 (Saturday), and Durga Puja before it', 'Diwali, 29 October 2027 (Friday)', 'Mysuru Dasara', 'Dashain in Nepal'],
  11: ['Cherry Blossom Festival in Shillong, November', 'Wangala in the Garo Hills, November', 'Pushkar camel fair, October or November', 'Guru Nanak Jayanti, 14 November 2027 (Sunday)', 'Raas Mahotsav on Majuli'],
  12: ['Hornbill Festival, Kohima, 1–10 December', 'Christmas in Shillong, Aizawl and Goa; Christmas Day 2027 is a Saturday', 'New Year’s Eve: book stays early'],
};

const avoidForMonth = (m: number) => DESTINATIONS.filter((d) => d.avoid?.months.includes(m));

// ── Month pages ────────────────────────────────────────────────────────────────────────────────
const SEASON_INTRO: Record<Season, string> = {
  winter: 'Winter is India’s main travel season: dry, sunny days across the plains, deserts and coasts, cold nights in the hills and snow in the high Himalaya.',
  summer: 'Summer heats up the plains, so this is hill-station season: Ooty, Kodaikanal, Manali, Kashmir, Darjeeling and the Northeast stay pleasant.',
  monsoon: 'The monsoon turns the Western Ghats and the Northeast green and fills the waterfalls, while the rain-shadow deserts of Ladakh and Spiti stay dry and open.',
  postmonsoon: 'After the rains, almost everywhere is at its best: clear skies, full waterfalls, green hills and the festival season.',
};

function monthPage(m: number): Page {
  const name = MONTHS[m - 1];
  const s = seasonOf(m);
  const picks = picksForMonth(m);
  const avoid = avoidForMonth(m);
  const prev = ((m + 10) % 12) + 1;
  const next = (m % 12) + 1;
  const ne = destinationById('shillong');
  return {
    slug: monthSlug(m),
    title: `Places to Visit in India in ${name}: ${picks.length} Best Picks`,
    metaDescription: `Where to go in India in ${name}: ${picks.length} places at their best, from ${picks.slice(0, 2).map((d) => d.name).join(' to ')}, plus what’s on and where to skip.`,
    h1: `Places to Visit in India in ${name}`,
    intro: `${SEASON_INTRO[s]} These are the places at their best in ${name}, with the reason for each, the festivals worth timing a trip around and the places to skip this month.`,
    quickAnswer: `In ${name}, go to ${picks.slice(0, 4).map((d) => d.name).join(', ')} or ${picks[4]?.name ?? picks[0].name}. ${reason(picks[0], s)}`,
    sections: [
      { heading: `Best places in India in ${name}`, content: `${picks.length} picks for ${name}; the first are where XTSY can plan the trip.`, listItems: picks.map((d) => `${label(d)}: ${reason(d, s)}`), links: xtsyLinks(picks) },
      { heading: `What’s on in ${name}`, content: 'Festivals and events worth planning around (lunar-calendar dates move each year):', listItems: WHATS_ON[m] },
      ...(avoid.length ? [{ heading: `Where to skip in ${name}`, content: 'Better another month:', listItems: avoid.map((d) => `${d.name}: ${d.avoid!.why}`) }] : []),
      PLAN_WITH_XTSY,
      { heading: 'Sources', content: `${SOURCES_SEASONAL} 2027 holiday dates: Government of India, DoPT O.M. dated 16 July 2026.`, listItems: [] },
    ],
    faqs: [
      { question: `Which is the best place to visit in India in ${name}?`, answer: `${picks[0].name}: ${reason(picks[0], s)} Also good in ${name}: ${picks.slice(1, 4).map((d) => d.name).join(', ')}.` },
      { question: `Is ${name} a good time to visit Meghalaya?`, answer: ne.months.includes(m) ? `Yes. ${reason(ne, s)}` : `It is not the best month. Shillong and Cherrapunji are at their best from October to April, and for waterfalls in the monsoon.` },
      { question: `Where should I avoid travelling in India in ${name}?`, answer: avoid.length ? avoid.slice(0, 4).map((d) => `${d.name} (${d.avoid!.why})`).join('; ') + '.' : `Nowhere major is closed in ${name}; check local weather before you go.` },
    ],
    keywords: [`places to visit in india in ${name.toLowerCase()}`, `best places to visit in ${name.toLowerCase()} in india`, `where to travel in ${name.toLowerCase()} india`, `${name.toLowerCase()} trip india`],
    relatedSlugs: [HUB_SLUG, monthSlug(prev), monthSlug(next), SEASON_SLUG[s === 'postmonsoon' ? 'winter' : s]],
    ctaText: 'Plan your trip on WhatsApp', ctaLink: WA,
  };
}

// ── Season pages ───────────────────────────────────────────────────────────────────────────────
const SEASON_MONTHS: Record<'winter' | 'summer' | 'monsoon', number[]> = { winter: [12, 1, 2], summer: [3, 4, 5], monsoon: [6, 7, 8, 9] };
const SEASON_NAME = { winter: 'Winter', summer: 'Summer', monsoon: 'Monsoon' } as const;

function seasonPage(s: 'winter' | 'summer' | 'monsoon'): Page {
  const ms = SEASON_MONTHS[s];
  const picks = pick((d) => ms.filter((m) => d.months.includes(m)).length >= 2 && !!d.why[s], 12, 5);
  const span = `${MONTHS[ms[0] - 1]}–${MONTHS[ms[ms.length - 1] - 1]}`;
  return {
    slug: SEASON_SLUG[s],
    title: `Places to Visit in India in ${SEASON_NAME[s]}: 12 Best Picks`,
    metaDescription: `Where to go in India in ${s} (${span}): 12 places at their best, which months suit each, and where to skip.`,
    h1: `Places to Visit in India in ${SEASON_NAME[s]}`,
    intro: `${SEASON_INTRO[s]} Each pick below says which months suit it.`,
    quickAnswer: `In ${s}, try ${picks.slice(0, 5).map((d) => d.name).join(', ')}. ${reason(picks[0], s)}`,
    sections: [
      { heading: `Best places in India in ${s}`, content: `Twelve picks for ${span}:`, listItems: picks.map((d) => `${label(d)}: ${reason(d, s)} Best: ${monthList(d.months.filter((m) => ms.includes(m)))}.`), links: xtsyLinks(picks) },
      { heading: 'Month by month', content: 'Each month has its own page:', listItems: ms.map((m) => `${MONTHS[m - 1]}: ${picksForMonth(m, 4).map((d) => d.name).join(', ')}`), links: ms.map((m) => ({ to: g(monthSlug(m)), label: `India in ${MONTHS[m - 1]}` })) },
      PLAN_WITH_XTSY,
      { heading: 'Sources', content: SOURCES_SEASONAL, listItems: [] },
    ],
    faqs: [
      { question: `Which is the best place to visit in India in ${s}?`, answer: `${picks[0].name}: ${reason(picks[0], s)}` },
      { question: `Is the Northeast good in ${s}?`, answer: reason(destinationById('shillong'), s) },
    ],
    keywords: [`places to visit in india in ${s}`, `best ${s} destinations in india`, `${s} trip india`, `where to go in ${s} in india`],
    relatedSlugs: [HUB_SLUG, ...ms.map(monthSlug)],
    ctaText: 'Plan your trip on WhatsApp', ctaLink: WA,
  };
}

// ── The "right now" hub: one section per month (the page shows the current month first) ──────
function hubPage(): Page {
  return {
    slug: HUB_SLUG,
    title: 'Where to Travel in India Right Now: This Month’s Best Picks',
    metaDescription: 'Where to travel in India right now: this month’s best places first, then every month after, with festivals worth timing and where to skip.',
    h1: 'Where to Travel in India Right Now',
    intro: 'The right place depends on the month. The list at the top is for this month, then next month, then the rest of the year, each with places at their best and why. Northeast India, Nepal, Bhutan, Kerala and Tamil Nadu come first, because XTSY can plan those trips end to end.',
    quickAnswer: 'In winter (December–February) go to Rajasthan, Kerala’s backwaters, Goa or Meghalaya; in summer (March–May) to the hills: Ooty, Kodaikanal, Kashmir, Manali, Darjeeling or Tawang; in the monsoon (June–September) to Ladakh and Spiti, or to green Cherrapunji and the Western Ghats; after the rains (October–November) almost everywhere is at its best.',
    sections: [
      ...MONTHS.map((name, i) => {
        const m = i + 1;
        return { heading: `${name}`, content: `${SEASON_INTRO[seasonOf(m)].split(':')[0].split('.')[0]}. Full list: places to visit in India in ${name}.`, listItems: picksForMonth(m, 6).map((d) => `${label(d)}: ${reason(d, seasonOf(m))}`), links: [{ to: g(monthSlug(m)), label: `All picks for ${name}` }, ...xtsyLinks(picksForMonth(m, 6)).slice(0, 3)] };
      }),
      PLAN_WITH_XTSY,
      { heading: 'Sources', content: SOURCES_SEASONAL, listItems: [] },
    ],
    faqs: [
      { question: 'Where should I travel in India right now?', answer: 'Check the first list on this page: it shows the places at their best this month. In December and January that means Rajasthan, Kerala, Goa, the Rann of Kutch and Meghalaya; in May, the hills; in July, Ladakh and Spiti.' },
      { question: 'What is the best time to travel in India?', answer: 'October to March suits most of India: the plains, deserts, coasts and the Northeast are dry and comfortable. The high Himalaya (Ladakh, Spiti) is best from June to September.' },
      { question: 'Where is good in India during the monsoon?', answer: 'Ladakh and Spiti stay dry in the rain shadow; the Valley of Flowers blooms; and Cherrapunji, Coorg and Munnar are at their greenest if you like rain.' },
    ],
    keywords: ['where to travel in india right now', 'where to travel in india now', 'best place to visit in india right now', 'where to go in india this month', 'best time to travel india'],
    relatedSlugs: ['where-to-go-in-india-2027', 'best-time-to-visit-india', monthSlug(1), SEASON_SLUG.winter, SEASON_SLUG.summer, SEASON_SLUG.monsoon],
    ctaText: 'Plan your trip on WhatsApp', ctaLink: WA,
  };
}

// ── New Year 2026–27 ───────────────────────────────────────────────────────────────────────────
const NEW_YEAR_PICKS: [string, string][] = [
  ['shillong', 'Christmas lights are still up, New Year’s Eve is busy in the city centre and 1 January is picnic day across the hills. At XTSY in New Shillong Township there is a bonfire every night for in-house guests.'],
  ['nagaland', 'Kohima is quiet after the Hornbill Festival; clear, cold days for Dzükou and Khonoma.'],
  ['alleppey', 'A houseboat night on the backwaters, away from crowds.'],
  ['kochi', 'The Fort Kochi Carnival, with its New Year’s Eve bonfire, is one of Kerala’s best-known celebrations.'],
  ['goa', 'the best-known New Year’s Eve parties in India, on the beaches of the north.'],
  ['jaisalmer', 'Desert camps under the stars, with music by the dunes.'],
  ['kashmir', 'A chance of snow in Gulmarg for a white New Year.'],
  ['pondicherry', 'Promenade crowds at midnight and quiet beaches the next morning.'],
  ['andaman', 'Calm seas and clear water at Havelock and Neil.'],
  ['hampi', 'Sunrise over the boulders on 1 January.'],
];
function newYearPage(): Page {
  return {
    slug: 'new-year-trips-in-india',
    title: 'New Year Trips in India 2026–27: 10 Places to Ring It In',
    metaDescription: 'New Year trips in India for 2026–27: where to spend New Year’s Eve, from Shillong and Kerala to Goa, Jaisalmer and Gulmarg, and when to book.',
    h1: 'New Year Trips in India, 2026–27',
    intro: 'New Year’s Eve 2026 falls on a Thursday, so 31 December to Sunday 3 January makes a four-day break with a day or two off. It is peak season everywhere: book stays and transport early.',
    quickAnswer: 'For parties, Goa; for a hill-town New Year with Christmas lights still up, Shillong; for calm, a Kerala houseboat or the Andamans; for desert stars, Jaisalmer; for a chance of snow, Gulmarg.',
    sections: [
      { heading: '10 places for New Year in India', content: 'What each one is like on New Year:', listItems: NEW_YEAR_PICKS.map(([id, why]) => `${label(destinationById(id))}: ${why}`), links: [{ to: g('christmas-in-shillong'), label: 'Christmas in Shillong' }, ...xtsyLinks(NEW_YEAR_PICKS.map(([id]) => destinationById(id)))] },
      { heading: 'Booking tips', content: 'The last week of December is the year’s busiest:', listItems: ['Book stays now; prices rise as rooms fill', 'Fix airport and station transfers in advance', 'Plan day trips for 1 or 2 January early in the morning', 'Check whether restaurants open on 1 January'] },
      PLAN_WITH_XTSY,
      { heading: 'Sources', content: SOURCES_SEASONAL, listItems: [] },
    ],
    faqs: [
      { question: 'Where is the best place to celebrate New Year in India?', answer: 'Goa for parties; Shillong for a festive hill town; Kerala for a calm houseboat New Year; Jaisalmer for the desert; Gulmarg for a chance of snow.' },
      { question: 'Is Shillong good for New Year?', answer: 'Yes. Christmas lights are still up, the city centre is busy on New Year’s Eve and families picnic on 1 January. Book early: it is peak season.' },
    ],
    keywords: ['new year trip india', 'new year destinations india', 'where to celebrate new year in india', 'new year 2027 trip', 'new year in shillong'],
    relatedSlugs: ['christmas-in-shillong', monthSlug(12), monthSlug(1), HUB_SLUG],
    ctaText: 'Plan a New Year trip on WhatsApp', ctaLink: WA,
  };
}

// ── Long weekends 2027 (DoPT gazetted holidays, central government offices) ─────────────────────
const LONG_WEEKENDS: { when: string; how: string; m: number }[] = [
  { when: 'Sat 23 – Tue 26 January', how: 'Republic Day is a Tuesday: take Monday 25 off for four days.', m: 1 },
  { when: 'Sat 20 – Sun 28 March', how: 'Holi (Tue 23) and Good Friday (Fri 26): take Monday, Wednesday and Thursday off for nine days, or just Fri 26 – Sun 28 with no leave.', m: 3 },
  { when: 'Thu 15 – Mon 19 April', how: 'Ram Navami (Thu 15) and Mahavir Jayanti (Mon 19): take Friday 16 off for five days.', m: 4 },
  { when: 'Sat 15 – Sun 23 May', how: 'Id-ul-Zuha (Mon 17) and Buddha Purnima (Thu 20): no leave for Sat 15 – Mon 17, or take three days off for nine days. Id dates can move by a day with the moon.', m: 5 },
  { when: 'Fri 29 – Sun 31 October', how: 'Diwali is a Friday: a three-day weekend with no leave.', m: 10 },
];
function longWeekendsPage(): Page {
  return {
    slug: 'long-weekends-2027-india-trips',
    title: 'Long Weekends 2027 in India: Dates and Where to Go',
    metaDescription: 'Every long weekend in 2027 from the central government holiday list, the leave to take for each, and where in India is at its best on those dates.',
    h1: 'Long Weekends in 2027, and Where to Go',
    intro: 'These are the 2027 long weekends from the central government’s gazetted holiday list. State and company holiday lists differ, so check yours. For each, the places listed are at their best that month.',
    quickAnswer: 'The longest 2027 breaks are Holi and Good Friday in March (up to nine days with three days’ leave) and Id-ul-Zuha with Buddha Purnima in May (also up to nine days). Republic Day gives four days with one day off; Diwali on Friday 29 October gives a free three-day weekend.',
    sections: [
      ...LONG_WEEKENDS.map((w) => ({ heading: w.when, content: w.how, listItems: picksForMonth(w.m, 5).map((d) => `${label(d)}: ${reason(d, seasonOf(w.m))}`), links: [{ to: g(monthSlug(w.m)), label: `India in ${MONTHS[w.m - 1]}` }] })),
      { heading: 'Holidays that fall on weekends in 2027', content: 'No extra day off for these:', listItems: ['Independence Day and Milad-un-Nabi, Sunday 15 August', 'Gandhi Jayanti, Saturday 2 October', 'Dussehra, Saturday 9 October', 'Guru Nanak Jayanti, Sunday 14 November', 'Christmas, Saturday 25 December'] },
      PLAN_WITH_XTSY,
      { heading: 'Sources', content: `Government of India, Department of Personnel and Training: list of gazetted holidays for 2027 for central government offices in Delhi/New Delhi, O.M. dated 16 July 2026. ${SOURCES_SEASONAL}`, listItems: [] },
    ],
    faqs: [
      { question: 'How many long weekends are there in 2027?', answer: 'Five, from the central government list: Republic Day (January), Holi and Good Friday (March), Ram Navami and Mahavir Jayanti (April), Id-ul-Zuha and Buddha Purnima (May) and Diwali (October).' },
      { question: 'What is the longest break in 2027?', answer: 'Nine days twice: 20–28 March around Holi and Good Friday, and 15–23 May around Id-ul-Zuha and Buddha Purnima, each with three days’ leave.' },
    ],
    keywords: ['long weekends 2027', 'long weekend 2027 india', '2027 holidays india trip', 'long weekend trips india 2027'],
    relatedSlugs: [HUB_SLUG, monthSlug(3), monthSlug(5), monthSlug(10)],
    ctaText: 'Plan a long weekend on WhatsApp', ctaLink: WA,
  };
}

// ── Traveller-type pages ───────────────────────────────────────────────────────────────────────
const TYPE_PAGES: { type: TravellerType; slug: string; title: string; h1: string; who: string; keywords: string[] }[] = [
  { type: 'solo', slug: 'best-solo-trips-in-india', title: 'Best Solo Trips in India: 12 Places and When to Go', h1: 'Best Solo Trips in India', who: 'solo travellers: places with hostels, easy transport and other travellers to meet', keywords: ['solo trip india', 'best places for solo trip in india', 'solo travel india destinations'] },
  { type: 'couple', slug: 'best-trips-for-couples-in-india', title: 'Best Trips for Couples in India: 12 Places, Best Months', h1: 'Best Trips for Couples in India', who: 'couples and honeymooners: scenery, quiet stays and things to do together', keywords: ['couple trip india', 'romantic places in india for couples', 'best places for couples in india', 'romantic getaways india', 'best places for honeymoon in india'] },
  { type: 'family', slug: 'best-family-trips-in-india', title: 'Best Family Trips in India: 12 Places, Best Months', h1: 'Best Family Trips in India', who: 'families: easy travel, safe stays and something for every age', keywords: ['family trip india', 'best family destinations in india', 'family vacation india'] },
];
function typePage(t: (typeof TYPE_PAGES)[number]): Page {
  const picks = pick((d) => d.types.includes(t.type) || (t.type === 'couple' && d.types.includes('honeymoon')), 12, 5);
  const best = (d: Destination) => reason(d, seasonOf(d.months[0]));
  return {
    slug: t.slug,
    title: t.title,
    metaDescription: `${t.h1}: 12 places for ${t.who.split(':')[0]}, with the best months for each, from ${picks.slice(0, 2).map((d) => d.name).join(' to ')}.`,
    h1: t.h1,
    intro: `Picked for ${t.who}. Each place lists the months it is at its best, so you can match it to your dates.`,
    quickAnswer: `Try ${picks.slice(0, 5).map((d) => d.name).join(', ')}. The best month matters as much as the place: check each one’s months below.`,
    sections: [
      { heading: `12 places for ${t.type === 'solo' ? 'a solo trip' : t.type === 'couple' ? 'couples' : 'families'}`, content: 'With the best months for each:', listItems: picks.map((d) => `${label(d)}: ${best(d)} Best: ${monthList(d.months)}.`), links: [...xtsyLinks(picks), ...(t.type === 'couple' ? [{ to: g('meghalaya-honeymoon-package'), label: 'Meghalaya honeymoon with XTSY' }] : [])] },
      ...(t.type === 'solo' ? [{ heading: 'Staying solo in Shillong', content: 'XTSY Travellers Hostel in New Shillong Township has mixed and women-only dorms, a bonfire every night for in-house guests and TAB Bistro on site; the desk plans day trips and cars.', listItems: [] }] : []),
      PLAN_WITH_XTSY,
      { heading: 'Sources', content: SOURCES_SEASONAL, listItems: [] },
    ],
    faqs: [
      ...(t.type === 'couple' ? [{ question: 'Where should we go in India for a honeymoon?', answer: `For beaches, the Andaman Islands (November–April); for backwaters, an Alleppey houseboat; for hills, Munnar, Kashmir or Shillong. XTSY plans honeymoon trips in Meghalaya.` }] : []),
      { question: `Which is the best place in India for ${t.type === 'solo' ? 'a solo trip' : t.type === 'couple' ? 'couples' : 'a family trip'}?`, answer: `${picks[0].name}, at its best in ${monthList(picks[0].months)}. Also consider ${picks.slice(1, 4).map((d) => d.name).join(', ')}.` },
    ],
    keywords: t.keywords,
    relatedSlugs: [HUB_SLUG, monthSlug(1), SEASON_SLUG.winter, 'new-year-trips-in-india'],
    ctaText: 'Plan your trip on WhatsApp', ctaLink: WA,
  };
}

// ── Weekend getaways from 8 cities (road km: OSRM, 12 Dec 2026) ─────────────────────────────────
interface Getaway { name: string; km: number; why: string; best: string; link?: string }
const trip = (km: number) => (km <= 120 ? 'day trip or overnight' : km <= 350 ? 'weekend' : 'long weekend');
const CITY_GETAWAYS: { city: string; slug: string; intro: string; list: Getaway[] }[] = [
  { city: 'Guwahati', slug: 'weekend-getaways-from-guwahati', intro: 'Guwahati is the gateway to the Northeast: Meghalaya’s hills, Assam’s national parks and Arunachal’s foothills are all a few hours away.', list: [
    { name: 'Shillong', km: 99, why: 'The hill capital of Meghalaya, with cafés, Ward’s Lake and day trips to Laitlum and Elephant Falls. XTSY’s hostel is in New Shillong Township, 110 km from Guwahati.', best: 'Oct–May', link: '/guides/meghalaya-travel-guide' },
    { name: 'Cherrapunji (Sohra)', km: 148, why: 'Nohkalikai Falls, Seven Sisters Falls and the living root bridges.', best: 'Oct–Mar; Jun–Sep for waterfalls', link: '/destinations/meghalaya/cherrapunji' },
    { name: 'Dawki & Shnongpdeng', km: 174, why: 'The glass-clear Umngot River, boating and riverside camping.', best: 'Nov–Mar', link: '/destinations/meghalaya/dawki/dawki-umngot-river' },
    { name: 'Pobitora Wildlife Sanctuary', km: 54, why: 'One of the densest populations of one-horned rhinos, close enough for a morning safari.', best: 'Nov–Apr' },
    { name: 'Manas National Park', km: 135, why: 'A UNESCO World Heritage forest on the Bhutan border, for jeep safaris.', best: 'Nov–Apr' },
    { name: 'Kaziranga National Park', km: 218, why: 'The famous rhino park; stay a night for morning and afternoon safaris.', best: 'Nov–Apr', link: '/guides/3-day-assam-itinerary' },
    { name: 'Tezpur & Nameri', km: 161, why: 'Brahmaputra views at Tezpur and rafting and birding at Nameri (190 km).', best: 'Nov–Mar' },
  ] },
  { city: 'Kolkata', slug: 'weekend-getaways-from-kolkata', intro: 'From Kolkata you can reach the Bay of Bengal beaches, the Sundarbans and Bengal’s heritage towns in a few hours.', list: [
    { name: 'Sundarbans (via Godkhali)', km: 94, why: 'Mangrove boat safaris in tiger country.', best: 'Oct–Mar' },
    { name: 'Shantiniketan', km: 163, why: 'Tagore’s university town, with Poush Mela in December.', best: 'Oct–Mar' },
    { name: 'Mandarmani', km: 168, why: 'A long, quiet beach you can drive along.', best: 'Oct–Mar' },
    { name: 'Digha', km: 181, why: 'Bengal’s classic seaside weekend.', best: 'Oct–Mar' },
    { name: 'Bishnupur', km: 136, why: 'Terracotta temples and Baluchari saris.', best: 'Oct–Mar' },
    { name: 'Puri', km: 493, why: 'The Jagannath temple and the beach; easier by overnight train.', best: 'Oct–Mar' },
    { name: 'Darjeeling', km: 636, why: 'Tea gardens and Kanchenjunga views; go by overnight train to New Jalpaiguri.', best: 'Mar–May, Oct–Dec' },
  ] },
  { city: 'Bangalore', slug: 'weekend-getaways-from-bangalore', intro: 'Bangalore sits within a few hours of coffee hills, palaces, ruins and the Kerala and Tamil Nadu borders.', list: [
    { name: 'Nandi Hills', km: 61, why: 'Sunrise above the clouds, close to the city.', best: 'Sep–Feb' },
    { name: 'Mysore', km: 143, why: 'The palace, Chamundi Hill and Dasara in October.', best: 'Oct–Mar' },
    { name: 'Chikmagalur', km: 235, why: 'Coffee estates and the Mullayanagiri trek.', best: 'Oct–Mar' },
    { name: 'Coorg (Madikeri)', km: 254, why: 'Coffee country, waterfalls and misty estate stays.', best: 'Oct–Mar' },
    { name: 'Wayanad', km: 278, why: 'Forest hills, Edakkal caves and tea.', best: 'Oct–May' },
    { name: 'Ooty', km: 296, why: 'The Nilgiri hill station and the mountain railway.', best: 'Mar–Jun, Oct–Dec', link: '/tours/ooty-coonoor-nilgiri-mountain-railway' },
    { name: 'Hampi', km: 338, why: 'Vijayanagara ruins among giant boulders.', best: 'Oct–Feb' },
    { name: 'Pondicherry', km: 334, why: 'The French Quarter, cafés and beaches.', best: 'Nov–Mar' },
  ] },
  { city: 'Delhi', slug: 'weekend-getaways-from-delhi', intro: 'From Delhi the Himalayan foothills, Rajasthan’s forts and the Taj Mahal are all a weekend away.', list: [
    { name: 'Neemrana', km: 131, why: 'A 15th-century fort palace, close enough for one night.', best: 'Oct–Mar' },
    { name: 'Agra', km: 203, why: 'The Taj Mahal at sunrise and Agra Fort.', best: 'Oct–Mar' },
    { name: 'Rishikesh', km: 246, why: 'Rafting, yoga and the Ganga aarti.', best: 'Sep–Nov, Feb–Apr' },
    { name: 'Corbett (Ramnagar)', km: 256, why: 'Jeep safaris in India’s oldest national park.', best: 'Nov–Jun' },
    { name: 'Mussoorie', km: 260, why: 'The classic hill weekend above Dehradun.', best: 'Mar–Jun, Oct–Dec' },
    { name: 'Nainital', km: 280, why: 'The lake town of Kumaon.', best: 'Mar–Jun, Oct–Dec' },
    { name: 'Jaipur', km: 285, why: 'Amber Fort, bazaars and palaces.', best: 'Oct–Mar' },
    { name: 'Shimla', km: 386, why: 'The old summer capital; snow is possible in winter.', best: 'Mar–Jun, Dec–Jan' },
  ] },
  { city: 'Mumbai', slug: 'weekend-getaways-from-mumbai', intro: 'Mumbai’s weekends run up into the Sahyadri hills and down the Konkan coast.', list: [
    { name: 'Matheran', km: 66, why: 'A car-free hill station; the road ends at Dasturi.', best: 'Oct–May; monsoon for mist' },
    { name: 'Lonavala', km: 82, why: 'Monsoon waterfalls and forts such as Rajmachi and Lohagad.', best: 'Jun–Sep for the rains, Oct–Feb' },
    { name: 'Alibaug', km: 94, why: 'Beaches and Kolaba Fort; quicker by ferry and road.', best: 'Oct–Mar' },
    { name: 'Igatpuri', km: 120, why: 'Waterfalls, forts and lake views on the way to Nashik.', best: 'Jun–Sep, Oct–Feb' },
    { name: 'Kashid', km: 125, why: 'White sand and the Murud-Janjira sea fort nearby.', best: 'Oct–Mar' },
    { name: 'Nashik', km: 166, why: 'Vineyards and the harvest season wine trail.', best: 'Nov–Mar' },
    { name: 'Mahabaleshwar', km: 220, why: 'Strawberry season and viewpoints over the Krishna valley.', best: 'Oct–Jun' },
  ] },
  { city: 'Chennai', slug: 'weekend-getaways-from-chennai', intro: 'From Chennai, the coast, the temple towns and the Eastern Ghats are close.', list: [
    { name: 'Pulicat', km: 46, why: 'A lagoon for flamingos and a Dutch cemetery.', best: 'Oct–Mar' },
    { name: 'Mahabalipuram', km: 58, why: 'The Shore Temple and rock-cut monuments, a UNESCO site.', best: 'Nov–Feb' },
    { name: 'Kanchipuram', km: 77, why: 'Temple town and silk saris.', best: 'Oct–Mar' },
    { name: 'Tirupati', km: 135, why: 'The Venkateswara temple at Tirumala.', best: 'Sep–Feb' },
    { name: 'Vellore', km: 138, why: 'A moated fort and the Golden Temple at Sripuram.', best: 'Oct–Feb' },
    { name: 'Pondicherry', km: 165, why: 'French Quarter, cafés and Auroville.', best: 'Nov–Mar' },
    { name: 'Yelagiri', km: 228, why: 'A small, quiet hill station with lake and treks.', best: 'Oct–Jun' },
  ] },
  { city: 'Hyderabad', slug: 'weekend-getaways-from-hyderabad', intro: 'Hyderabad’s weekends lead to Deccan forts, Kakatiya temples and the Krishna River.', list: [
    { name: 'Ananthagiri Hills', km: 80, why: 'Forest viewpoints and the source of the Musi River.', best: 'Jul–Feb' },
    { name: 'Bidar', km: 145, why: 'Bahmani-era fort and madrasa ruins.', best: 'Oct–Feb' },
    { name: 'Warangal', km: 149, why: 'The Thousand Pillar Temple and Ramappa, a UNESCO site.', best: 'Oct–Mar' },
    { name: 'Nagarjuna Sagar', km: 163, why: 'The dam and the Buddhist island museum.', best: 'Aug–Feb' },
    { name: 'Srisailam', km: 207, why: 'The Mallikarjuna temple above the Krishna gorge.', best: 'Oct–Feb' },
    { name: 'Hampi', km: 370, why: 'Vijayanagara ruins among boulders; a long weekend.', best: 'Oct–Feb' },
  ] },
  { city: 'Coimbatore', slug: 'weekend-getaways-from-coimbatore', intro: 'Coimbatore sits at the foot of the Nilgiris, with Tamil Nadu’s and Kerala’s best hill towns within a few hours.', list: [
    { name: 'Malampuzha', km: 51, why: 'Dam gardens and a ropeway just over the Kerala border.', best: 'Sep–Feb' },
    { name: 'Coonoor', km: 86, why: 'Tea estates and the Nilgiri Mountain Railway.', best: 'Mar–Jun, Oct–Dec', link: '/tours/ooty-coonoor-nilgiri-mountain-railway' },
    { name: 'Ooty', km: 102, why: 'The Queen of Hill Stations, with the May flower show.', best: 'Mar–Jun, Oct–Dec', link: '/tours/ooty-coonoor-nilgiri-mountain-railway' },
    { name: 'Valparai', km: 108, why: '40 hairpin bends up to tea estates and wildlife.', best: 'Oct–May' },
    { name: 'Munnar', km: 153, why: 'Kerala’s tea hills and Eravikulam National Park.', best: 'Sep–Mar', link: '/tours/munnar-tea-hills-eravikulam' },
    { name: 'Kodaikanal', km: 164, why: 'Lake, forest walks and cool weather.', best: 'Mar–Jun, Sep–Oct', link: '/tours/kodaikanal-madurai-hills-and-temples' },
    { name: 'Athirappilly', km: 184, why: 'Kerala’s tallest-known waterfall, at its best after the monsoon.', best: 'Jun–Jan' },
  ] },
];
function getawayPage(c: (typeof CITY_GETAWAYS)[number]): Page {
  const list = [...c.list].sort((a, b) => a.km - b.km);
  return {
    slug: c.slug,
    title: `Weekend Getaways from ${c.city}: ${list.length} Trips by Road`,
    metaDescription: `Weekend getaways from ${c.city}: ${list.length} trips, closest first, with road distance, what to see and the best months, from ${list.slice(0, 2).map((x) => x.name).join(' to ')}.`,
    h1: `Weekend Getaways from ${c.city}`,
    intro: `${c.intro} Distances are by road from the city centre; hill roads and traffic make real driving times longer than the distance suggests.`,
    quickAnswer: `Closest: ${list.slice(0, 3).map((x) => `${x.name} (${x.km} km)`).join(', ')}. For a full weekend, try ${list.filter((x) => x.km > 120 && x.km <= 350).slice(0, 2).map((x) => x.name).join(' or ') || list[list.length - 1].name}.`,
    sections: [
      { heading: `${list.length} getaways from ${c.city}, closest first`, content: 'Road distance, trip length, what to see and the best months:', listItems: list.map((x) => `${x.name}: ${x.km} km, a ${trip(x.km)}. ${x.why} Best: ${x.best}.`), links: list.filter((x) => x.link).map((x) => ({ to: x.link!, label: x.name })) },
      ...(c.city === 'Guwahati' ? [{ heading: 'Getting to Shillong from Guwahati', content: 'Shared taxis, buses and private cars run all day; XTSY offers free pickup at Guwahati airport or railway station with its rental cars, and can arrange a car with driver.', listItems: [] }] : []),
      PLAN_WITH_XTSY,
      { heading: 'Sources', content: `Road distances: OSRM (OpenStreetMap routing), city centre to destination, ${CHECKED}. ${SOURCES_SEASONAL}`, listItems: [] },
    ],
    faqs: [
      { question: `What is the best weekend getaway from ${c.city}?`, answer: `${list.find((x) => x.km > 80 && x.km <= 300)?.name ?? list[0].name} is a popular choice. Closer options: ${list.slice(0, 2).map((x) => `${x.name} (${x.km} km)`).join(' and ')}.` },
      { question: `Which getaway from ${c.city} works as a day trip?`, answer: list.filter((x) => x.km <= 120).map((x) => `${x.name} (${x.km} km)`).join(', ') || 'Most need an overnight stay.' },
    ],
    keywords: [`weekend getaways from ${c.city.toLowerCase()}`, `places to visit near ${c.city.toLowerCase()}`, `weekend trip from ${c.city.toLowerCase()}`, `${c.city.toLowerCase()} weekend getaways`],
    relatedSlugs: [HUB_SLUG, 'long-weekends-2027-india-trips', monthSlug(1)],
    ctaText: 'Plan your trip on WhatsApp', ctaLink: WA,
  };
}

const PAGES: Page[] = [
  hubPage(),
  ...MONTHS.map((_, i) => monthPage(i + 1)),
  seasonPage('winter'), seasonPage('summer'), seasonPage('monsoon'),
  newYearPage(),
  longWeekendsPage(),
  ...TYPE_PAGES.map(typePage),
  ...CITY_GETAWAYS.map(getawayPage),
];

export const INDIA_DISCOVERY_PAGES: SEOPageData[] = PAGES.map((p) => ({ ...p, category: 'travel-guides', schemaType: 'TravelGuide' }) as SEOPageData);
export const INDIA_DISCOVERY_SLUGS = PAGES.map((p) => p.slug);
export { SITE as DISCOVERY_SITE };
const DISCOVERY_SET = new Set([...INDIA_DISCOVERY_SLUGS]);
export const isDiscoverySlug = (slug: string) => DISCOVERY_SET.has(slug);

/** Month (1–12) in India Standard Time. */
export const istMonth = (now: Date) => new Date(now.getTime() + 5.5 * 3600e3).getUTCMonth() + 1;

/**
 * The hub as it should read today: this month's section first ("Right now: December"), then next
 * month, then the rest of the year in order. Run in the loader, so the page and its JSON-LD agree.
 */
export function hubForNow<P extends { slug: string; sections: { heading: string }[] }>(page: P, now: Date): P {
  if (page.slug !== HUB_SLUG) return page;
  const m = istMonth(now);
  const monthIdx = (h: string) => MONTHS.indexOf(h.replace(/^(Right now|Next month): /, '')) + 1;
  const months = page.sections.filter((x) => monthIdx(x.heading) > 0);
  const rest = page.sections.filter((x) => monthIdx(x.heading) === 0);
  const ordered = [...months].sort((a, b) => ((monthIdx(a.heading) - m + 12) % 12) - ((monthIdx(b.heading) - m + 12) % 12));
  const named = ordered.map((x, i) => {
    const base = MONTHS[monthIdx(x.heading) - 1];
    return { ...x, heading: i === 0 ? `Right now: ${base}` : i === 1 ? `Next month: ${base}` : base };
  });
  return { ...page, sections: [...named, ...rest] };
}
