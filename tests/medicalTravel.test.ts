import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { MEDICAL_ASSISTANCE, MEDICAL_TRAVEL_PAGES } from '@/data/medicalTravel';
import { NORTHEAST_PLANNING_PAGES } from '@/data/northeastPlanning';
import { GUIDE_UPGRADES } from '@/data/guideUpgrades';
import { ALL_SEO_PAGES } from '@/data/seoPages';
import { programmaticPayload } from '@/lib/seo/guidePageData';

const NEW = [...MEDICAL_TRAVEL_PAGES, ...NORTHEAST_PLANNING_PAGES];
const ALL = [...NEW, ...GUIDE_UPGRADES];

describe('NEIGRIHMS patient pages, Northeast planning guides and rewritten guides (23 Dec 2026)', () => {
  it('keeps the owner-set service terms', () => {
    expect(MEDICAL_ASSISTANCE).toMatchObject({ charge: 2500, companionPerDay: 1000 });
    const text = JSON.stringify(MEDICAL_TRAVEL_PAGES[0]);
    for (const t of ['whole visit', 'no night stay', 'not part of NEIGRIHMS', 'no commission', '9 AM to 9 PM', '112']) expect(text).toContain(t);
  });

  it('never promises medical outcomes, priority or an approved visa', () => {
    const text = JSON.stringify(MEDICAL_TRAVEL_PAGES);
    expect(text).not.toMatch(/guarantee|success rate|world.?class|best hospital|best doctors?|cheapest|affordable surgery|priority appointment/i);
    for (const p of MEDICAL_TRAVEL_PAGES) expect(JSON.stringify(ALL_SEO_PAGES.find((x) => x.slug === p.slug))).not.toMatch(/romantic|Why Travellers Pick/i);
  });

  it('publishes each new page once, indexable, in a sitemap and llms.txt', () => {
    const maps = ['guides', 'hostel', 'programmatic'].map((n) => readFileSync(`public/sitemap-${n}.xml`, 'utf8')).join('');
    const llms = readFileSync('public/llms.txt', 'utf8');
    for (const { slug } of NEW) {
      expect(ALL_SEO_PAGES.filter((p) => p.slug === slug), slug).toHaveLength(1);
      const page = programmaticPayload(slug);
      expect(page.status, slug).toBe('ok');
      if (page.status === 'ok') expect(page.head.noIndex, slug).toBe(false);
      expect(maps, slug).toContain(`<loc>https://xtsy.one/guides/${slug}</loc>`);
      expect(llms, slug).toContain(`https://xtsy.one/guides/${slug}`);
    }
  });

  it('keeps titles, descriptions and short answers intact and within length', () => {
    for (const raw of ALL) {
      const p = ALL_SEO_PAGES.find((x) => x.slug === raw.slug)!;
      expect(p.title, raw.slug).toBe(raw.title);
      expect(p.metaDescription, raw.slug).toBe(raw.metaDescription);
      expect(p.h1, raw.slug).toBe(raw.h1);
      expect(raw.title.length, raw.title).toBeLessThanOrEqual(60);
      expect(raw.metaDescription.length, raw.slug).toBeLessThanOrEqual(160);
      expect(raw.quickAnswer!.split(/\s+/).length, raw.slug).toBeLessThanOrEqual(70);
    }
  });

  it('links only to live pages', () => {
    for (const raw of ALL) {
      const slugs = [...raw.relatedSlugs, ...raw.sections.flatMap((s) => s.links ?? []).map((l) => l.to.match(/^\/guides\/(.+)$/)?.[1]).filter((x): x is string => !!x)];
      for (const slug of slugs) expect(programmaticPayload(slug).status, `${raw.slug} → ${slug}`).toBe('ok');
    }
  });

  it('gives the root bridge trek its own day and states the guide rule', () => {
    const plan = JSON.stringify(GUIDE_UPGRADES.find((p) => p.slug === 'meghalaya-itinerary'));
    expect(plan).toContain('Day 3: Nongriat trek');
    expect(JSON.stringify(GUIDE_UPGRADES.find((p) => p.slug === 'living-root-bridges-meghalaya'))).toContain('registered guide is compulsory');
  });
});
