import { execFileSync } from 'node:child_process';
import { expect, it } from 'vitest';
import { COVERS } from '@/data/v2Images';
import { getAllTours } from '@/data/travelData';
import { SIGNATURE_PACKAGES } from '@/data/signaturePackages';

it('uses the owner’s 25 Dec 2026 prices for tours outside Meghalaya', () => {
  const price = (title: string) => getAllTours().find((t) => t.title.startsWith(title))?.price;
  expect(price('Bhutan Mindful')).toBe('₹97,699');
  expect(price('Nepal Himalayan')).toBe('₹43,599');
  expect(price('Kerala Winter')).toBe('₹33,299');
  expect(price('Tri-Nation')).toBe('₹1,83,899');
  const pkg = (slug: string) => SIGNATURE_PACKAGES.find((p) => p.slug === slug)?.pricePerPerson;
  expect(pkg('5n-6d-tawang-tour')).toBe(24600);
  // From the owner's rates in meghalayaRates.ts, given after the 15% rise.
  expect(pkg('6d-meghalaya-honeymoon-package')).toBe(17900);
  expect(pkg('7n-guwahati-shillong-kaziranga-tour')).toBe(20475);
});

it('shows the hostel cover for workation and never the gate and driveway photos', () => {
  expect(COVERS.workation).toBe(COVERS.home);
  let used = '';
  try { used = execFileSync('git', ['grep', '-lIE', 'property-images-[23][-.]|Property Images [23]\\b', '--', 'src/data/cdnImageMap.ts', 'src/data/optimizedImages.ts', 'src/data/properties.ts', 'src/components', 'src/pages', 'src/routes', 'public'], { encoding: 'utf8' }); } catch { /* no matches */ }
  expect(used).toBe('');
});
