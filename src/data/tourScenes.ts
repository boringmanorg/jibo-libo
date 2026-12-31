/**
 * Which illustration each tour's card and page cover shows (owner, 31 Dec 2026: every cover and card
 * is illustrated). Each scene shows a place the tour actually visits. Real photos of the places go
 * inside the page (src/data/tourRealPhotos.ts).
 */
import type { SceneName } from '@/components/v2/SceneArt';

/** By tour id (src/data/travelData.ts). */
const BY_ID: Record<string, SceneName> = {
  1: 'bridge', 4: 'dawki', 5: 'cathedral', 6: 'krang', 7: 'phe-phe', 8: 'falls',
  201: 'forest', 204: 'wari', 206: 'cave', 601: 'camp', 602: 'umiam', 603: 'bridge', 701: 'village', 702: 'road',
  21: 'dirang', 28: 'pass-ride', 29: 'tawang', 703: 'sela', 500: 'pass-ride',
  22: 'tea', 23: 'dzukou', 230: 'nagaland', 203: 'forest', 704: 'groups',
  52: 'kanchenjunga', 53: 'kanchenjunga', 55: 'snow-lake',
  71: 'houseboat', 73: 'periyar', 74: 'munnar', 75: 'houseboat', 76: 'nets', 77: 'cliff', 93: 'kerala-temple',
  94: 'houseboat', 95: 'munnar', 96: 'periyar', 97: 'bekal', 98: 'athira',
  81: 'shore', 82: 'thanjavur', 83: 'kodai', 84: 'shore', 85: 'kodai', 86: 'train', 87: 'pondicherry', 90: 'pamban',
  91: 'thanjavur', 92: 'gopuram', 100: 'train', 101: 'pamban', 102: 'shore', 103: 'thanjavur', 104: 'murugan',
  304: 'pokhara', 305: 'tigers-nest',
};

/** Signature packages by address (src/data/signaturePackages.ts). */
const BY_SLUG: Record<string, SceneName> = {
  '4n-5d-shillong-meghalaya-tour': 'dawki',
  '6n-7d-meghalaya-tour': 'laitlum',
  '6d-shillong-meghalaya-tour': 'falls',
  '5d-meghalaya-trip-package': 'bridge',
  '5n-6d-meghalaya-holiday-package': 'camp',
  '6d-meghalaya-honeymoon-package': 'umiam',
  '7n-guwahati-shillong-kaziranga-tour': 'assam',
  '5n-6d-tawang-tour': 'tawang',
  '6n-7d-arunachal-pradesh-tour': 'dirang',
  '7n-8d-tawang-tour': 'sela',
};

/** The other pages under /tours and /expeditions, by address. */
const BY_PATH: Record<string, SceneName> = {
  '/tours': 'journey',
  '/tours/backpacking-india': 'train',
  '/tours/3-day-meghalaya-itinerary': 'umiam',
  '/tours/5-day-meghalaya-itinerary': 'bridge',
  '/tours/budget-trip-to-meghalaya': 'village',
  '/tours/meghalaya-adventure-tour': 'bridge',
  '/tours/motorbike-expedition-northeast-india': 'pass-ride',
  '/tours/4x4-expedition-meghalaya': 'road',
  '/tours/meghalaya-couple-tour-package': 'umiam',
  '/tours/meghalaya-tour-packages': 'journey',
  '/tours/plan-trip-with-ai': 'journey',
  '/tours/shillong-tour-package': 'wards',
};

/** Expedition routes (src/data/neTaxonomy.ts) by the place in their address. */
const BY_ROUTE: [RegExp, SceneName][] = [[/tawang/, 'sela'], [/kohima/, 'nagaland'], [/loop/, 'dawki'], [/shillong/, 'road']];

const BY_LOCATION: [RegExp, SceneName][] = [
  [/arunachal/i, 'tawang'], [/assam/i, 'assam'], [/nagaland/i, 'nagaland'], [/manipur/i, 'manipur'], [/sikkim/i, 'kanchenjunga'],
  [/kerala/i, 'houseboat'], [/tamil/i, 'gopuram'], [/nepal/i, 'pokhara'], [/bhutan/i, 'tigers-nest'],
];

export function tourScene(tour: { id?: string | number; location?: string }, slug?: string): SceneName {
  return (slug && BY_SLUG[slug]) || BY_ID[String(tour.id)] || BY_LOCATION.find(([re]) => re.test(tour.location ?? ''))?.[1] || 'journey';
}
export const packageScene = (slug: string): SceneName => BY_SLUG[slug] ?? 'journey';
export const routeScene = (slug: string): SceneName => BY_ROUTE.find(([re]) => re.test(slug))?.[1] ?? 'road';
/** The illustrated cover of a page that isn't a single tour, or null when it keeps its photo. */
export const pageScene = (path: string): SceneName | null => BY_PATH[path.replace(/\/+$/, '')] ?? null;
