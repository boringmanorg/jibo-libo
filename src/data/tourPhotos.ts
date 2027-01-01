/**
 * Reviewed photographs for tour cards, expedition routes and destination guides
 * that have no XTSY / Voyage by XTSY photo of their own. Every photo was checked on
 * a contact sheet to show the actual place or activity (see scripts/images/).
 */
import { PEXELS_PHOTOS, type PexelsPhoto } from './pexelsPhotos';
import { IMG } from './v2Images';
import { TRAVEL_PHOTOS } from './relevantTravelPhotos';
import { SITE_PHOTOS } from './sitePhotos';
import { PLACE_PHOTOS } from './placePhotos.data';

const main = (p: PexelsPhoto): string => (p.srcs?.find(([w]) => w >= 1280) ?? p.srcs?.[p.srcs.length - 1])?.[1] ?? '';

/** Couple packages use different photos of the real Experience by XTSY suite. */
const SUITE_TOURS: Record<string, number> = { 'sig-6d-meghalaya-honeymoon-package': 4 };
/** Couple tours show Meghalaya couple-travel photos, not the suite (owner, 4 Dec 2026). */
const COUPLE_TOURS: Record<string, string> = { 'tour-601': 'couple-meghalaya-1', 'tour-602': 'vx-dawki', 'tour-603': 'vx-root-bridge' };

/**
 * New tours that show an existing reviewed photo of the same place until they get their own
 * (scripts/images/photoTargets.ts lists them for the next Pexels run).
 */
const SHARED_PHOTOS: Record<string, string> = {
  'sig-6n-7d-meghalaya-tour': 'tour-6', // Krang Suri, on this route (owner, 1 Jan 2027: the Mawphanlur hills photo is never shown)
  'tour-75': 'tour-71', // Alleppey houseboat
  'tour-76': 'tour-73', // Periyar lake, on the Classic Kerala route
  'tour-66': 'tour-64', // Kullu valley, on the Shimla–Manali route
  'tour-85': 'tour-83', // Kodaikanal lake
  'tour-87': 'tour-84', // Shore Temple, Mahabalipuram
  'tour-91': 'tour-82', // Brihadeeswarar Temple, Thanjavur
  'tour-92': 'tour-81', // Srirangam, on the Pancha Bhoota route
};

/** Photo URL for a target key (e.g. "tour-29", "sig-5n-6d-tawang-tour", "exp-guwahati-to-tawang", "dest-siju-cave"), or ''. */
export function reviewedPhoto(key: string): string {
  if (key in COUPLE_TOURS) return main(PLACE_PHOTOS[COUPLE_TOURS[key]] as unknown as PexelsPhoto);
  if (PLACE_PHOTOS[key]) return main(PLACE_PHOTOS[key] as unknown as PexelsPhoto);
  if (SITE_PHOTOS[key]) return main(SITE_PHOTOS[key] as unknown as PexelsPhoto);
  if (TRAVEL_PHOTOS[key]) return TRAVEL_PHOTOS[key].src;
  const p = PEXELS_PHOTOS[key] ?? PEXELS_PHOTOS[SHARED_PHOTOS[key] ?? ''];
  if (p) return main(p);
  if (key in SUITE_TOURS) return IMG.suite[SUITE_TOURS[key]] ?? IMG.suite[0] ?? '';
  return '';
}

/** Alt text for a reviewed photo (the photographer's own description), if any. */
export const reviewedAlt = (key: string): string | undefined => PLACE_PHOTOS[COUPLE_TOURS[key] ?? key]?.alt ?? SITE_PHOTOS[key]?.alt ?? TRAVEL_PHOTOS[key]?.alt ?? ((PEXELS_PHOTOS[key] ?? PEXELS_PHOTOS[SHARED_PHOTOS[key] ?? ''])?.alt || undefined);
