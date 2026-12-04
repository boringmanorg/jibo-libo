/**
 * Dynamic SEO page factory — generates SEOPageData objects from slugs at module-load time.
 * Uses templates + slug parsing to keep TypeScript bundle minimal (no per-page hand-written content).
 *
 * Aligned with existing seoPages.ts schema. Adds optional `quickAnswer` and `nearbyAttractions`
 * fields consumed by the upgraded ProgrammaticSEOPage template.
 */

import type { SEOPageData, SEOPageCategory, SchemaType, SEOSection, SEOFaq } from './seoPages';
import { BRAND_OPENER, whyXTSYSection } from './brandFacts';
import { SEO_YEAR } from '@/utils/seoDate';
import { regionFor } from './destinationGeography';
import { BOOKING_URL } from '@/data/booking';

// =============================================================
// Display label helpers
// =============================================================
const LABEL_OVERRIDES: Record<string, string> = {
  cheap: 'Budget-friendly',
  budget: 'Budget-friendly',
  cheapest: 'Best budget-friendly',
  cheaper: 'More affordable',
  neigrims: 'NEIGRIHMS',
  'iim-shillong': 'IIM Shillong',
  'nift-shillong': 'NIFT Shillong',
  nehu: 'NEHU',
  'iit-guwahati': 'IIT Guwahati',
  'gmch-guwahati': 'GMCH Guwahati',
  'aiims-guwahati': 'AIIMS Guwahati',
  'arunachal-pradesh': 'Arunachal Pradesh',
  'dzukou-valley': 'Dzukou Valley',
  'tsomgo-lake': 'Tsomgo Lake',
  'loktak-lake': 'Loktak Lake',
  'umngot-river': 'Umngot River',
  'shillong-medical-college': 'Shillong Medical College',
  'civil-hospital-shillong': 'Civil Hospital Shillong',
};

export const slugToLabel = (slug: string): string => {
  if (LABEL_OVERRIDES[slug]) return LABEL_OVERRIDES[slug];
  return slug
    .split('-')
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
};

const YEAR = SEO_YEAR;

/**
 * Build a SERP-safe <title> (≤60 chars so it never truncates in search).
 * Tries "core (YEAR) | XTSY", then "core (YEAR)", then "core", finally an
 * ellipsis-clamped core. Keeps the brand + year only when they fit.
 */
const seoTitle = (core: string, withYear = true): string => {
  const year = withYear ? ` (${YEAR})` : '';
  const full = `${core}${year} | XTSY`;
  if (full.length <= 60) return full;
  const noBrand = `${core}${year}`;
  if (noBrand.length <= 60) return noBrand;
  if (core.length <= 60) return core;
  return core.slice(0, 59).trimEnd() + '…';
};

// =============================================================
// Section builders
// =============================================================

const howToReachSection = (destination: string, fromOrigin?: string): SEOSection => {
  const region = regionFor(destination);
  if (region) {
    return {
      heading: `How to Reach ${slugToLabel(destination)}${fromOrigin ? ` from ${slugToLabel(fromOrigin)}` : ''}`,
      content: `${slugToLabel(destination)} is in ${region.state}. ${region.reach.content}`,
      listItems: region.reach.list,
    };
  }
  return meghalayaReach(destination, fromOrigin);
};

const meghalayaReach = (destination: string, fromOrigin?: string): SEOSection => ({
  heading: `How to Reach ${slugToLabel(destination)}${fromOrigin ? ` from ${slugToLabel(fromOrigin)}` : ''}`,
  content: `${slugToLabel(destination)} is well-connected to major Indian cities via road, rail and air. The nearest major airport is Lokpriya Gopinath Bordoloi International Airport in Guwahati (GAU)${fromOrigin ? `, with multiple daily flights from ${slugToLabel(fromOrigin)}` : ''}. From Guwahati, prepaid taxis and shared cabs reach ${slugToLabel(destination)} in 3–4 hours along NH-6.`,
  listItems: [
    `By Air: Fly to Guwahati (GAU)${fromOrigin ? ` from ${slugToLabel(fromOrigin)}` : ''}, then drive 3–4 hrs`,
    `By Train: Guwahati Junction (GHY) is the nearest railhead`,
    `By Road: NH-6 from Guwahati offers a scenic 100 km drive`,
    `Pre-booked taxis: ₹2,500–₹3,500 (Innova/Sedan)`,
    `Shared sumo: ₹400–₹600 per seat from Paltan Bazaar`,
  ],
});

const bestTimeSection = (destination: string): SEOSection => {
  const region = regionFor(destination);
  if (region) {
    return {
      heading: `Best Time to Visit ${slugToLabel(destination)}`,
      content: `October to April is the driest and most reliable window for ${slugToLabel(destination)}, ${region.state}. The monsoon (June–September) brings heavy rain and can close hill roads, so keep buffer days.`,
      listItems: [
        'October–March: Dry and clear, the best sightseeing window',
        'April–May: Warmer, with pre-monsoon showers',
        'June–September: Monsoon — green landscapes, but slow and unreliable roads',
        ...(region.permit ? [`Permits: ${region.permit}`] : []),
      ],
    };
  }
  return meghalayaBestTime(destination);
};

const meghalayaBestTime = (destination: string): SEOSection => ({
  heading: `Best Time to Visit ${slugToLabel(destination)}`,
  content: `${slugToLabel(destination)} is a year-round destination, but October to April delivers the clearest skies, comfortable temperatures (8°C–22°C) and the best photography conditions. Monsoon (June–September) transforms waterfalls and the landscape but can bring landslides on hill roads.`,
  listItems: [
    'October–March: Cool, dry, ideal for sightseeing and trekking',
    'April–May: Pleasant, perfect shoulder season',
    'June–September: Heavy rains, lush greenery, full waterfalls',
    'December–January: Cold (down to 4°C), cosy hostel evenings',
  ],
});

const thingsToDoSection = (destination: string, activity?: string): SEOSection => {
  if (activity) {
    return {
      heading: `Top ${slugToLabel(activity)} Experiences in ${slugToLabel(destination)}`,
      content: `${slugToLabel(destination)} is one of the best places in Northeast India for ${slugToLabel(activity).toLowerCase()}. Below are operator-vetted experiences popular with XTSY guests in ${YEAR}.`,
      listItems: [
        `Guided ${slugToLabel(activity).toLowerCase()} with ${regionFor(destination)?.guides ?? 'local Khasi guides'}`,
        `Half-day and full-day options available`,
        `Equipment rental and transport included`,
        regionFor(destination) ? `Arranged by the XTSY desk with trusted local partners` : `Bookable directly from XTSY Travellers Hostel`,
      ],
    };
  }
  const region = regionFor(destination);
  if (region) {
    return {
      heading: `Things to Do in ${slugToLabel(destination)}`,
      content: `${slugToLabel(destination)} is in ${region.state}. These are the region's best-known experiences; the XTSY desk arranges partner stays, cabs and local guides for them on WhatsApp.`,
      listItems: region.highlights,
    };
  }
  return {
    heading: `Things to Do in ${slugToLabel(destination)}`,
    content: /^(meghalaya|shillong)$/.test(destination) ? `Meghalaya mixes living root bridges, clear rivers, sacred forests and limestone caves. These are the experiences travellers most often book through XTSY.` : `Most travellers combine ${slugToLabel(destination)} with these Meghalaya highlights, planned from XTSY in New Shillong Township.`,
    listItems: [
      'Visit Asia\'s cleanest village — Mawlynnong',
      'Trek to the Double-Decker Living Root Bridge',
      'Boat ride on Dawki\'s glass-clear Umngot river',
      'Explore Mawsmai and Krem Liat Prah caves',
      'Catch sunrise from Laitlum Canyons or Nongjrong',
      'Eat at TAB Bistro — tandoor, Indo-Chinese, biryani and South Indian',
    ],
  };
};

const travelTipsSection = (): SEOSection => ({
  heading: 'Travel Tips & Local Etiquette',
  content: 'A few practical tips that XTSY travellers consistently recommend for a smooth trip to Northeast India.',
  listItems: [
    'Carry cash — many remote spots have no UPI/card support',
    'Layer your clothing — temperatures swing 10°C in a day',
    'Inner Line Permits required for Arunachal Pradesh, Mizoram, Nagaland and Manipur',
    'Respect local customs — ask before photographing villagers',
    'Network: Jio and Airtel work best in the hills',
    'Book stays 2–3 weeks ahead in peak season (Oct–Mar)',
  ],
});

const nearbyAttractionsSection = (destination: string, list: string[]): SEOSection => ({
  heading: `Nearby Attractions to ${slugToLabel(destination)}`,
  content: `Travellers staying in ${slugToLabel(destination)} can easily extend their trip with these nearby experiences, all within 1–3 hours by road.`,
  listItems: list.map(s => slugToLabel(s)),
});

// =============================================================
// FAQ builders
// =============================================================

const faqsForDestination = (destination: string): SEOFaq[] => {
  const label = slugToLabel(destination);
  return [
    { question: `What is the best time to visit ${label}?`, answer: `October to April offers the clearest weather. Monsoon (Jun–Sep) is dramatic for waterfalls but expect heavy rain.` },
    { question: `How many days are enough for ${label}?`, answer: `Most travellers spend 3–5 days exploring ${label} and surrounding attractions. XTSY can craft a custom itinerary on WhatsApp.` },
    { question: `Is ${label} safe for solo and female travellers?`, answer: `${label} is generally welcoming to solo and female travellers; take normal precautions and check local advisories before travel. In Shillong, XTSY has a women-only dorm and 24/7 reception.` },
    { question: `How do I book a stay near ${label}?`, answer: regionFor(destination) ? `XTSY's own hostel is in New Shillong Township, Meghalaya. For ${label}, message the XTSY desk on WhatsApp at +91 88373 17070 and we book a trusted partner stay for you.` : `Message us on WhatsApp at +91 88373 17070 for availability and the direct rate. XTSY Travellers Hostel in New Shillong Township has 24/7 check-in.` },
    ...(regionFor(destination) ? [] : [{ question: `What do guests say about staying with XTSY near ${label}?`, answer: `XTSY Travellers Hostel is rated highly across Google, MakeMyTrip, Goibibo and Agoda. Guests repeatedly praise the spotless dorms, friendly staff, great food at TAB Bistro and a genuine international backpacker vibe — "one of the best dormitories near Shillong".` },
    { question: `Where will I sleep — what rooms does XTSY have near ${label}?`, answer: `Choose 4, 6 and 8-bed mixed dorms, female-only dorms, private rooms, or Experience by XTSY, India's Most Romantic Couple En-suite. Every bed has a locker, reading light and charging point. Dorms from ₹450, glass suite for couples and content creators.` }]),
  ];
};

const faqsForRoute = (from: string, to: string): SEOFaq[] => regionFor(to) ? [
  { question: `How do I get from ${slugToLabel(from)} to ${slugToLabel(to)}?`, answer: `${slugToLabel(to)} is in ${regionFor(to)!.state}. ${regionFor(to)!.reach.content}` },
  { question: `Is ${slugToLabel(to)} reached via Guwahati and Shillong?`, answer: `Not usually. ${regionFor(to)!.reach.list[0]}. Shillong is only on the way if you are combining ${slugToLabel(to)} with a Meghalaya trip.` },
  { question: `Do I need a permit for ${slugToLabel(to)}?`, answer: regionFor(to)!.permit ?? `Indian visitors do not need an inner-line permit for ${slugToLabel(to)}.` },
  { question: `Can XTSY arrange the trip to ${slugToLabel(to)}?`, answer: `Yes. XTSY's own hostel is in New Shillong Township, Meghalaya; for ${slugToLabel(to)} the XTSY desk books trusted partner stays and cabs on WhatsApp +91 88373 17070.` },
] : [
  { question: `What is the best budget-friendly way from ${slugToLabel(from)} to ${slugToLabel(to)}?`, answer: `The most cost-effective combo is a flight to Guwahati followed by a shared sumo (₹400–₹600/seat) from Paltan Bazaar to ${slugToLabel(to)}.` },
  { question: `How long does the journey from ${slugToLabel(from)} to ${slugToLabel(to)} take?`, answer: `Total travel time is typically 5–8 hours: a 2–3 hour flight to Guwahati, then 3–4 hours by road to ${slugToLabel(to)}.` },
  { question: `Are there direct flights from ${slugToLabel(from)} to ${slugToLabel(to)}?`, answer: `Most travellers route via Guwahati (GAU). Direct flights are rare; we recommend booking your stay at XTSY first and we'll coordinate ground transport.` },
  { question: `Where should I stay on arrival in ${slugToLabel(to)}?`, answer: `XTSY Travellers Hostel offers 24/7 check-in with dorms from ₹450 and private rooms from ₹2,600. Book on WhatsApp.` },
];

const faqsForInstitution = (instSlug: string, instName: string, type: 'medical' | 'education'): SEOFaq[] => {
  const audience = type === 'medical' ? 'patient attendants' : 'students and parents';
  return [
    { question: `What is the closest stay to ${instName}?`, answer: `XTSY Travellers Hostel in Mawdiangdiang offers comfortable, budget-friendly stays within easy reach of ${instName} with 24/7 check-in for ${audience}.` },
    { question: `Do you offer long-stay rates near ${instName}?`, answer: `Yes — guests visiting ${instName} can request weekly and monthly rates on WhatsApp. We accommodate flexible check-in times.` },
    { question: `Is the stay near ${instName} safe and quiet?`, answer: `XTSY runs a 24/7 manned reception, secure lockers and quiet zones — ideal for ${audience} who need rest.` },
    { question: `How do I reach ${instName} from XTSY?`, answer: `Local taxis and shared cabs are available. We're happy to arrange pickup — message +91 88373 17070.` },
  ];
};

const faqsForLastMinute = (city: string): SEOFaq[] => city === 'shnonpedeng' ? [
  { question: 'Does XTSY have its own stay in Shnonpedeng?', answer: 'Yes. Shnonpedeng Riverside Camping by XTSY is a currently held XTSY property. Contact the desk on WhatsApp +91 88373 17070 to confirm availability.' },
  { question: 'Can I book a same-day stay in Shnonpedeng through XTSY?', answer: 'Message the desk with your arrival time. Availability and rates are confirmed on WhatsApp before you travel.' },
] : city !== 'shillong' ? [
  { question: `Does XTSY have its own stay in ${slugToLabel(city)}?`, answer: `XTSY currently holds XTSY Travellers Hostel in New Shillong Township and Shnonpedeng Riverside Camping by XTSY. For other destinations, including ${slugToLabel(city)}, the XTSY desk can look for a partner stay on WhatsApp +91 88373 17070, subject to availability.` },
  { question: `Can I book a same-day stay in ${slugToLabel(city)} through XTSY?`, answer: `Message the desk with your arrival time. Partner availability and rates are confirmed on WhatsApp before you travel.` },
] : [
  { question: `Can I book a stay in ${slugToLabel(city)} for tonight?`, answer: `Yes — XTSY accepts same-day bookings via WhatsApp at +91 88373 17070. Subject to availability.` },
  { question: `What's the best budget-friendly last-minute stay in ${slugToLabel(city)}?`, answer: `Dorm beds at XTSY start at ₹450/night. Private rooms from ₹2,600.` },
  { question: `Do you have 24/7 check-in?`, answer: `Yes — our Shillong reception is staffed 24/7 for late arrivals.` },
  { question: `Is breakfast included?`, answer: `Breakfast can be added on at TAB Bistro — message us for the menu and rates. Guests rate the food highly: "food was great, staff were very polite".` },
  { question: `Is a last-minute dorm at XTSY any good?`, answer: `Very. Even guests who booked purely for budget end up surprised — spotless beds, friendly staff and a welcoming vibe earn repeat 5/5 ratings across Goibibo, MakeMyTrip and Agoda. "Really amazing and affordable place to stay near Shillong."` },
];

// =============================================================
// Page factories per cluster
// =============================================================

const baseRelated = ['meghalaya-travel-guide', 'things-to-do-in-meghalaya', 'meghalaya-tour-packages', 'shillong-tour-package', 'best-hostel-in-shillong'];

const buildPage = (params: {
  slug: string;
  category: SEOPageCategory;
  title: string;
  metaDescription: string;
  h1: string;
  intro: string;
  sections: SEOSection[];
  faqs: SEOFaq[];
  schemaType: SchemaType;
  related: string[];
  ctaText: string;
  ctaLink: string;
  keywords: string[];
  quickAnswer?: string;
  nearbyAttractions?: string[];
}): SEOPageData & { quickAnswer?: string; nearbyAttractions?: string[] } => {
  // Phase 2 brand rewrite: prepend the canonical brand opener (only if not
  // already present) and append Why-XTSY + About-Group sections to every
  // programmatic page. Single source of truth: src/data/brandFacts.ts.
  const introHasBrand = /NEITA|270°|XTSY (ONE )?Ventures/i.test(params.intro);
  const intro = introHasBrand ? params.intro : `${BRAND_OPENER} ${params.intro}`;
  const sections = [...params.sections, whyXTSYSection()];
  return {
    slug: params.slug,
    category: params.category,
    title: params.title,
    metaDescription: params.metaDescription,
    h1: params.h1,
    intro,
    sections,
    faqs: params.faqs,
    schemaType: params.schemaType,
    relatedSlugs: params.related,
    ctaText: params.ctaText,
    ctaLink: params.ctaLink,
    keywords: params.keywords,
    quickAnswer: params.quickAnswer,
    nearbyAttractions: params.nearbyAttractions,
  };
};

// ---- Routes (from-X-to-Y) ----
export function buildRoutePage(slug: string): SEOPageData {
  const [from, , to] = slug.split('-to-').length === 2
    ? [slug.split('-to-')[0], 'to', slug.split('-to-')[1]]
    : ['', '', slug];
  const fromLabel = slugToLabel(from);
  const toLabel = slugToLabel(to);
  const title = seoTitle(`${fromLabel} to ${toLabel}`);
  const metaDescription = `Plan your trip from ${fromLabel} to ${toLabel} with routes, fares, transport tips and direct stay options. Get instant help on WhatsApp.`;

  return buildPage({
    slug,
    category: 'travel-guides',
    title,
    metaDescription,
    h1: `${fromLabel} to ${toLabel}: ${YEAR} Travel Guide`,
    intro: `Looking for the easiest, fastest and most cost-effective way to travel from ${fromLabel} to ${toLabel}? This XTSY-curated guide covers every viable route — flights, trains, road combos and pricing — plus how the XTSY desk can arrange your stay.`,
    sections: [
      howToReachSection(to, from),
      bestTimeSection(to),
      thingsToDoSection(to),
      travelTipsSection(),
    ],
    faqs: faqsForRoute(from, to),
    schemaType: 'TravelGuide',
    related: ['meghalaya-travel-guide', 'shillong-travel-guide', 'cherrapunji-travel-guide', 'best-hostel-in-shillong', 'meghalaya-tour-packages'],
    ctaText: 'Book Stay on Arrival',
    ctaLink: BOOKING_URL,
    keywords: [`${fromLabel} to ${toLabel}`, `how to reach ${toLabel}`, `${toLabel} travel`, 'northeast india travel'],
    quickAnswer: regionFor(to) ? `${toLabel} is in ${regionFor(to)!.state}. ${regionFor(to)!.reach.list[0]}. The XTSY desk can book partner stays and cabs on WhatsApp.` : `Fastest route: Fly to Guwahati (GAU), then drive 3–4 hrs to ${toLabel}. Total time ~5–8 hrs. Book your ${toLabel} stay at XTSY and share your arrival time with the desk.`,
  });
}

// ---- Intent stays (last-minute / today / tonight) ----
export function buildIntentStayPage(slug: string): SEOPageData {
  // Examples: hostel-in-shillong-tonight, cheap-hotel-in-cherrapunji, best-homestay-in-shillong, hostel-near-shillong-airport
  const parts = slug.split('-');
  let stay = '';
  let city = '';
  let intent = '';
  let modifier = '';

  // near-airport
  if (slug.includes('-near-') && slug.endsWith('-airport')) {
    const [stayWord, , cityWord] = slug.split('-near-')[0].split('-').length === 1
      ? [slug.split('-near-')[0], 'near', slug.split('-near-')[1].replace('-airport', '')]
      : ['hostel', 'near', slug.split('-near-')[1].replace('-airport', '')];
    stay = stayWord;
    city = cityWord;
    modifier = 'airport';
  } else if (parts[0] === 'cheap' || parts[0] === 'budget' || parts[0] === 'best') {
    modifier = parts[0];
    stay = parts[1];
    city = parts[3];
  } else {
    stay = parts[0];
    city = parts[2];
    intent = parts.slice(3).join('-');
  }

  const stayLabel = slugToLabel(stay);
  const cityLabel = slugToLabel(city);
  const intentLabel = intent ? ` ${slugToLabel(intent)}` : '';
  const title = seoTitle(`${modifier ? slugToLabel(modifier) + ' ' : ''}${stayLabel} in ${cityLabel}${intentLabel}`);
  const metaDescription = `Book a ${modifier ? slugToLabel(modifier).toLowerCase() + ' ' : ''}${stayLabel.toLowerCase()} in ${cityLabel}${intent ? ' for ' + intent.replace('-', ' ') : ''}. Availability confirmed on WhatsApp, best rates and 24/7 check-in. Get instant help on WhatsApp.`;

  return buildPage({
    slug,
    category: stay === 'hotel' ? 'hotels' : stay === 'homestay' ? 'homestays' : stay === 'glamping' ? 'glamping' : 'hostels',
    title,
    metaDescription,
    h1: `${modifier ? slugToLabel(modifier) + ' ' : ''}${stayLabel} in ${cityLabel}${intentLabel}`,
    intro: `Need a ${stayLabel.toLowerCase()} in ${cityLabel}${intent ? ' ' + intent.replace('-', ' ') : ''}? XTSY Travellers Hostel offers 24/7 check-in, instant WhatsApp confirmation and verified pricing — ideal for last-minute and same-day travellers.`,
    sections: [
      {
        heading: `Why XTSY for ${stayLabel.toLowerCase()} in ${cityLabel}`,
        content: `Walk-in friendly, transparent pricing and 24/7 reception. Unlike OTAs, you get an instant confirmation on WhatsApp and a verified rate.`,
        listItems: [
          'Dorms from ₹450, private rooms from ₹2,600',
          '24/7 check-in for late-night and red-eye arrivals',
          'Free WiFi, secure lockers, hot showers',
          'Female-only dorms available',
          'Pet-friendly with prior notice',
        ],
      },
      thingsToDoSection(city),
      travelTipsSection(),
    ],
    faqs: faqsForLastMinute(city),
    schemaType: stay === 'hotel' ? 'Hotel' : stay === 'homestay' ? 'LodgingBusiness' : 'Hostel',
    related: baseRelated,
    ctaText: intent ? `Book for ${intent.replace('-', ' ')}` : 'Check Availability',
    ctaLink: 'https://wa.me/918837317070?text=Hi, I need a ' + stayLabel.toLowerCase() + ' in ' + cityLabel + (intent ? ' for ' + intent.replace('-', ' ') : ''),
    keywords: [`${stayLabel.toLowerCase()} in ${cityLabel}`, `${cityLabel} ${stayLabel.toLowerCase()}`, intent ? `${cityLabel} ${intent.replace('-', ' ')}` : `${cityLabel} accommodation`, 'last minute booking shillong'],
    quickAnswer: `Yes — XTSY accepts same-day bookings in ${cityLabel} via WhatsApp +91 88373 17070. Dorms from ₹450, private rooms from ₹2,600. 24/7 check-in.`,
  });
}

// ---- Institutions (NEIGRIHMS, IIM, etc.) ----
export function buildInstitutionPage(slug: string, inst: { slug: string; name: string; type: 'medical' | 'education'; city?: string }): SEOPageData {
  const away = !!inst.city && inst.city !== 'shillong';
  const intent = slug.replace(`-${inst.slug}`, '').replace(/-near$/, '');
  const intentLabel = slugToLabel(intent);
  const title = seoTitle(`${intentLabel} ${inst.name}`);
  const metaDescription = `${intentLabel} ${inst.name} — verified, budget-friendly with 24/7 check-in. Ideal for ${inst.type === 'medical' ? 'patient attendants and visitors' : 'students, parents and visitors'}. Instant WhatsApp booking.`;

  return buildPage({
    slug,
    category: inst.type === 'medical' ? 'hospitals' : 'accommodation',
    title,
    metaDescription,
    h1: `${intentLabel} ${inst.name}`,
    intro: away ? `Visiting ${inst.name} in ${slugToLabel(inst.city!)}? XTSY does not have its own stay there — our currently held properties are XTSY Travellers Hostel in New Shillong Township and Shnonpedeng Riverside Camping by XTSY. The XTSY desk can book a trusted partner stay near ${inst.name} on WhatsApp.` : `Visiting ${inst.name}? XTSY Travellers Hostel is the most trusted budget-friendly stay nearby — with 24/7 check-in, female-safe dorms, and instant WhatsApp confirmations for ${inst.type === 'medical' ? 'patient attendants and family members' : 'students, parents and visiting faculty'}.`,
    sections: [
      {
        heading: away ? `Getting to ${inst.name}` : `Distance & Transport from XTSY to ${inst.name}`,
        content: away ? `${inst.name} is in ${slugToLabel(inst.city!)}, not Shillong. The XTSY desk can arrange a partner stay and cab near the campus.` : `XTSY is on Mawdiangdiang Road, New Shillong Township, with easy taxi/cab access to ${inst.name}. Local rates: ₹150–₹300 one-way. The XTSY desk can book a cab.`,
        listItems: [
          'Shared taxis run frequently to all major Shillong landmarks',
          'Reception staff can pre-book a cab with prior notice',
          'Free WiFi and quiet zones for rest between visits',
          'Long-stay/weekly rates available on request',
        ],
      },
      thingsToDoSection(inst.city ?? 'shillong'),
      travelTipsSection(),
    ],
    faqs: faqsForInstitution(inst.slug, inst.name, inst.type),
    schemaType: 'LodgingBusiness',
    related: ['best-hostel-in-shillong', 'hotels-in-shillong', 'homestays-in-shillong', 'shillong-travel-guide', 'meghalaya-travel-guide'],
    ctaText: 'Book on WhatsApp',
    ctaLink: `https://wa.me/918837317070?text=Hi, I need a stay near ${inst.name}`,
    keywords: [`stay near ${inst.name}`, `${inst.name} accommodation`, `hostel near ${inst.name}`, inst.type === 'medical' ? 'patient attendant stay shillong' : 'student stay shillong'],
    quickAnswer: away ? `XTSY has no own stay near ${inst.name}; its currently held properties are in New Shillong Township and Shnonpedeng, Meghalaya. The XTSY desk books partner stays near ${inst.name} on WhatsApp +91 88373 17070.` : `XTSY Travellers Hostel is the most trusted budget stay near ${inst.name}, offering 24/7 check-in, secure dorms and weekly rates. Book on WhatsApp at +91 88373 17070.`,
  });
}

// ---- Activity in destination ----
export function buildActivityPage(slug: string): SEOPageData {
  const [activity, , destination] = slug.split('-in-').length === 2
    ? [slug.split('-in-')[0], 'in', slug.split('-in-')[1]]
    : ['', '', slug];
  const activityLabel = slugToLabel(activity);
  const destLabel = slugToLabel(destination);
  const title = seoTitle(`${activityLabel} in ${destLabel}`);
  const metaDescription = `Discover the best ${activityLabel.toLowerCase()} experiences in ${destLabel}. Verified guides, transport, gear and stays. WhatsApp for instant help.`;

  return buildPage({
    slug,
    category: 'activities',
    title,
    metaDescription,
    h1: `${activityLabel} in ${destLabel}: ${YEAR} Guide`,
    intro: `${destLabel} is one of the most rewarding places in Northeast India for ${activityLabel.toLowerCase()}. This XTSY guide covers the best routes, expert local guides, gear recommendations and where to stay before/after.`,
    sections: [
      thingsToDoSection(destination, activity),
      howToReachSection(destination),
      bestTimeSection(destination),
      travelTipsSection(),
    ],
    faqs: faqsForDestination(destination),
    schemaType: 'TouristAttraction',
    related: baseRelated,
    ctaText: 'Plan This Experience',
    ctaLink: `https://wa.me/918837317070?text=Hi, I want to do ${activityLabel.toLowerCase()} in ${destLabel}`,
    keywords: [`${activityLabel.toLowerCase()} in ${destLabel}`, `${destLabel} ${activityLabel.toLowerCase()}`, `northeast india ${activityLabel.toLowerCase()}`],
    quickAnswer: `${destLabel} offers some of India's best ${activityLabel.toLowerCase()} experiences. XTSY can arrange a verified guide, gear and stay — message +91 88373 17070.`,
  });
}

// ---- Duration itinerary ----
export function buildDurationItineraryPage(slug: string): SEOPageData {
  const parts = slug.split('-');
  const dur = `${parts[0]}-${parts[1]}`;
  const suffix = parts[parts.length - 1]; // 'itinerary' | 'trip'
  const stateRaw = parts.slice(2, -1).join('-');
  const stateLabel = slugToLabel(stateRaw);
  const durLabel = slugToLabel(dur);
  // Differentiate the -trip vs -itinerary variants so they never share
  // identical title/description (avoids keyword cannibalisation).
  const isTrip = suffix === 'trip';
  const title = isTrip
    ? `${durLabel} ${stateLabel} Trip Plan (${YEAR}) – Cost, Route & Stays`
    : `${durLabel} ${stateLabel} Itinerary (${YEAR}) – Day-Wise Plan & Stays`;
  const metaDescription = isTrip
    ? `Planning a ${durLabel.toLowerCase()} ${stateLabel} trip? Get a ready route, realistic budget, transport tips and where to stay. Customise instantly on WhatsApp.`
    : `Complete ${durLabel.toLowerCase()} ${stateLabel} itinerary with a day-wise plan, costs, transport and handpicked stays. Customise on WhatsApp instantly.`;

  return buildPage({
    slug,
    category: 'itineraries',
    title,
    metaDescription,
    h1: isTrip
      ? `${durLabel} ${stateLabel} Trip Plan for ${YEAR}`
      : `${durLabel} ${stateLabel} Itinerary for ${YEAR}`,
    intro: isTrip
      ? `Planning a ${durLabel.toLowerCase()} ${stateLabel} trip? This XTSY-tested plan covers the ideal route, realistic costs, transit timings and budget-friendly stays so you can travel without second-guessing.`
      : `Our ${durLabel.toLowerCase()} ${stateLabel} itinerary is the most-asked plan among XTSY travellers. It balances iconic spots, hidden gems, comfortable transit and budget-friendly stays.`,
    sections: [
      thingsToDoSection(stateRaw),
      howToReachSection(stateRaw),
      bestTimeSection(stateRaw),
      travelTipsSection(),
    ],
    faqs: faqsForDestination(stateRaw),
    schemaType: 'TouristTrip',
    related: ['meghalaya-tour-packages', 'meghalaya-couple-tour-package', 'shillong-tour-package', 'meghalaya-travel-guide', 'best-hostel-in-shillong'],
    ctaText: 'Customise on WhatsApp',
    ctaLink: `https://wa.me/918837317070?text=Hi, I want a ${slugToLabel(dur).toLowerCase()} ${stateLabel} itinerary`,
    keywords: [`${dur} ${stateLabel.toLowerCase()} itinerary`, `${stateLabel.toLowerCase()} ${dur} trip`, 'northeast india itinerary'],
    quickAnswer: `A ${slugToLabel(dur).toLowerCase()} ${stateLabel} trip typically covers Shillong, Cherrapunji, Mawlynnong and Dawki. Message us on WhatsApp +91 88373 17070 for a custom plan.`,
  });
}

// ---- Global Northeast (state-level guides) ----
export function buildGlobalNEPage(slug: string): SEOPageData {
  // Patterns: assam-travel-guide-2026, places-to-visit-in-nagaland, hidden-gems-in-mizoram, monsoon-in-sikkim
  let state = '';
  let intent = '';
  if (slug.endsWith('-travel-guide-2026') || slug.endsWith('-travel-guide')) {
    state = slug.replace('-travel-guide-2026', '').replace('-travel-guide', '');
    intent = 'travel-guide';
  } else if (slug.startsWith('places-to-visit-in-')) {
    state = slug.replace('places-to-visit-in-', '');
    intent = 'places-to-visit';
  } else if (slug.startsWith('things-to-do-in-')) {
    state = slug.replace('things-to-do-in-', '');
    intent = 'things-to-do';
  } else if (slug.startsWith('best-time-to-visit-')) {
    state = slug.replace('best-time-to-visit-', '');
    intent = 'best-time';
  } else if (slug.startsWith('how-to-reach-')) {
    state = slug.replace('how-to-reach-', '');
    intent = 'how-to-reach';
  } else if (slug.endsWith('-tour-packages')) {
    state = slug.replace('-tour-packages', '');
    intent = 'tour-packages';
  } else if (slug.startsWith('hidden-gems-in-')) {
    state = slug.replace('hidden-gems-in-', '');
    intent = 'hidden-gems';
  } else if (slug.startsWith('solo-travel-')) {
    state = slug.replace('solo-travel-', '');
    intent = 'solo-travel';
  } else if (slug.startsWith('couple-trip-to-')) {
    state = slug.replace('couple-trip-to-', '');
    intent = 'couple-trip';
  } else if (slug.startsWith('monsoon-in-') || slug.startsWith('winter-in-')) {
    state = slug.replace(/^(monsoon|winter)-in-/, '');
    intent = slug.startsWith('monsoon-in-') ? 'monsoon' : 'winter';
  } else {
    state = slug;
    intent = 'guide';
  }

  const stateLabel = slugToLabel(state);
  const intentLabel = slugToLabel(intent.replace(/-/g, ' '));
  const title = seoTitle(`${intentLabel} ${stateLabel}`);
  const metaDescription = `Plan your ${stateLabel} trip with routes, ${intent} insights, costs, stays and WhatsApp support. Trusted by 10,000+ XTSY travellers.`;

  return buildPage({
    slug,
    category: intent === 'tour-packages' ? 'tours' : 'travel-guides',
    title,
    metaDescription,
    h1: `${intentLabel} in ${stateLabel}, Northeast India`,
    intro: `${stateLabel} is one of Northeast India's most evocative destinations. From its lush valleys to indigenous tribes, monasteries and pristine rivers, this XTSY guide covers everything you need to plan, book and travel confidently.`,
    sections: [
      howToReachSection(state),
      bestTimeSection(state),
      thingsToDoSection(state),
      travelTipsSection(),
    ],
    faqs: faqsForDestination(state),
    schemaType: intent === 'tour-packages' ? 'TouristTrip' : 'TravelGuide',
    related: ['meghalaya-travel-guide', 'things-to-do-in-meghalaya', 'meghalaya-tour-packages', 'shillong-travel-guide', 'best-hostel-in-shillong'],
    ctaText: 'Plan with XTSY',
    ctaLink: `https://wa.me/918837317070?text=Hi, I want to plan a trip to ${stateLabel}`,
    keywords: [`${stateLabel.toLowerCase()} ${intent.replace(/-/g, ' ')}`, `${stateLabel.toLowerCase()} travel`, `northeast india ${state}`, `${stateLabel.toLowerCase()} ${YEAR}`],
    quickAnswer: `${stateLabel} is best visited Oct–Apr. The nearest hub is Guwahati (GAU). XTSY can arrange a custom plan — WhatsApp +91 88373 17070.`,
  });
}

// =============================================================
// NORTHEAST EXPANSION BUILDERS — group / corporate / workation / themed / seasonal
// All factories enforce AI-answer rules:
//   - quickAnswer 40–240 chars, period-ended, direct answer in first 30 words
//   - intro opens with the answer (no "Looking for", "Welcome to", "Are you")
//   - 8 FAQs (each 25–280 chars)
//   - title 35–60 chars, meta 130–160 chars
//   - 4+ sections, ≥1 bulleted listItems block
//   - WhatsApp deep-link CTA with prefilled context (no hardcoded prices)
// =============================================================

const WA = '+918837317070';
const waLink = (msg: string) => `https://wa.me/918837317070?text=${encodeURIComponent(msg)}`;

const clamp = (s: string, min: number, max: number) => {
  if (s.length <= max) return s;
  return s.slice(0, max - 1).replace(/\s+\S*$/, '') + '…';
};

const eightFaqs = (
  scope: string,
  intent: string,
  ctaLabel: string,
): SEOFaq[] => [
  { question: `What does an XTSY ${intent} in ${scope} include?`, answer: `Curated stays, ground transport, local guides, key activities and 24/7 on-trip support across ${scope}. Custom itineraries built on WhatsApp ${WA}.` },
  { question: `How many people can join a ${intent} in ${scope}?`, answer: `Group size is quoted per trip. Send your numbers and dates on WhatsApp ${WA} and the XTSY desk confirms what partners can host in ${scope}.` },
  { question: `What is the best month for a ${intent} in ${scope}?`, answer: `October to April delivers the most reliable weather across Northeast India. Monsoon (Jun–Sep) is dramatic but plan buffer days for landslides on hill routes.` },
  { question: `How early should I book a ${intent} in ${scope}?`, answer: `Lock dates 4–8 weeks ahead in peak season (Oct–Mar). Off-season groups can confirm in 7–10 days. Last-minute bookings handled on WhatsApp.` },
  { question: `Are XTSY ${intent} packages customisable for ${scope}?`, answer: `Yes — every itinerary is rebuilt around your group size, dates, budget and pace. Send your brief on WhatsApp ${WA} for a quote.` },
  { question: `Do you handle inner-line permits for ${scope}?`, answer: regionFor(scope)?.permit ? `${regionFor(scope)!.state} needs this: ${regionFor(scope)!.permit} The XTSY desk helps with the application; share IDs well before travel.` : `Indian visitors do not need an inner-line permit for ${scope}. Foreign nationals should check current rules before travel.` },
  { question: `What kind of stays does XTSY use for a ${intent} in ${scope}?`, answer: `A mix of vetted hostels, boutique homestays, glamping camps and 3-star hotels — chosen by group profile and route, and confirmed with you before you travel.` },
  { question: `How do I confirm a ${intent} for ${scope}?`, answer: `Send your dates, group size and intent on WhatsApp ${WA}. We reply with a quote within an hour and ${ctaLabel.toLowerCase()} once confirmed.` },
];

const groupHighlightsSection = (scope: string, intent: string): SEOSection => {
  const region = regionFor(scope);
  const couple = /honeymoon|romantic|couple/.test(intent);
  return {
    heading: `Why XTSY for ${slugToLabel(intent)} in ${scope}`,
    content: region
      ? `XTSY's own property is in New Shillong Township, Meghalaya. For ${scope} in ${region.state}, the XTSY desk plans the trip and books trusted local partners for stays, transport and guides, and stays your single point of contact.`
      : `XTSY is based in New Shillong Township and plans trips across Meghalaya, with stays, transport and guides arranged by the XTSY desk.`,
    listItems: [
      couple ? `Paced for couples, with private transport` : `Group sizes quoted on request (friends, family, college, corporate)`,
      `Single point of contact on WhatsApp throughout the trip`,
      region?.permit ? `Permit help: ${region.permit}` : `No inner-line permit needed for Indian visitors to Meghalaya`,
      `Partner homestays, guesthouses and hotels chosen for the route`,
      `Experiences with ${region?.guides ?? 'local Khasi, Jaintia and Garo guides'}`,
      `On-trip WhatsApp support`,
    ],
  };
};

const corporateInclusionsSection = (scope: string): SEOSection => ({
  heading: `What's Included in a Corporate Retreat in ${scope}`,
  content: `Standard XTSY corporate packages bundle accommodation, meeting space, F&B, ground transport and curated team experiences. AV and conference setup added on request.`,
  listItems: [
    `Twin-share rooms with attached bath, hot water, stable business internet`,
    `Conference / breakout space with projector and whiteboard`,
    `Three meals + tea/coffee, vegetarian and Jain options`,
    `Branded transport from Guwahati airport (GAU) onwards`,
    `1–2 curated team-building experiences (caving, river day, root-bridge trek)`,
    `Dedicated trip lead + bookkeeping invoice`,
  ],
});

const workationInclusionsSection = (scope: string): SEOSection => ({
  heading: `What's Included in a Workation Stay in ${scope}`,
  content: regionFor(scope)
    ? `XTSY's own property is in New Shillong Township, Meghalaya. For a long stay in ${scope}, the XTSY desk looks for partner stays with reliable WiFi and confirms what is included before you book.`
    : `Long stays at XTSY Travellers Hostel in New Shillong Township come with WiFi and space to work; weekly and monthly rates are quoted on WhatsApp.`,
  listItems: regionFor(scope) ? [
    `Partner stays checked for WiFi and a workspace before you book`,
    `Weekly or monthly rates quoted on WhatsApp`,
    `Single point of contact at the XTSY desk`,
  ] : [
    `Free WiFi and desks for remote work`,
    `Weekly and monthly rates quoted on WhatsApp`,
    `TAB Bistro on site (breakfast and dinner, paid separately)`,
    `24/7 reception`,
  ],
});

const workationLifeSection = (scope: string): SEOSection => ({
  heading: `What a Workation in ${scope} Is Really Like`,
  content: `A workation in ${scope} blends focused remote-work days with weekends spent exploring Northeast India. Mornings are quiet and cool — ideal for deep work — while evenings open up to forest walks, bonfires and a community of other long-stay travellers. XTSY is built for nomads who want stable business internet and a proper desk without giving up the mountains outside the window.`,
  listItems: [
    `Cool, low-distraction mornings perfect for deep work`,
    `Power backup so calls and deadlines never drop`,
    `Walkable to cafés, viewpoints and weekend trailheads`,
    `Flexible weekly and monthly rates — stay 7 nights or 3 months`,
    `Pet-friendly and solo-female-friendly long stays`,
    `Easy weekend trips to waterfalls, living root bridges and lakes`,
  ],
});

const workationFaqs = (scope: string, intentLabel: string): SEOFaq[] => [
  { question: `Is ${scope} good for a workation?`, answer: `Yes — ${scope} offers cool weather, low cost of living and calm surroundings that suit remote work. XTSY adds stable business internet, desks and quiet hours so you can work reliably. WhatsApp ${WA}.` },
  { question: `Is the internet good enough for remote work in ${scope}?`, answer: `XTSY Travellers Hostel in New Shillong Township has stable business internet, so video calls and uploads stay steady through the day.` },
  { question: `What are the monthly workation rates in ${scope}?`, answer: `Long-stay rates are billed weekly or monthly with no hidden fees and drop the longer you stay. Share your dates on WhatsApp ${WA} for live monthly pricing.` },
  { question: `What is the minimum stay for a ${intentLabel} in ${scope}?`, answer: `Workation stays start from 7 nights, with discounted weekly and monthly rates for stays of a month or more. Flexible check-in and check-out on request.` },
  { question: `Is there a dedicated workspace or quiet zone?`, answer: `Yes — every workation guest gets an ergonomic desk, daylight lamp and access to a quiet zone with no-call hours (10am–5pm) for focused work.` },
  { question: `What is the best time for a workation in ${scope}?`, answer: `October to April is ideal — clear skies, cool days and great weekend exploring. Monsoon (Jun–Sep) is greener and more affordable, with reliable indoor work setups.` },
  { question: `Can digital nomads explore on weekends?`, answer: `Absolutely. ${scope} puts waterfalls, living root bridges, lakes and viewpoints within easy reach — XTSY can arrange weekend trips so you switch off fully between work weeks.` },
  { question: `How do I book a ${intentLabel} in ${scope}?`, answer: `Send your dates and expected length of stay on WhatsApp ${WA}. We reply with availability and a weekly/monthly quote within an hour.` },
];


// ---- Group tours (group-tour-cherrapunji, school-tour-meghalaya, etc.) ----
export function buildGroupTourPage(slug: string): SEOPageData {
  // intent prefix from a known list, rest = scope (destination or state)
  const intents = [
    'large-group-tour', 'group-tour-package', 'group-tour',
    'team-outing', 'company-offsite', 'startup-retreat',
    'school-tour', 'college-trip',
  ];
  const intent = intents.find(i => slug.startsWith(i + '-')) ?? 'group-tour';
  const scope = slug.slice(intent.length + 1);
  const scopeLabel = slugToLabel(scope);
  const intentLabel = slugToLabel(intent);
  const title = clamp(`${intentLabel} ${scopeLabel} ${YEAR} – Custom Itineraries by XTSY`, 35, 60);
  const metaDescription = clamp(`${intentLabel} packages in ${scopeLabel} for groups of 6–60. Curated stays, transport, guides and 24/7 support. Get a quote on WhatsApp ${WA}.`, 130, 160);
  const quickAnswer = clamp(`XTSY runs custom ${intentLabel.toLowerCase()} programmes in ${scopeLabel} for 6–60 people, covering stays, transport, permits and curated experiences end-to-end. Get a quote on WhatsApp ${WA}.`, 40, 240);

  return buildPage({
    slug,
    category: 'group-tours',
    title,
    metaDescription,
    h1: `${intentLabel} in ${scopeLabel} — ${YEAR}`,
    intro: `XTSY operates curated ${intentLabel.toLowerCase()} packages across ${scopeLabel} with on-ground operations in Shillong, Guwahati and Tawang. Every itinerary is rebuilt around your group size, dates and pace — stays, transport, permits and guides are handled in-house, not outsourced.`,
    sections: [
      groupHighlightsSection(scopeLabel, intent),
      thingsToDoSection(scope.split('-')[0]),
      howToReachSection(scope.split('-')[0]),
      bestTimeSection(scope.split('-')[0]),
      travelTipsSection(),
    ],
    faqs: eightFaqs(scopeLabel, intentLabel.toLowerCase(), 'lock the booking'),
    schemaType: 'TouristTrip',
    related: ['meghalaya-tour-packages', 'shillong-tour-package', 'corporate-retreat-shillong', 'best-hostel-in-shillong', 'meghalaya-travel-guide'],
    ctaText: 'Get Group Quote',
    ctaLink: waLink(`Hi XTSY, I'd like a quote for a ${intentLabel.toLowerCase()} in ${scopeLabel}.`),
    keywords: [`${intentLabel.toLowerCase()} ${scopeLabel.toLowerCase()}`, `${scopeLabel.toLowerCase()} group tour`, `${scopeLabel.toLowerCase()} team outing`, 'northeast india group tour'],
    quickAnswer,
  });
}

// ---- Corporate retreats (corporate-retreat-shillong-3-day, etc.) ----
export function buildCorporateRetreatPage(slug: string): SEOPageData {
  const intents = [
    'corporate-retreat', 'corporate-offsite', 'corporate-team-building',
    'leadership-retreat', 'business-travel', 'conference-venue',
  ];
  const intent = intents.find(i => slug.startsWith(i + '-')) ?? 'corporate-retreat';
  const rest = slug.slice(intent.length + 1);
  // optional duration suffix like "-3-day"
  const durMatch = rest.match(/-(\d+)-day$/);
  const duration = durMatch ? `${durMatch[1]}-day` : '';
  const scope = duration ? rest.replace(`-${duration}`, '') : rest;
  const scopeLabel = slugToLabel(scope);
  const intentLabel = slugToLabel(intent);
  const durLabel = duration ? `${duration.replace('-', ' ')} ` : '';
  const title = clamp(`${durLabel}${intentLabel} in ${scopeLabel} ${YEAR} – XTSY`, 35, 60);
  const metaDescription = clamp(`Plan a ${durLabel}${intentLabel.toLowerCase()} in ${scopeLabel} with XTSY: stays, conference space, transport, F&B and team experiences. WhatsApp ${WA} for a quote.`, 130, 160);
  const quickAnswer = clamp(`XTSY plans ${durLabel}${intentLabel.toLowerCase()} programmes in ${scopeLabel} with conference space, twin-share stays, transport, F&B and curated team experiences. Get a quote on WhatsApp ${WA}.`, 40, 240);

  return buildPage({
    slug,
    category: 'corporate',
    title,
    metaDescription,
    h1: `${durLabel}${intentLabel} in ${scopeLabel}`,
    intro: `XTSY designs ${intentLabel.toLowerCase()} programmes in ${scopeLabel} that combine productive offsite time with high-recall team experiences — caving, river days, root-bridge treks and Khasi cultural sessions. Conference space, AV and bookkeeping invoices included.`,
    sections: [
      corporateInclusionsSection(scopeLabel),
      groupHighlightsSection(scopeLabel, intent),
      thingsToDoSection(scope.split('-')[0]),
      bestTimeSection(scope.split('-')[0]),
      travelTipsSection(),
    ],
    faqs: eightFaqs(scopeLabel, intentLabel.toLowerCase(), 'issue the invoice'),
    schemaType: 'EventVenue',
    related: ['meghalaya-tour-packages', 'shillong-tour-package', 'group-tour-shillong', 'best-hostel-in-shillong', 'meghalaya-travel-guide'],
    ctaText: 'Request Corporate Quote',
    ctaLink: waLink(`Hi XTSY, I'd like a corporate quote for ${intentLabel.toLowerCase()} in ${scopeLabel}${duration ? ` (${duration})` : ''}.`),
    keywords: [`${intentLabel.toLowerCase()} ${scopeLabel.toLowerCase()}`, `${scopeLabel.toLowerCase()} offsite`, `${scopeLabel.toLowerCase()} team building`, 'corporate retreat northeast india'],
    quickAnswer,
  });
}

// ---- Workation (workation-ziro, digital-nomad-stay-shillong, etc.) ----
export function buildWorkationPage(slug: string): SEOPageData {
  const intents = [
    'workation', 'digital-nomad-stay', 'long-stay', 'monthly-stay',
    'remote-work-stay', 'wifi-stay-for-nomads',
  ];
  const intent = intents.find(i => slug.startsWith(i + '-')) ?? 'workation';
  const scope = slug.slice(intent.length + 1);
  const scopeLabel = slugToLabel(scope);
  const intentLabel = slugToLabel(intent);
  const title = clamp(`${intentLabel} in ${scopeLabel} ${YEAR} – Long-Stay by XTSY`, 35, 60);
  const metaDescription = clamp(`${intentLabel} stays in ${scopeLabel} for remote workers and digital nomads. Stable business internet, breakfast on weekly and monthly plans, monthly rates. WhatsApp ${WA}.`, 130, 160);
  const quickAnswer = clamp(`XTSY offers ${intentLabel.toLowerCase()} stays in ${scopeLabel} with stable business internet, breakfast from the TAB Bistro menu on weekly and monthly plans, and monthly rates for remote workers. WhatsApp ${WA} and we confirm availability.`, 40, 240);

  return buildPage({
    slug,
    category: 'workation',
    title,
    metaDescription,
    h1: `${intentLabel} in ${scopeLabel}`,
    intro: `XTSY runs purpose-built ${intentLabel.toLowerCase()} stays in ${scopeLabel} for remote workers, founders and digital nomads. Stable business internet, desks, quiet hours and a community of long-stay guests — billed weekly or monthly with no hidden fees.`,
    sections: [
      workationInclusionsSection(scopeLabel),
      workationLifeSection(scopeLabel),
      thingsToDoSection(scope.split('-')[0]),
      bestTimeSection(scope.split('-')[0]),
      travelTipsSection(),
    ],
    faqs: workationFaqs(scopeLabel, intentLabel.toLowerCase()),
    schemaType: 'LodgingBusiness',
    related: ['best-hostel-in-shillong', 'work-from-home', 'homestays-in-shillong', 'meghalaya-travel-guide', 'shillong-travel-guide'],
    ctaText: 'Check Long-Stay Quote',
    ctaLink: waLink(`Hi XTSY, I'd like a long-stay (workation) quote in ${scopeLabel}.`),
    keywords: [`workation ${scopeLabel.toLowerCase()}`, `digital nomad ${scopeLabel.toLowerCase()}`, `long stay ${scopeLabel.toLowerCase()}`, 'remote work stay northeast india'],
    quickAnswer,
  });
}

// ---- Themed (honeymoon, family, weekend, student, friends, etc.) ----
export function buildThemedTripPage(slug: string): SEOPageData {
  const intents = [
    'honeymoon-package', 'romantic-getaway', 'family-tour', 'family-vacation',
    'weekend-trip', 'student-trip', 'solo-adventure', 'friends-trip',
    'photography-tour', 'birding-tour',
  ];
  const intent = intents.find(i => slug.startsWith(i + '-')) ?? 'family-tour';
  const scope = slug.slice(intent.length + 1);
  const scopeLabel = slugToLabel(scope);
  const intentLabel = slugToLabel(intent);
  const title = clamp(`${intentLabel} ${scopeLabel} ${YEAR} – Custom by XTSY`, 35, 60);
  const metaDescription = clamp(`Custom ${intentLabel.toLowerCase()} in ${scopeLabel}: vetted stays, transport, guides and curated experiences. Quote in under an hour on WhatsApp ${WA}.`, 130, 160);
  const quickAnswer = clamp(`XTSY plans custom ${intentLabel.toLowerCase()} itineraries in ${scopeLabel} with vetted stays, transport, guides and on-trip support. Quote in under an hour on WhatsApp ${WA}.`, 40, 240);

  return buildPage({
    slug,
    category: 'themed-trips',
    title,
    metaDescription,
    h1: `${intentLabel} in ${scopeLabel}`,
    intro: `XTSY builds ${intentLabel.toLowerCase()} itineraries in ${scopeLabel} from scratch — pace, stays and experiences chosen for who is travelling, not what is on a brochure. The XTSY desk confirms every stay, cab and guide with you on WhatsApp before you travel.`,
    sections: [
      groupHighlightsSection(scopeLabel, intent),
      thingsToDoSection(scope.split('-')[0]),
      howToReachSection(scope.split('-')[0]),
      bestTimeSection(scope.split('-')[0]),
      travelTipsSection(),
    ],
    faqs: eightFaqs(scopeLabel, intentLabel.toLowerCase(), 'confirm the booking'),
    schemaType: 'TouristTrip',
    related: ['meghalaya-tour-packages', 'meghalaya-couple-tour-package', 'shillong-tour-package', 'best-hostel-in-shillong', 'meghalaya-travel-guide'],
    ctaText: 'Plan This Trip',
    ctaLink: waLink(`Hi XTSY, I'd like a quote for a ${intentLabel.toLowerCase()} in ${scopeLabel}.`),
    keywords: [`${intentLabel.toLowerCase()} ${scopeLabel.toLowerCase()}`, `${scopeLabel.toLowerCase()} ${intent.split('-')[0]}`, `northeast india ${intent.split('-')[0]}`],
    quickAnswer,
  });
}

// ---- Bike + road trip ----
export function buildRoadBikeTripPage(slug: string): SEOPageData {
  const intents = [
    'royal-enfield-trip', 'self-drive-itinerary', 'bike-tour-package',
    'self-drive-trip', 'bike-trip', 'road-trip',
  ];
  const intent = intents.find(i => slug.startsWith(i + '-')) ?? 'bike-trip';
  let rest = slug.slice(intent.length + 1);
  const fromMatch = rest.match(/-from-([a-z-]+)$/);
  const origin = fromMatch ? fromMatch[1] : '';
  const scope = origin ? rest.replace(`-from-${origin}`, '') : rest;
  const scopeLabel = slugToLabel(scope);
  const intentLabel = slugToLabel(intent);
  const originLabel = origin ? slugToLabel(origin) : '';
  const title = clamp(`${intentLabel} ${scopeLabel}${origin ? ` from ${originLabel}` : ''} ${YEAR}`, 35, 60);
  const metaDescription = clamp(`${intentLabel} to ${scopeLabel}${origin ? ` from ${originLabel}` : ''}: route, fuel, permits, stays and curated stops. Quote on WhatsApp ${WA}.`, 130, 160);
  const quickAnswer = clamp(`XTSY plans ${intentLabel.toLowerCase()} routes to ${scopeLabel}${origin ? ` from ${originLabel}` : ''} with bike rental, permits, fuel stops, vetted stays and on-route support. WhatsApp ${WA} for a quote.`, 40, 240);

  return buildPage({
    slug,
    category: 'road-bike-trips',
    title,
    metaDescription,
    h1: `${intentLabel} to ${scopeLabel}${origin ? ` from ${originLabel}` : ''}`,
    intro: `${intentLabel} routes to ${scopeLabel}${origin ? ` from ${originLabel}` : ''} require permits, fuel planning and reliable stays. XTSY handles bike rental, inner-line permits, day-by-day fuel stops and vetted accommodation across the entire route — with on-call breakdown support.`,
    sections: [
      groupHighlightsSection(scopeLabel, intent),
      howToReachSection(scope, origin || undefined),
      thingsToDoSection(scope),
      bestTimeSection(scope),
      travelTipsSection(),
    ],
    faqs: eightFaqs(scopeLabel, intentLabel.toLowerCase(), 'confirm the bike + permit booking'),
    schemaType: 'TouristTrip',
    related: ['meghalaya-tour-packages', 'xtsy-rentals', 'shillong-tour-package', 'best-hostel-in-shillong', 'meghalaya-travel-guide'],
    ctaText: 'Get Route Quote',
    ctaLink: waLink(`Hi XTSY, I'd like a ${intentLabel.toLowerCase()} quote to ${scopeLabel}${origin ? ` from ${originLabel}` : ''}.`),
    keywords: [`${intentLabel.toLowerCase()} ${scopeLabel.toLowerCase()}`, `bike trip northeast india`, `${scopeLabel.toLowerCase()} road trip`, 'royal enfield northeast'],
    quickAnswer,
  });
}

// ---- Seasonal + festival ----
export function buildSeasonalPage(slug: string): SEOPageData {
  // monsoon-in-{x}, winter-in-{x}, summer-in-{x}, autumn-in-{x}, spring-in-{x}
  // OR a known festival slug
  const seasons = ['monsoon', 'winter', 'summer', 'autumn', 'spring'];
  const inMatch = seasons.find(s => slug.startsWith(`${s}-in-`));
  let scope = '';
  let intent = '';
  let intentLabel = '';
  if (inMatch) {
    intent = inMatch;
    scope = slug.replace(`${inMatch}-in-`, '');
    intentLabel = `${slugToLabel(inMatch)} in ${slugToLabel(scope)}`;
  } else {
    // festival slug — treat the whole slug as a label
    intent = 'festival';
    scope = slug;
    intentLabel = slugToLabel(slug);
  }
  const scopeLabel = slugToLabel(scope);
  const title = clamp(`${intentLabel} ${YEAR} – XTSY Travel Guide`, 35, 60);
  const metaDescription = clamp(`${intentLabel} guide: best spots, what to pack, where to stay and how XTSY can plan the trip. WhatsApp ${WA} for a custom itinerary.`, 130, 160);
  const quickAnswer = clamp(`${intentLabel} is best experienced ${intent === 'festival' ? 'with confirmed dates and pre-booked stays — XTSY handles both' : 'with the right gear, route and stays — XTSY plans the full trip end-to-end'}. WhatsApp ${WA}.`, 40, 240);

  return buildPage({
    slug,
    category: 'seasonal',
    title,
    metaDescription,
    h1: intentLabel,
    intro: `${intentLabel} draws travellers for very specific reasons — weather, light, festivals or harvest. This XTSY guide covers the must-do spots, what to pack, where to stay and how to plan the logistics so the trip actually happens.`,
    sections: [
      groupHighlightsSection(scopeLabel, intent),
      thingsToDoSection(scope.split('-')[0]),
      bestTimeSection(scope.split('-')[0]),
      travelTipsSection(),
    ],
    faqs: eightFaqs(scopeLabel, intentLabel.toLowerCase(), 'confirm dates and stays'),
    schemaType: intent === 'festival' ? 'LocalBusiness' : 'TravelGuide',
    related: ['meghalaya-travel-guide', 'meghalaya-tour-packages', 'best-hostel-in-shillong', 'shillong-travel-guide', 'things-to-do-in-meghalaya'],
    ctaText: 'Plan This Trip',
    ctaLink: waLink(`Hi XTSY, I'd like to plan a trip for ${intentLabel}.`),
    keywords: [`${intentLabel.toLowerCase()}`, `northeast india ${intent}`, `${scopeLabel.toLowerCase()} ${intent}`],
    quickAnswer,
  });
}
