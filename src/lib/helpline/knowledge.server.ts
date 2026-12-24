/**
 * What the XTSY AI Helpline knows. Everything is built from the site's own data modules, so a price,
 * policy or menu change on the site changes the helpline's answers too. Never type a fact here that
 * already has a module.
 */
import { MEGHALAYA_WEDDING_FAQS, WEDDING_PLACES } from '@/data/weddings';
import { coupleLine, PACKAGE_TERMS } from '@/data/meghalayaRates';
import { keralaHoneymoonLine } from '@/data/southRates';
import { DRIVING_TERMS } from '@/data/drivingHours';
import { AWARDS, BRAND, GOOGLE_RATING, OPERATING_MODEL, PROPERTY_ADDRESS } from '@/data/brandFacts';
import { BOOKING_URL } from '@/data/booking';
import { BOOKING_POLICY_ANSWER, HOSTEL_POLICIES, HOUSE_RULES_TEXT } from '@/data/hostelPolicies';
import { publicRate, RATE_BASIS_LONG } from '@/data/publicRates';
import { PANORAMA_DECORATION } from '@/data/panoramaPricing';
import { CAMP, CAMP_MEALS, CAMP_PLANS } from '@/data/shnonpedengCamp';
import { CHERRAPUNJI_HOMESTAY, SOHRA_FAQS, SOHRA_HOUSE_RULES } from '@/data/cherrapunjiHomestay';
import { tabBistroFaqs } from '@/data/tabBistroFaqs';
import { menuSections } from '@/data/tabBistroMenu';
import { BIKES, CARS } from '@/data/rentalFleet';
import { RENTAL_TERMS } from '@/data/rentalTerms';
import { SIGNATURE_PACKAGES, getPackageItinerary } from '@/data/signaturePackages';
import { getAllTours, type ItineraryDay } from '@/data/travelData';
import { hostelPlatformScores, SUITE_AIRBNB_SCORE } from '@/data/hostelPlatformScores';
import { ALL_SEO_PAGES } from '@/data/seoPages';
import { meghalayaDestinations } from '@/data/meghalayaDestinations';
import { destinationPath } from '@/data/neTaxonomy';
import { PAGE_FAQS } from '@/data/pageFaqs';
import { STATIC_PAGE_DIRECTORY } from '@/data/staticPageDirectory';
import { isIndexableSEOSlug } from '@/data/seoIndexPolicy';
import { WORKATION_PLANS } from '@/data/workationPlans';
import { XTSY_MAPS_URL } from '@/data/siteSchemas';
import { buildTopics } from '@/pages/v2/faqData';
import { programmaticPayload } from '@/lib/seo/guidePageData';

const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`;
const list = (items: readonly string[]) => items.map((i) => `- ${i}`).join('\n');
const faqs = (items: readonly { q: string; a: string }[]) => items.map((f) => `Q: ${f.q}\nA: ${f.a}`).join('\n');
const tourSlug = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

/** FAQ answers on /about/faq that disagree with the current facts, or describe the retired /book enquiry form. */
export const OUTDATED_FAQS = new Set([
  'How much is it?',
  'Can I book through WhatsApp?',
  'Can I book it on OTAs?',
  'Why book direct?',
  'Does XTSY have properties in other places?',
  'Are hotels included on tours outside New Shillong?',
  'How do I reach XTSY from Guwahati?',
]);

const ROOMS: [id: string, name: string, note: string][] = [
  ['8-bed-mixed-dorm', 'Bed in 8 Bed Mixed Dormitory', 'per bed; mixed; curtain, locker, reading light and charging point'],
  ['6-bed-standard-dorm', 'Bed in 6 Bed Standard Dormitory', 'per bed; mixed; WITHOUT lockers'],
  ['6-bed-mixed-dorm', 'Bed in 6 Bed Mixed Dormitory', 'per bed; mixed; curtain, locker, reading light and charging point'],
  ['4-bed-female-only-dorm', 'Bed in 4 Bed Female Deluxe Dormitory', 'per bed; women only; female staff on call; lockers'],
  ['king-double-room', 'King Room with Mountain View', 'per room, up to 2 guests'],
  ['triple-room', 'Triple Room with Mountain View', 'per room, up to 3 guests'],
  ['xtsy-270', 'Experience by XTSY', `per night for one couple; 270° glass suite with ensuite washroom, queen-size bed, air conditioning (no heating) and blackout shades; stay only; optional decoration ${inr(PANORAMA_DECORATION)} once per stay`],
];

let core: string | undefined;

/** The main fact sheet: the same text for every question, so the API can cache it. No dates in here. */
export function coreKnowledge(): string {
  if (core) return core;
  const camp = Object.values(CAMP_PLANS).map((p) => `${p.title}: ${inr(p.price)} ${p.unit}`);
  const campMeals = Object.values(CAMP_MEALS).map((m) => `${m.title}: ${inr(m.price)} ${m.unit}`);
  const scores = hostelPlatformScores.flatMap((s) => ('value' in s ? [`${s.platform} ${s.value}/${s.scale}`] : []));
  const siteFaqs = buildTopics().flatMap((t) => t.q.filter(([q]) => !OUTDATED_FAQS.has(q)).map(([q, a]) => ({ q: `[${t.n}] ${q}`, a })));

  core = [
    `# CONTACT AND LOCATION
${list([
      `Help desk on WhatsApp or phone: ${BRAND.whatsappDisplay}. Email: booking@xtsy.one for bookings, admin@xtsy.one for policies.`,
      `Hostel address: ${PROPERTY_ADDRESS}. Map: ${XTSY_MAPS_URL}`,
      'It is NOT in Police Bazaar, Mawkhar or central Shillong; Police Bazaar is about 12 km, around 30 minutes by road.',
      'About 3 to 3.5 hours by road from Guwahati airport. Shared taxis run Guwahati–Shillong all day; the desk can arrange a cab.',
      OPERATING_MODEL,
      `Google rating ${GOOGLE_RATING.value}/5 from ${GOOGLE_RATING.count} reviews. Hostel scores elsewhere: ${scores.join('; ')}. The Airbnb score ${SUITE_AIRBNB_SCORE.value}/${SUITE_AIRBNB_SCORE.scale} is for Experience by XTSY only.`,
      ...AWARDS.slice(0, 1),
    ])}`,

    `# XTSY TRAVELLERS HOSTEL: ROOMS AND PRICES PER NIGHT
No GST is added. ${RATE_BASIS_LONG} Prices can change with dates; the booking page shows the price for the guest's dates.
${list(ROOMS.map(([id, name, note]) => `${name}: ${inr(publicRate(id))} (${note})`))}
Dorm guests use shared bathrooms. A bonfire runs every night for in-house guests.
To see live availability and book: ${BOOKING_URL}
Workation plans:
${list(WORKATION_PLANS.map((p) => `${p.t}: ${inr(p.total)} for ${p.nights} nights; ${p.inc.join(', ')}. https://xtsy.one/stays/workation`))}
Page: https://xtsy.one/stays/best-hostel-in-shillong ; glass suite: https://xtsy.one/stays/experience-by-xtsy`,

    `# HOSTEL POLICIES
${list([
      `Check-in ${HOSTEL_POLICIES.checkIn}, check-out strictly ${HOSTEL_POLICIES.checkOut}. Quiet hours ${HOSTEL_POLICIES.quietHours}.`,
      ...Object.values(HOUSE_RULES_TEXT),
      BOOKING_POLICY_ANSWER,
      'Pets: cats and birds are most welcome; dogs depending on breed and size. Ask the desk about any additional charges before booking.',
    ])}
Full policy: https://xtsy.one/about/pricing-cancellation-policy ; house rules: https://xtsy.one/about/safety-house-rules`,

    `# ${CAMP.name.toUpperCase()}
${CAMP.partnerLine}. ${CAMP.where}. Booked through the Help desk on WhatsApp, not online.
${list([...camp, ...campMeals.map((m) => `Meal, ${m}`), CAMP.mealsNote])}
Page: https://xtsy.one/stays/campsite-dawki`,

    `# ${CHERRAPUNJI_HOMESTAY.name.toUpperCase()}
${CHERRAPUNJI_HOMESTAY.location}. Booked through the Help desk on WhatsApp, not online. Separate from the Shillong hostel.
${list([
      ...CHERRAPUNJI_HOMESTAY.plans.map((p) => `${p.name}: ${inr(p.price)} per night for ${CHERRAPUNJI_HOMESTAY.guests} guests`),
      `Amenities: ${CHERRAPUNJI_HOMESTAY.amenities.join(', ')}`,
      ...SOHRA_HOUSE_RULES.map((r) => `${r.label}: ${r.value}`),
    ])}
${faqs(SOHRA_FAQS)}
Page: https://xtsy.one/stays/cherrapunji-homestay`,

    'XTSY has no stays anywhere else. In other places the Help desk helps guests find hotels.',

    `# TAB BISTRO BY XTSY (restaurant at the hostel)
${faqs(tabBistroFaqs)}
Page: https://xtsy.one/tab-bistro

## Full menu
${menuSections.map((s) => s.categories.map((c) => `${s.label} / ${c.title}: ${c.items.map((i) => `${i.name} ${i.price}`).join('; ')}${c.note ? ` (${c.note})` : ''}`).join('\n')).join('\n')}`,

    `# TOURS
Meghalaya couple package, 5 days, all nights in Shillong: ${coupleLine('5d')}. https://xtsy.one/tours/meghalaya-couple-tour-package
${PACKAGE_TERMS} Trips for couples are priced for 2 guests.
Fixed-price packages, per person:
${list(SIGNATURE_PACKAGES.map((p) => `${p.title}: ${inr(p.pricePerPerson)} per person${p.dormPricePerPerson ? ` with private rooms, or ${inr(p.dormPricePerPerson)} with dorm beds` : ''}${p.suitePricePerPerson ? ` with a private room, or ${inr(p.suitePricePerPerson)} with Experience by XTSY on the Shillong nights` : ''}, ${p.duration}${p.mealsNote ? `, meals: ${p.mealsNote}` : ''}${p.minGroup ? `, minimum ${p.minGroup} guests` : ''}, pickup and drop ${p.pickupDrop}. https://xtsy.one/tours/${p.slug}`))}
Other trips:
${list(getAllTours().map((t) => `${t.title}: ${t.price}${t.dormPrice ? ` with private rooms or ${t.dormPrice} with dorm beds` : ''}${t.suitePrice ? ` with a private room or ${t.suitePrice} with ${t.suiteOption?.name ?? 'Experience by XTSY'}` : ''}${/\d/.test(t.price) ? ' per person' : ''}, ${t.duration}, ${t.location}. https://xtsy.one/tours/${tourSlug(t.title)}`))}
Kerala honeymoon: ${keralaHoneymoonLine}. Honeymoon trips are offered in Meghalaya and Kerala.
Every tour with a car and driver: ${DRIVING_TERMS} This does not apply to self-drive rentals.
Coverage: Northeast India, Tamil Nadu and Kerala in India; Nepal and Bhutan abroad. Tours are confirmed by the Help desk on WhatsApp and are non-refundable once confirmed.`,

    `# DESTINATION WEDDINGS
https://xtsy.one/tours/destination-wedding-meghalaya
${list(WEDDING_PLACES.map((p) => `${p.concept}, ${p.place}: ${p.answer} https://xtsy.one${p.path}`))}
${list(MEGHALAYA_WEDDING_FAQS.map((f) => `${f.q} ${f.a}`))}`,

    `# XTSY RENTALS
${list([
      ...CARS.map((c) => `${c.name} (${c.tag}, ${c.specs.join(', ')}): ${inr(c.price!)} a day`),
      ...BIKES.map((b) => `${b.name} (${b.tag}, ${b.specs.join(', ')}): ${inr(b.price!)} a day`),
      ...Object.values(RENTAL_TERMS),
    ])}
Page: https://xtsy.one/tours/xtsy-rentals`,

    `# WEBSITE FAQ
${faqs(siteFaqs)}`,
  ].join('\n\n');
  return core;
}

/** Facts that change by the day, kept out of the cached text. */
export function todayNote(now = new Date()): string {
  const today = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata', day: 'numeric', month: 'short', year: 'numeric',
  }).format(now);
  return `Today is ${today} in India. Private trip dates and availability are confirmed by the Help desk; there are no join-in group departures.`;
}

// ---------- Search over the rest of the site (guides, destinations, tour plans) ----------

type Section = { heading: string; text: string };
type Page = { path: string; title: string; summary: string; sections: () => Section[] };

const itinerary = (days: ItineraryDay[] | undefined): Section[] =>
  (days ?? []).map((d) => ({ heading: `${d.day}: ${d.title}`, text: [d.route, ...d.activities, d.overnight && `Overnight: ${d.overnight}`].filter(Boolean).join('; ') }));

/** Guide text as the public page shows it (retired and hidden guides return nothing). */
function guideSections(slug: string): Section[] {
  const data = programmaticPayload(slug);
  if (data.status !== 'ok') return [];
  const { page } = data.model;
  return [
    { heading: 'Overview', text: page.quickAnswer ?? page.intro },
    ...page.sections.map((s) => ({ heading: s.heading, text: [s.content, ...(s.listItems ?? [])].join('\n') })),
    ...page.faqs.map((f) => ({ heading: f.question, text: f.answer })),
  ];
}

let pages: { page: Page; title: Set<string>; body: Set<string> }[] | undefined;
let frequency: Map<string, number>;

const STOP = new Set('a an the in of to for and at on with my me i is are from by or how what when where do does can you we it near xtsy'.split(' '));
const words = (s: string) =>
  s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').split(/[^a-z0-9]+/).filter((w) => w.length > 1 && !STOP.has(w))
    .map((w) => (w.length > 4 && w.endsWith('s') ? w.slice(0, -1) : w));

function sitePages() {
  if (pages) return pages;
  const all: Page[] = [
    ...ALL_SEO_PAGES.filter((p) => isIndexableSEOSlug(p.slug)).map((p) => ({ path: `/guides/${p.slug}`, title: p.h1, summary: p.metaDescription, sections: () => guideSections(p.slug) })),
    ...meghalayaDestinations.map((d) => ({
      path: destinationPath(d.slug), title: d.name, summary: d.shortDescription,
      sections: () => [
        { heading: 'About', text: d.description },
        { heading: 'Best time to visit', text: d.bestTimeToVisit },
        { heading: 'How to reach', text: d.howToReach },
        { heading: 'Things to do', text: d.thingsToDo.join('; ') },
        { heading: 'Tips', text: d.travelTips.join('; ') },
        ...(d.extraFaqs ?? []).map((f) => ({ heading: f.q, text: f.a })),
      ],
    })),
    ...SIGNATURE_PACKAGES.map((p) => ({
      path: `/tours/${p.slug}`, title: p.title, summary: p.shortDescription,
      sections: () => [{ heading: 'Highlights', text: p.highlights.join('; ') }, ...itinerary(getPackageItinerary(p.slug))],
    })),
    ...getAllTours().map((t) => ({
      path: `/tours/${tourSlug(t.title)}`, title: t.title, summary: t.description,
      sections: () => [
        { heading: 'Highlights', text: t.highlights.join('; ') },
        { heading: 'Good to know', text: `Best season: ${t.bestSeason}. Difficulty: ${t.difficulty}.` },
        ...(t.inclusions ? [{ heading: 'Included', text: t.inclusions.join('; ') }] : []),
        ...(t.exclusions ? [{ heading: 'Not included', text: t.exclusions.join('; ') }] : []),
        ...itinerary(t.itinerary),
      ],
    })),
  ];
  const seen = new Set(all.map((p) => p.path));
  for (const p of STATIC_PAGE_DIRECTORY) if (!seen.has(p.path)) all.push({ path: p.path, title: p.title, summary: p.description, sections: () => (PAGE_FAQS[p.path] ?? []).map((f) => ({ heading: f.q, text: f.a })) });
  frequency = new Map();
  pages = all.map((page) => {
    const title = new Set(words(`${page.title} ${page.path}`));
    const body = new Set(words(page.summary));
    for (const w of new Set([...title, ...body])) frequency.set(w, (frequency.get(w) ?? 0) + 1);
    return { page, title, body };
  });
  return pages;
}

const PAGE_CHARS = 2600;

/** Extracts of the best matching site pages for the assistant's search. */
export function searchSite(query: string, limit = 3): string {
  const index = sitePages();
  const terms = [...new Set(words(query))].slice(0, 12);
  const weight = (w: string) => Math.log(1 + index.length / (1 + (frequency.get(w) ?? 0)));
  const hits = index
    .map(({ page, title, body }) => ({ page, score: terms.reduce((s, w) => s + (title.has(w) ? 3 : body.has(w) ? 1 : 0) * weight(w), 0) }))
    .filter((h) => h.score > 0)
    .sort((a, b) => b.score - a.score || a.page.title.length - b.page.title.length)
    .slice(0, limit);
  if (!hits.length) return 'No page on the site matches.';
  return hits.map(({ page }) => {
    // The sections that mention the question's words first, then the rest in page order.
    const ranked = page.sections()
      .map((s, i) => ({ s, i, n: terms.filter((t) => words(`${s.heading} ${s.text}`).includes(t)).length }))
      .sort((a, b) => b.n - a.n || a.i - b.i);
    let text = '';
    for (const { s } of ranked) {
      if (text.length >= PAGE_CHARS) break;
      text += `\n${s.heading}: ${s.text}`.slice(0, PAGE_CHARS - text.length);
    }
    return `## ${page.title}\nhttps://xtsy.one${page.path}\n${page.summary}${text}`;
  }).join('\n\n');
}
