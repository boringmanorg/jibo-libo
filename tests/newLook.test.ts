import { describe, it, expect } from 'vitest';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { sceneAlt, sceneAvifSet, sceneSrc, type SceneName } from '@/components/v2/SceneArt';

import { getAllTours, mergeItinerary } from '@/data/travelData';
import { SIGNATURE_PACKAGES, signaturePackageToTourPackage } from '@/data/signaturePackages';
import { packageScene, tourScene } from '@/data/tourScenes';
import { photosByDay } from '@/data/tourRealPhotos';
import { pageScene } from '@/data/tourScenes';
import { placeScene } from '@/data/placeScenes';
import { guideScene } from '@/data/guideScenes';
import { meghalayaDestinations } from '@/data/meghalayaDestinations';
import { programmaticPayload } from '@/lib/seo/guidePageData';

const ROOT = new URL('..', import.meta.url).pathname;
const home = readFileSync(`${ROOT}src/components/v2/home/HomeSections.tsx`, 'utf8');
const block = (name: string) => home.slice(home.indexOf(`export function ${name}(`)).split('\nexport ')[0];
const scenes = [...readFileSync(`${ROOT}src/components/v2/SceneArt.tsx`, 'utf8').matchAll(/^ {2}'?([a-z-]+)'?: \[/gm)].map((m) => m[1] as SceneName);

const sitemapPaths = () => [...new Set(readdirSync(`${ROOT}public`).filter((f) => /^sitemap.*\.xml$/.test(f))
  .flatMap((f) => [...readFileSync(`${ROOT}public/${f}`, 'utf8').matchAll(/<loc>https:\/\/xtsy\.one([^<]*)/g)].map((m) => m[1])))];

// Owner, 31 Dec 2026: every cover and card is illustrated; rooms always show their real photos.
describe('January 2027 look', () => {
  it('every illustration has its files and an alt text', () => {
    expect(scenes.length).toBeGreaterThan(15);
    for (const s of scenes) {
      const files = [sceneSrc(s), ...sceneAvifSet(s).split(', ').map((x) => x.split(' ')[0])];
      for (const f of files) expect(existsSync(`${ROOT}public${f}`), f).toBe(true);
      expect(sceneAlt(s)).toMatch(/^Illustration of /);
    }
  });
  it('place, state and tour cards are illustrated', () => {
    for (const b of ['Trending', 'StateExplorer', 'ToursRow']) {
      expect(block(b), b).toContain('<SceneArt');
      expect(block(b), b).not.toContain('<Photo');
    }
  });
  it('room cards show real photos', () => {
    for (const b of ['Stays', 'TonightDeals']) {
      expect(block(b), b).toContain('<Photo');
      expect(block(b), b).not.toContain('<SceneArt');
    }
  });
  it('every tour has a scene of its own region, and no two neighbours share one', () => {
    const cards = [SIGNATURE_PACKAGES.map((p) => packageScene(p.slug)), getAllTours().map((t) => tourScene(t))];
    for (const row of cards) row.forEach((s, i) => {
      expect(s, `card ${i}`).not.toBe('journey');
      if (i) expect(s, `cards ${i - 1} and ${i}`).not.toBe(row[i - 1]);
    });
  });
  it('real photos inside tours show places in that tour\u2019s own region', () => {
    const south = /kerala|kochi|munnar|alleppey|periyar|varkala|thiruvananthapuram|wayanad|vagamon|bekal|athirappilly|mahabalipuram|madurai|rameswaram|tiruvannamalai|thanjavur|srirangam|tiruchirappalli|tiruchendur|nilgiri|kodaikanal/i;
    for (const t of [...getAllTours().map((x) => mergeItinerary(x)), ...SIGNATURE_PACKAGES.map(signaturePackageToTourPackage)]) {
      const captions = photosByDay(t.itinerary ?? []).flatMap((p) => (p ? [p.caption] : []));
      expect(new Set(captions).size, t.title).toBe(captions.length);
      for (const c of captions) expect(south.test(c), `${t.title}: ${c}`).toBe(/kerala|tamil/i.test(t.location));
    }
  });
  it('every attraction, state and town in the sitemap has an illustrated cover', () => {
    for (const d of meghalayaDestinations) expect(placeScene(d.slug), d.slug).toBeTruthy();
    const paths = sitemapPaths().filter((p) => /^\/(destinations|stays\/|about|travel-guide)/.test(p) && p !== '/about/merch');
    expect(paths.length).toBeGreaterThan(90);
    for (const p of paths) expect(pageScene(p), p).toBeTruthy();
  });
  it('every guide has a cover, its photo is kept inside, and patient pages show the help desk', () => {
    for (const p of sitemapPaths().filter((x) => x.startsWith('/guides/'))) {
      const slug = p.slice(8);
      const data = programmaticPayload(slug);
      if (data.status !== 'ok') { expect(pageScene(p) ?? (slug === 'meghalaya-photo-gallery' ? 'gallery' : null), p).toBeTruthy(); continue; }
      expect(scenes, p).toContain(data.cover);
      expect(data.head.preloadImage, p).toContain('/img/art/');
      if (/hospital|neigrihms-/.test(slug)) expect(guideScene(slug)).toBe('desk');
      if (!/kerala|india|getaway|bangalore|chennai|coimbatore/.test(slug)) expect(data.cover, p).not.toMatch(/houseboat|munnar|gopuram|train|desert|ghats/);
    }
  });
  it('stay cards and room galleries still use real photos', () => {
    for (const f of ['StaysPortfolio', 'ShnonpedengStayCard', 'CherrapunjiStayCard']) {
      const src = readFileSync(`${ROOT}src/components/v2/${f}.tsx`, 'utf8');
      expect(src).toContain('<Photo');
      expect(src).not.toContain('<SceneArt');
    }
  });
});
