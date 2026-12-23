import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { MIN_GUESTS, PLANS, RATES, planPrice, priceLine } from '@/data/meghalayaRates';
import { getPackageItinerary, SIGNATURE_PACKAGES, signaturePackageToTourPackage } from '@/data/signaturePackages';
import { ALL_SEO_PAGES } from '@/data/seoPages';
import { PAGE_FAQS } from '@/data/pageFaqs';

describe('Meghalaya package prices (owner rates, 24 Dec 2026)', () => {
  it('keeps the owner-set rates', () => {
    expect(RATES).toEqual({ cabPerDay: 4000, shillongRoom: 2600, shillongBed: 550, sohraRoom: 2600, campTent: 1400 });
    expect(MIN_GUESTS).toBe(4);
  });

  it('gives the worked-out price for each plan', () => {
    expect(Object.fromEntries((Object.keys(PLANS) as (keyof typeof PLANS)[]).map((k) => [k, [planPrice(k).room, planPrice(k).dorm]]))).toEqual({
      '2d': [3300, 2550], '3d': [5600, 4100], '3d-dawki': [5000, 4250], '5d': [10200, 7200],
      '6d-shillong': [12500, 8750], '6d-circuit': [11900, 9650], '7d': [14200, 11950],
    });
  });

  it('prices each package on the nights its itinerary really has', () => {
    const priced = SIGNATURE_PACKAGES.filter((p) => p.dormPricePerPerson);
    expect(priced.length).toBeGreaterThanOrEqual(4);
    for (const p of priced) {
      const nights = (getPackageItinerary(p.slug) ?? []).map((d) => d.overnight ?? '');
      const n = { shillong: nights.filter((x) => /shillong/i.test(x)).length, sohra: nights.filter((x) => /cherrapunj/i.test(x)).length, camp: nights.filter((x) => /shnongpdeng/i.test(x)).length };
      expect(n.shillong + n.sohra + n.camp, p.slug).toBe(p.nights);
      const shared = p.days * 4000 + n.sohra * 5200 + n.camp * 2800;
      expect(p.pricePerPerson, p.slug).toBe((shared + n.shillong * 5200) / 4);
      expect(p.dormPricePerPerson, p.slug).toBe((shared + n.shillong * 2200) / 4);
      expect(JSON.stringify(signaturePackageToTourPackage(p)), p.slug).not.toMatch(/daily breakfast/i);
    }
  });

  it('leaves no old Meghalaya package price behind', () => {
    const text = JSON.stringify(ALL_SEO_PAGES) + JSON.stringify(PAGE_FAQS) + ['MeghalayaTourPackages', 'ShillongTourPackage'].map((f) => readFileSync(`src/pages/destinations/${f}.tsx`, 'utf8')).join('');
    expect(text).not.toMatch(/₹(7,999|13,999|22,999|15,500|17,999|12,999|8,999|3,999|4,999)\b/);
    expect(text).toContain(priceLine('5d'));
  });

  it('gives no group discount on 4-guest packages in the booking form', () => {
    const form = readFileSync('src/components/TourBookingModal.tsx', 'utf8');
    expect(form).toContain("const MIN_FOUR = { label: '4 guests', discount: 0, min: 4, max: 4 }");
  });
});
