import { describe, expect, it } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { CTR_HEADLINES, CAMPUS_KM } from '@/data/ctrHeadlines';
import { NS_PLACES } from '@/data/newShillong';

const sitemapPaths = new Set(readdirSync('public').filter((f) => /^sitemap-.*\.xml$/.test(f))
  .flatMap((f) => [...readFileSync(`public/${f}`, 'utf8').matchAll(/<loc>https:\/\/xtsy\.one([^<]*)<\/loc>/g)].map((m) => m[1] || '/')));

describe('search headlines (11 Dec 2026)', () => {
  it('fit in search results and are unique', () => {
    const titles = new Set<string>();
    for (const [path, h] of Object.entries(CTR_HEADLINES)) {
      expect(h.title.length, `${path} title: ${h.title}`).toBeLessThanOrEqual(62);
      expect(h.description.length, `${path} description`).toBeLessThanOrEqual(160);
      expect(h.description.length, `${path} description`).toBeGreaterThan(70);
      expect(titles.has(h.title), `duplicate title ${h.title}`).toBe(false);
      titles.add(h.title);
    }
  });
  it('only target live sitemap pages', () => {
    for (const path of Object.keys(CTR_HEADLINES)) expect(sitemapPaths.has(path), path).toBe(true);
  });
  it('never use claims the owner removed or budget framing', () => {
    for (const h of Object.values(CTR_HEADLINES)) expect(`${h.title} ${h.description}`).not.toMatch(/biggest|largest hostel|cheapest|budget|homestay|stargaz/i);
  });
  it('quote campus distances that match NS_PLACES', () => {
    for (const [id, km] of Object.entries(CAMPUS_KM)) expect(NS_PLACES.find((p) => p.id === id)?.roadKm, id).toBe(km);
  });
});
