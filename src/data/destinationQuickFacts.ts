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

export const DESTINATION_GUIDE_UPDATED = '2026-12-26';

type Facts = { km?: string; time?: string; fromXtsy?: string; height?: string; entryFee?: string; timings?: string; difficulty?: string; parking?: string; visit?: string; permit?: string; viewFrom?: string; sunrise?: string; village?: string; district?: string };

/**
 * Sunrise at Nongjrong (25.35° N, 91.98° E) on the 15th of each month, in IST, worked out with the
 * NOAA solar equations (upper limb, standard refraction). First light is about 24 minutes earlier.
 */
export const NONGJRONG_SUNRISE: [string, string][] = [
  ['January', '6:09 AM'], ['February', '5:58 AM'], ['March', '5:33 AM'], ['April', '5:00 AM'], ['May', '4:37 AM'], ['June', '4:31 AM'],
  ['July', '4:40 AM'], ['August', '4:55 AM'], ['September', '5:07 AM'], ['October', '5:20 AM'], ['November', '5:39 AM'], ['December', '6:00 AM'],
];
const NONGJRONG_SUNRISE_SHORT = 'Mid-month, IST: Nov 5:39 AM, Dec 6:00 AM, Jan 6:09 AM, Feb 5:58 AM, Mar 5:33 AM; first light about 25 minutes earlier';

/** Only values already stated in the guide copy. Anything absent is left out of the table. */
const KNOWN: Record<string, Facts> = {
  // Answer blocks (Search Console queries, 10 Dec 2026). Fees and timings are as reported by recent
  // travel guides and differ between sources, so they are given as ranges with "check at the gate".
  // "From XTSY" is the road distance from XTSY Travellers Hostel (OSRM), with drive time rounded up for hill roads.
  'elephant-falls': { km: '12 km from the city centre', time: 'about 30–40 minutes by road', fromXtsy: '23 km, about 45 minutes', timings: 'Daytime, roughly 8–9 AM to 5–6 PM (times differ between sources; check at the gate)', entryFee: 'About ₹20–30 per person, plus a small camera charge (check at the gate)', visit: '15–20 minutes down the steps to the three tiers, the same back up' },
  'nohkalikai-falls': { height: '340 m (1,115 ft), the tallest plunge waterfall in India', km: '53–55 km', time: 'about 1.5–2 hours by road', fromXtsy: '65 km, about 2 hours', entryFee: 'Small ticket, reported at ₹20–50, plus a camera charge (check at the gate)', timings: 'Roughly 8–9 AM to 5 PM', visit: '45 minutes to 1 hour; the viewpoint is a short walk from the car park', viewFrom: 'The viewing gallery above the gorge, about 5–7 km from Sohra town. There is no official path down to the pool: do not go down without a local guide.' },
  'kynrem-falls': { height: '305 m (1,001 ft), in three tiers', km: '54 km (to Thangkharang Park)', time: 'about 2 hours by road', fromXtsy: '81 km, about 2.5 hours', entryFee: 'Free to view from the road; a small ticket for Thangkharang Park', timings: 'About 8 AM to 5 PM (Thangkharang Park)', viewFrom: 'Thangkharang Park on the cliff opposite, or the roadside point facing the falls' },
  'spread-eagle-falls': { height: 'About 30 m (100 ft), in two tiers', km: 'about 10 km from the city centre', time: 'about 15–20 minutes by road', fromXtsy: '16 km, about 35 minutes', visit: 'About 30 minutes' },
  'bishop-falls': { height: 'Bishop Falls about 135 m (443 ft), in three tiers; Beadon Falls beside it', km: 'about 5 km from the Shillong bus stand', time: 'about 15 minutes by road', fromXtsy: '10 km, about 25 minutes', entryFee: 'No ticket reported for the viewpoint', viewFrom: 'The Beadon–Bishop viewpoint at Mawprem near Mawlai, across the ravine. There is no road or path to the falls themselves.', visit: 'About 30 minutes' },
  'krem-liat-prah': { height: 'About 34 km of mapped passages, the longest natural cave in South Asia', difficulty: 'Only for experienced cavers, with expert guides and caving gear', viewFrom: 'Shnongrim Ridge, East Jaintia Hills. There is no visitor path or lighting inside.' },
  'krang-suri-falls': { difficulty: 'Easy to moderate steps to the pool' },
  // From the guides' own copy (SEO plan, 5 Dec 2026). Distances are from Shillong city.
  'dawki-umngot-river': { km: '80–95 km, depending on the route', time: 'about 3 hours by road' },
  'dawki-suspension-bridge': { km: '80–95 km, depending on the route', time: 'about 3 hours by road (in Dawki town)', visit: 'About 30 minutes' },
  'shnongpdeng': { time: 'about 3 hours by road (near Dawki)' },
  'nongjrong-sunrise-viewpoint': { km: 'about 60 km', time: 'about 2 hours by road; leave Shillong before dawn', sunrise: NONGJRONG_SUNRISE_SHORT, entryFee: 'No entry ticket reported; carry small cash, as a vehicle fee may be charged', visit: '1–2 hours around sunrise; a short uphill walk from the parking area' },
  'eco-park-sohra': { time: 'about 2 hours by road; the park is about 3 km from Sohra bus stand', timings: 'About 8 AM to 5 PM', entryFee: 'Reported at ₹10–20 per person, with parking extra (check at the gate)', visit: '30 minutes to 1 hour' },
  'seven-sisters-falls': { time: 'about 2 hours by road; seen from Eco Park Sohra or Mawsmai' },
  'rainbow-falls': { difficulty: 'Demanding: from Tyrna, 1–2 hours beyond the Double Decker Root Bridge' },
  'shillong-peak': { height: '1,965 m (6,449 ft), the highest point in Shillong', km: '10 km from the city centre', time: 'about 25–30 minutes by road', timings: 'About 9 AM to 3:30 PM, and closed on Wednesdays (some listings say 5 PM; check before you go)', entryFee: 'Reported at ₹30–50 per person. Private vehicles are not allowed up, so a local taxi from the check post is extra', visit: 'About 1 hour' },
  // Search Console, 26 Dec 2026: high-impression pages that did not answer the search. Each value has
  // at least two outside sources (state tourism or district sites first) unless worded as reported.
  'umiam-lake': { km: '15–17 km, on the Guwahati road', time: 'about 40 minutes by road', timings: 'The roadside viewpoints are open all day; the water sports complex runs from about 8–9 AM to 5 PM', entryFee: 'Boat rides are paid for at the water sports complex, reported from about ₹20 per person, with motor boats costing more (check at the counter)', visit: '1–2 hours' },
  'mawthadraishan-peak': { height: '1,924.5 m (6,314 ft), the highest peak in Eastern West Khasi Hills district', district: 'Eastern West Khasi Hills district', village: 'Near Nongshillong, Mawroh and Markasa villages, off the Shillong–Nongstoin road, about midway between Mairang and Nongstoin', km: 'about 70 km, on the Nongstoin road', visit: 'About 1.5 hours on foot from the main road to the top' },
  'jakrem-hot-springs': { km: '60–64 km, on the Shillong–Mawkyrwat road', district: 'South West Khasi Hills district', village: 'Jakrem (Lawblei), about 15 km from Mawkyrwat', visit: '30 minutes to 1 hour at the springs' },
  'tyrshi-falls': { km: '60–65 km', time: 'about 2 hours by road; 5–8 km from Jowai', entryFee: 'No ticket reported', visit: 'A short walk from the road, past paddy fields and an arch bridge' },
  'ranikor': { time: 'about 4 hours by road' },
  'nongkhnum-island': { time: 'about 4 hours by road' },
  'siju-cave': { difficulty: 'Go with an experienced guide and good lights; not every section is open' },
  'balpakram-national-park': { permit: 'Permits needed; arrange in advance. Nearest town: Baghmara, about 50 km' },
  'tura-peak': { difficulty: 'Short, moderate trek near Tura town' },
};

/** Safety and access notes cross-checked with Meghalaya Tourism and traveller reports (Nov 2026). */
const ADVISORY: Record<string, string> = {
  'shillong-peak': 'Inside an Air Force area: carry government photo ID. Foreign nationals may be refused entry, and Meghalaya Tourism says cameras are handed in at the gate; check before going.',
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
  'mawthadraishan-peak', 'jakrem-hot-springs', 'tyrshi-falls',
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

  const rows: [string, string][] = [['Location', `${d.name}, ${k.district ?? d.region}, Meghalaya`]];
  if (k.village) rows.push(['Nearest villages', k.village]);
  if (k.height) rows.push([d.category === 'cave' ? 'Size' : 'Height', k.height]);
  if (distance) rows.push(['From Shillong', distance]);
  if (k.fromXtsy) rows.push(['From XTSY, New Shillong', k.fromXtsy]);
  if (k.viewFrom) rows.push(['Where to see it', k.viewFrom]);
  if (k.sunrise) rows.push(['Sunrise', k.sunrise]);
  // "checked <date>" is only meaningful next to a fee we actually have.
  if (k.entryFee) rows.push(['Entry', k.entryFee]);
  if (k.timings) rows.push(['Timings', k.timings]);
  rows.push(['Best season', season]);
  if (k.difficulty) rows.push(['Trek difficulty', k.difficulty]);
  if (k.parking) rows.push(['Parking', k.parking]);
  if (k.visit) rows.push(['Time to allow', k.visit]);
  if (k.permit) rows.push(['Permits', k.permit]);
  if (ADVISORY[d.slug]) rows.push(['Before you go', ADVISORY[d.slug]]);

  // Answer-first FAQs from the same facts, so the FAQ schema answers the searches people make
  // ("… entry fee", "… timings", "… distance from Shillong"). Only facts we have become questions.
  const faqs: { q: string; a: string }[] = [];
  if (k.entryFee) faqs.push({ q: `What is the entry fee for ${d.name}?`, a: `${k.entryFee}.` });
  if (k.timings) faqs.push({ q: `What are the ${d.name} timings?`, a: `${k.timings}. Go early for fewer crowds and clearer views.` });
  if (distance) faqs.push({ q: `How far is ${d.name} from Shillong?`, a: `${distance[0].toUpperCase()}${distance.slice(1)} from Shillong.${k.fromXtsy ? ` From XTSY Travellers Hostel in New Shillong it is ${k.fromXtsy}.` : ''}` });
  if (k.village) faqs.push({ q: `Which village is ${d.name} in or near?`, a: `${k.village}.` });
  if (k.height) faqs.push({ q: d.category === 'cave' ? `How long is ${d.name}?` : `How high is ${d.name}?`, a: `${k.height}.` });
  if (k.viewFrom) faqs.push({ q: `Where is the best place to see ${d.name}?`, a: k.viewFrom });
  // Lead the summary with the measurement people search for ("how high is …", "how long is …").
  const h0 = k.height?.split(/[,;] /)[0].replace(new RegExp(`^${d.name}\\s*`), '').replace(/^About/, 'about');
  const richHead = h0 ? (d.category === 'cave' ? `${d.name} has ${h0}. ` : `${d.name} is ${h0} high. `) : '';
  return { inShort: `${richHead}${inShort}`, rows, faqs };
}
