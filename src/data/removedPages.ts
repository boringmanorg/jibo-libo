/**
 * Guide pages the owner removed (4 Dec 2026). Each one 301s to the page named here and is dropped
 * from every page list (sitemaps, guide directory, search, related links), so nothing links to it.
 * - Cherrapunji has no airport; airport pages for it were wrong.
 * - XTSY does not list homestays, guest houses or glamping outside its own stays, and takes no
 *   partner-stay listing enquiries.
 * - Patient-attendant, IIT Guwahati, some café/food pages and all group-tour guides are retired.
 */
const STAYS = '/stays';
const BISTRO = '/tab-bistro';
const TOURS = '/tours';

export const REMOVED_GUIDES: Record<string, string> = {
  'homestay-near-cherrapunji-airport': STAYS,
  'glamping-near-cherrapunji-airport': STAYS,
  'patient-attendant-stay-neigrihms': '/guides/stay-near-neigrims',
  'patient-attendant-stay-neigrims': '/guides/stay-near-neigrims',
  'best-homestay-in-cherrapunji': STAYS,
  'best-homestay-in-guwahati': STAYS,
  'best-homestay-in-shillong': STAYS,
  'guest-house-shillong': STAYS,
  'homestay-in-cherrapunji': STAYS,
  'homestay-in-dawki': STAYS,
  'homestay-in-mawlynnong': STAYS,
  'homestay-shillong-city': STAYS,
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

/** Other removed addresses: XTSY takes no partner-stay listing enquiries (owner, 4 Dec 2026). */
export const REMOVED_PATHS: Record<string, string> = {
  '/stays/partner-stays': STAYS,
};

/** All group-tour guides are retired, including variants not listed above. */
const GROUP_TOUR = /^(large-)?group-tour(-package)?(-|$)/;

export const isRemovedGuide = (slug: string) => slug in REMOVED_GUIDES || GROUP_TOUR.test(slug);

/** Where a removed guide's address now goes, or null. */
export const removedGuideTarget = (slug: string): string | null => REMOVED_GUIDES[slug] ?? (GROUP_TOUR.test(slug) ? TOURS : null);
