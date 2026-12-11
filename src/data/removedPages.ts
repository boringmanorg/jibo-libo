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
  'monsoon-in-loktak-lake': TOURS,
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
/**
 * Owner, 10 Dec 2026, after the Search Console review: pages with no search demand that don't fit
 * the plan. Dropped after the caps (like MERGED_GUIDES); each 301s to the closest page.
 * Out-of-region tours: only Northeast, Tamil Nadu, Kerala, Nepal and Bhutan tours stay.
 */
export const DROPPED_GUIDES_10DEC: Record<string, string> = {
  ...Object.fromEntries(['agartala', 'arunachal-pradesh', 'cherrapunji', 'imphal', 'kohima', 'mawlynnong', 'nagaland', 'ziro'].map((t) => [`corporate-retreat-${t}`, '/stays/group-bookings-meghalaya'])),
  'glamping-in-shillong-now': '/stays/experience-by-xtsy',
  'meghalaya-trip-today': '/tours/meghalaya-tour-packages',
  'continental-restaurant-shillong': BISTRO,
  'north-indian-restaurant-shillong': BISTRO,
  'tripura-tour-packages': '/destinations/tripura',
};
/**
 * Duplicate pages merged on 11 Dec 2026 (owner approved). Search Console showed Google splitting one
 * query across several XTSY pages (e.g. "nohkalikai falls": 4 URLs, best position 11.8, no clicks).
 * Each attraction's destination page (answer block, TouristAttraction schema) is now the only page;
 * same-topic guide pairs keep the stronger page. Each address 301s to the page that stays.
 */
const D = (path: string) => `/destinations/meghalaya/${path}`;
export const MERGED_DUPLICATES_11DEC: Record<string, string> = {
  'nohkalikai-falls-guide': D('cherrapunji/nohkalikai-falls'),
  'nohkalikai-falls-meghalaya': D('cherrapunji/nohkalikai-falls'),
  'wei-sawdong-falls-guide': D('cherrapunji/wei-sawdong-falls'),
  'wei-sawdong-falls-meghalaya': D('cherrapunji/wei-sawdong-falls'),
  'rainbow-falls-guide': D('cherrapunji/rainbow-falls'),
  'mawsmai-cave-cherrapunji': D('cherrapunji/mawsmai-cave'),
  'krang-suri-falls-guide': D('jowai/krang-suri-falls'),
  'krang-suri-falls-meghalaya': D('jowai/krang-suri-falls'),
  'dawki-umngot-river-guide': D('dawki/dawki-umngot-river'),
  'dawki-river-travel-guide': D('dawki/dawki-umngot-river'),
  'dawki-guide': D('dawki'),
  'elephant-falls-guide': D('shillong/elephant-falls'),
  'elephant-falls-shillong': D('shillong/elephant-falls'),
  'laitlum-canyons-guide': D('shillong/laitlum-canyons'),
  'laitlum-canyons-shillong': D('shillong/laitlum-canyons'),
  'umiam-lake-shillong': D('shillong/umiam-lake'),
  'mawphlang-sacred-forest': D('shillong/mawphlang-sacred-forest'),
  'shillong-peak-viewpoint': D('shillong/shillong-peak'),
  'mawlynnong-guide': D('mawlynnong/mawlynnong-village'),
  'mawlynnong-cleanest-village': D('mawlynnong/mawlynnong-village'),
  'cherrapunji-guide': D('cherrapunji'),
  'cherrapunji-travel-guide': D('cherrapunji'),
  'shillong-guide': D('shillong'),
  'shillong-travel-guide': D('shillong'),
  'shnongpdeng-camping': '/guides/camping-in-shnongpdeng',
  'shnongpdeng-camping-guide': '/guides/camping-in-shnongpdeng',
  'places-to-visit-meghalaya': '/guides/places-to-visit-in-meghalaya',
  'waterfalls-in-meghalaya': '/guides/meghalaya-waterfalls',
  'meghalaya-itinerary-planning': '/guides/meghalaya-itinerary',
  '2-day-meghalaya-itinerary': '/guides/2-day-meghalaya-trip',
  '3-day-meghalaya-trip': '/guides/meghalaya-tour-package-3-days',
  '4-day-meghalaya-trip': '/guides/4-day-meghalaya-itinerary',
  'living-root-bridge-trek': '/guides/living-root-bridges-meghalaya',
  // Same journey as the sourced transport reference, but with unverified fares; the reference stays.
  'guwahati-to-shillong-transport': '/travel-guide/guwahati-to-shillong-transport',
};
/**
 * Restaurant pages merged on 11 Dec 2026 (owner approved: "go ahead with 1-4"). About 30 near-duplicate
 * dining guides shared roughly 2,600 impressions a month for 18 clicks. Twelve stay: the five campus
 * pages, New Shillong Township, biryani & tandoor, Indo-Chinese, veg, breakfast, cafés and birthdays.
 * Catering pages fold into /tab-bistro/catering; brand and cuisine duplicates into /tab-bistro.
 * Police Bazar and Laitumkhrah food pages (TAB Bistro is ~12 km away) go to the Shillong city guide.
 */
const CATERING = '/tab-bistro/catering';
export const MERGED_DINING_11DEC: Record<string, string> = {
  'tab-bistro-by-xtsy-restaurant': BISTRO,
  'best-restaurants-shillong': BISTRO,
  'dinner-in-shillong': BISTRO,
  'south-indian-restaurant-shillong': BISTRO,
  'italian-restaurant-shillong': BISTRO,
  'romantic-restaurant-shillong': BISTRO,
  'pet-friendly-restaurant-shillong': BISTRO,
  'takeaway-food-shillong': BISTRO,
  'tandoor-restaurant-shillong': '/guides/biryani-in-shillong',
  'healthy-food-restaurant-shillong': '/guides/pure-veg-restaurant-shillong',
  'group-dining-shillong': '/guides/birthday-party-restaurant-shillong',
  'family-restaurant-shillong': '/guides/birthday-party-restaurant-shillong',
  'wedding-catering-services-shillong': CATERING,
  'party-catering-shillong': CATERING,
  'corporate-event-catering-shillong': CATERING,
  'restaurants-in-police-bazar-shillong': D('shillong'),
  'street-food-police-bazar': D('shillong'),
  'restaurants-in-laitumkhrah': D('shillong'),
};
export const DROPPED_TOURS_10DEC: Record<string, string> = {
  ...Object.fromEntries(['himachal-yoga-retreat-program', 'kullu-valley-winter-adventure', 'dharamshala-mcleod-ganj-winter', 'nainital-winter-lake-serenity', 'char-dham-winter-pilgrimage-prep', 'spiti-valley-circuit-via-kinnaur', 'winter-spiti-snow-expedition', 'shimla-manali-solang-classic', 'vietnam-discovery-trail', 'thailand-nature-culture-escape', 'bali-wellness-culture-retreat', 'sri-lanka-heritage-wildlife-loop', 'turkey-history-landscape-route', 'morocco-culture-desert-caravan', 'georgia-wine-mountains-trail', 'manipur-loktak-lake-winter-discovery'].map((s) => [s, TOURS])),
  'wilderness-survival-camp-winter': '/tours/meghalaya-adventure-tour',
  'tripura-heritage-craft-trail': '/destinations/tripura',
  '5d-meghalaya-trip-package': '/tours/meghalaya-tour-packages',
};
export const isDroppedTourSlug = (slug: string) => slug in DROPPED_TOURS_10DEC;

export const REMOVED_PATHS: Record<string, string> = {
  ...Object.fromEntries(Object.entries(DROPPED_TOURS_10DEC).map(([s, to]) => [`/tours/${s}`, to])),
  '/tours/adventure-tours-northeast-india': '/tours/meghalaya-adventure-tour',
  // No Manipur pages (owner); Loktak hub dropped 10 Dec 2026.
  '/destinations/manipur/loktak': TOURS,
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

export const isRemovedGuide = (slug: string) => slug in REMOVED_GUIDES || slug in MERGED_GUIDES || slug in DROPPED_GUIDES_10DEC || slug in MERGED_DUPLICATES_11DEC || slug in MERGED_DINING_11DEC || GROUP_TOUR.test(slug) || TIME_VARIANT_ELSEWHERE.test(slug);

const directTarget = (slug: string): string | null =>
  REMOVED_GUIDES[slug] ?? MERGED_GUIDES[slug] ?? DROPPED_GUIDES_10DEC[slug] ?? MERGED_DUPLICATES_11DEC[slug] ?? MERGED_DINING_11DEC[slug] ?? (GROUP_TOUR.test(slug) ? TOURS : null) ?? timeVariantTarget(slug);

/**
 * Where a removed guide's address now goes, or null. Follows later merges, so an alias that pointed at a
 * page merged afterwards (anniversary-dinner → romantic-restaurant → /tab-bistro) still redirects in one hop.
 */
export const removedGuideTarget = (slug: string): string | null => {
  let target = directTarget(slug);
  for (let i = 0; i < 5 && target; i++) {
    const next = /^\/guides\/([a-z0-9-]+)$/.exec(target);
    const onward = next && directTarget(next[1]);
    if (!onward) break;
    target = onward;
  }
  return target;
};
