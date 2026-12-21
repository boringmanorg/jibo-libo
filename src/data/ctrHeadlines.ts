/**
 * Search-result headlines (title + meta description) written for clicks (owner, 11 Dec 2026:
 * "make viewers curious ... organic promotions"). Applied by buildRouteHead (src/lib/seo-head.ts)
 * for the path listed, over whatever the page would otherwise use.
 *
 * Pages were chosen from Search Console (Sep–Dec 2026): the ones with the most impressions and the
 * fewest clicks, ranking 5–15 for searches that match what XTSY offers. Each headline answers the
 * search people actually typed, then adds one real hook taken from the page itself (a height, a
 * distance, a season, the dine-in offer). No hook promises anything the page does not show.
 *
 * Rules: titles ≤ 60 characters, descriptions ≤ 158 (tests/ctrHeadlines.test.ts). No "biggest",
 * "cheapest" or budget framing for XTSY. Keep this module free of heavy imports: it runs in every
 * route head.
 */
import { GOOGLE_RATING } from './brandFacts';
import { DINE_IN_DISCOUNT as D, ID_DINE_IN_DISCOUNT as ID } from './tabBistroOffer';
import { publicRate } from './publicRates';

export interface Headline { title: string; description: string }

/** Road km from TAB Bistro (XTSY) to the campuses, as in NS_PLACES (checked by the test). */
export const CAMPUS_KM = { iim: 3.1, nift: 1.6, neigrihms: 2.2, neiah: 1.2, mlcu: 9.6 } as const;

const OFFER = `${D}% off dine-in, ${ID}% with a nearby student or staff ID`;
const DORM_FROM = `₹${publicRate('8-bed-mixed-dorm').toLocaleString('en-IN')}`;
const campus = (name: string, km: number, who: string): Headline => ({
  title: `Restaurant Near ${name}: ${km} km, ${ID}% Off With Your ID`,
  description: `TAB Bistro is ${km} km from ${name}: tandoor, biriyani, Indo-Chinese, breakfast. ${who} get ${ID}% off dine-in with an ID; everyone else ${D}%.`,
});

export const CTR_HEADLINES: Record<string, Headline> = {
  // ── Home and stays ─────────────────────────────────────────────────────────────────────────────
  '/': {
    title: 'XTSY Hostel, New Shillong: Dorms, Glass Suite & Bonfires',
    description: `A pine-forest hostel in New Shillong Township, ${GOOGLE_RATING.value}★ from ${GOOGLE_RATING.count} Google reviews: dorms, private rooms, a glass suite, a nightly bonfire and TAB Bistro on site.`,
  },
  '/guides/private-rooms-in-shillong': {
    title: 'Private Rooms in Shillong for Families & Couples, in the Pines',
    description: 'King and triple rooms with mountain views in New Shillong Township, TAB Bistro on site and a bonfire every night. Quieter than Police Bazar, 12 km away.',
  },
  // 21 Dec 2026: "dormitory in shillong" 170 impressions at position 10, 0 clicks. Show the price
  // and the women-only dorm in the title.
  '/guides/shillong-dormitory': {
    title: `Dormitory in Shillong from ${DORM_FROM} a Bed: Mixed & Women-Only`,
    description: `Four dorms in New Shillong Township: lockers, a women-only 4-bed dorm, a bonfire every night and TAB Bistro on site. Compare per-bed rates and live beds.`,
  },
  '/stays/hotels-in-shillong': {
    title: 'Hotels in Shillong: Which Area Should You Stay In?',
    description: 'Police Bazar, Laitumkhrah or New Shillong? How the areas compare for first-timers, families and couples, and where XTSY’s rooms and glass suite fit in.',
  },

  // ── Getting here (arrival and flight searches) ────────────────────────────────────────────────
  '/travel-guide/how-to-reach-meghalaya': {
    title: 'How to Reach Shillong: Fly to Guwahati or Shillong Airport?',
    description: 'Guwahati has far more flights; Shillong Airport at Umroi is closer to the city. Flights, trains and roads compared, and how to get to Shillong after you land.',
  },
  '/travel-guide/guwahati-to-shillong-transport': {
    title: 'Guwahati Airport to Shillong: Taxi, Bus or Cab? Compared',
    description: 'Landing at Guwahati airport or station? Shared taxi, private cab or bus to Shillong: time, how to book and where to start. XTSY can arrange a car with driver.',
  },
  '/travel-guide/meghalaya-for-international-tourists': {
    title: 'Do You Need a Passport for Meghalaya? Rules for Visitors',
    description: 'Indian citizens need only photo ID for Meghalaya; foreign nationals need a passport and Indian visa. What to carry, permits for nearby states and arrival tips.',
  },

  // ── Attractions (destination pages) ───────────────────────────────────────────────────────────
  '/destinations/meghalaya/dawki/dawki-umngot-river': {
    title: 'Dawki River: When Boats Look Like They Float (Best Months)',
    description: 'The Umngot at Dawki is 95 km (about 3 hours) from Shillong. The water is clearest November to February and murky in the monsoon. Boating, the bridge and tips.',
  },
  '/destinations/meghalaya/shillong/elephant-falls': {
    title: 'Elephant Falls Shillong: Entry Fee, Timings & All 3 Tiers',
    description: 'Three tiers, one staircase: Elephant Falls is 12 km from Shillong. Entry about ₹20–30, open in daylight; allow 15–20 minutes down the steps. Best months.',
  },
  '/destinations/meghalaya/cherrapunji/nohkalikai-falls': {
    title: 'Nohkalikai Falls: India’s Tallest Plunge Waterfall (340 m)',
    description: 'At 340 m, Nohkalikai is India’s tallest plunge waterfall, 53–55 km from Shillong. Entry, timings, the best viewpoint, and why not to go down to the pool alone.',
  },
  '/destinations/meghalaya/shillong/umiam-lake': {
    title: 'Umiam Lake (Barapani): Sunrise Spots, Boating & Distance',
    description: 'Umiam Lake, or Barapani, is 15 km north of Shillong on the Guwahati road. Go 6–8 AM for misty, empty viewpoints; October to May for blue skies. Boating too.',
  },
  '/destinations/meghalaya/cherrapunji/kynrem-falls': {
    title: 'Kynrem Falls: 305 m in 3 Tiers, Free to View From the Road',
    description: 'Kynrem Falls drops 305 m in three tiers near Cherrapunji, about 2 hours from Shillong. Free from the roadside; Thangkharang Park has the best view (8 AM–5 PM).',
  },
  '/destinations/meghalaya/shillong/nongjrong-sunrise-viewpoint': {
    title: 'Nongjrong Sunrise Time by Month (and When to Leave Shillong)',
    description: 'A sea of clouds over the Khasi Hills: sunrise times for every month at Nongjrong, about 60 km (2 hours) from Shillong, the best months and when to set off.',
  },
  '/destinations/meghalaya/cherrapunji/eco-park-sohra': {
    title: 'Eco Park Sohra: Seven Sisters View & Bangladesh Plains',
    description: 'A clifftop park in Cherrapunji with views of the Seven Sisters Falls and the Bangladesh plains, about 2 hours from Shillong. Best months and nearby stops.',
  },
  '/destinations/meghalaya/jowai/krem-liat-prah': {
    title: 'Krem Liat Prah: Inside South Asia’s Longest Cave (34 km)',
    description: '34 km of mapped passages under Shnongrim Ridge, Jaintia Hills. There is no visitor path or lighting inside: who can go in, with whom, and what you can see.',
  },
  '/destinations/meghalaya/nongstoin/ranikor': {
    title: 'Ranikor, Meghalaya: The River Valley Few Tourists Reach',
    description: 'A quiet river valley in the South West Khasi Hills, about 4 hours from Shillong, for boating, fishing and riverside stops. Best October to March.',
  },
  '/destinations/meghalaya/nongstoin/mawthadraishan-peak': {
    title: 'Mawthadraishan Peak: Sunrise Over a Sea of Clouds',
    description: 'A West Khasi Hills viewpoint known for its sea of clouds at sunrise, best from November to February. Distance from Shillong, how to reach and when to go.',
  },
  '/destinations/meghalaya/nongstoin/langshiang-falls': {
    title: 'Langshiang Falls: One of India’s Tallest, and Uncrowded',
    description: 'One of India’s tallest waterfalls, in the remote West Khasi Hills. Full flow June to October. How to reach it from Shillong and what to know before you go.',
  },
  '/destinations/meghalaya/shillong/spread-eagle-falls': {
    title: 'Spread Eagle Falls Shillong: Two Tiers, 15 Min From Town',
    description: 'A 30 m, two-tier waterfall about 10 km (15–20 minutes) from Shillong city centre. How long to spend there, the best months and how to get there.',
  },
  '/destinations/meghalaya/jowai/krang-suri-falls': {
    title: 'Krang Suri Falls: Jowai’s Turquoise Pool You Can Swim In',
    description: 'A waterfall with a turquoise pool in the Jaintia Hills, swimmable from October to March. Easy-to-moderate steps down and how to reach it from Shillong.',
  },
  '/destinations/meghalaya/nongstoin/jakrem-hot-springs': {
    title: 'Jakrem Hot Springs, Meghalaya: A Warm Natural Soak',
    description: 'Natural hot springs with mineral-rich water in the Khasi Hills, best from October to March. How to reach Jakrem, what to expect and nearby stops.',
  },
  '/destinations/meghalaya/dawki/dawki-suspension-bridge': {
    title: 'Dawki Bridge: The British-Era Span Over a Glass-Clear River',
    description: 'The British-era suspension bridge over the Umngot in Dawki town, 95 km from Shillong. The water is clearest November to February. Photo tips and nearby stops.',
  },
  '/destinations/meghalaya/mawsynram/mawjymbuin-cave': {
    title: 'Mawjymbuin Cave: The Natural Shiva Lingam Near Mawsynram',
    description: 'A limestone cave near Mawsynram, the world’s wettest place, with a natural Shiva Lingam formation. Best season October to May, how to reach and tips.',
  },
  '/destinations/meghalaya/cherrapunji/rainbow-falls': {
    title: 'Rainbow Falls: The Trek Past Double Decker Bridge, Explained',
    description: 'Rainbow Falls lies 1–2 hours’ walk beyond the Double Decker Root Bridge from Tyrna. A demanding trek; best November to March for rainbows in the mist.',
  },
  '/destinations/meghalaya/cherrapunji/mawsmai-cave': {
    title: 'Mawsmai Cave, Cherrapunji: What It’s Like Inside & Tips',
    description: 'An accessible limestone cave near Cherrapunji with stalactites and stalagmites. Best October to May (slippery in the monsoon), how to reach and what to wear.',
  },
  '/destinations/meghalaya/tura/siju-cave': {
    title: 'Siju Cave, Garo Hills: Vast Chambers & How to Visit Safely',
    description: 'One of Meghalaya’s best-known caves, with vast limestone chambers in the Garo Hills. Go with an experienced guide and good lights; best October to March.',
  },
  '/destinations/meghalaya/shillong/bishop-falls': {
    title: 'Bishop Falls: 135 m, and You Can Only See It From Here',
    description: 'Bishop Falls drops about 135 m in three tiers beside Beadon Falls, 5 km from Shillong. There is no path to the falls; the Mawprem viewpoint is where to go.',
  },
  '/destinations/meghalaya/cherrapunji/garden-of-caves': {
    title: 'Garden of Caves, Cherrapunji: Waterfalls Inside a Cave Park',
    description: 'A natural park near Cherrapunji that combines waterfalls, caves and rock formations. Best October to May; how to reach and what to see.',
  },
  '/destinations/meghalaya/shillong/laitlum-canyons': {
    title: 'Laitlum Canyons: The Edge-of-the-World View Near Shillong',
    description: 'Sweeping canyon views near Shillong with trails down to remote villages. Clear views October to March; in the monsoon, clouds fill the valley. How to reach.',
  },
  '/destinations/meghalaya/dawki/shnongpdeng': {
    title: 'Shnongpdeng: Kayak, Cliff-Jump & Camp on a Clear River',
    description: 'An adventure village on the Umngot near Dawki: kayaking, cliff jumping and riverside camping, best from November to March. How to get there from Shillong.',
  },
  '/destinations/meghalaya/jowai/phe-phe-falls': {
    title: 'Phe Phe Falls, Jowai: A Hidden Turquoise Pool in the Forest',
    description: 'A forest waterfall in the Jaintia Hills with a turquoise pool, swimmable from October to March. How to reach Phe Phe Falls and what to expect.',
  },
  '/destinations/meghalaya/tura/tura-peak': {
    title: 'Tura Peak: The Top of the Garo Hills, a Short Trek Up',
    description: 'The highest point in the Garo Hills, a short, moderate trek near Tura town, with views over forests and valleys. Best October to March.',
  },
  '/destinations/meghalaya/cherrapunji/double-decker-living-root-bridge': {
    title: 'Double Decker Root Bridge: The Trek Down, Step by Step',
    description: 'A centuries-old bridge grown from living roots, reached by a long stair trek from Tyrna near Cherrapunji. Best November to March; avoid the monsoon.',
  },
  '/destinations/meghalaya/cherrapunji/seven-sisters-falls': {
    title: 'Seven Sisters Falls: When All Seven Streams Actually Flow',
    description: 'Seven cascades near Cherrapunji, named after the seven Northeast states. All seven flow only June to September after heavy rain; see them from Eco Park Sohra.',
  },
  '/destinations/meghalaya/nongstoin/nongkhnum-island': {
    title: 'Nongkhnum Island: Asia’s Second-Largest River Island',
    description: 'A river island with sandy banks in the West Khasi Hills, about 4 hours from Shillong, best from November to March. How to reach and what to see.',
  },
  '/destinations/meghalaya/shillong/mawphlang-sacred-forest': {
    title: 'Mawphlang Sacred Forest: Guarded by Khasi Custom for Centuries',
    description: 'An ancient sacred grove protected by Khasi tradition for centuries, rich in rare plants. Open year-round, misty and green in the monsoon. How to visit.',
  },
  '/destinations/meghalaya/tura/balpakram-national-park': {
    title: 'Balpakram: The “Grand Canyon of Meghalaya” (Permits Needed)',
    description: 'A remote national park of cliffs and gorges in the Garo Hills. Arrange permits in advance; the nearest town is Baghmara, about 50 km. Best October to March.',
  },
  '/destinations/meghalaya/shillong/sweet-falls': {
    title: 'Sweet Falls Shillong: The Steep Plunge 5 km From Town',
    description: 'A dramatic waterfall plunging down steep cliffs just 5 km from Shillong city centre. Peak flow June to September; how to reach it and stay safe.',
  },
  '/destinations/meghalaya/cherrapunji/krem-mawmluh': {
    title: 'Krem Mawmluh: The Cave That Named an Age of Earth’s History',
    description: 'One of India’s longest caves, near Cherrapunji, whose stalagmite defined the Meghalayan Age in Earth’s geological timeline. Best October to May; how to visit.',
  },
  '/destinations/meghalaya/shillong': {
    title: 'Shillong, the “Scotland of the East”: What to See & Do',
    description: 'Why Shillong is called the Scotland of the East, the places to see in and around the city, and where to stay in quiet New Shillong Township.',
  },

  // ── Guides ────────────────────────────────────────────────────────────────────────────────────
  '/guides/best-time-to-visit-meghalaya': {
    title: 'Best Time to Visit Meghalaya: Month by Month, Pros & Cons',
    description: 'Clear Dawki water (Nov–Feb), roaring waterfalls (Jun–Sep), cherry blossom in November: what each month in Meghalaya is really like, and when to avoid.',
  },
  '/guides/places-to-visit-in-meghalaya': {
    title: 'Places to Visit in Meghalaya: 25 Spots Worth the Drive',
    description: 'From Nohkalikai and Dawki to the living root bridges and Nongjrong’s sunrise: 25 places in Meghalaya, what makes each one worth it and when to go.',
  },
  '/guides/meghalaya-caves': {
    title: 'Meghalaya Caves: Mawsmai vs Arwah, and the 34 km Giant',
    description: 'Mawsmai or Arwah? How Meghalaya’s show caves compare, plus Krem Liat Prah (34 km, South Asia’s longest) and Siju in the Garo Hills.',
  },
  '/guides/dawki-river-boating': {
    title: 'Dawki Boating: Price, Timings & When the Water Is Clearest',
    description: 'Boat rides on the Umngot at Dawki and Shnongpdeng: what a ride costs, when boats run and why November to February gives the glass-clear water.',
  },
  '/guides/shillong-to-nongjrong': {
    title: 'Shillong to Nongjrong: Distance, Route & When to Leave',
    description: 'About 60 km and 2 hours from Shillong. When to leave for the sunrise sea of clouds, the route to take and what to pack for a cold dawn.',
  },
  '/guides/shillong-to-cherrapunji-road-trip': {
    title: 'Shillong to Cherrapunji: Distance, Stops & Best Route',
    description: 'Shillong to Cherrapunji (Sohra) by road: distance, driving time and the viewpoints and waterfalls worth stopping at on the way.',
  },
  '/guides/shillong-to-dawki-trip': {
    title: 'Shillong to Dawki Day Trip: Timing It for Clear Water',
    description: 'Plan a Shillong to Dawki day trip: 95 km and about 3 hours each way, with the clearest water from November to February. Route, timing and boating.',
  },
  '/guides/meghalaya-in-january': {
    title: 'Meghalaya in January: Cold, Clear and Worth It?',
    description: 'What January in Meghalaya is like: temperatures, clear water at Dawki, sunrise seas of clouds and what to pack for cold mornings.',
  },

  // ── TAB Bistro and restaurant pages (dine-in offer) ───────────────────────────────────────────
  // 21 Dec 2026: 807 impressions at position 12 and 1 click in 28 days. Searchers type "bistro
  // shillong", "cafe near me", "best restaurants in shillong": lead with what the place is and where.
  '/tab-bistro': {
    title: `TAB Bistro Shillong: Café & Restaurant near IIM, ${D}% Off`,
    description: `Breakfast, tandoor, biryani and Indo-Chinese among the pines near IIM, NIFT and NEIGRIHMS. ${OFFER}.`,
  },
  '/tab-bistro/catering': {
    title: 'Catering in Shillong by TAB Bistro: Buffets & Live Stations',
    description: 'Weddings, office events and big birthdays: multi-cuisine buffets, custom menus and live stations from the TAB Bistro kitchen. Share your headcount for a quote.',
  },
  '/guides/biryani-in-shillong': {
    title: `Biryani & Tandoor in Shillong: ${D}% Off Dine-In | TAB Bistro`,
    description: `XTSY dum biriyani for one or Mandi biriyani for four, live-tandoor chicken and naan in New Shillong. ${OFFER}.`,
  },
  '/guides/birthday-party-restaurant-shillong': {
    title: `Birthday & Group Dinners in Shillong: ${D}% Off Dine-In`,
    description: `Set menus for birthdays and get-togethers at TAB Bistro, New Shillong Township, with ${D}% off dine-in (${ID}% with a nearby student or staff ID). Book on WhatsApp.`,
  },
  '/guides/cafes-in-shillong': {
    title: `12 Best Cafés in Shillong (2026): Prices & One With ${D}% Off`,
    description: `Twelve Shillong cafés with prices and what to order, including TAB Bistro in New Shillong, where dine-in is ${D}% off (${ID}% with a nearby student or staff ID).`,
  },
  '/guides/pure-veg-restaurant-shillong': {
    title: 'Pure Veg & Vegetarian Food in Shillong: Where to Eat',
    description: `Pure-veg spots and vegetarian picks in Shillong, plus TAB Bistro’s paneer tikka, veg biriyani and dal makhani in New Shillong: ${D}% off dine-in.`,
  },
  '/guides/best-chinese-restaurant-in-shillong': {
    title: 'Indo-Chinese in Shillong: Chilli Chicken to Hakka Noodles',
    description: `Chilli chicken, Manchurian, schezwan fried rice and hakka noodles at TAB Bistro, New Shillong Township. ${OFFER}.`,
  },
  '/guides/breakfast-in-shillong': {
    title: `Breakfast in Shillong From 8:45 AM: Dosa, Parathas, ${D}% Off`,
    description: `Masala dosa, parathas, omelettes and pancakes with Assam tea or espresso at TAB Bistro, daily 8:45 AM–12 PM. ${D}% off dine-in, ${ID}% with an ID.`,
  },
  '/guides/restaurants-in-new-shillong-township': {
    title: `Restaurants in New Shillong Township: ${D}% Off Dine-In`,
    description: `Eating near IIM, NIFT, NEIGRIHMS or the new Assembly? TAB Bistro on Mawdiangdiang Road: ${OFFER}. Menu and hours.`,
  },
  '/guides/restaurant-near-iim-shillong': campus('IIM Shillong', CAMPUS_KM.iim, 'IIM students and staff'),
  '/guides/restaurant-near-nift-shillong': campus('NIFT Shillong', CAMPUS_KM.nift, 'NIFT students, staff'),
  '/guides/restaurant-near-neigrims-shillong': campus('NEIGRIHMS', CAMPUS_KM.neigrihms, 'NEIGRIHMS staff, students'),
  '/guides/restaurant-near-neiah-shillong': campus('NEIAH', CAMPUS_KM.neiah, 'NEIAH students and staff'),
  '/guides/restaurant-near-mlcu-shillong': campus('MLCU', CAMPUS_KM.mlcu, 'MLCU students and staff'),
};

/** The headline for a path, if one is set. Trailing slashes are ignored. */
export const ctrHeadlineFor = (path: string): Headline | undefined => CTR_HEADLINES[path.replace(/\/+$/, '') || '/'];
