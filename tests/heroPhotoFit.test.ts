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
    expect(routeHero('/stays/partner-stays')).toBeNull();
    for (const path of ['/stays/homestays-in-shillong', '/stays/hotels-in-shillong']) expect(routeHero(path)?.src).toMatch(/hero-shillong/);
    expect(routeHero('/tours/backpacking-india')?.src).toMatch(/act-backpacking-india/);
    expect(routeHero('/stays/hostel-near-me')).not.toBeNull();
  });

  it('guide pages show the place in the heading, or no photo (owner, 4 Dec 2026)', () => {
    expect(payload('corporate-retreat-gangtok').model.hero.src).toMatch(/town-gangtok/);
    expect(payload('guwahati-to-kohima').model.hero.src).toMatch(/vx-kohima/);
    expect(payload('bike-trip-shillong').model.hero.src).toMatch(/hero-shillong/);
    expect(payload('workation-shillong').model.hero.src).toMatch(/xtsy-property-images-27/);
    expect(payload('zip-lining-meghalaya').model.hero.src).toMatch(/act-zip-lining/);
    expect(heroPhotoFits('/guides/zip-lining-meghalaya', '/img/pl/vx-khasi-hills-1280.webp')).toBe(false);
  });

  it('never shows a Voyage by XTSY library photo', async () => {
    const { IMG } = await import('@/data/v2Images');
    for (const src of Object.values(IMG).flat()) expect(src).not.toMatch(/xtsyvoyage/);
  });
});
