import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { publicRate, ENGINE_ROOM_ID, priceRange } from '@/data/publicRates';

/**
 * The site's rates equal the last ZimmerStack reading (owner, 5 Dec 2026: prices as per ZimmerStack
 * everywhere). scripts/zimmerstack/price-sync.mjs refreshes last-read.json and the rate file together.
 */
const snap = JSON.parse(readFileSync('scripts/zimmerstack/last-read.json', 'utf8')) as { read: string; rates: Record<string, number> };

describe('room rates match the last ZimmerStack reading', () => {
  it.each(Object.entries(ENGINE_ROOM_ID))('%s matches ZimmerStack', (siteId, engineId) => {
    expect(publicRate(siteId)).toBe(snap.rates[engineId]);
  });
  it('schema priceRange spans the lowest and highest rate', () => {
    const all = Object.values(snap.rates);
    const fmt = (n: number) => `₹${n.toLocaleString('en-IN')}`;
    expect(priceRange()).toBe(`${fmt(Math.min(...all))} - ${fmt(Math.max(...all))}`);
  });
});
