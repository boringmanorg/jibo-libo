import { execFileSync } from 'node:child_process';
import { expect, it } from 'vitest';
import { COVERS } from '@/data/v2Images';
import { getAllTours } from '@/data/travelData';
import { hasDriver } from '@/data/drivingHours';
import { SOUTH_PLANS } from '@/data/southRates';
import { SIGNATURE_PACKAGES } from '@/data/signaturePackages';

it('uses the owner’s 25 Dec 2026 prices for tours outside Meghalaya', () => {
  const price = (title: string) => getAllTours().find((t) => t.title.startsWith(title))?.price;
  expect(price('Bhutan Mindful')).toBe('₹97,699');
  expect(price('Nepal Himalayan')).toBe('₹43,599');
  expect(price('Kerala Winter')).toBe('₹13,500');
  expect(price('Tri-Nation')).toBe('₹1,83,899');
  const pkg = (slug: string) => SIGNATURE_PACKAGES.find((p) => p.slug === slug)?.pricePerPerson;
  expect(pkg('5n-6d-tawang-tour')).toBe(9900);
  // From the owner's rates in meghalayaRates.ts, given after the 15% rise.
  expect(pkg('6d-meghalaya-honeymoon-package')).toBe(17900);
  expect(pkg('7n-guwahati-shillong-kaziranga-tour')).toBe(16250);
  // Owner, 2 Jan 2027: one calculator for every tour (tests/tripPricing.test.ts).
  expect([price('Assam Wildlife'), price('Kohima WWII'), price('Nagaland Dzukou')]).toEqual(['₹13,300', '₹6,400', '₹8,150']);
});

it('shows the hostel cover for workation and never the gate and driveway photos', () => {
  expect(COVERS.workation).toBe(COVERS.home);
  let used = '';
  try { used = execFileSync('git', ['grep', '-lIE', 'property-images-[23][-.]|Property Images [23]\\b', '--', 'src/data/cdnImageMap.ts', 'src/data/optimizedImages.ts', 'src/data/properties.ts', 'src/components', 'src/pages', 'src/routes', 'public'], { encoding: 'utf8' }); } catch { /* no matches */ }
  expect(used).toBe('');
});

it('prices the southern tours from the owner’s rates and allows the Kerala honeymoon', () => {
  const tour = (start: string) => getAllTours().find((t) => t.title.startsWith(start))!;
  // Car at ₹4,500 a day, tolls, and dorm beds at ₹600 or two rooms at ₹2,600, for 4 guests.
  expect([tour('Madurai & Rameswaram').roomPrice, tour('Wayanad').roomPrice, tour('Ooty, Kodaikanal').roomPrice, tour('Classic Kerala').roomPrice]).toEqual(['₹6,075', '₹8,450', '₹19,600', '₹20,475']);
  expect(tour('Madurai & Rameswaram').price).toBe('₹4,675');
  expect(tour('Wayanad').price).toBe('₹6,350');
  // 15% more on the car fare: starts in Coimbatore, ends in Kochi.
  expect(tour('Ooty, Kodaikanal').price).toBe('₹14,700');
  expect(tour('Classic Kerala').price).toBe('₹16,975');
  const honeymoon = tour('Kerala Honeymoon');
  expect([honeymoon.price, honeymoon.suitePrice]).toEqual(['₹24,850', '₹32,850']);
  expect(honeymoon.faqs![0].a).toContain('₹49,700 to ₹65,700 per couple');
  expect(honeymoon.exclusions![0]).toContain('including on the houseboat');
  const south = getAllTours().filter((t) => ['Kerala', 'Tamil Nadu'].includes(t.location));
  expect(south.filter((t) => t.price === 'On request').map((t) => t.title)).toEqual([]);
  for (const id of Object.keys(SOUTH_PLANS)) {
    const t = getAllTours().find((x) => x.id === Number(id))!;
    expect(t.duration, t.title).toBe(`${SOUTH_PLANS[Number(id)].days} Days`);
    expect(JSON.stringify(t.faqs), t.title).not.toMatch(/on request: the cost/);
  }
  expect(hasDriver('Bumla Pass Bike Expedition')).toBe(false);
});
