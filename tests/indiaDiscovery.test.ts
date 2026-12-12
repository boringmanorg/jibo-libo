import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { INDIA_DISCOVERY_PAGES, INDIA_DISCOVERY_SLUGS, HUB_SLUG, hubForNow, istMonth } from '@/data/indiaDiscovery';
import { DESTINATIONS, MONTHS } from '@/data/indiaDiscoveryCatalogue';
import { HOSTEL_COMPARISON_PAGES, HOSTEL_COMPARISON_SLUG } from '@/data/hostelComparison';
import { ALL_SEO_PAGES } from '@/data/seoPages';
import { legacyRedirectTarget } from '@/data/legacyRedirects';

const finalPage = (slug: string) => ALL_SEO_PAGES.find((p) => p.slug === slug)!;
const NEW = [...INDIA_DISCOVERY_SLUGS, HOSTEL_COMPARISON_SLUG];
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

describe('India discovery pages (owner, 12 Dec 2026)', () => {
  it('has 29 discovery pages plus the hostel comparison, each live once with no redirect', () => {
    expect(INDIA_DISCOVERY_SLUGS).toHaveLength(29);
    for (const slug of NEW) {
      expect(ALL_SEO_PAGES.filter((p) => p.slug === slug), slug).toHaveLength(1);
      expect(legacyRedirectTarget(`/guides/${slug}`), slug).toBeFalsy();
    }
  });

  it('are in the guides sitemap and llms.txt', () => {
    const sitemap = readFileSync('public/sitemap-guides.xml', 'utf8');
    const llms = readFileSync('public/llms.txt', 'utf8');
    for (const slug of NEW) {
      expect(sitemap, slug).toContain(`<loc>https://xtsy.one/guides/${slug}</loc>`);
      expect(llms, slug).toContain(`https://xtsy.one/guides/${slug}`);
    }
  });

  it('keep their own titles and descriptions after normalisation, within search-result lengths', () => {
    const titles = new Set<string>();
    for (const raw of [...INDIA_DISCOVERY_PAGES, ...HOSTEL_COMPARISON_PAGES]) {
      const p = finalPage(raw.slug);
      expect(p.title, raw.slug).toBe(raw.title);
      expect(p.metaDescription, raw.slug).toBe(raw.metaDescription);
      expect(p.title.length, p.title).toBeLessThanOrEqual(62);
      expect(p.metaDescription.length, raw.slug).toBeGreaterThan(70);
      expect(p.metaDescription.length, raw.slug).toBeLessThanOrEqual(160);
      expect(titles.has(p.title)).toBe(false);
      titles.add(p.title);
    }
  });

  it('leave Sikkim out and avoid banned wording', () => {
    for (const raw of [...INDIA_DISCOVERY_PAGES, ...HOSTEL_COMPARISON_PAGES]) {
      const text = JSON.stringify(finalPage(raw.slug));
      expect(text, raw.slug).not.toMatch(/sikkim|gangtok|pelling|tsomgo/i);
      expect(JSON.stringify(raw), raw.slug).not.toMatch(/biggest|cheapest|budget|homestay|stargaz/i);
    }
    expect(DESTINATIONS.some((d) => /sikkim/i.test(d.state))).toBe(false);
  });

  it('every month page lists picks that are in season that month', () => {
    MONTHS.forEach((name, i) => {
      const p = INDIA_DISCOVERY_PAGES.find((x) => x.slug === `places-to-visit-in-india-in-${name.toLowerCase()}`)!;
      const picks = p.sections[0].listItems!;
      expect(picks.length, name).toBeGreaterThanOrEqual(6);
      for (const item of picks) {
        const d = DESTINATIONS.find((x) => item.startsWith(`${x.name} (`))!;
        expect(d, item).toBeTruthy();
        expect(d.months, `${d.name} in ${name}`).toContain(i + 1);
        expect(d.avoid?.months ?? [], `${d.name} avoided in ${name}`).not.toContain(i + 1);
      }
    });
  });

  it('long-weekend and holiday weekdays match the 2027 calendar', () => {
    const p = INDIA_DISCOVERY_PAGES.find((x) => x.slug === 'long-weekends-2027-india-trips')!;
    const text = JSON.stringify(p) + JSON.stringify(INDIA_DISCOVERY_PAGES.filter((x) => x.slug.startsWith('places-to-visit-in-india-in-')));
    const re = /\b(Sun|Mon|Tue|Wed|Thu|Fri|Sat)(?:day|nesday|sday|urday|rsday)?\w* (\d{1,2})(?: [–-] (?:Sun|Mon|Tue|Wed|Thu|Fri|Sat)\w* (\d{1,2}))? (January|February|March|April|May|June|July|August|September|October|November|December)\b/g;
    let checked = 0;
    for (const m of text.matchAll(re)) {
      const month = MONTHS.indexOf(m[4]);
      const day = Number(m[3] ?? m[2]);
      const lastDay = m[0].match(/(Sun|Mon|Tue|Wed|Thu|Fri|Sat)\w* \d{1,2} [A-Z]/)?.[1] ?? m[1];
      expect(DAYS[new Date(Date.UTC(2027, month, day)).getUTCDay()], m[0]).toBe(lastDay);
      checked++;
    }
    expect(checked).toBeGreaterThan(5);
    // Dated events in the month pages, e.g. "Holi, 23 March 2027 (Tuesday)".
    for (const m of text.matchAll(/(\d{1,2}) (January|February|March|April|May|June|July|August|September|October|November|December) 2027 \((\w+)day\)/g)) {
      const wd = DAYS[new Date(Date.UTC(2027, MONTHS.indexOf(m[2]), Number(m[1]))).getUTCDay()];
      expect(`${m[3]}day`.startsWith(wd), m[0]).toBe(true);
    }
  });

  it('the hub puts the current month (IST) first, then next month', () => {
    const hub = finalPage(HUB_SLUG);
    const dec = hubForNow(hub, new Date('2026-12-12T06:30:00Z'));
    expect(dec.sections[0].heading).toBe('Right now: December');
    expect(dec.sections[1].heading).toBe('Next month: January');
    expect(dec.sections[2].heading).toBe('February');
    // 31 Dec 23:00 UTC is already 1 January in India.
    expect(istMonth(new Date('2026-12-31T20:00:00Z'))).toBe(1);
    const again = hubForNow(dec, new Date('2027-07-01T00:00:00Z'));
    expect(again.sections[0].heading).toBe('Right now: July');
    expect(again.sections.filter((s) => MONTHS.some((m) => s.heading.endsWith(m)))).toHaveLength(12);
  });

  it('honeymoon offers stay Meghalaya-only: the couples page covers honeymoons, no India honeymoon slug', () => {
    expect(INDIA_DISCOVERY_SLUGS.some((s) => /honeymoon/.test(s))).toBe(false);
    expect(finalPage('best-trips-for-couples-in-india').faqs.some((f) => /honeymoon/i.test(f.question))).toBe(true);
  });
});

describe('Shillong hostel comparison (owner, 12 Dec 2026)', () => {
  it('states sources and the check date, and keeps each rating on its own scale', () => {
    const p = finalPage(HOSTEL_COMPARISON_SLUG);
    const text = JSON.stringify(p);
    expect(text).toMatch(/Checked 12 Dec 2026|checked 12 Dec 2026/);
    expect(text).toContain('/5 on Google');
    expect(text).toMatch(/8\.2\/10 on Hostelz/);
    expect(p.sections.some((s) => s.heading === 'Sources')).toBe(true);
  });
});
