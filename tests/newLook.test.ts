import { describe, it, expect } from 'vitest';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { getAllTours, mergeItinerary } from '@/data/travelData';
import { SIGNATURE_PACKAGES, signaturePackageToTourPackage } from '@/data/signaturePackages';
import { photosByDay } from '@/data/tourRealPhotos';
import { coverKey, coverPreload, LIBRARY, photoFile } from '@/data/photoLibrary';
import { tourCoverKey } from '@/data/tourCover';
import { TOPIC_PHOTOS } from '@/data/topicPhotos';
import { SOCIAL_PROFILES } from '@/data/socialProfiles';
import { STATIC_PAGE_DIRECTORY } from '@/data/staticPageDirectory';
import { guidePath } from '@/lib/guidePath';
import { COVER_PHOTO } from '@/data/coverPhotos';
import { creditFor } from '@/data/photoCredits';
import { programmaticPayload } from '@/lib/seo/guidePageData';

const ROOT = new URL('..', import.meta.url).pathname;
const home = readFileSync(`${ROOT}src/components/v2/home/HomeSections.tsx`, 'utf8');
const block = (name: string) => home.slice(home.indexOf(`export function ${name}(`)).split('\nexport ')[0];
const slugOf = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const sitemapPaths = () => [...new Set(readdirSync(`${ROOT}public`).filter((f) => /^sitemap.*\.xml$/.test(f))
  .flatMap((f) => [...readFileSync(`${ROOT}public/${f}`, 'utf8').matchAll(/<loc>https:\/\/xtsy\.one([^<]*)/g)].map((m) => m[1])))];

// Owner, 1 Jan 2027: real photos on every cover and card; illustrations are decoration only.
describe('January 2027 look', () => {
  it('no drawing or painting stands in for a photo anywhere', () => {
    const files = readdirSync(`${ROOT}src`, { recursive: true }).map(String).filter((f) => /\.tsx?$/.test(f));
    for (const f of files) expect(readFileSync(`${ROOT}src/${f}`, 'utf8'), f).not.toMatch(/SceneArt|PaintedCover|img\/(art|cover)\/|Illustration of/);
    for (const d of ['art', 'cover']) expect(existsSync(`${ROOT}public/img/${d}`), d).toBe(false);
  });
  it('place, state, tour and travel cards show real photos', () => {
    for (const b of ['Trending', 'StateExplorer', 'ToursRow', 'PrimeRail', 'ExpeditionsBanner']) expect(block(b), b).toContain('<Photo ');
    for (const [, src] of home.matchAll(/'(\/img\/[^']+)'/g)) {
      expect(existsSync(`${ROOT}public${src}`), src).toBe(true);
      expect(creditFor(src), src).toBeTruthy();
    }
  });
  it('every tour card has a photo', () => {
    for (const t of getAllTours()) expect(tourCoverKey(t, slugOf(t.title)), t.title).toBeTruthy();
    for (const p of SIGNATURE_PACKAGES) expect(tourCoverKey({ id: p.slug, title: p.title, location: p.region }, p.slug), p.slug).toBeTruthy();
    for (const k of Object.values(TOPIC_PHOTOS)) expect(LIBRARY[k], k).toBeTruthy();
  });
  it('the small illustrations exist and are hidden from screen readers', () => {
    const src = readFileSync(`${ROOT}src/components/v2/Spot.tsx`, 'utf8');
    for (const [, n] of src.slice(src.indexOf('export type SpotName'), src.indexOf('export function Spot(')).matchAll(/'([a-z-]+)'/g)) expect(existsSync(`${ROOT}public/img/spot/${n}.svg`), n).toBe(true);
    expect(src.match(/<img/g)!.length).toBe(src.match(/alt="" aria-hidden="true"/g)!.length);
  });
  it('room cards show real photos', () => {
    for (const b of ['Stays', 'TonightDeals']) {
      expect(block(b), b).toContain('<Photo');
    }
  });
  it('real photos inside tours show places in that tour\u2019s own region', () => {
    const south = /kerala|kochi|munnar|alleppey|periyar|varkala|thiruvananthapuram|wayanad|vagamon|bekal|athirappilly|mahabalipuram|madurai|rameswaram|tiruvannamalai|thanjavur|srirangam|tiruchirappalli|tiruchendur|nilgiri|kodaikanal/i;
    for (const t of [...getAllTours().map((x) => mergeItinerary(x)), ...SIGNATURE_PACKAGES.map(signaturePackageToTourPackage)]) {
      const captions = photosByDay(t.itinerary ?? []).flatMap((p) => (p ? [p.caption] : []));
      expect(new Set(captions).size, t.title).toBe(captions.length);
      for (const c of captions) expect(south.test(c), `${t.title}: ${c}`).toBe(/kerala|tamil/i.test(t.location));
    }
  });
  it('every guide cover is a real photo; patient pages show the city', () => {
    for (const p of sitemapPaths().filter((x) => x.startsWith('/guides/'))) {
      const data = programmaticPayload(p.slice(8));
      if (data.status !== 'ok') continue;
      if (p !== '/guides/guwahati-to-mon') expect(data.coverPhoto, p).toBeTruthy();
      if (data.coverPhoto) expect(data.head.preloadImage, p).toContain(data.coverPhoto);
      // Patient pages never show a picture standing in for the hospital.
      if (/neigrihms-/.test(p)) expect(data.coverPhoto).toBe('hero-shillong');
    }
  });
  it('stay cards and room galleries still use real photos', () => {
    for (const f of ['StaysPortfolio', 'ShnonpedengStayCard', 'CherrapunjiStayCard']) {
      const src = readFileSync(`${ROOT}src/components/v2/${f}.tsx`, 'utf8');
      expect(src).toContain('<Photo');
    }
  });
  it('every library photo has its file, a description and a credit', () => {
    for (const [key, [, shows]] of Object.entries(LIBRARY)) {
      const file = photoFile(key);
      expect(existsSync(`${ROOT}public${file}`), file).toBe(true);
      expect(coverPreload(key, '100vw').preloadImageSrcSet, key).toMatch(/\.avif/);
      expect(shows.length, key).toBeGreaterThan(4);
      // The old "Voyage by XTSY" library photos and the gate photo are never used.
      expect(key).not.toMatch(/^xtsyvoyage|property-images-8$/);
      if (!file.startsWith('/img/o/')) expect(creditFor(file), `${key} credit`).toBeTruthy();
    }
    for (const [path, key] of Object.entries(COVER_PHOTO)) if (key) expect(LIBRARY[key], path).toBeTruthy();
  });
  it('the TAB Bistro counter photo is never shown (owner, 1 Jan 2027)', () => {
    expect(readdirSync(`${ROOT}public/img/o`).filter((f) => /^xtsy-tab-bistro-by-xtsy-\d{3,}\./.test(f))).toEqual([]);
    for (const f of ['src/data/cdnImageMap.ts', 'src/data/optimizedImages.ts', 'src/data/photoLibrary.ts', 'src/data/photoAlbums.ts', 'supabase/functions/mcp/index.ts']) expect(readFileSync(`${ROOT}${f}`, 'utf8'), f).not.toMatch(/25f05fa4|TAB Bistro by XTSY\.jpeg|'xtsy-tab-bistro-by-xtsy'/);
  });
  it('the Mawphanlur hills photo is never shown (owner, 1 Jan 2027)', () => {
    expect(readdirSync(`${ROOT}public/img/px`).filter((f) => f.startsWith('sig-6n-7d-meghalaya-tour'))).toEqual([]);
    expect(readFileSync(`${ROOT}src/data/pagePhotos.json`, 'utf8')).not.toContain('sig-6n-7d-meghalaya-tour');
  });
  it('the dorm bunk is never drawn on a private room page, and no card guesses its drawing', () => {
    const files = readdirSync(`${ROOT}src`, { recursive: true }).map(String).filter((f) => /\.tsx$/.test(f));
    const bunk = files.filter((f) => /art: 'bed'|name="bed"|\['bed'/.test(readFileSync(`${ROOT}src/${f}`, 'utf8')));
    expect(bunk).toEqual(['components/v2/home/HomeSections.tsx']);
    const suite = readFileSync(`${ROOT}src/pages/v2/ExperienceByXtsy.tsx`, 'utf8');
    expect(suite).toContain("art: 'double-bed'");
    expect(suite).not.toMatch(/star_3d|moon_3d/);
  });
  it('the guides page links every listed page at its real address', () => {
    for (const p of STATIC_PAGE_DIRECTORY) expect(guidePath(p.path === '/' ? '' : p.path.slice(1)).replace(/\/$/, ''), p.path).toBe(p.path === '/' ? '' : p.path);
  });
  it('social links come from one list, with no dead handle', () => {
    expect(SOCIAL_PROFILES.map((p) => p.network)).toEqual(['Instagram', 'Instagram', 'Facebook', 'YouTube', 'LinkedIn']);
    for (const f of ['src/routes/__root.tsx', 'src/pages/XtsyFacts.tsx', 'src/pages/v2/AboutV2.tsx', 'src/routes/(company)/about/xtsy-facts.tsx']) expect(readFileSync(`${ROOT}${f}`, 'utf8'), f).not.toMatch(/XTSY_Voyage|facebook\.com\/xtsy\.one/);
  });
  it('the homepage cover is the original hostel photo, sharp and uncovered', () => {
    const src = readFileSync(`${ROOT}src/components/v2/home/HomeHero.tsx`, 'utf8');
    expect(src).toContain('HERO_IMAGE');
    expect(src).not.toMatch(/img\/cover|mask-image|blur|gradient|opacity-/);
  });
  it('an attraction without a photo of its own shows none, never another place', () => {
    expect(coverKey('/destinations/meghalaya/shillong/sweet-falls', null)).toBeNull();
    expect(coverKey('/destinations/meghalaya/cherrapunji/nohkalikai-falls', '/img/pl/vx-nohkalikai-1280.webp')).toBe('vx-nohkalikai');
  });
});
