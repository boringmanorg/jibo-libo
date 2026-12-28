/**
 * brandFacts.ts — Canonical XTSY brand-positioning source of truth.
 *
 * Every programmatic + static SEO page imports from here so positioning,
 * awards, partners and property scope stay consistent across all 1,583+
 * URLs. Edit once → propagates everywhere.
 *
 * RULES (also tracked in mem://brand/positioning-master-v1):
 *  - The two currently held properties are XTSY Travellers Hostel on Mawdiangdiang
 *    Road, New Shillong Township, and Shnonpedeng Riverside Camping by XTSY.
 *  - Experience by XTSY is a suite within the hostel, not a separate property.
 *  - Anywhere else, XTSY facilitates stays, transport and travel help
 *    XTSY owns no stay elsewhere; the desk helps guests find hotels through its accommodation network across
 *    Northeast India (owner, 5 Dec 2026). Do NOT claim a property elsewhere or name a partner stay.
 *  - Always credit XTSY Ventures Private Limited as parent company.
 *  - Pluxee partner badge + NEITA award line must be eligible to surface
 *    on every page (length-permitting).
 */

import type { SEOSection } from './seoPages';
import { CAMP } from './shnonpedengCamp';

export const BRAND = {
  legalName: 'XTSY Ventures Private Limited',
  brand: 'XTSY',
  hqCity: 'Coimbatore',
  hqState: 'Tamil Nadu',
  incorporationDate: '2026-09-29',
  incorporationLabel: '29 September 2026',
  companyDescription: 'A Coimbatore-based startup offering franchise-model businesses across hostels, restaurants and tourism, plus SaaS development support for its infrastructure and businesses across India.',
  /** xtsy.one only: this site does not name or link the POS website (owner, 28 Dec 2026). */
  coreDomains: ['https://xtsy.one'],
  whatsapp: '+918837317070',
  whatsappDisplay: '+91 88373 17070',
} as const;

/** XTSY's Google rating — used for the hostel, tours, travel and the Dawki campsite (booked via XTSY). */
/** Google Business Profile, checked 21 Dec 2026 (Google hotel results: 4.7, 267 reviews). */
export const GOOGLE_RATING = { value: '4.7', count: 267, label: '4.7★ · 267 Google reviews' } as const;

/** Owner-confirmed hosted guests; never calculated from website activity. */
export const HAPPY_GUESTS = { count: 11116, display: '11,116', updateMode: 'owner-confirmed' } as const;

/** TAB Bistro's own Google listing, read 17 November 2026; never use the hostel count. */
export const BISTRO_GOOGLE_RATING = { value: '4.7', count: 34, label: '4.7★ · 34 Google reviews' } as const;

export const PROPERTY_ADDRESS = 'Mawdiangdiang Road, New Shillong Township, Shillong, Meghalaya 793018';
/** As shown on the ZimmerStack booking site (checked 4 Dec 2026): check-in from 12 PM, check-out by 11 AM. */
export const PROPERTY_CHECK_IN = '12:00';
export const PROPERTY_CHECK_OUT = '11:00';

export const OWN_PROPERTIES = [
  {
    name: 'XTSY Travellers Hostel',
    tagline: "Northeast India's Best Budget Accommodation",
    city: 'New Shillong Township, Shillong',
    description:
      "NEITA 2025-nominated backpacker hostel in New Shillong Township — female-safe, with a women-only dorm. Check-in is from 12 PM until the gate closes at 11:30 PM, and check-out is strictly 11 AM.",
  },
  {
    name: CAMP.name,
    tagline: 'Riverside camping beside the Umngot',
    city: 'Shnonpedeng, Meghalaya',
    description:
      'An XTSY franchise-held riverside camp with tents for one or two guests. The franchise partner runs the camp and its kitchen; the XTSY desk handles bookings and guest contact.',
  },
] as const;

/** Announced only; not bookable, no availability or check-in until the owner makes it live. */
export const UPCOMING_PROPERTIES = [
  { name: 'XTSY Bed & Breakfast, Sohra', city: 'Sohra, Meghalaya', status: 'upcoming' },
] as const;

export const AWARDS = [
  'Nominated: Best Budget-Friendly Accommodation, Northeast India Tourism Awards (NEITA 2025)',
  "Rated 4.7★ on Google from 267 reviews",
  "Experience by XTSY — India's Most Romantic Couple En-suite",
] as const;

/** How the business is set up (owner, 5 Dec 2026). No founder or director is named anywhere on the site. */
export const OPERATING_MODEL =
  'XTSY Ventures Private Limited is the brand owner and franchisor of XTSY. XTSY Travellers Hostel (with Experience by XTSY) and TAB Bistro by XTSY in New Shillong Township are run as franchise, commission-based operations under the XTSY brand.';

export const PARTNERS = [
  'Pluxee India (formerly Sodexo) — official hospitality partner for employee benefits',
  'Meghalaya Tourism Department — verified accommodation partner',
  ] as const;

export const GROUP_VENTURES = [
  {
    name: 'XTSY Tourism',
    summary: 'Curated tours across Northeast India, Sikkim & beyond — planned and run by XTSY from New Shillong, with hotels included on multi-day tours.',
  },
  {
    name: 'XTSY Destination Weddings',
    summary: 'Destination weddings in Meghalaya, at Nongjrong, Dawki and New Shillong, and elsewhere in Northeast India on request.',
  },
  {
    name: 'TAB Bistro & Catering',
    summary: 'In-house bistro and event catering — corporate, weddings and bulk orders.',
  },
  {
    name: 'XTSY Rentals',
    summary: 'Royal Enfield, scooters and self-drive cars for Northeast road trips.',
  },
  {
    name: 'XTSY Hospitality Tech',
    summary: 'SaaS development support for XTSY infrastructure and businesses across India.',
  },
  {
    name: "Asia's First Stargazing Resort (upcoming)",
    summary: 'A multi-design stargazing resort under construction — first of its kind in Asia.',
  },
] as const;

/** The old one-sentence brand opener. No longer added to page intros (26 Dec 2026): answer engines quote
 *  that paragraph. Kept so normalizeSEOPage can strip it from any stored copy. */
export const BRAND_OPENER =
  "Backed by XTSY — Northeast India's NEITA 2025-nominated hospitality brand, running XTSY Travellers Hostel and the country's most romantic couple en-suite, both in New Shillong Township.";

/** Property-scope disclaimer. Used wherever a non-Shillong stay is mentioned. */
export const PARTNER_NETWORK_NOTE =
  "XTSY's only stay is in New Shillong Township. We plan tours, transport and rentals across Northeast India.";

export const whyXTSYSection = (): SEOSection => ({
  heading: 'Why Travellers Pick XTSY',
  content:
    `XTSY is a Northeast Indian independent hospitality brand — Shillong-born, traveller-built, and having hosted ${HAPPY_GUESTS.display} guests through owned properties, curated tours, weddings, catering and rentals. It was nominated for NEITA 2025 and runs XTSY Travellers Hostel and the glass suite Experience by XTSY, both in New Shillong Township.`,
  listItems: [
    "Experience by XTSY — India's Most Romantic Couple En-suite",
    'Rated 4.7★ on Google from 267 reviews',
    'Pluxee cards (formerly Sodexo) accepted on direct bookings',
    `24/7 WhatsApp booking & on-trip support — ${BRAND.whatsappDisplay}`,
    'Own stay in New Shillong Township; tours, transport and rentals across Northeast India',
  ],
});

export const aboutXTSYGroupSection = (): SEOSection => ({
  heading: `About ${BRAND.brand} — Powered by ${BRAND.legalName}`,
  content: `${BRAND.legalName} is ${BRAND.companyDescription} Incorporated on ${BRAND.incorporationLabel}. Its website is www.xtsy.one. ${OPERATING_MODEL} The company is based in ${BRAND.hqCity}, ${BRAND.hqState}.`,
  listItems: GROUP_VENTURES.map(v => `${v.name} — ${v.summary}`).concat([
    `${PARTNER_NETWORK_NOTE}`,
  ]),
});

/** Brand-fact regex used by seoQualityFilter / seo-quality-scan. */
export const BRAND_FACT_PATTERNS: RegExp[] = [
  /NEITA/i,
  /Pluxee/i,
  /270°|270 degree/i,
  /XTSY (ONE )?Ventures/i,
  /Northeast India['']s/i,
];

export const hasBrandFacts = (text: string, min = 2): boolean =>
  BRAND_FACT_PATTERNS.filter(r => r.test(text)).length >= min;
