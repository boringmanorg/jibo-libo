import { describe, expect, it } from 'vitest';
import { remember } from '@/lib/helpline/brain/memory.server';
import { buildTopics } from '@/pages/v2/faqData';
import { WORKATION_PLANS } from '@/data/workationPlans';
import { publicRate } from '@/data/publicRates';
import { PANORAMA_DECORATION, PANORAMA_STAY_ONLY } from '@/data/panoramaPricing';

/** Every question and answer on the public pages must agree with the owner's current facts (1 Jan 2027). */
describe('FAQ answers sitewide', () => {
  const faqs = remember().passages.filter((p) => p.faq);
  const all = faqs.map((p) => `${p.path} | ${p.heading} | ${p.text}`);
  const main = new Map(buildTopics().flatMap((t) => t.q));

  it('reads the whole site', () => expect(faqs.length).toBeGreaterThan(1400));

  it.each([
    ['the old suite name', /XTSY 270/i],
    ['a wrong decoration total', /8,949/],
    ['a stay only in New Shillong', /own (property|stay) is (only )?in New Shillong|no other stays|no stays outside/i],
    ['stargazing as a feature', /stargazing (ceiling|from)|outdoor tub/i],
    ['the retired enquiry form', /xtsy\.one\/book/i],
    ['a 4-bed mixed dorm', /4, 6 and 8-bed mixed/i],
    ['lockers in every dorm', /every bed has a locker/i],
    ['24/7 staff', /24\/7 (staff|by our)|staffed 24\/7/i],
    ['joinable group tours', /we offer both/i],
    ['stay partners in Guwahati', /trusted travel partners/i],
    ['Khasi dishes at TAB Bistro', /TAB Bistro serves authentic Khasi|including authentic Khasi/i],
    ['a guest kitchen', /(communal|common|shared|guest) kitchen|kitchen access|self-cooking|cook your own/i],
    ['shared washroom blocks', /shared washroom|separate washroom blocks|ask the XTSY desk about the bathroom/i],
    ['long-stay discounts or old weekly prices', /2,999\b(?!9)|(weekly|monthly) discounts? (for|available)|15% discount on daily/i],
  ])('never mentions %s', (_, wrong) => expect(all.filter((t) => wrong.test(t))).toEqual([]));

  it('works out the suite with decoration from the current prices', () => {
    expect(main.get('How much is it?')).toContain(`₹${(PANORAMA_STAY_ONLY + PANORAMA_DECORATION).toLocaleString('en-IN')}`);
  });
  it('gives 5% off weekly and monthly stays, except the 8-bed dorm, without meals', () => {
    const a = main.get('What are the weekly and monthly rates?')!;
    const inr = (n: number) => `₹${Math.round(n).toLocaleString('en-IN')}`;
    for (const nights of [7, 30]) {
      expect(a).toContain(`8-bed mixed dorm bed ${inr(publicRate('8-bed-mixed-dorm') * nights)}`);
      expect(a).toContain(`King Room ${inr(publicRate('king-double-room') * nights * 0.95)}`);
      expect(a).toContain(`Experience by XTSY ${inr(publicRate('xtsy-270') * nights * 0.95)}`);
    }
    expect(a).toContain('without meals');
  });
  it('keeps the workation plan prices', () => expect(WORKATION_PLANS.map((p) => p.total)).toEqual([5400, 22999, 64999]));
  it('names all three places to stay', () => {
    const a = main.get('Does XTSY have properties in other places?')!;
    for (const name of ['XTSY Travellers Hostel', 'House of XTSY, Sohra', 'Shnonpedeng Riverside Camping']) expect(a).toContain(name);
  });
});
