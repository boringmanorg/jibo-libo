import { describe, it, expect } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { sceneAlt, sceneAvifSet, sceneSrc, type SceneName } from '@/components/v2/SceneArt';

import { getAllTours, mergeItinerary } from '@/data/travelData';
import { SIGNATURE_PACKAGES, signaturePackageToTourPackage } from '@/data/signaturePackages';
import { packageScene, tourScene } from '@/data/tourScenes';
import { photosByDay } from '@/data/tourRealPhotos';

const ROOT = new URL('..', import.meta.url).pathname;
const home = readFileSync(`${ROOT}src/components/v2/home/HomeSections.tsx`, 'utf8');
const block = (name: string) => home.slice(home.indexOf(`export function ${name}(`)).split('\nexport ')[0];
const scenes = [...readFileSync(`${ROOT}src/components/v2/SceneArt.tsx`, 'utf8').matchAll(/^ {2}'?([a-z-]+)'?: \[/gm)].map((m) => m[1] as SceneName);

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
});
