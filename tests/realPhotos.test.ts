import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { ALBUMS } from '@/data/photoAlbums';
import saved from '@/data/pagePhotos.json';
import { creditFor } from '@/data/photoCredits';
import { albumFor, hasRealPhotos } from '@/data/realPhotoPaths';
import { getAllTours } from '@/data/travelData';
import { SIGNATURE_PACKAGES } from '@/data/signaturePackages';
import { meghalayaDestinations } from '@/data/meghalayaDestinations';
import { destinationPath } from '@/data/neTaxonomy';
import { peekPhotos } from '@/components/v2/RealPhotoPopup';
import { pagePhotos, sitemapPaths } from '../scripts/lib/pagePhotos';

// Owner, 1 Jan 2027: covers and activity cards are illustrated, and the real photos are one tap away.
describe('real photos', () => {
  it('pagePhotos.json is up to date (npx vite-node scripts/buildPagePhotos.ts)', () => {
    expect(saved).toEqual(JSON.parse(JSON.stringify(pagePhotos())));
  });
  it('every page that offers real photos has some', () => {
    for (const p of sitemapPaths()) if (p !== '/' && p !== '/gallery' && hasRealPhotos(p)) expect(peekPhotos(p).photos.length, p).toBeGreaterThan(0);
  });
  it('every tour and attraction card opens photos, or offers none', () => {
    const slug = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    for (const p of [...getAllTours().map((t) => `/tours/${slug(t.title)}`), ...SIGNATURE_PACKAGES.map((t) => `/tours/${t.slug}`), ...meghalayaDestinations.map((d) => destinationPath(d.slug))]) {
      if (hasRealPhotos(p)) expect(peekPhotos(p).photos.length, p).toBeGreaterThan(0);
    }
  });
  it('homepage cards all have photos behind them', () => {
    const src = readFileSync('src/components/v2/home/HomeSections.tsx', 'utf8');
    const peeks = [...src.matchAll(/peek(?:=|: )['"]([^'"]+)['"]/g)].map((m) => m[1]);
    const cards = [...src.matchAll(/art: '[a-z]+'(?: as SceneName)?, to: '([^']+)'|to: '(\/destinations\/[^']+)', art/g)].map((m) => m[1] ?? m[2]);
    expect(peeks.length).toBeGreaterThan(5);
    expect(cards.length).toBeGreaterThan(8);
    for (const p of [...peeks, ...cards]) expect(peekPhotos(p).photos.length, p).toBeGreaterThan(0);
  });
  it('albums hold real files with a description, never the gate photo', () => {
    for (const a of ALBUMS) {
      expect(a.photos.length, a.id).toBeGreaterThan(1);
      for (const p of a.photos) {
        expect(p.alt.length, p.src).toBeGreaterThan(8);
        expect(p.src).not.toMatch(/placeholder|xtsyvoyage|property-images-(2|3|8)[-.]/);
        if (p.src.startsWith('/img/')) expect(existsSync(`public${p.src}`), p.src).toBe(true);
      }
    }
  });
  it('photos by others keep their credit', () => {
    for (const [src] of Object.values(saved.photos) as unknown as [string][]) if (/^\/img\/(pl|px|sp)\//.test(src)) expect(creditFor(src), src).toBeTruthy();
  });
  it('stay pages open their own rooms', () => {
    expect(albumFor('/stays/cherrapunji-homestay')).toBe('sohra');
    expect(albumFor('/stays/campsite-dawki')).toBe('shnonpedeng');
    expect(albumFor('/stays/experience-by-xtsy')).toBe('experience');
    expect(albumFor('/guides/restaurant-near-nift-shillong')).toBe('tab-bistro');
    expect(hasRealPhotos('/guides/neigrihms-medical-travel-assistance')).toBe(false);
  });
  it('no page claims a number of guests', () => {
    for (const f of ['src/components/v2/home/HomeSections.tsx', 'src/pages/v2/AboutV2.tsx', 'src/data/brandFacts.ts', 'public/llms.txt', 'public/llms-full.txt']) {
      expect(readFileSync(f, 'utf8'), f).not.toMatch(/happy guests|HAPPY_GUESTS|11,116|guests hosted/i);
    }
  });
});
