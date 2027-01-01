import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { GLOBAL_DISCOVERY_PAGES, GLOBAL_DISCOVERY_SLUGS } from '@/data/globalDiscovery';
import { ALL_SEO_PAGES } from '@/data/seoPages';
import { legacyRedirectTarget } from '@/data/legacyRedirects';
import { programmaticPayload } from '@/lib/seo/guidePageData';

const finalPage = (slug: string) => ALL_SEO_PAGES.find((p) => p.slug === slug)!;

describe('Global discovery pages (owner, 22 Dec 2026)', () => {
  it('has 12 pages, each live once, indexable and in the guides sitemap and llms.txt', () => {
    expect(GLOBAL_DISCOVERY_SLUGS).toHaveLength(12);
    const sitemap = readFileSync('public/sitemap-guides.xml', 'utf8');
    const llms = readFileSync('public/llms.txt', 'utf8');
    for (const slug of GLOBAL_DISCOVERY_SLUGS) {
      expect(ALL_SEO_PAGES.filter((p) => p.slug === slug), slug).toHaveLength(1);
      expect(legacyRedirectTarget(`/guides/${slug}`), slug).toBeFalsy();
      expect(programmaticPayload(slug).status, slug).toBe('ok');
      expect(sitemap, slug).toContain(`<loc>https://xtsy.one/guides/${slug}</loc>`);
      expect(llms, slug).toContain(`https://xtsy.one/guides/${slug}`);
    }
  });

  it('keep their own titles and descriptions after normalisation, within search-result lengths', () => {
    const titles = new Set<string>();
    for (const raw of GLOBAL_DISCOVERY_PAGES) {
      const p = finalPage(raw.slug);
      expect(p.title, raw.slug).toBe(raw.title);
      expect(p.metaDescription, raw.slug).toBe(raw.metaDescription);
      expect(p.title.length, p.title).toBeLessThanOrEqual(62);
      expect(p.metaDescription.length, raw.slug).toBeLessThanOrEqual(160);
      expect(titles.has(p.title)).toBe(false);
      titles.add(p.title);
    }
  });

  it('leave Sikkim out, keep Manipur out of itineraries, and avoid banned wording', () => {
    for (const raw of GLOBAL_DISCOVERY_PAGES) {
      const text = JSON.stringify(raw);
      expect(text, raw.slug).not.toMatch(/gangtok|pelling|tsomgo|nathu ?la/i);
      // "homestay" is allowed here: these pages describe other places' stays, not XTSY's rooms.
      expect(text, raw.slug).not.toMatch(/biggest|cheapest|budget|stargaz|zostel|oyo/i);
      if (/itinerary/.test(raw.slug)) {
        const days = raw.sections.find((s) => s.heading === 'Day by day')!;
        expect(JSON.stringify(days), raw.slug).not.toMatch(/manipur|imphal|sikkim/i);
      }
    }
  });

  it('every internal link and related page resolves to a live page', () => {
    for (const raw of GLOBAL_DISCOVERY_PAGES) {
      for (const slug of raw.relatedSlugs) expect(programmaticPayload(slug).status, `${raw.slug} → ${slug}`).toBe('ok');
      for (const s of raw.sections) for (const l of s.links ?? []) {
        const m = l.to.match(/^\/guides\/(.+)$/);
        if (m) expect(programmaticPayload(m[1]).status, `${raw.slug} → ${l.to}`).toBe('ok');
      }
    }
  });

  it('cites sources and dates on the pages that state official rules or rankings', () => {
    for (const slug of ['where-to-go-in-india-2027', 'is-northeast-india-safe-for-tourists', 'best-time-to-visit-india', 'india-to-nepal-by-road', 'northeast-india-travel-guide-for-first-timers']) {
      const sources = GLOBAL_DISCOVERY_PAGES.find((p) => p.slug === slug)!.sections.find((s) => s.heading === 'Sources')!;
      expect(sources.content, slug).toMatch(/Checked 22 Dec 2026/);
    }
  });
});
