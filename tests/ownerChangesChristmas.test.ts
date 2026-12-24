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
  expect(price('Kerala Winter')).toBe('₹28,999');
  expect(price('Tri-Nation')).toBe('₹1,83,899');
  const pkg = (slug: string) => SIGNATURE_PACKAGES.find((p) => p.slug === slug)?.pricePerPerson;
  expect(pkg('5n-6d-tawang-tour')).toBe(24600);
  // From the owner's rates in meghalayaRates.ts, given after the 15% rise.
  expect(pkg('6d-meghalaya-honeymoon-package')).toBe(17900);
  expect(pkg('7n-guwahati-shillong-kaziranga-tour')).toBe(23100);
  // Latest rule, 25 Dec 2026: tours that stay inside one other state are not raised.
  expect([price('Assam Wildlife'), price('Kohima WWII'), price('Kodaikanal Winter')]).toEqual(['₹28,999', '₹19,999', '₹20,999']);
});

it('shows the hostel cover for workation and never the gate and driveway photos', () => {
  expect(COVERS.workation).toBe(COVERS.home);
  let used = '';
  try { used = execFileSync('git', ['grep', '-lIE', 'property-images-[23][-.]|Property Images [23]\\b', '--', 'src/data/cdnImageMap.ts', 'src/data/optimizedImages.ts', 'src/data/properties.ts', 'src/components', 'src/pages', 'src/routes', 'public'], { encoding: 'utf8' }); } catch { /* no matches */ }
  expect(used).toBe('');
});

it('prices the southern tours from the owner’s rates and allows the Kerala honeymoon', () => {
  const tour = (start: string) => getAllTours().find((t) => t.title.startsWith(start))!;
  expect(tour('Madurai & Rameswaram').price).toBe('₹5,975');
  expect(tour('Wayanad').price).toBe('₹8,400');
  expect(tour('Munnar, Vagamon').price).toBe('₹10,825');
  expect(tour('Arupadai').price).toBe('₹13,250');
  expect(tour('Ooty, Kodaikanal').price).toBe('₹20,800');
  const honeymoon = tour('Kerala Honeymoon');
  expect([honeymoon.price, honeymoon.suitePrice]).toEqual(['₹24,700', '₹32,700']);
  expect(honeymoon.faqs![0].a).toContain('₹49,400 to ₹65,400 per couple');
  for (const id of Object.keys(SOUTH_PLANS)) {
    const t = getAllTours().find((x) => x.id === Number(id))!;
    expect(t.duration, t.title).toBe(`${SOUTH_PLANS[Number(id)].days} Days`);
    expect(JSON.stringify(t.faqs), t.title).not.toMatch(/on request: the cost/);
  }
  expect(hasDriver('Bumla Pass Bike Expedition')).toBe(false);
});
