import { describe, expect, it } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { NEXT_READS } from '@/data/nextReads';
import { quickFactsFor } from '@/data/destinationQuickFacts';
import { meghalayaDestinations } from '@/data/meghalayaDestinations';
import { ALL_SEO_PAGES } from '@/data/seoPages';

const live = new Set(readdirSync('public').filter((f) => /^sitemap-.*\.xml$/.test(f))
  .flatMap((f) => [...readFileSync(`public/${f}`, 'utf8').matchAll(/<loc>https:\/\/xtsy\.one([^<]*)<\/loc>/g)].map((m) => m[1] || '/')));

describe('read next links', () => {
  it('start from and lead to live pages, never to themselves', () => {
    for (const [from, links] of Object.entries(NEXT_READS)) {
      expect(live.has(from), from).toBe(true);
      expect(new Set(links.map((l) => l.to)).size, from).toBe(links.length);
      for (const l of links) { expect(live.has(l.to), l.to).toBe(true); expect(l.to).not.toBe(from); }
    }
  });
});

describe('answers people search for', () => {
  const facts = (slug: string) => quickFactsFor(meghalayaDestinations.find((d) => d.slug === slug)!)!;
  const said = (slug: string) => facts(slug).faqs.map((f) => `${f.q} ${f.a}`).join(' ');
  it('cover distance, timings, fee and village on the most-seen places', () => {
    expect(said('umiam-lake')).toMatch(/How far is Umiam Lake from Shillong\? About 15 km/);
    expect(said('shillong-peak')).toMatch(/closed on Wednesdays/);
    expect(said('mawthadraishan-peak')).toMatch(/Nongshillong/);
    expect(facts('mawthadraishan-peak').inShort).toMatch(/^Mawthadraishan Peak is 1,924\.5 m \(6,314 ft\) high\./);
    expect(said('jakrem-hot-springs')).toMatch(/60–64 km/);
  });
  it('one Nongjrong distance across its pages', () => {
    const guide = JSON.stringify(ALL_SEO_PAGES.find((p) => p.slug === 'shillong-to-nongjrong'));
    expect(guide).toMatch(/about 60 km/);
    expect(guide).not.toMatch(/just 65 km|requires 4x4|Zero tourists/);
  });
  it('the quoted opening of a guide carries no advertising line', () => {
    expect(ALL_SEO_PAGES.filter((p) => p.intro.includes('Backed by XTSY')).map((p) => p.slug)).toEqual([]);
  });
});
