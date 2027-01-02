import { answer } from '@/lib/helpline/brain/answer.server';
import { describe, expect, it } from 'vitest';
import { basicDrive, fromPrice, quote, roomPrice, TRIPS, type TripId } from '@/data/tripPricing';
import { PLANS, planPrice } from '@/data/meghalayaRates';
import { SOUTH_PLANS, southTrip } from '@/data/southRates';
import { getAllTours } from '@/data/travelData';
import { SIGNATURE_PACKAGES } from '@/data/signaturePackages';
import { faqsFor, planOf } from '@/data/tourFaqs';
import { tours } from '@/lib/helpline/brain/catalogue.server';

describe('tour price rules (owner, 2 Jan 2027)', () => {
  const five = TRIPS['5d'];
  it('sets the basic transport by party size', () => {
    expect([1, 2, 3, 4, 5, 6].map((g) => basicDrive(five, g))).toEqual(['bike', 'car', 'car', 'cab', 'cab', 'cab']);
  });
  it('works out 5 days in Meghalaya for each party size', () => {
    // 1: 5 x 1,300 + 4 x 550. 2: 5 x 1,800 + 8 x 550. 4: 5 x 4,000 + 16 x 550. 6: 5 x 6,000 + 24 x 550.
    expect([1, 2, 4, 6].map((g) => quote(five, g).total)).toEqual([8700, 13400, 28800, 43200]);
  });
  it('agrees with the older 4-guest calculation on every Meghalaya plan', () => {
    for (const id of Object.keys(PLANS) as (keyof typeof PLANS)[]) {
      expect([quote(TRIPS[id], 4, 'room').perPerson, quote(TRIPS[id], 4).perPerson], id).toEqual([planPrice(id).room, planPrice(id).dorm]);
    }
  });
  it('adds 15% outside Meghalaya to transport with a driver only', () => {
    const t = TRIPS['tawang-6d'];
    expect(quote(t, 4).total).toBe(6 * 4600 + 5 * 4 * 600);
    expect(quote(t, 4, 'room').total).toBe(6 * 4600 + 5 * 2 * 2400);
    expect(quote(t, 6).total).toBe(6 * 6900 + 5 * 6 * 600);
    expect(quote(t, 2).total).toBe(6 * 1800 + 5 * 2 * 600);
  });
  it('keeps longer Arunachal trips dearer than shorter ones, and the two 6-day Tawang pages the same', () => {
    const p = (id: TripId) => quote(TRIPS[id], 4).perPerson;
    expect(p('tawang-6d')).toBeLessThan(p('arunachal-7d'));
    expect(p('arunachal-7d')).toBeLessThan(p('tawang-8d'));
    expect(getAllTours().find((t) => t.id === 29)!.price).toBe(`₹${SIGNATURE_PACKAGES.find((s) => s.slug === '5n-6d-tawang-tour')!.pricePerPerson.toLocaleString('en-IN')}`);
  });
  it('uses the southern cab rate and the houseboat', () => {
    expect(quote(southTrip(SOUTH_PLANS[76]), 4, 'room').perPerson).toBe(20475);
  });
  it('gives every tour a plan, except couple trips, Wari Chora and the three trips without owner rates', () => {
    expect(getAllTours().filter((t) => !planOf(t) && !t.suitePrice).map((t) => t.id).sort()).toEqual([204, 304, 305, 500].sort());
  });
  it('matches each plan to the length and price of its tour, and answers for 1 to 6 guests', () => {
    for (const t of tours()) {
      const plan = planOf(t);
      if (!plan) continue;
      const n = Object.values(plan.nights).reduce((a, b) => a + (b ?? 0), 0);
      expect(n, t.title).toBe(t.days - 1);
      expect(t.amount, t.title).toBe(quote(plan, plan.basis).perPerson);
      const text = JSON.stringify(faqsFor(t));
      expect(text, t.title).toContain('contact us directly for a quote');
      if (!plan.bikeTrip) expect(text, t.title).toContain('Can I drive myself instead of taking the private cab?');
    }
    expect([fromPrice('solo-5d'), roomPrice('solo-5d')]).toEqual(['₹11,100', '₹15,200']);
  });

  it('the AI helpline gives a bike tour price, not permits or rental rates', () => {
    for (const q of ['bumla pass bike expedition price', 'arunachal bike expedition price']) expect(JSON.stringify(answer([q]))).toContain('₹14,600 per person');
  });
});
