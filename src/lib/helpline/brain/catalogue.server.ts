/** The things XTSY sells, read from the site's data modules in one shape the helpline can filter and compare. */
import { getAllTours, type TourPackage } from '@/data/travelData';
import { SIGNATURE_PACKAGES, signaturePackageToTourPackage } from '@/data/signaturePackages';
import { publicRate } from '@/data/publicRates';
import { menuSections, type Diet } from '@/data/tabBistroMenu';
import { normalise, words } from './language';

export const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`;

export type Tour = TourPackage & { path: string; days: number; amount?: number; forTwo: boolean; haystack: { title: Set<string>; places: Set<string>; all: Set<string> } };
let tourList: Tour[] | undefined;
const slugOf = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
const daysOf = (duration: string) => Number(/(\d+)(?:-\d+)?\s*days?/i.exec(duration)?.[1] ?? 0);

export function tours(): Tour[] {
  if (tourList) return tourList;
  const set = (text: string) => new Set(words(normalise(text)));
  const make = (t: TourPackage, path: string): Tour => ({
    ...t, path, days: daysOf(t.duration), amount: /\d/.test(t.price) ? Number(t.price.replace(/[^\d]/g, '')) : undefined, forTwo: Boolean(t.suitePrice) || /couple/i.test(t.groupSize ?? ''),
    haystack: {
      title: set(`${t.title} ${t.location}`),
      places: set(`${t.highlights.join(' ')} ${(t.itinerary ?? []).map((d) => `${d.title} ${d.overnight ?? ''}`).join(' ')}`),
      all: set(`${t.description} ${t.category} ${(t.itinerary ?? []).flatMap((d) => d.activities).join(' ')}`),
    },
  });
  tourList = [
    ...SIGNATURE_PACKAGES.map((p) => make({ ...signaturePackageToTourPackage(p), pickupDrop: p.pickupDrop }, `/tours/${p.slug}`)),
    ...getAllTours().map((t) => make(t, `/tours/${slugOf(t.title)}`)),
  ];
  return tourList;
}

export type Room = { id: string; name: string; beds: boolean; guests: number; about: string; match: RegExp };
export const ROOMS: Room[] = [
  { id: '8-bed-mixed-dorm', name: '8 Bed Mixed Dorm', beds: true, guests: 1, about: 'curtain, locker, reading light and charging point', match: /\b8 ?-?bed/ },
  { id: '6-bed-standard-dorm', name: '6 Bed Standard Dorm', beds: true, guests: 1, about: 'mixed, without lockers', match: /standard dorm|without locker/ },
  { id: '6-bed-mixed-dorm', name: '6 Bed Mixed Dorm', beds: true, guests: 1, about: 'curtain, locker, reading light and charging point', match: /\b6 ?-?bed|mixed dorm/ },
  { id: '4-bed-female-only-dorm', name: '4 Bed Female Dorm', beds: true, guests: 1, about: 'women only, female staff on call', match: /\b4 ?-?bed|women/ },
  { id: 'king-double-room', name: 'King Room with Mountain View', beds: false, guests: 2, about: 'up to 2 guests', match: /\bking|double room|deluxe room/ },
  { id: 'triple-room', name: 'Triple Room with Mountain View', beds: false, guests: 3, about: 'up to 3 guests', match: /triple|family room|3 bed/ },
  { id: 'xtsy-270', name: 'Experience by XTSY', beds: false, guests: 2, about: 'glass suite for one couple, stay only', match: /\bsuite\b/ },
];
export const roomRate = (r: Room) => publicRate(r.id);

export type Dish = { name: string; price: string; diet: Diet; category: string; section: string; key: Set<string> };
let dishList: Dish[] | undefined;
export function dishes(): Dish[] {
  dishList ??= menuSections.flatMap((s) => s.categories.flatMap((c) => c.items.map((i) => ({ name: i.name, price: i.price, diet: i.diet, category: c.title, section: s.label, key: new Set(words(normalise(`${i.name} ${c.title}`))) }))));
  return dishList;
}
