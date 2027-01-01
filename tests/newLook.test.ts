import { describe, it, expect } from 'vitest';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { sceneAlt, sceneAvifSet, sceneSrc, type SceneName } from '@/components/v2/SceneArt';

import { getAllTours, mergeItinerary } from '@/data/travelData';
import { SIGNATURE_PACKAGES, signaturePackageToTourPackage } from '@/data/signaturePackages';
import { packageScene, tourScene } from '@/data/tourScenes';
import { photosByDay } from '@/data/tourRealPhotos';
import { coverKey, PAINTED, paintedOriginal, WIDE_PAINTED } from '@/data/paintedCovers';
import { COVER_PHOTO } from '@/data/coverPhotos';
import { creditFor } from '@/data/photoCredits';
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
      expect(block(b), b).not.toContain('<Photo ');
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
      expect(data.head.preloadImage, p).toContain(data.painted ? `/img/cover/${data.painted}` : '/img/art/');
      // Patient pages never show a picture standing in for the hospital.
      if (/neigrihms-/.test(slug)) expect(data.painted).toBe('hero-shillong');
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
  it('every painted cover has its files, a description and a real original', () => {
    for (const [key, [, shows]] of Object.entries(PAINTED)) {
      for (const f of [`/img/cover/${key}-480.avif`, `/img/cover/${key}-736.avif`, `/img/cover/${key}-960.avif`, `/img/cover/${key}-640.webp`, paintedOriginal(key)]) expect(existsSync(`${ROOT}public${f}`), f).toBe(true);
      expect(shows.length, key).toBeGreaterThan(4);
      // The old "Voyage by XTSY" library photos and the gate photo are never used.
      expect(key).not.toMatch(/^xtsyvoyage|property-images-8$/);
      if (!paintedOriginal(key).startsWith('/img/o/')) expect(creditFor(paintedOriginal(key)), `${key} credit`).toBeTruthy();
    }
    for (const [name, [from, widths, w]] of Object.entries(WIDE_PAINTED)) {
      expect(PAINTED[from], name).toBeTruthy();
      for (const f of [...widths.map((x) => `${name}-${x}.avif`), `${name}-${w}.webp`]) expect(existsSync(`${ROOT}public/img/cover/${f}`), f).toBe(true);
    }
    for (const [path, key] of Object.entries(COVER_PHOTO)) if (key) expect(PAINTED[key], path).toBeTruthy();
  });
  it('the homepage cover is the original hostel photo, sharp and uncovered', () => {
    const src = readFileSync(`${ROOT}src/components/v2/home/HomeHero.tsx`, 'utf8');
    expect(src).toContain('HERO_IMAGE');
    expect(src).not.toMatch(/img\/cover|mask-image|blur|gradient|opacity-/);
  });
  it('the homepage keeps original photos and animated pictures in separate parts', () => {
    const page = readFileSync(`${ROOT}src/pages/Index.tsx`, 'utf8');
    const [original, animated] = page.slice(page.indexOf('<PartHeading kind="original" />')).split('<PartHeading kind="animated" />');
    for (const [half, other] of [[original, '<SceneArt '], [animated, '<Photo ']]) {
      for (const [, name] of half.matchAll(/<([A-Z]\w+) \/>/g)) if (home.includes(`export function ${name}(`)) expect(block(name), name).not.toContain(other);
    }
  });
  it('an attraction without a photo of its own keeps its drawing', () => {
    expect(coverKey('/destinations/meghalaya/shillong/sweet-falls', null)).toBeNull();
    expect(coverKey('/destinations/meghalaya/cherrapunji/nohkalikai-falls', '/img/pl/vx-nohkalikai-1280.webp')).toBe('vx-nohkalikai');
  });
});
