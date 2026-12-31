import { describe, it, expect } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { sceneAlt, sceneAvifSet, sceneSrc, type SceneName } from '@/components/v2/SceneArt';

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
});
