import { describe, expect, it } from 'vitest';
import { publicRate } from '@/data/publicRates';

/** Direct rates on the ZimmerStack booking page, read 4 Dec 2026 (owner: prices as per ZimmerStack). */
describe('room rates match ZimmerStack', () => {
  it.each([
    ['8-bed-mixed-dorm', 450], ['6-bed-standard-dorm', 500], ['6-bed-mixed-dorm', 550], ['4-bed-female-only-dorm', 650],
    ['king-double-room', 2600], ['triple-room', 3250], ['xtsy-270', 5400],
  ])('%s is ₹%i a night', (id, rate) => expect(publicRate(id as string)).toBe(rate));
});
