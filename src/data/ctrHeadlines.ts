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
import { isSoldOut, publicRate } from './publicRates';
import { planPrice, rupees } from './meghalayaRates';

export interface Headline { title: string; description: string }

/** Road km from TAB Bistro (XTSY) to the campuses, as in NS_PLACES (checked by the test). */
export const CAMPUS_KM = { iim: 3.1, nift: 1.6, neigrihms: 2.2, neiah: 1.2, mlcu: 9.6 } as const;

const OFFER = `${D}% off dine-in, ${ID}% with a nearby student or staff ID`;
const DORM_FROM = `₹${publicRate('8-bed-mixed-dorm').toLocaleString('en-IN')}`;
const WOMEN_DORM = !isSoldOut('4-bed-female-only-dorm');
const FROM_3D = rupees(planPrice('3d').dorm);
const FROM_2D = rupees(planPrice('2d').dorm);
const campus = (name: string, km: number, who: string): Headline => ({
  title: `Restaurant Near ${name}: ${km} km, ${ID}% Off With Your ID`,
  description: `TAB Bistro is ${km} km from ${name}: tandoor, biryani, Indo-Chinese, breakfast. ${who} get ${ID}% off dine-in with an ID; everyone else ${D}%.`,
});

export const CTR_HEADLINES: Record<string, Headline> = {
  // ── Home and stays ─────────────────────────────────────────────────────────────────────────────
  '/': {
    title: 'XTSY Hostel, New Shillong: Dorms, Glass Suite & Bonfires',
    description: `A pine-forest hostel in New Shillong Township, ${GOOGLE_RATING.value}★ from ${GOOGLE_RATING.count} Google reviews: dorms, private rooms, a glass suite, a nightly bonfire and TAB Bistro on site.`,
  },
  '/guides/private-rooms-in-shillong': {
    title: 'Private Rooms in Shillong for Families & Couples | XTSY',
    description: 'King and triple rooms with mountain views in New Shillong Township, TAB Bistro on site and a bonfire every night. Quieter than Police Bazar, 12 km away.',
  },
  // 21 Dec 2026: "dormitory in shillong" 170 impressions at position 10, 0 clicks. Show the price
  // and the women-only dorm in the title. 2 Jan 2027: the women-only dorm is named only while it has beds to sell.
  '/guides/shillong-dormitory': {
    title: `Dormitory in Shillong from ${DORM_FROM} a Bed${WOMEN_DORM ? ': Mixed & Women-Only' : ' | XTSY Hostel'}`,
    description: `${WOMEN_DORM ? 'Mixed and women-only dorms' : 'Mixed dorms'} in New Shillong Township, rated ${GOOGLE_RATING.value}★ on Google: bed prices for each dorm, hot showers, a bonfire every night and TAB Bistro on site.`,
  },
  // 2 Jan 2027: shown often (107 to 254 searches in 28 days, positions 6 to 8) and not clicked. Lead with the price.
  '/guides/meghalaya-tour-package-3-days': {
    title: `3 Day Meghalaya Tour Package from ${FROM_3D}: Stay & Cab`,
    description: `Private 3-day trip from Guwahati for 4 guests: Shillong, Elephant Falls and Laitlum. ${FROM_3D} each with dorm beds, ${rupees(planPrice('3d').room)} with private rooms, car included.`,
  },
  '/guides/shillong-tour-package-2-days': {
    title: `Shillong 2 Day Tour Package from ${FROM_2D}: Stay & Cab`,
    description: `Shillong Peak, Elephant Falls, Police Bazar and Ward’s Lake in 2 days. ${FROM_2D} each with dorm beds, ${rupees(planPrice('2d').room)} with private rooms, for 4 guests with a private car.`,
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
    description: 'The Umngot at Dawki is about 80 km (3 hours) from Shillong. The water is clearest November to February and murky in the monsoon. Boating, the bridge and tips.',
  },
  '/destinations/meghalaya/shillong/shillong-peak': {
    title: 'Shillong Peak: Timings, Entry Fee & Wednesday Closing',
    description: 'Shillong Peak (1,965 m) is 10 km from the city, open 9 AM to 3:30 PM and closed on Wednesdays. Carry photo ID; private cars are not allowed to the top.',
  },
  '/destinations/meghalaya/jowai/tyrshi-falls': {
    title: 'Tyrshi Falls: 5 km From Jowai, How to Reach & Best Time',
    description: 'Tyrshi Falls is 5–8 km from Jowai and 60–65 km from Shillong. A short walk past paddy fields and an arch bridge, no ticket reported, and the best months.',
  },
  '/guides/meghalaya-permit-for-tourists': {
    title: 'Is a Permit or ILP Required for Meghalaya? No (2026)',
    description: 'No Inner Line Permit is needed to visit Meghalaya. Indians need a photo ID; foreign visitors need a passport and Indian visa. What else to register for.',
  },
  '/guides/scooty-rental-shillong': {
    title: 'Scooty Rent in Shillong: ₹700 a Day, ₹1,200 for 2 Days',
    description: 'Rent a TVS NTorq 125 scooty in Shillong for ₹700 a day or ₹1,200 for 2 days. Licence and ID needed. Send your dates on WhatsApp to check availability.',
  },
  '/guides/mechuka-travel-guide': {
    title: 'Guwahati to Mechuka: 730 km in Two Days, Permit & Route',
    description: 'Mechuka is about 730 km from Guwahati, two days by road with a night in Aalo. The Inner Line Permit, best months, Samten Yongcha monastery and what to see.',
  },
  '/destinations/meghalaya/shillong/elephant-falls': {
    title: 'Elephant Falls: 12 km From Shillong, Entry Fee & Timings',
    description: 'Elephant Falls is 12 km (30–40 minutes) from Police Bazar, Shillong. Entry ₹20, 10 AM to 6 PM; allow 15–20 minutes down the steps to all three tiers.',
  },
  '/destinations/meghalaya/cherrapunji/nohkalikai-falls': {
    title: 'Nohkalikai Falls: India’s Tallest Plunge Waterfall (340 m)',
    description: 'At 340 m, Nohkalikai is India’s tallest plunge waterfall, near Sohra. Entry, timings, the best viewpoint, and why not to go down to the pool alone.',
  },
  '/destinations/meghalaya/shillong/umiam-lake': {
    title: 'Umiam Lake: 15 km From Shillong, Boating & Timings',
    description: 'Umiam Lake (Barapani) is about 15 km from Shillong, about 40 minutes on the Guwahati road. Boating from about 9 AM to 5 PM; go 6–8 AM for mist and quiet views.',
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
    title: 'Eco Park Sohra: Entry Fee, Timings & Seven Sisters View',
    description: 'A clifftop park 3 km from Sohra bus stand, open about 8 AM to 5 PM, entry around ₹10–20. Views towards the Seven Sisters Falls cliffs and the Bangladesh plains.',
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
    title: 'Mawthadraishan Peak: Height, Village & Distance',
    description: '1,924.5 m high and about 70 km from Shillong, near Nongshillong and Markasa villages. How to reach Mawthadraishan, the walk up and the best months for clouds.',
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
    title: 'Jakrem Hot Springs: 60 km From Shillong, How to Reach',
    description: 'Jakrem’s warm sulphur springs are 60–64 km from Shillong on the Mawkyrwat road, 15 km from Mawkyrwat. Best from October to March; what to carry and expect.',
  },
  '/destinations/meghalaya/dawki/dawki-suspension-bridge': {
    title: 'Dawki Bridge: The British-Era Span Over a Glass-Clear River',
    description: 'The British-era bridge over the Umngot in Dawki town, about 80 km from Shillong. The water is clearest November to February. Photo tips, nearby stops.',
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
    title: 'Mawphlang Sacred Forest: Protected by Khasi Custom',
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
    title: 'Dawki Boating Price: ₹600–1,200 per Boat, Timings & Tips',
    description: 'A boat at Dawki costs about ₹600–1,200 for the whole boat, not per person. When boats run, how long the ride is and why November to April is clearest.',
  },
  '/guides/shillong-to-nongjrong': {
    title: 'Shillong to Nongjrong Distance: 60 km, About 2 Hours',
    description: 'Nongjrong is about 60 km from Shillong, 2 hours by road. Leave by 3:30 AM in winter for the sunrise. Road condition, entry and sunrise times by month.',
  },
  '/guides/shillong-to-cherrapunji-road-trip': {
    title: 'Shillong to Cherrapunji Distance: 54 km, 2 Hours by Road',
    description: 'Cherrapunji (Sohra) is about 54 km from Shillong, 1.5–2 hours by road. The viewpoints, caves and waterfalls worth stopping for on the way, in order.',
  },
  '/guides/shillong-to-dawki-trip': {
    title: 'Shillong to Dawki Day Trip: Timing It for Clear Water',
    description: 'Plan a Shillong to Dawki day trip: about 80 km and 3 hours each way, with the clearest water from November to February. Route, timing and boating.',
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
    description: `XTSY veg biryani ₹260, egg ₹290, chicken ₹340 or Chicken 65 ₹380 in New Shillong. ${OFFER}.`,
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
    description: `Pure-veg spots and vegetarian picks in Shillong, plus TAB Bistro’s paneer tikka, kadhai paneer and dal makhani in New Shillong: ${D}% off dine-in.`,
  },
  '/guides/best-chinese-restaurant-in-shillong': {
    title: 'Indo-Chinese in Shillong: Chilli Chicken to Hakka Noodles',
    description: `Chilli chicken, chilli paneer, fried rice and hakka noodles at TAB Bistro, New Shillong Township. ${OFFER}.`,
  },
  '/guides/breakfast-in-shillong': {
    title: `Breakfast in Shillong From 8:45 AM: Dosa, Parathas, ${D}% Off`,
    description: `Masala dosa, parathas, omelettes, sandwiches and Maggi with chai or espresso at TAB Bistro, daily 8:45–11:30 AM. ${D}% off dine-in, ${ID}% with an ID.`,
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
