/**
 * Guide pages the owner removed (4 Dec 2026). Each one 301s to the page named here and is dropped
 * from every page list (sitemaps, guide directory, search, related links), so nothing links to it.
 * - Cherrapunji has no airport; airport pages for it were wrong.
 * - XTSY does not list homestays, guest houses or glamping outside its own stays, and takes no
 *   partner-stay listing enquiries.
 * - Patient-attendant, IIT Guwahati, some café/food pages and all group-tour guides are retired.
 */
const STAYS = '/stays';
// Shillong homestay searches go to the private-rooms page (owner, 10 Dec 2026).
const PRIVATE_ROOMS = '/guides/private-rooms-in-shillong';
const BISTRO = '/tab-bistro';
const TOURS = '/tours';

export const REMOVED_GUIDES: Record<string, string> = {
  'homestay-near-cherrapunji-airport': STAYS,
  'glamping-near-cherrapunji-airport': STAYS,
  'patient-attendant-stay-neigrihms': '/guides/stay-near-neigrims',
  'patient-attendant-stay-neigrims': '/guides/stay-near-neigrims',
  'best-homestay-in-cherrapunji': STAYS,
  'best-homestay-in-guwahati': STAYS,
  'best-homestay-in-shillong': PRIVATE_ROOMS,
  'guest-house-shillong': STAYS,
  'homestay-in-cherrapunji': STAYS,
  'homestay-in-dawki': STAYS,
  'homestay-in-mawlynnong': STAYS,
  'homestay-shillong-city': PRIVATE_ROOMS,
  'stay-near-iit-guwahati': STAYS,
  'hotel-near-iit-guwahati': STAYS,
  'homestay-near-guwahati-airport': STAYS,
  'best-glamping-in-cherrapunji': STAYS,
  'best-glamping-in-guwahati': STAYS,
  'glamping-near-guwahati-airport': STAYS,
  'cafe-and-desserts-shillong': BISTRO,
  'cafe-shillong': BISTRO,
  'budget-restaurants-in-shillong': BISTRO,
  'food-delivery-shillong': BISTRO,
  'online-food-order-shillong': BISTRO,
  'fine-dining-shillong': BISTRO,
  'late-night-food-shillong': BISTRO,
  'lunch-in-shillong': BISTRO,
  'group-tour-shillong': TOURS,
  'group-tour-cherrapunji': TOURS,
  'group-tour-dawki': TOURS,
  'group-tour-jowai': TOURS,
  'group-tour-mawlynnong': TOURS,
  'group-tour-meghalaya': TOURS,
  'group-tour-nongjrong': TOURS,
  'group-tour-shnongpdeng': TOURS,
  'group-tour-package-shillong': TOURS,
  'group-tour-package-cherrapunji': TOURS,
  'group-tour-package-dawki': TOURS,
  'group-tour-package-mawlynnong': TOURS,
};

/**
 * SEO plan step 3 (owner approved, 5 Dec 2026): near-identical pages merged into one strong page.
 * Each 301s to the page that covers the same search; nothing else changes on the target.
 */
const MONSOON = '/guides/meghalaya-monsoon-travel-guide';
const hub = (state: string, city?: string) => `/destinations/${state}${city ? `/${city}` : ''}`;
export const MERGED_GUIDES: Record<string, string> = {
  // Monsoon pages were 80–90% the same text. Meghalaya towns go to the Meghalaya monsoon guide,
  // other Northeast towns to their own town page (which carries the best-season notes).
  ...Object.fromEntries(['shillong', 'cherrapunji', 'mawlynnong', 'dawki', 'mawsynram', 'jowai', 'tura', 'shnongpdeng', 'nongjrong'].map((t) => [`monsoon-in-${t}`, MONSOON])),
  'monsoon-in-guwahati': hub('assam', 'guwahati'),
  'monsoon-in-kaziranga': hub('assam', 'kaziranga'),
  'monsoon-in-majuli': hub('assam', 'majuli'),
  'monsoon-in-jorhat': hub('assam', 'jorhat'),
  'monsoon-in-tezpur': hub('assam'),
  'monsoon-in-haflong': hub('assam'),
  'monsoon-in-tawang': hub('arunachal-pradesh', 'tawang'),
  'monsoon-in-ziro': hub('arunachal-pradesh', 'ziro'),
  'monsoon-in-itanagar': hub('arunachal-pradesh', 'itanagar'),
  'monsoon-in-bomdila': hub('arunachal-pradesh'),
  'monsoon-in-pasighat': hub('arunachal-pradesh'),
  'monsoon-in-kohima': hub('nagaland', 'kohima'),
  'monsoon-in-dzukou-valley': hub('nagaland', 'kohima'),
  'monsoon-in-mokokchung': hub('nagaland', 'mokokchung'),
  'monsoon-in-imphal': hub('manipur', 'imphal'),
  'monsoon-in-loktak-lake': hub('manipur', 'loktak'),
  'monsoon-in-aizawl': hub('mizoram', 'aizawl'),
  'monsoon-in-reiek': hub('mizoram', 'reiek'),
  'monsoon-in-champhai': hub('mizoram'),
  'monsoon-in-agartala': hub('tripura', 'agartala'),
  'monsoon-in-unakoti': hub('tripura', 'unakoti'),
  // Near-institution pages: the same page under six names.
  ...Object.fromEntries(['hostel', 'hotel', 'accommodation', 'student-accommodation', 'parent-stay'].flatMap((k) => [
    [`${k}-near-iim-shillong`, '/guides/stay-near-iim-shillong'],
    [`${k}-near-nehu`, '/guides/stay-near-nehu'],
    [`${k}-near-nift-shillong`, '/guides/stay-near-nift-shillong'],
  ])),
  'budget-stay-near-neigrims': '/guides/stay-near-neigrims',
  // No Guwahati stay pages for now (owner, 5 Dec 2026): XTSY has no beds there.
  ...Object.fromEntries([
    'hostel-near-iit-guwahati', 'accommodation-near-iit-guwahati', 'student-accommodation-near-iit-guwahati', 'parent-stay-near-iit-guwahati',
    'best-hostel-in-guwahati', 'hostel-near-guwahati-airport', 'best-guesthouse-in-guwahati', 'guesthouse-near-guwahati-airport',
  ].map((s) => [s, STAYS])),
  // XTSY has no stays or stay partners outside New Shillong and its Shnonpedeng franchise camp (owner, 5 Dec 2026).
  ...Object.fromEntries(['cherrapunji', 'kohima', 'imphal', 'guwahati'].flatMap((t) => [
    `best-hostel-in-${t}`, `hostel-near-${t}-airport`, `best-homestay-in-${t}`, `homestay-near-${t}-airport`,
    `best-guesthouse-in-${t}`, `guesthouse-near-${t}-airport`, `best-glamping-in-${t}`, `glamping-near-${t}-airport`,
    `best-budget-stay-in-${t}`, `budget-stay-near-${t}-airport`,
  ]).map((s) => [s, STAYS])),
  // TAB Bistro is only in New Shillong Township; these titles placed it in Police Bazar or Laitumkhrah.
  'restaurant-in-police-bazar': BISTRO,
  'tandoor-restaurant-in-police-bazar-shillong': BISTRO,
  'tandoor-restaurant-in-laitumkhrah': BISTRO,
  'hotel-near-police-bazar': '/guides/hostel-near-police-bazar-shillong',
  // Restaurant and catering copies merged into one page per intent (owner, 5 Dec 2026).
  ...Object.fromEntries([
    ['best-restaurants-shillong', ['best-place-to-eat-in-shillong', 'best-food-in-shillong', 'places-to-eat-in-shillong', 'good-restaurants-in-shillong', 'best-food-places-in-shillong', 'top-restaurants-in-shillong', 'where-to-eat-in-shillong', 'famous-restaurants-in-shillong', 'multi-cuisine-restaurant-shillong']],
    ['best-chinese-restaurant-in-shillong', ['best-chinese-restaurant-shillong', 'chinese-food-in-shillong', 'indo-chinese-restaurant-shillong', 'noodles-in-shillong']],
    ['pure-veg-restaurant-shillong', ['best-veg-restaurants-shillong', 'vegetarian-food-in-shillong']],
    ['tandoor-restaurant-shillong', ['tandoori-dishes-in-shillong']],
    ['cafes-in-shillong', ['coffee-shop-shillong', 'juices-and-shakes-shillong']],
    ['breakfast-in-shillong', ['brunch-in-shillong']],
    ['romantic-restaurant-shillong', ['anniversary-dinner-shillong']],
    ['wedding-catering-services-shillong', ['wedding-catering-shillong', 'destination-wedding-catering-shillong']],
    ['party-catering-shillong', ['birthday-party-catering-shillong', 'party-food-order-shillong']],
    ['corporate-event-catering-shillong', ['corporate-catering-shillong', 'event-catering-shillong']],
  ].flatMap(([to, from]) => (from as string[]).map((f) => [f, `/guides/${to}`]))),
  'catering-services-in-shillong': '/tab-bistro/catering',
  'bulk-food-order-shillong': '/tab-bistro/catering',
  // No homestay pages: XTSY is not a homestay (owner, 5 Dec 2026).
  ...Object.fromEntries(['today', 'tonight', 'this-weekend', 'tomorrow', 'last-minute', 'now'].map((t) => [`homestay-in-shillong-${t}`, PRIVATE_ROOMS])),
  'homestay-near-shillong-airport': STAYS,
  // "-trip" twins of the Northeast itineraries, merged into the rebuilt itinerary pages (owner, 5 Dec 2026).
  '2-day-assam-trip': '/guides/2-day-assam-itinerary',
  '3-day-assam-trip': '/guides/3-day-assam-itinerary',
  '4-day-assam-trip': '/guides/4-day-assam-itinerary',
  '2-day-arunachal-pradesh-trip': '/guides/2-day-arunachal-pradesh-itinerary',
  '3-day-arunachal-pradesh-trip': '/guides/3-day-arunachal-pradesh-itinerary',
  '2-day-nagaland-trip': '/guides/2-day-nagaland-itinerary',
  '3-day-nagaland-trip': '/guides/3-day-nagaland-itinerary',
  '2-day-mizoram-trip': '/guides/2-day-mizoram-itinerary',
  '3-day-mizoram-trip': '/guides/3-day-mizoram-itinerary',
};

/**
 * "Hostel/homestay/glamping/hotel in <town> today / tonight / … / last minute" for towns where XTSY
 * has no beds were already noindex; they now 301 to the town page. Shillong ones stay (owner kept them).
 */
const TIME_VARIANT_ELSEWHERE = /^(hostel|homestay|glamping|hotel|guesthouse|budget-stay)s?-in-(cherrapunji|guwahati|kohima|imphal)-(today|tonight|this-weekend|tomorrow|last-minute|now)$/;
const TOWN_HUB: Record<string, string> = { cherrapunji: hub('meghalaya', 'cherrapunji'), guwahati: STAYS, kohima: hub('nagaland', 'kohima'), imphal: hub('manipur', 'imphal') };
const timeVariantTarget = (slug: string) => { const m = slug.match(TIME_VARIANT_ELSEWHERE); return m ? TOWN_HUB[m[2]] : null; };

/** Other removed addresses: XTSY takes no partner-stay listing enquiries (owner, 4 Dec 2026). */
export const REMOVED_PATHS: Record<string, string> = {
  '/stays/partner-stays': STAYS,
  // XTSY is not a homestay and does not compete with local homestays (owner, 5 Dec 2026).
  '/stays/homestays-in-shillong': PRIVATE_ROOMS,
  '/homestays-in-shillong': PRIVATE_ROOMS,
};

/** All group-tour guides are retired, including variants not listed above. */
const GROUP_TOUR = /^(large-)?group-tour(-package)?(-|$)/;

/**
 * Pages removed on 4 Dec 2026 are dropped before the per-category caps in seoQualityFilter (as they
 * were then). Later removals and merges are dropped after the caps, so they never free a slot that
 * would let another near-duplicate page (a winter-in-<town> guide, say) go live in their place.
 */
export const isRemovedBeforeCaps = (slug: string) => slug in REMOVED_GUIDES || GROUP_TOUR.test(slug);

export const isRemovedGuide = (slug: string) => slug in REMOVED_GUIDES || slug in MERGED_GUIDES || GROUP_TOUR.test(slug) || TIME_VARIANT_ELSEWHERE.test(slug);

/** Where a removed guide's address now goes, or null. */
export const removedGuideTarget = (slug: string): string | null =>
  REMOVED_GUIDES[slug] ?? MERGED_GUIDES[slug] ?? (GROUP_TOUR.test(slug) ? TOURS : null) ?? timeVariantTarget(slug);
