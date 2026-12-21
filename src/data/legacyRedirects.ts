import { MOVED_PAGES } from './movedPages';
import { REMOVED_PATHS, removedGuideTarget } from './removedPages';

/**
 * Old addresses that permanently forward elsewhere. Served as 301s by src/server.ts
 * before rendering, so they need no page file and stay out of the editor page list.
 */
const RETIRED: Record<string, string> = {
  // Owner, 3–4 Dec 2026: no competitor comparisons; retired comparison pages redirect to XTSY stays.
  // Owner, 12 Dec 2026: the one factual comparison, /guides/hostels-in-shillong-compared, takes the old Zostel addresses.
  '/stays/xtsy-vs-zostel': '/guides/hostels-in-shillong-compared',
  '/guides/zostel-vs-xtsy-shillong': '/guides/hostels-in-shillong-compared',
  '/guides/zion-backpackers-vs-xtsy': '/stays/best-hostel-in-shillong',
  '/zion-backpackers-vs-xtsy': '/stays/best-hostel-in-shillong',
  '/guides/isabella-hostel-vs-xtsy': '/stays/best-hostel-in-shillong',
  '/isabella-hostel-vs-xtsy': '/stays/best-hostel-in-shillong',
  '/guides/stargaze-hostel-vs-xtsy': '/stays/best-hostel-in-shillong',
  '/stargaze-hostel-vs-xtsy': '/stays/best-hostel-in-shillong',
  '/3-day-meghalaya-itinerary': '/tours/3-day-meghalaya-itinerary',
  '/4x4-expedition-meghalaya': '/tours/4x4-expedition-meghalaya',
  '/5-day-meghalaya-itinerary': '/tours/5-day-meghalaya-itinerary',
  '/adventure-tours-northeast-india': '/tours/meghalaya-adventure-tour',
  '/admin': '/',
  '/admin-login': '/',
  '/auth': '/',
  '/best-hostel-in-shillong': '/stays/best-hostel-in-shillong',
  '/book-hostel-shillong': '/stays/hostel-booking',
  '/budget-trip-to-meghalaya': '/tours/budget-trip-to-meghalaya',
  '/cheap-hostel-in-shillong': '/stays/budget-hostels-shillong',
  '/cheap-hostel-shillong': '/stays/budget-hostels-shillong',
  '/cheap-hostels-shillong': '/stays/budget-hostels-shillong',
  '/check-in': '/',
  '/destination-wedding-shillong': '/tours/destination-wedding-shillong',
  '/experience-by-xtsy': '/stays/experience-by-xtsy',
  '/female-travellers': '/stays/female-travellers',
  '/franchise': '/',
  '/franchise/install': '/',
  '/franchise/login': '/',
  '/guest-portal': '/',
  '/group-bookings-meghalaya': '/stays/group-bookings-meghalaya',
  '/homestays-in-shillong': '/guides/private-rooms-in-shillong',
  '/hostel-near-me': '/stays/hostel-near-me',
  '/hotels-in-shillong': '/stays/hotels-in-shillong',
  '/luxury-glamping-shillong': '/stays/luxury-glamping-shillong',
  '/meghalaya-adventure-tour': '/tours/meghalaya-adventure-tour',
  '/meghalaya-couple-tour-package': '/tours/meghalaya-couple-tour-package',
  '/meghalaya-tour-packages': '/tours/meghalaya-tour-packages',
  '/motorbike-expedition-northeast-india': '/tours/motorbike-expedition-northeast-india',
  '/partner-stays': '/stays',
  '/pet-friendly': '/stays/pet-friendly',
  '/profile': '/',
  '/rentals': '/tours/xtsy-rentals',
  '/restaurant-in-shillong': '/tab-bistro',
  '/shillong-tour-package': '/tours/shillong-tour-package',
  '/terms': '/about/terms-of-service',
  '/work-from-home': '/stays/workation',
  '/xtsy-270': '/stays/experience-by-xtsy',
  '/xtsy-adventure-campsite-dawki': '/stays/campsite-dawki',
  '/xtsy-rentals': '/tours/xtsy-rentals',
};

export const LEGACY_REDIRECTS: Record<string, string> = { ...RETIRED, ...MOVED_PAGES };

/** Couple tours renamed without the old "XTSY 270" name (owner, 4 Dec 2026); /tours/$slug pages. */
export const TOUR_RENAMES: Record<string, string> = {
  '/tours/xtsy-270-romantic-meghalaya-escape': '/tours/romantic-meghalaya-escape',
  '/tours/xtsy-270-honeymoon-cloud-retreat': '/tours/meghalaya-honeymoon-cloud-retreat',
  '/tours/xtsy-270-adventure-couple-circuit': '/tours/meghalaya-adventure-couple-circuit',
};

export function legacyRedirectTarget(pathname: string): string | null {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  // Workation and honeymoon pages now cover Shillong and Meghalaya only (owner, 4 Dec 2026).
  if (/^\/guides\/(workation|digital-nomad-stay|long-stay|monthly-stay|remote-work-stay|wifi-stay-for-nomads)-(?!(?:[a-z0-9-]*-)?(?:shillong|meghalaya)$)[a-z0-9-]+$/.test(clean)) return '/stays/workation';
  if (/^\/guides\/(honeymoon-package|romantic-getaway)-(?!(?:[a-z0-9-]*-)?(?:shillong|meghalaya)$)[a-z0-9-]+$/.test(clean)) return '/guides/meghalaya-honeymoon-package';
  // The staff console was deleted (owner, 3 Dec 2026): every old /admin address goes home.
  if (clean.startsWith('/admin/')) return '/';
  // Pages the owner removed on 4 Dec 2026 (src/data/removedPages.ts).
  const removed = /^\/(?:guides\/)?([a-z0-9-]+)$/.exec(clean);
  if (removed && removedGuideTarget(removed[1])) return removedGuideTarget(removed[1]);
  if (REMOVED_PATHS[clean]) return REMOVED_PATHS[clean];
  return LEGACY_REDIRECTS[clean] ?? TOUR_RENAMES[clean] ?? null;
}
