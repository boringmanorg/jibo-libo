import { describe, expect, it } from 'vitest';
import { resolveBookingQuote } from '../src/utils/bookingCatalogue';
import { HOSTEL_POLICIES } from '../src/data/hostelPolicies';

describe('approved dorm quotes', () => {
  for (const [beds, rate] of [[8, 400], [6, 500], [4, 600]]) {
    const gender = beds === 4 ? 'Female' : 'Mixed';
    it(`${beds}-bed ${gender} stays at ₹${rate} a night, no GST added`, () => {
      const quote = resolveBookingQuote([{ id: `dorm-${beds}`, name: `${beds}-Bed ${gender} Dorm`, base_price: rate, is_active: true }],
        [{ name: `Bed in ${beds}-Bed ${gender} Dormitory`, quantity: 2, kind: 'dorm', capacity: beds }], 3);
      expect(quote.subtotal).toBe(rate * 6);
      expect(quote.total).toBe(quote.subtotal);
      expect(quote).not.toHaveProperty('taxes');
      expect(quote.guests).toBe(2);
    });
  }
  it('rejects the discontinued 4-bed mixed dorm', () => {
    expect(() => resolveBookingQuote([{ id: 'closed', name: 'Bed in 4-Bed Mixed Dormitory', base_price: 399, is_active: true }],
      [{ name: 'Bed in 4-Bed Mixed Dormitory', quantity: 1, kind: 'dorm', capacity: 4 }], 1)).toThrow('not currently available');
  });
  it('uses the catalogue rate instead of a stale cached quote', () => {
    expect(resolveBookingQuote([{ id: 'eight', name: '8-Bed Mixed Dorm', base_price: 400, is_active: true }],
      [{ name: 'Bed in 8-Bed Mixed Dormitory', quantity: 1, kind: 'dorm', capacity: 8 }], 1).total).toBe(400);
  });
});
describe('published hostel times (owner, 3 Dec 2026: same as ZimmerStack)', () => {
  it('checks in at 12 PM', () => expect(HOSTEL_POLICIES.checkIn).toBe('12 PM'));
  it('checks out strictly at 11 AM', () => expect(HOSTEL_POLICIES.checkOut).toBe('11 AM'));
  it('main guest 18+, children in private rooms only (owner, 21 Dec 2026)', () => {
    expect(HOSTEL_POLICIES.mainGuestMinAge).toBe(18);
    expect(HOSTEL_POLICIES.childrenFreeUnder).toBe(5);
  });
  it('keeps quiet hours from 10 PM to 7 AM', () => expect(HOSTEL_POLICIES.quietHours).toBe('10 PM – 7 AM'));
});
describe('no old hostel times anywhere guests read them', () => {
  it('never says check-in 11 AM or check-out 10 AM', async () => {
    const { execSync } = await import('node:child_process');
    const hits = execSync("git grep -niE 'check-?in( is| from| at)* 11(:00)? ?AM|check-?out( is)?( strictly)?( at| by)? 10(:00)? ?AM|11 AM check-in|10 AM check-out|checkinTime: .11:00|checkoutTime: .10:00' -- src public/llms.txt public/llms-full.txt ':!src/admin' ':!src/routes/(admin)' || true", { encoding: 'utf8' }).trim();
    expect(hits).toBe('');
  });
});
