import { describe, expect, it } from 'vitest';
import { getAllTours } from '@/data/travelData';
import { defaultInclusions, faqsFor, tourFaqs } from '@/data/tourFaqs';
import { tourHead } from '@/lib/seo/tourPageData';
import { CTR_HEADLINES } from '@/data/ctrHeadlines';
import { isSoldOut } from '@/data/publicRates';

const slug = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

describe('tour pages say only what the trip is (audit, 2 Jan 2027)', () => {
  const tours = getAllTours();
  it('uses the page cover, never an old xtsyvoyage photo, for link previews and structured data', () => {
    for (const t of tours) expect(JSON.stringify(tourHead(slug(t.title))), t.title).not.toMatch(/xtsyvoyage-|images\.unsplash/);
  });
  it('does not promise New Shillong nights or Guwahati pickup on Nepal and Bhutan tours', () => {
    for (const t of tours.filter((x) => ['Nepal', 'Bhutan'].includes(x.location))) {
      expect(defaultInclusions(t).join()).not.toMatch(/Shillong/);
      expect(JSON.stringify(tourFaqs(t))).not.toMatch(/Guwahati|Northeast/);
    }
  });
  it('does not promise a driver on ride-yourself trips', () => {
    for (const t of tours.filter((x) => /\bbike\b/i.test(x.title))) expect(defaultInclusions(t).join()).not.toMatch(/with driver/);
  });
  it('sells no group tours and no sold-out dorm', () => {
    for (const t of tours) expect(JSON.stringify([t.description, t.highlights, t.inclusions, t.groupSize]), t.title).not.toMatch(/small groups? only|expert ecologists/i);
    if (isSoldOut('4-bed-female-only-dorm')) expect(CTR_HEADLINES['/guides/shillong-dormitory'].title).not.toMatch(/women/i);
  });
});

it('the 5-day price in the trip cost title follows the owner rates', async () => {
  const { planPrice, rupees } = await import('@/data/meghalayaRates');
  const { ALL_SEO_PAGES } = await import('@/data/seoPages');
  expect(ALL_SEO_PAGES.find((p) => p.slug === 'budget-trip-meghalaya')?.title).toContain(rupees(planPrice('5d').dorm));
});

describe('owner prices and transport, 2 Jan 2027', () => {
  const by = (id: number) => getAllTours().find((t) => t.id === id)!;
  it('Tawang 6 days is ₹24,600 for a minimum of 4 on both pages, and Ecological Immersion follows the rates', () => {
    expect([by(29).price, by(29).groupSize, by(203).price, by(203).dormPrice]).toEqual(['₹24,600', 'Min 4 travellers', '₹17,600', '₹15,350']);
  });
  it('solo trips leave transport to the guest and give the cab rate', () => {
    for (const id of [701, 704]) {
      const t = faqsFor(by(id)).find((f) => f.q === 'Is transport included?');
      expect(t?.a).toContain('₹4,000 a day (₹20,000 for 5 days)');
      expect(by(id).inclusions!.join()).not.toMatch(/with driver/);
    }
  });
  it('any tour with a cab can be booked without it', () => {
    for (const id of [1, 5, 29, 76]) expect(JSON.stringify(faqsFor(by(id)))).toContain('Can I drive myself instead of taking the private cab?');
  });
});
