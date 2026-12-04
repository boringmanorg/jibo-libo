import { describe, expect, it } from 'vitest';
import { legacyRedirectTarget, TOUR_RENAMES } from '@/data/legacyRedirects';
import { generateThemedTripSlugs, generateWorkationSlugs } from '../scripts/generate-seo-slugs';
import { getAllTours } from '@/data/travelData';
import { photoFor } from '@/data/v2TourImages';

const slug = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

describe('Shillong and Meghalaya focus (owner, 4 Dec 2026)', () => {
  it('workation pages cover Shillong and Meghalaya only', () => {
    for (const s of generateWorkationSlugs()) expect(s).toMatch(/-(shillong|meghalaya)$/);
  });

  it('honeymoon and romantic-getaway pages cover Shillong and Meghalaya only', () => {
    const couple = generateThemedTripSlugs().filter((s) => /^(honeymoon-package|romantic-getaway)-/.test(s));
    expect(couple.sort()).toEqual(['honeymoon-package-meghalaya', 'honeymoon-package-shillong', 'romantic-getaway-meghalaya', 'romantic-getaway-shillong']);
  });

  it('old pages for other places move permanently', () => {
    expect(legacyRedirectTarget('/guides/workation-gangtok')).toBe('/stays/workation');
    expect(legacyRedirectTarget('/guides/digital-nomad-stay-ziro')).toBe('/stays/workation');
    expect(legacyRedirectTarget('/guides/honeymoon-package-cherrapunji')).toBe('/guides/meghalaya-honeymoon-package');
    expect(legacyRedirectTarget('/guides/romantic-getaway-sikkim')).toBe('/guides/meghalaya-honeymoon-package');
    for (const keep of ['/guides/workation-shillong', '/guides/honeymoon-package-meghalaya', '/guides/long-stay-hostel-shillong']) {
      expect(legacyRedirectTarget(keep)).toBeNull();
    }
  });

  it('no tour is called XTSY 270, and the old addresses move to the new ones', () => {
    const titles = getAllTours().map((t) => t.title);
    expect(titles.filter((t) => /XTSY 270/.test(t))).toEqual([]);
    const slugs = new Set(titles.map(slug));
    for (const [from, to] of Object.entries(TOUR_RENAMES)) {
      expect(legacyRedirectTarget(from)).toBe(to);
      expect(slugs.has(to.replace('/tours/', ''))).toBe(true);
    }
  });

  it('couple tours show Meghalaya couple-travel photos, and Wari Chora shows the owner\'s photo', () => {
    expect(photoFor('Romantic Meghalaya Escape', 'Meghalaya')).toMatch(/couple-meghalaya-1/);
    expect(photoFor('Wari Chora — Hidden Gem of Meghalaya', 'Meghalaya')).toMatch(/xtsy-wari-chora/);
  });
});
