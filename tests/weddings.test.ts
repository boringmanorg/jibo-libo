import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { answer } from '@/lib/helpline/brain/answer.server';
import { MEGHALAYA_WEDDING_FAQS, WEDDING_HUB, WEDDING_INCLUDED, WEDDING_PLACES, WEDDING_PRICES } from '@/data/weddings';

const pages = ['src/pages/v2/WeddingsMeghalaya.tsx', 'src/pages/v2/WeddingPlacePage.tsx', 'src/pages/v2/WeddingsV2.tsx', 'src/components/v2/weddings.tsx'];
const all = JSON.stringify([WEDDING_PLACES, MEGHALAYA_WEDDING_FAQS, WEDDING_INCLUDED, WEDDING_PRICES]) + pages.map((p) => readFileSync(p, 'utf8')).join('');

describe('destination wedding pages (owner, 25 Dec 2026)', () => {
  it('has a page, sitemap entry and photo for Meghalaya, Nongjrong and Dawki', () => {
    const sitemap = readFileSync('public/sitemap-static.xml', 'utf8');
    for (const path of [WEDDING_HUB, ...WEDDING_PLACES.map((p) => p.path)]) {
      expect(existsSync(`src/routes/(tours)${path}.tsx`), path).toBe(true);
      expect(sitemap).toContain(`https://xtsy.one${path}<`);
    }
    for (const p of WEDDING_PLACES) for (const x of [p.hero, ...p.photos]) expect(existsSync(`public${x.src}`), x.src).toBe(true);
  });
  it('keeps the ₹6–8 lakh floor and the suite rates', () => {
    expect(WEDDING_PRICES.map((p) => p.price)).toEqual(['From ₹6 lakh', 'From ₹8 lakh', 'Custom quote']);
    expect(JSON.stringify(MEGHALAYA_WEDDING_FAQS)).toMatch(/₹5,400 a night, or ₹6,000 with breakfast/);
  });
  it('never sells stars, claims a first, or implies past weddings', () => {
    expect(all).not.toMatch(/stargaz|milky way|under the stars|most popular|first destination wedding|our past weddings|couples we have married/i);
  });
  it('calls Nongjrong a wedding to remember', () => {
    expect(WEDDING_PLACES[0].film.title).toBe('A wedding to remember');
  });
  it('lets the helpline answer wedding questions', () => {
    const ask = (content: string) => JSON.stringify(answer([content]));
    expect(ask('Can we get married at Dawki?')).toMatch(/riverside ceremony on the Umngot.*destination-wedding-dawki/);
    expect(ask('How much does a wedding cost?')).toContain('₹6 lakh');
    expect(ask('wedding in Meghalaya')).toContain('/tours/destination-wedding-meghalaya');
  });
});
