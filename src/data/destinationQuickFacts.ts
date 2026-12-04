/**
 * "In short" + Quick facts for the ranking destination guides (SEO brief Task 3).
 *
 * Unknown facts are OMITTED, never guessed and never rendered as a raw
 * template token. The earlier version substituted placeholder codes so the owner
 * could find and fill them, but those codes shipped to production and showed
 * on ~19 public destination pages (entry fees, timings, parking, trek
 * difficulty and distances all rendered as their raw template codes).
 *
 * Omitting is deliberate over printing "Not confirmed" on every row: the same
 * filler repeated down six rows across nineteen pages is duplicate thin
 * content, and it tells a reader nothing a missing row doesn't. A short table
 * of facts we can actually stand behind is worth more than a long table of
 * admissions.
 *
 * To publish a fact, add it to KNOWN below. Entry fees and timings change
 * seasonally and are set by local bodies, so only add a value that has been
 * checked against the site itself.
 */
import type { MeghalayaDestination } from './meghalayaDestinations';

export const DESTINATION_GUIDE_UPDATED = '2026-12-05';

type Facts = { km?: string; time?: string; entryFee?: string; timings?: string; difficulty?: string; parking?: string; visit?: string; permit?: string };

/** Only values already stated in the guide copy. Anything absent is left out of the table. */
const KNOWN: Record<string, Facts> = {
  'elephant-falls': { km: '12 km', time: 'about 30 minutes by road', timings: 'Opens around 8 AM', entryFee: 'Small entry ticket and parking fee at the gate', visit: '15–20 minutes down the steps, the same back up' },
  'krang-suri-falls': { difficulty: 'Easy to moderate steps to the pool' },
  // From the guides' own copy (SEO plan, 5 Dec 2026). Distances are from Shillong city.
  'dawki-umngot-river': { km: '95 km', time: 'about 3 hours by road' },
  'dawki-suspension-bridge': { km: '95 km', time: 'about 3 hours by road (in Dawki town)', visit: 'About 30 minutes' },
  'shnongpdeng': { time: 'about 3 hours by road (near Dawki)' },
  'nongjrong-sunrise-viewpoint': { time: 'about 2 hours by road; leave Shillong before dawn' },
  'eco-park-sohra': { time: 'about 2 hours by road (in Cherrapunji town)' },
  'seven-sisters-falls': { time: 'about 2 hours by road; seen from Eco Park Sohra or Mawsmai' },
  'rainbow-falls': { difficulty: 'Demanding: from Tyrna, 1–2 hours beyond the Double Decker Root Bridge' },
  'spread-eagle-falls': { visit: 'About 30 minutes' },
  'shillong-peak': { km: '10 km from the city centre' },
  'ranikor': { time: 'about 4 hours by road' },
  'nongkhnum-island': { time: 'about 4 hours by road' },
  'krem-liat-prah': { difficulty: 'Only for experienced cavers, with expert guides and caving gear' },
  'siju-cave': { difficulty: 'Go with an experienced guide and good lights; not every section is open' },
  'balpakram-national-park': { permit: 'Permits needed; arrange in advance. Nearest town: Baghmara, about 50 km' },
  'tura-peak': { difficulty: 'Short, moderate trek near Tura town' },
};

/** Safety and access notes cross-checked with Meghalaya Tourism and traveller reports (Nov 2026). */
const ADVISORY: Record<string, string> = {
  'shillong-peak': 'Inside an Air Force area: carry government photo ID. Foreign nationals may be refused entry; check before going.',
  'mawphlang-sacred-forest': 'Entry is with a local village guide. Do not take anything from the forest, not even a leaf or stone.',
  'double-decker-living-root-bridge': 'About 3,500 steps each way from Tyrna. Start early, or stay overnight in a Nongriat homestay instead of a rushed day trip.',
  'dawki-umngot-river': 'Water is usually clear only in the dry months (about November–March). In monsoon it turns murky and boating may stop.',
  'krang-suri-falls': 'Life jackets are required to swim in the pool. Avoid swimming after heavy rain.',
  'wei-sawdong-falls': 'Steep, slippery trail with makeshift ladders. Wear grippy shoes and skip it during heavy rain.',
};

export const QUICK_FACT_SLUGS = new Set([
  // Top attraction pages by Google impressions (Search Console, Nov 2026).
  'eco-park-sohra', 'ranikor', 'krem-liat-prah', 'dawki-suspension-bridge', 'siju-cave', 'rainbow-falls', 'tura-peak', 'shillong-peak',
  'elephant-falls', 'mawsmai-cave', 'double-decker-living-root-bridge', 'krang-suri-falls', 'phe-phe-falls',
  'kynrem-falls', 'shnongpdeng', 'umiam-lake', 'dawki-umngot-river', 'nohkalikai-falls', 'spread-eagle-falls',
  'bishop-falls', 'balpakram-national-park', 'nongkhnum-island', 'wah-rilang-viewpoint', 'sweet-falls',
  'laitlum-canyons', 'nongjrong-sunrise-viewpoint', 'seven-sisters-falls', 'nartiang-monoliths',
]);

const firstClause = (s: string) => s.split(/(?<=[.;])\s/)[0].replace(/[.;]$/, '');

export function quickFactsFor(d: MeghalayaDestination) {
  if (!QUICK_FACT_SLUGS.has(d.slug) && !ADVISORY[d.slug]) return null;
  const k = KNOWN[d.slug] ?? {};
  const season = firstClause(d.bestTimeToVisit);
  const base = d.shortDescription.replace(/\s*—\s*/g, ', ').replace(/\.$/, '');

  // The distance clause only appears when both halves are known, so the
  // sentence never reads "It is from Shillong ()".
  const distance = k.km && k.time ? `${k.km} (${k.time})` : (k.km ?? k.time);
  const inShort = distance
    ? `${base}. From Shillong: ${distance}. Best time: ${season}. Stay at XTSY Travellers Hostel in New Shillong Township as your base.`
    : `${base}. Best time to visit: ${season}. Stay at XTSY Travellers Hostel in New Shillong Township as your base.`;

  const rows: [string, string][] = [['Location', `${d.name}, ${d.region}, Meghalaya`]];
  if (distance) rows.push(['From Shillong', distance]);
  // "checked <date>" is only meaningful next to a fee we actually have.
  if (k.entryFee) rows.push(['Entry', k.entryFee]);
  if (k.timings) rows.push(['Timings', k.timings]);
  rows.push(['Best season', season]);
  if (k.difficulty) rows.push(['Trek difficulty', k.difficulty]);
  if (k.parking) rows.push(['Parking', k.parking]);
  if (k.visit) rows.push(['Time to allow', k.visit]);
  if (k.permit) rows.push(['Permits', k.permit]);
  if (ADVISORY[d.slug]) rows.push(['Before you go', ADVISORY[d.slug]]);

  return { inShort, rows };
}
