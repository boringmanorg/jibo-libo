import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { COUPLE_PLANS, couplePrice, MIN_GUESTS, PLANS, RATES, planPrice, priceLine } from '@/data/meghalayaRates';
import { getPackageItinerary, SIGNATURE_PACKAGES, signaturePackageToTourPackage } from '@/data/signaturePackages';
import { ALL_SEO_PAGES } from '@/data/seoPages';
import { getAllTours } from '@/data/travelData';
import { tourItineraries } from '@/data/tourItineraries';
import { PAGE_FAQS } from '@/data/pageFaqs';

describe('Meghalaya package prices (owner rates, 24 Dec 2026)', () => {
  it('keeps the owner-set rates', () => {
    expect(RATES).toEqual({ cabPerDay: 4000, shillongRoom: 2600, shillongBed: 550, sohraRoom: 2600, jowaiRoom: 2600, jowaiRoomWithBreakfast: 2900, campTent: 1400, nongriatPerPerson: 1400, rootBridgeGuideOneWay: 800, guwahatiRoom: 2600, guwahatiRoomWithBreakfast: 2900, guwahatiBed: 500, kazirangaRoom: 3600, kazirangaTransferDay: 5500, kazirangaSafari: 2500, suite: 5400, suiteWithBreakfast: 6000 });
    expect(MIN_GUESTS).toBe(4);
  });

  it('gives the worked-out price for each plan', () => {
    expect(Object.fromEntries((Object.keys(PLANS) as (keyof typeof PLANS)[]).map((k) => [k, [planPrice(k).room, planPrice(k).dorm]]))).toEqual({
      '2d': [3300, 2550], '3d': [5600, 4100], '3d-dawki': [5000, 4250], '5d': [10200, 7200],
      '6d-shillong': [12500, 8750], '6d-circuit': [11900, 9650], '7d': [14200, 11950],
      'krang-suri': [3300, 3300], 'phe-phe': [5600, 4850], waterfalls: [5600, 5600], khaddum: [9175, 7675],
      'double-decker': [10700, 9200], biodiversity: [16800, 13700], kaziranga: [20100, 16250], ecological: [17600, 15350],
    });
  });

  it('prices each package on the nights its itinerary really has', () => {
    const priced = SIGNATURE_PACKAGES.filter((p) => p.roomPricePerPerson && p.region === 'Meghalaya');
    expect(priced.length).toBeGreaterThanOrEqual(4);
    for (const p of priced) {
      const nights = (getPackageItinerary(p.slug) ?? []).map((d) => d.overnight ?? '');
      const n = { shillong: nights.filter((x) => /shillong/i.test(x)).length, sohra: nights.filter((x) => /cherrapunj/i.test(x)).length, camp: nights.filter((x) => /shnongpdeng/i.test(x)).length };
      expect(n.shillong + n.sohra + n.camp, p.slug).toBe(p.nights);
      const shared = p.days * 4000 + n.sohra * 5200 + n.camp * 2800;
      expect(p.roomPricePerPerson, p.slug).toBe((shared + n.shillong * 5200) / 4);
      expect(p.pricePerPerson, p.slug).toBe((shared + n.shillong * 2200) / 4);
      expect(JSON.stringify(signaturePackageToTourPackage(p)), p.slug).not.toMatch(/daily breakfast/i);
    }
  });

  it('leaves no old Meghalaya package price behind', () => {
    const text = JSON.stringify(ALL_SEO_PAGES) + JSON.stringify(PAGE_FAQS) + ['MeghalayaTourPackages', 'ShillongTourPackage'].map((f) => readFileSync(`src/pages/destinations/${f}.tsx`, 'utf8')).join('');
    expect(text).not.toMatch(/₹(7,999|13,999|22,999|15,500|17,999|12,999|8,999|3,999|4,999)\b/);
    expect(text).toContain(priceLine('5d'));
  });

  it('prices planned trips in the booking form from the calculator, with no group discount', () => {
    const form = readFileSync('src/components/TourBookingModal.tsx', 'utf8');
    expect(form).toContain('const planQuote = plan && quote(plan, guests, planStay, driveChosen);');
    expect(form).toContain('planQuote ? planQuote.total');
  });

  it('runs the waterfall tours from Shillong, without Guwahati or Dawki, staying only in Shillong or Jowai', () => {
    for (const id of [6, 7, 8]) {
      const plan = JSON.stringify(tourItineraries[id]);
      expect(plan, String(id)).not.toMatch(/Guwahati|Dawki|Homestay/);
      for (const d of tourItineraries[id]) if (d.overnight) expect(['Shillong', 'Jowai']).toContain(d.overnight);
    }
  });

  it('includes the Khaddum guide, safari, entry and life jacket, and quotes Wari Chora on request', () => {
    const tours = getAllTours();
    const khaddum = tours.find((t) => t.title.startsWith('Khaddum'))!;
    expect(khaddum.price).toBe('₹7,675');
    expect(khaddum.roomPrice).toBe('₹9,175');
    expect(khaddum.exclusions!.join(' ')).toContain('₹375 more per person');
    expect(tours.find((t) => t.title.startsWith('Wari Chora'))!.price).not.toMatch(/\d/);
  });

  it('prices couple trips for two guests: private rooms, or Experience by XTSY on the Shillong nights', () => {
    const table = Object.fromEntries((Object.keys(COUPLE_PLANS) as (keyof typeof COUPLE_PLANS)[]).map((k) => [k, Object.values(couplePrice(k))]));
    expect(table).toEqual({
      '5d': [30400, 41600, 44000], '6d-escape': [35800, 41400, 42600],
      '6d-honeymoon': [35800, 44200, 46000], '7d': [42400, 48000, 49200],
    });
    const nights = (list: { overnight?: string }[]) => ({
      shillong: list.filter((d) => /^Shillong/.test(d.overnight ?? '')).length,
      sohra: list.filter((d) => /cherrapunj/i.test(d.overnight ?? '')).length,
      camp: list.filter((d) => /shnon/i.test(d.overnight ?? '')).length,
      guwahati: list.filter((d) => /guwahati/i.test(d.overnight ?? '')).length,
    });
    expect(nights(tourItineraries[601])).toEqual({ shillong: 2, sohra: 1, camp: 1, guwahati: 1 });
    expect(nights(tourItineraries[603])).toEqual({ shillong: 2, sohra: 2, camp: 1, guwahati: 1 });
    for (const t of getAllTours().filter((x) => /Couples only/.test(x.groupSize ?? ''))) {
      expect(t.suitePrice, t.title).toMatch(/^₹/);
      expect(t.roomPrice, t.title).toBeUndefined();
    }
  });

  it('leaves no old couple price on the couple pages', () => {
    const text = JSON.stringify(ALL_SEO_PAGES) + JSON.stringify(PAGE_FAQS) + ['MeghalayaTourPackages', 'MeghalayaCoupleTourPackage'].map((f) => readFileSync(`src/pages/destinations/${f}.tsx`, 'utf8')).join('');
    expect(text).not.toMatch(/₹(18,999|26,000)\b/);
  });

  it('prices the overnight Dawki camping trip and tents from the owner rates', () => {
    const dawki = JSON.stringify(ALL_SEO_PAGES.find((p) => p.slug === 'dawki-tour-package'));
    expect(dawki).toContain(`₹${((2 * RATES.cabPerDay + 2 * RATES.campTent) / MIN_GUESTS).toLocaleString('en-IN')} per person for 4 guests`);
    expect(dawki).not.toMatch(/bed space|₹(699|700|1,999)\b/i);
  });

  it('prices the Kaziranga tour on the nights and safaris in its plan', () => {
    const plan = getPackageItinerary('7n-guwahati-shillong-kaziranga-tour')!;
    const count = (re: RegExp) => plan.filter((d) => re.test(d.overnight ?? '')).length;
    expect([plan.length, count(/^Guwahati/), count(/^Shillong/), count(/^Kaziranga/)]).toEqual([8, 2, 3, 2]);
    expect(JSON.stringify(plan).match(/safari[^"]*\(included\)/g)).toHaveLength(2);
  });
});
