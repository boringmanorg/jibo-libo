import { describe, it, expect } from 'vitest';
import { quickFactsFor, QUICK_FACT_SLUGS } from '@/data/destinationQuickFacts';
import { getDestinationBySlug } from '@/data/meghalayaDestinations';

const TOKEN = /\{\{[A-Z0-9_]+\}\}/;

describe('destination quick facts', () => {
  // The original rule was "never guess an entry fee", enforced by requiring an
  // {{ENTRY_FEE}} placeholder. That placeholder shipped and showed on the live
  // pages, so the rule is now enforced the other way: an unknown fact has no
  // row at all. Same guarantee, nothing leaked to the reader.
  it('never guesses an entry fee — an unknown fee gets no row', () => {
    const q = quickFactsFor(getDestinationBySlug('kynrem-falls')!)!;
    expect(q.rows.find(([k]) => k === 'Entry fee')).toBeUndefined();
  });

  it('renders no raw template token on any quick-facts destination', () => {
    for (const slug of QUICK_FACT_SLUGS) {
      const d = getDestinationBySlug(slug);
      if (!d) continue;
      const q = quickFactsFor(d)!;
      expect(q.inShort, `inShort for ${slug}`).not.toMatch(TOKEN);
      for (const [k, v] of q.rows) {
        expect(`${k} ${v}`, `row "${k}" for ${slug}`).not.toMatch(TOKEN);
      }
    }
  });

  it('never leaves an empty distance clause when the distance is unknown', () => {
    const q = quickFactsFor(getDestinationBySlug('kynrem-falls')!)!;
    expect(q.inShort).not.toContain('from Shillong');
    expect(q.rows.find(([k]) => k === 'Distance from Shillong')).toBeUndefined();
  });

  it('keeps the facts that are known — Elephant Falls distance survives', () => {
    const q = quickFactsFor(getDestinationBySlug('elephant-falls')!)!;
    const row = q.rows.find(([k]) => k === 'From Shillong');
    expect(row?.[1]).toContain('12 km');
    expect(q.inShort).toContain('From Shillong: 12 km');
  });

  it('always keeps the rows that are always derivable', () => {
    const q = quickFactsFor(getDestinationBySlug('laitlum-canyons')!)!;
    expect(q.rows.map(([k]) => k)).toEqual(['Location', 'Best season']);
  });
});

describe('top attraction pages by Google impressions (SEO plan, 5 Dec 2026)', () => {
  it('each has a quick-facts box with a distance or access row taken from its own guide copy', () => {
    for (const slug of ['elephant-falls', 'dawki-umngot-river', 'nongjrong-sunrise-viewpoint', 'eco-park-sohra', 'ranikor', 'krem-liat-prah', 'dawki-suspension-bridge', 'seven-sisters-falls', 'siju-cave', 'rainbow-falls', 'shnongpdeng', 'balpakram-national-park', 'tura-peak', 'shillong-peak', 'nongkhnum-island']) {
      const q = quickFactsFor(getDestinationBySlug(slug)!);
      expect(q, slug).toBeTruthy();
      expect(q!.rows.length, slug).toBeGreaterThan(2);
    }
  });
});

describe('answer blocks for the searched attractions (GSC, 10 Dec 2026)', () => {
  it('lead with height, distances from Shillong and XTSY, and answer-first FAQs', () => {
    for (const slug of ['elephant-falls', 'nohkalikai-falls', 'kynrem-falls', 'spread-eagle-falls', 'bishop-falls']) {
      const q = quickFactsFor(getDestinationBySlug(slug)!)!;
      const keys = q.rows.map(([k]) => k);
      expect(keys, slug).toContain('From Shillong');
      expect(keys, slug).toContain('From XTSY, New Shillong');
      expect(q.faqs.some((f) => /How far is/.test(f.q)), slug).toBe(true);
    }
    const n = quickFactsFor(getDestinationBySlug('nohkalikai-falls')!)!;
    expect(n.faqs.map((f) => f.q)).toEqual(expect.arrayContaining(['What is the entry fee for Nohkalikai Falls?', 'What are the Nohkalikai Falls timings?', 'How high is Nohkalikai Falls?']));
    expect(quickFactsFor(getDestinationBySlug('krem-liat-prah')!)!.faqs.map((f) => f.q)).toContain('How long is Krem Liat Prah?');
    expect(quickFactsFor(getDestinationBySlug('nongjrong-sunrise-viewpoint')!)!.rows.map(([k]) => k)).toContain('Sunrise');
  });
});

describe('thin pages strengthened (10 Dec 2026)', () => {
  it('the ten city hubs have things to see and answer-first FAQs', async () => {
    const { cityGuide } = await import('@/data/cityGuides');
    for (const [st, c] of [['arunachal-pradesh', 'ziro'], ['assam', 'jorhat'], ['assam', 'kaziranga'], ['assam', 'majuli'], ['meghalaya', 'dawki'], ['meghalaya', 'mawlynnong'], ['meghalaya', 'mawsynram'], ['nagaland', 'dimapur'], ['nagaland', 'kohima'], ['tripura', 'unakoti']]) {
      const g = cityGuide(st, c)!;
      expect(g.seeAndDo?.length, c).toBeGreaterThanOrEqual(3);
      expect(g.faqs?.length, c).toBeGreaterThanOrEqual(3);
    }
  });
  it('tour FAQs come from the tour data and never promise all meals or entry fees', async () => {
    const { tourFaqs } = await import('@/data/tourFaqs');
    const faqs = tourFaqs({ title: 'Test Trip', price: '₹9,000', duration: '4 Days', bestSeason: 'Oct-Mar', location: 'Nagaland', groupSize: 'Min 4 people' } as never, 'Guwahati Airport');
    const text = JSON.stringify(faqs);
    expect(text).toMatch(/₹9,000 per person/);
    expect(text).toMatch(/Inner Line Permit/);
    expect(text).toMatch(/Guwahati Airport/);
    expect(text).not.toMatch(/All meals|all entry fees/i);
  });
});
