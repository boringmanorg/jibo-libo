import { describe, expect, it } from 'vitest';
import { heroPhotoFits } from '@/data/heroPhotoFit';
import { routeHero } from '@/data/routeHeroes';
import { programmaticPayload } from '@/lib/seo/guidePageData';

const payload = (slug: string) => {
  const p = programmaticPayload(slug);
  if (p.status !== 'ok') throw new Error(`${slug}: ${p.status}`);
  return p;
};

describe('top photos match the page (owner, 4 Dec 2026)', () => {
  it('drops a shared photo where it shows another place or subject', () => {
    expect(heroPhotoFits('/guides/workation-gangtok', '/img/o/xtsy-property-images-27-1280.webp')).toBe(false);
    expect(heroPhotoFits('/guides/bike-trip-shillong', '/img/o/xtsyvoyage-bumla-pass-bike-expedition-1280.webp')).toBe(false);
    expect(heroPhotoFits('/guides/guwahati-to-shillong', '/img/o/xtsyvoyage-assam-cover-image-1280.webp')).toBe(false);
    expect(heroPhotoFits('/guides/monsoon-in-aizawl', '/img/o/xtsyvoyage-meghalaya-cover-image-1280.webp')).toBe(false);
    expect(heroPhotoFits('/guides/best-glamping-in-guwahati', '/img/o/xtsy-270-xtsy270-1280.webp')).toBe(false);
  });

  it('keeps it where it does fit', () => {
    expect(heroPhotoFits('/guides/workation-shillong', '/img/o/xtsy-property-images-27-1280.webp')).toBe(true);
    expect(heroPhotoFits('/guides/bike-trip-tawang', '/img/o/xtsyvoyage-bumla-pass-bike-expedition-1280.webp')).toBe(true);
    expect(heroPhotoFits('/guides/3-day-assam-itinerary', '/img/o/xtsyvoyage-assam-cover-image-1280.webp')).toBe(true);
    expect(heroPhotoFits('/guides/meghalaya-in-june', '/img/o/xtsyvoyage-meghalaya-cover-image-1280.webp')).toBe(true);
    expect(heroPhotoFits('/guides/best-glamping-in-shillong', '/img/o/xtsy-270-xtsy270-1280.webp')).toBe(true);
  });

  it('shows no hostel photo on the partner, homestay and hotel guides', () => {
    for (const path of ['/stays/partner-stays', '/stays/homestays-in-shillong', '/stays/hotels-in-shillong', '/tours/backpacking-india']) {
      expect(routeHero(path)).toBeNull();
    }
    expect(routeHero('/stays/hostel-near-me')).not.toBeNull();
  });

  it('guide pages hide the photo and its preload together', () => {
    const off = payload('workation-gangtok');
    expect(off.showHero).toBe(false);
    expect(off.head.preloadImage).toBeUndefined();
    const on = payload('workation-shillong');
    expect(on.showHero).toBe(true);
    expect(on.head.preloadImage).toBeTruthy();
  });
});
