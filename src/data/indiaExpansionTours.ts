/**
 * Tours beyond the Northeast: Kerala, Himachal Pradesh & Spiti, Tamil Nadu & Kodaikanal,
 * and South India's temple circuits.
 *
 * - The tours added on 25 Dec 2026 are priced from the owner's rates in southRates.ts (see withSouthPrice).
 * - The older ones are priced on request (price: "On request"): every trip is private and quoted for the
 *   traveller's dates, group size and hotel category. Cards and pages show "Price on request"
 *   and an Enquire / Get a quote button instead of a per-person price.
 * - XTSY's own property is only in New Shillong Township; on these tours stays, vehicles and
 *   local guides are included, XTSY is the single contact.
 * - Listing order across the site puts Meghalaya and Northeast tours first; these follow
 *   (see sortToursForDisplay in travelData.ts).
 */
import type { TourPackage, ItineraryDay } from './travelData';
import { interstatePrice, rupees } from './meghalayaRates';
import { HONEYMOON_EXCLUSIONS, HONEYMOON_INCLUSIONS, INTERSTATE_SOUTH, KERALA_HONEYMOON, KERALA_HONEYMOON_ID, keralaHoneymoonLine, SOUTH_EXCLUSIONS, SOUTH_INCLUSIONS, SOUTH_PLANS, southPrice } from './southRates';

const ON_REQUEST = 'On request';

const PARTNER_INCLUSIONS = [
  'Hotel stays on twin sharing',
  'Private vehicle with driver for the whole route',
  'Sightseeing as per the itinerary',
  'Daily breakfast',
  'An XTSY trip coordinator on WhatsApp throughout',
];

const PARTNER_EXCLUSIONS = [
  'Flights or train tickets to the start point',
  'Entry tickets, camera fees and boat rides unless stated',
  'Lunch and dinner unless stated',
  'Special or VIP darshan tickets at temples',
  'Personal expenses, tips and travel insurance',
];

const faqs = (best: string, extra: { q: string; a: string }[] = []) => [
  {
    q: 'How much does this tour cost?',
    a: 'It is priced on request: the cost depends on your dates, group size and hotel category. Message the XTSY desk on WhatsApp (+91 88373 17070) with your dates and number of travellers and we will send a quote.',
  },
  {
    q: 'Who runs the trip on the ground?',
    a: "XTSY's own property is in New Shillong Township, Meghalaya. On this tour, hotels, vehicles and local guides are included, with XTSY as your single point of contact.",
  },
  { q: 'When is the best time to go?', a: best },
  { q: 'Can the itinerary be changed?', a: 'Yes. Every trip is private, so days, stays and pace can be adjusted to suit you.' },
  ...extra,
];

const TEMPLE_ETIQUETTE = {
  q: 'Are there dress codes or entry rules at the temples?',
  a: 'Yes. Most temples expect modest traditional dress (dhoti or trousers for men, saree, salwar or long skirts for women), and some, especially in Kerala, admit only Hindus to the inner sanctum. Shoes are left outside, and photography is not allowed inside many shrines. Your coordinator will brief you before each visit.',
};

const E_PASS = {
  q: 'Is an e-pass needed for Ooty and Kodaikanal?',
  a: 'Yes. Vehicles from outside the hills need a free Tamil Nadu e-pass, and daily numbers are capped in the April–June season. We arrange the pass for the vehicle on your trip.',
};

/** Main photo for schema / sharing: the tour's own reviewed photo once it exists, else a shared one of the same place, else the XTSY cover. */
const OWN_PHOTOS = new Set<number>([]);
const SHARED: Record<number, number> = { 75: 71, 76: 73, 66: 64, 85: 83, 87: 84, 91: 82, 92: 81 };
/** Tours with their own reviewed place photo (public/img/pl, from placePhotos.data.ts). */
const PLACE_TOURS = new Set([94, 95, 96, 97, 98, 100, 101, 102, 103, 104]);
const img = (id: number) =>
  PLACE_TOURS.has(id) ? `/img/pl/tour-${id}-1280.webp` :
  OWN_PHOTOS.has(id) ? `/img/px/tour-${id}-1280.webp` : SHARED[id] ? `/img/px/tour-${SHARED[id]}-1280.webp` : 'https://storage.googleapis.com/gpt-engineer-file-uploads/1WJsBBRRZpg9MH8fICqqeJ2sC6q1/social-images/social-1765259372136-with_padding.png';

const day = (n: number, title: string, activities: string[], overnight?: string, route?: string): ItineraryDay => ({
  day: `Day ${n}`,
  title,
  ...(route ? { route } : {}),
  activities,
  ...(overnight ? { overnight } : {}),
});

const base = { price: ON_REQUEST, rating: 4.7, inclusions: PARTNER_INCLUSIONS, exclusions: PARTNER_EXCLUSIONS, groupSize: 'Private trip, any group size' } as const;

// ── Kerala ─────────────────────────────────────────────────────────────────
const kerala: TourPackage[] = [
  {
    ...base,
    id: 76,
    title: 'Classic Kerala: Kochi, Munnar, Thekkady & Alleppey',
    description: 'Seven days across Kerala: Fort Kochi’s old quarter, Munnar’s tea hills, Thekkady’s spice gardens and Periyar lake, and a night on an Alleppey houseboat.',
    duration: '7 Days',
    difficulty: 'Easy',
    image: img(76),
    category: 'leisure',
    location: 'Kerala',
    highlights: ['Fort Kochi & Chinese fishing nets', 'Munnar tea estates', 'Eravikulam National Park', 'Thekkady spice plantation walk', 'Periyar lake boat ride', 'Alleppey houseboat night'],
    bestSeason: 'Sep–Mar',
    faqs: faqs('September to March is best: green after the monsoon, with cool nights in Munnar. Eravikulam National Park usually closes in February–March for the Nilgiri tahr calving season.'),
    itinerary: [
      day(1, 'Arrive in Kochi', ['Pickup from Kochi airport or Ernakulam station', 'Fort Kochi walk: Chinese fishing nets, St Francis Church', 'Mattancherry Palace and Jew Town', 'Evening Kathakali performance'], 'Kochi'),
      day(2, 'Kochi to Munnar', ['Drive into the Western Ghats (about 4 hours)', 'Cheeyappara and Valara waterfalls on the way', 'Spice garden stop', 'Evening at leisure in the tea hills'], 'Munnar', 'Kochi → Munnar'),
      day(3, 'Munnar tea hills', ['Eravikulam National Park for Nilgiri tahr (when open)', 'Tea Museum', 'Mattupetty Dam and Echo Point', 'Kundala Lake'], 'Munnar'),
      day(4, 'Munnar to Thekkady', ['Drive through cardamom country (about 3 hours)', 'Spice plantation walk', 'Optional Kalaripayattu martial-arts show in the evening'], 'Thekkady', 'Munnar → Thekkady'),
      day(5, 'Periyar and on to Kumarakom', ['Morning boat ride on Periyar lake', 'Optional nature walk in Periyar Tiger Reserve', 'Drive to Kumarakom by Vembanad lake (about 4 hours)'], 'Kumarakom', 'Thekkady → Kumarakom'),
      day(6, 'Alleppey houseboat', ['Board a houseboat at Alleppey (Alappuzha) around noon', 'Cruise the Kuttanad canals and paddy fields', 'Lunch, dinner and breakfast on board', 'Sunset over the backwaters'], 'Houseboat, Alleppey'),
      day(7, 'Departure', ['Disembark after breakfast', 'Drive to Kochi airport or station (about 2 hours)', 'Trip concludes']),
    ],
  },
  {
    ...base,
    id: 74,
    title: 'Munnar Tea Hills & Eravikulam',
    description: 'A short break in Munnar’s rolling tea estates: Eravikulam National Park, the Tea Museum, Top Station and waterfalls on the drive up from Kochi.',
    duration: '4 Days',
    difficulty: 'Easy',
    image: img(74),
    category: 'leisure',
    location: 'Kerala',
    highlights: ['Eravikulam National Park', 'Tea estate walk', 'Top Station viewpoint', 'Mattupetty Dam', 'Attukal waterfalls'],
    bestSeason: 'Sep–May',
    faqs: faqs('September to May. Eravikulam National Park usually closes in February–March for the Nilgiri tahr calving season, so check before booking those months.'),
    itinerary: [
      day(1, 'Kochi to Munnar', ['Pickup from Kochi airport or station', 'Cheeyappara and Valara waterfalls', 'Spice garden stop', 'Check in among the tea hills'], 'Munnar', 'Kochi → Munnar (about 4 hours)'),
      day(2, 'Eravikulam and the Tea Museum', ['Eravikulam National Park for Nilgiri tahr (when open)', 'Tea Museum and factory', 'Mattupetty Dam, Echo Point, Kundala Lake'], 'Munnar'),
      day(3, 'Top Station and tea estates', ['Top Station viewpoint over the Western Ghats', 'Guided tea estate walk', 'Attukal waterfalls and Lockhart Gap viewpoint'], 'Munnar'),
      day(4, 'Departure', ['Morning at leisure', 'Drive back to Kochi', 'Trip concludes']),
    ],
  },
  {
    ...base,
    id: 75,
    title: 'Alleppey Houseboat & Kumarakom Backwaters',
    description: 'Three slow days on Kerala’s backwaters: Kumarakom’s bird sanctuary and Vembanad lake, then a night aboard a private houseboat through the Kuttanad canals.',
    duration: '3 Days',
    difficulty: 'Easy',
    image: img(75),
    category: 'leisure',
    location: 'Kerala',
    highlights: ['Private houseboat night', 'Kuttanad paddy canals', 'Kumarakom Bird Sanctuary', 'Vembanad lake sunset', 'Village canoe ride'],
    bestSeason: 'Sep–Mar',
    inclusions: [...PARTNER_INCLUSIONS, 'Lunch, dinner and breakfast on the houseboat'],
    faqs: faqs('September to March for pleasant weather; the monsoon (June–August) is lush and quiet but wet.'),
    itinerary: [
      day(1, 'Kochi to Kumarakom', ['Pickup from Kochi airport or station', 'Kumarakom Bird Sanctuary walk', 'Sunset by Vembanad lake'], 'Kumarakom', 'Kochi → Kumarakom (about 2 hours)'),
      day(2, 'Houseboat day', ['Board a private houseboat at Alleppey around noon', 'Cruise past paddy fields farmed below sea level', 'Lunch, dinner and breakfast on board'], 'Houseboat, Alleppey'),
      day(3, 'Departure', ['Disembark after breakfast', 'Optional village canoe ride', 'Drive to Kochi', 'Trip concludes']),
    ],
  },
  {
    ...base,
    id: 77,
    title: 'Varkala Cliffs, Kovalam & Trivandrum',
    description: 'Kerala’s south coast: Varkala’s red cliffs over the Arabian Sea, Kovalam’s lighthouse beach, a Poovar estuary boat ride and Trivandrum’s museums and temple.',
    duration: '4 Days',
    difficulty: 'Easy',
    image: img(77),
    category: 'leisure',
    location: 'Kerala',
    highlights: ['Varkala North Cliff', 'Papanasam beach', 'Kovalam Lighthouse Beach', 'Poovar estuary boat ride', 'Napier Museum, Trivandrum'],
    bestSeason: 'Oct–Mar',
    faqs: faqs('October to March for calm seas and sunny days.', [TEMPLE_ETIQUETTE]),
    itinerary: [
      day(1, 'Trivandrum to Varkala', ['Pickup from Trivandrum airport or station', 'Varkala North Cliff walk', 'Papanasam beach and Janardhana Swamy Temple', 'Sunset from the cliff'], 'Varkala', 'Trivandrum → Varkala (about 1.5 hours)'),
      day(2, 'Varkala at leisure', ['Kappil beach, where the backwater meets the sea', 'Optional Ayurvedic massage', 'Cliff-top cafés in the evening'], 'Varkala'),
      day(3, 'Kovalam and Poovar', ['Drive to Kovalam', 'Lighthouse Beach', 'Boat ride on the Poovar estuary'], 'Kovalam'),
      day(4, 'Trivandrum and departure', ['Napier Museum and gardens', 'Optional darshan at Sri Padmanabhaswamy Temple (Hindus only, strict dress code)', 'Drop at Trivandrum airport or station']),
    ],
  },
  {
    ...base,
    id: 94,
    title: 'Kerala Honeymoon: Munnar, Thekkady & Houseboat',
    description: 'Six unhurried days for two: Munnar’s tea hills, Thekkady’s spice gardens, a private houseboat night at Alleppey and a last evening by the sea at Marari.',
    duration: '6 Days',
    difficulty: 'Easy',
    image: img(94),
    category: 'leisure',
    location: 'Kerala',
    highlights: ['Two nights in Munnar', 'Tea estate walk', 'Periyar lake boat ride', 'Private houseboat night', 'Marari Beach'],
    bestSeason: 'Sep–Mar',
    faqs: faqs('September to March, with the driest, coolest days from December to February. Hotels fill early around Christmas and New Year.'),
    itinerary: [
      day(1, 'Kochi to Munnar', ['Pickup from Kochi airport or station', 'Cheeyappara and Valara waterfalls on the way', 'Evening at leisure in the tea hills'], 'Munnar', 'Kochi → Munnar (about 4 hours)'),
      day(2, 'Munnar', ['Tea estate walk and Tea Museum', 'Eravikulam National Park (when open)', 'Mattupetty Dam and Kundala Lake'], 'Munnar'),
      day(3, 'Munnar to Thekkady', ['Drive through cardamom country', 'Spice garden walk', 'Optional Kathakali or Kalaripayattu show'], 'Thekkady', 'Munnar → Thekkady (about 3 hours)'),
      day(4, 'Private houseboat', ['Drive to Alleppey', 'Board a private houseboat around noon', 'Lunch, dinner and breakfast on board'], 'Houseboat, Alleppey', 'Thekkady → Alleppey (about 4 hours)'),
      day(5, 'Marari Beach', ['Disembark after breakfast', 'Short drive to Marari', 'Free afternoon and sunset on the beach'], 'Marari'),
      day(6, 'Departure', ['Drive to Kochi (about 1.5 hours)', 'Trip concludes']),
    ],
  },
  {
    ...base,
    id: 95,
    title: 'Wayanad Hills & Kozhikode Coast',
    description: 'North Kerala’s green plateau and its old spice port: Kozhikode beach and food streets, the hairpin climb to Wayanad, Pookode Lake, Banasura Sagar Dam and the prehistoric carvings of Edakkal Caves.',
    duration: '4 Days',
    difficulty: 'Moderate',
    image: img(95),
    category: 'adventure',
    location: 'Kerala',
    highlights: ['Kozhikode Beach and food streets', 'Lakkidi viewpoint', 'Pookode Lake', 'Banasura Sagar Dam', 'Edakkal Caves', 'Coffee and tea estates'],
    bestSeason: 'Oct–May',
    faqs: faqs('October to May. Heavy rain from June to September can close waterfalls, treks and the ghat road at short notice.', [{ q: 'Are all the sights in Wayanad open?', a: 'Edakkal Caves close on Mondays, and entry to waterfalls, treks and forest areas is limited and depends on the weather and the forest department. We check the day’s position and adjust the order of visits.' }]),
    itinerary: [
      day(1, 'Kozhikode', ['Pickup from Kozhikode airport or station', 'Mananchira Square and SM Street', 'Sunset and snacks on Kozhikode Beach'], 'Kozhikode'),
      day(2, 'Up to Wayanad', ['Thamarassery ghat road and Lakkidi viewpoint', 'Pookode Lake', 'Banasura Sagar Dam'], 'Wayanad', 'Kozhikode → Wayanad (about 2.5 hours)'),
      day(3, 'Caves and forest', ['Edakkal Caves (closed on Mondays)', 'Jeep safari at Muthanga or Soochipara Falls, when open', 'Coffee estate walk'], 'Wayanad'),
      day(4, 'Departure', ['Tea estate stop', 'Drive back to Kozhikode', 'Trip concludes']),
    ],
  },
  {
    ...base,
    id: 96,
    title: 'Munnar, Vagamon & Thekkady Hills',
    description: 'Three hill stops in one loop from Kochi: Munnar’s tea estates, Thekkady’s spice gardens and Periyar lake, and the quieter meadows and pine forest of Vagamon.',
    duration: '5 Days',
    difficulty: 'Easy',
    image: img(96),
    category: 'leisure',
    location: 'Kerala',
    highlights: ['Munnar tea estates', 'Mattupetty Dam', 'Periyar lake boat ride', 'Vagamon meadows', 'Pine forest', 'Thangalpara'],
    bestSeason: 'Sep–May',
    faqs: faqs('September to May. Vagamon is often in thick mist during the June–August monsoon.'),
    itinerary: [
      day(1, 'Kochi to Munnar', ['Pickup from Kochi airport or station', 'Waterfalls and a spice stop on the way up', 'Evening at leisure'], 'Munnar', 'Kochi → Munnar (about 4 hours)'),
      day(2, 'Munnar', ['Eravikulam National Park (when open)', 'Tea Museum', 'Mattupetty Dam, Echo Point and Kundala Lake'], 'Munnar'),
      day(3, 'Munnar to Thekkady', ['Drive through cardamom hills', 'Spice garden walk', 'Afternoon boat ride on Periyar lake, subject to tickets'], 'Thekkady', 'Munnar → Thekkady (about 3 hours)'),
      day(4, 'Vagamon', ['Drive to Vagamon', 'Meadows and pine forest', 'Thangalpara rock and viewpoint'], 'Vagamon', 'Thekkady → Vagamon (about 2 hours)'),
      day(5, 'Departure', ['Morning at leisure', 'Drive to Kochi (about 3.5 hours)', 'Trip concludes']),
    ],
  },
  {
    ...base,
    id: 97,
    title: 'Kannur, Bekal & Theyyam: North Kerala',
    description: 'The Kerala most trips miss: Kannur’s beaches and St Angelo Fort, a Theyyam ritual in season, the sea walls of Bekal Fort and the quiet Valiyaparamba backwaters.',
    duration: '5 Days',
    difficulty: 'Easy',
    image: img(97),
    category: 'cultural',
    location: 'Kerala',
    highlights: ['Theyyam ritual, in season', 'St Angelo Fort', 'Muzhappilangad drive-in beach', 'Parassinikkadavu Muthappan Temple', 'Bekal Fort', 'Valiyaparamba backwaters'],
    bestSeason: 'Nov–Mar',
    faqs: faqs('November to March. Theyyam is a living temple ritual held on local festival dates, mostly from November to April, so we plan the day around what is on.', [{ q: 'Will we definitely see Theyyam?', a: 'It depends on the temple calendar for your dates. We check it before you travel. Please dress modestly, keep a respectful distance and ask before taking photos.' }]),
    itinerary: [
      day(1, 'Kannur', ['Pickup from Kannur airport or station', 'St Angelo Fort', 'Sunset at Payyambalam Beach'], 'Kannur'),
      day(2, 'Theyyam and the coast', ['Parassinikkadavu Muthappan Temple', 'Theyyam at a village shrine, when dates match', 'Muzhappilangad drive-in beach'], 'Kannur'),
      day(3, 'To Bekal', ['Drive up the coast', 'Bekal Fort and beach'], 'Bekal', 'Kannur → Bekal (about 2 hours)'),
      day(4, 'Valiyaparamba backwaters', ['Boat trip on the Valiyaparamba backwaters', 'Afternoon at leisure by the sea'], 'Bekal'),
      day(5, 'Departure', ['Drop at Kannur or Mangaluru airport (about 2 hours)', 'Trip concludes']),
    ],
  },
  {
    ...base,
    id: 98,
    title: 'Kochi, Athirappilly & Guruvayur Short Break',
    description: 'Four easy days around Kochi: Fort Kochi’s lanes, Athirappilly and Vazhachal falls, Thrissur’s Vadakkunnathan Temple and early darshan at Guruvayur.',
    duration: '4 Days',
    difficulty: 'Easy',
    image: img(98),
    category: 'cultural',
    location: 'Kerala',
    highlights: ['Fort Kochi and Chinese fishing nets', 'Athirappilly Falls', 'Vazhachal Falls', 'Vadakkunnathan Temple, Thrissur', 'Guruvayur Sri Krishna Temple'],
    bestSeason: 'Aug–Mar',
    faqs: faqs('August to March. The falls are fullest just after the monsoon and thinner from February.', [TEMPLE_ETIQUETTE]),
    itinerary: [
      day(1, 'Kochi', ['Pickup from Kochi airport or station', 'Fort Kochi walk and Chinese fishing nets', 'Mattancherry Palace and Jew Town'], 'Kochi'),
      day(2, 'Athirappilly Falls', ['Drive to Athirappilly', 'Athirappilly and Vazhachal falls', 'Continue to Thrissur'], 'Thrissur', 'Kochi → Athirappilly (about 2 hours)'),
      day(3, 'Thrissur and Guruvayur', ['Vadakkunnathan Temple', 'Drive to Guruvayur', 'Evening at Guruvayur Sri Krishna Temple'], 'Guruvayur'),
      day(4, 'Departure', ['Early morning darshan', 'Drive to Kochi (about 2.5 hours)', 'Trip concludes']),
    ],
  },
];

// ── Himachal Pradesh & Spiti ───────────────────────────────────────────────
const himachal: TourPackage[] = [
  {
    ...base,
    id: 65,
    title: 'Spiti Valley Circuit via Kinnaur',
    description: 'The full Spiti loop from Shimla to Manali: Kinnaur’s Sangla and Chitkul, Nako, the thousand-year-old Tabo monastery, Kaza’s high villages, Chandratal lake and the Atal Tunnel.',
    duration: '9 Days',
    difficulty: 'Challenging',
    image: img(65),
    category: 'adventure',
    location: 'Himachal Pradesh',
    highlights: ['Chitkul and Sangla valley', 'Tabo Monastery', 'Key Monastery', 'Langza, Hikkim and Komic villages', 'Chicham bridge', 'Chandratal lake', 'Kunzum Pass'],
    bestSeason: 'Jun–Oct',
    faqs: faqs('June to early October, when Kunzum Pass and the Chandratal road are usually open. Snowfall can close the pass earlier in some years.', [
      { q: 'How high does this trip go?', a: 'Most of the route is above 3,000 m and Kunzum Pass is about 4,550 m. The loop goes up gradually through Kinnaur so your body can adjust; a buffer day is wise, and travellers with heart or lung conditions should check with a doctor first.' },
    ]),
    itinerary: [
      day(1, 'Arrive in Shimla', ['Pickup from Chandigarh airport or station', 'Drive up to Shimla (about 4 hours)', 'Evening on the Mall Road and the Ridge'], 'Shimla'),
      day(2, 'Shimla to Sangla', ['Drive via Narkanda along the Sutlej valley', 'Enter Kinnaur', 'Kamru Fort in the evening'], 'Sangla', 'Shimla → Sangla (about 8 hours)'),
      day(3, 'Chitkul and Kalpa', ['Morning at Chitkul, the last village on the road toward the Tibet border', 'Drive to Kalpa', 'Kinner Kailash range at sunset'], 'Kalpa'),
      day(4, 'Kalpa to Tabo via Nako', ['Khab, where the Spiti meets the Sutlej', 'Nako village and lake', 'Tabo Monastery, founded in 996 CE'], 'Tabo', 'Kalpa → Nako → Tabo'),
      day(5, 'Dhankar and on to Kaza', ['Dhankar Monastery on its cliff', 'Optional hike to Dhankar lake', 'Pin Valley detour', 'Arrive in Kaza'], 'Kaza'),
      day(6, 'Kaza’s high villages', ['Key Monastery', 'Kibber and the Chicham bridge', 'Langza’s Buddha statue and fossil slopes', 'Hikkim, one of the world’s highest post offices, and Komic'], 'Kaza'),
      day(7, 'Kunzum Pass to Chandratal', ['Drive over Kunzum Pass', 'Walk to Chandratal, the moon lake', 'Night in a lakeside camp (seasonal)'], 'Chandratal camps'),
      day(8, 'Chandratal to Manali', ['Drive via Batal and Gramphu', 'Through the Atal Tunnel', 'Evening in Old Manali'], 'Manali'),
      day(9, 'Departure', ['Drop at Bhuntar airport or the Manali bus stand', 'Trip concludes']),
    ],
  },
  {
    ...base,
    id: 67,
    title: 'Winter Spiti Snow Expedition',
    description: 'Spiti under snow, reached through Kinnaur when the Manali side is closed: frozen villages, Key Monastery in winter and a chance of snow-leopard sightings with local trackers near Kibber.',
    duration: '8 Days',
    difficulty: 'Challenging',
    image: img(67),
    category: 'adventure',
    location: 'Himachal Pradesh',
    highlights: ['Spiti in deep winter', 'Key Monastery in snow', 'Snow-leopard tracking near Kibber', 'Frozen Langza and Hikkim', 'Kinnaur valley drive'],
    bestSeason: 'Jan–Mar',
    faqs: faqs('January to March. Night temperatures in Kaza can fall below −20°C, and roads close after heavy snowfall, so dates stay flexible.', [
      { q: 'Will I see a snow leopard?', a: 'Sightings are possible with local trackers in winter, but never guaranteed: the cats are rare and shy.' },
    ]),
    itinerary: [
      day(1, 'Arrive in Shimla', ['Pickup from Chandigarh', 'Drive up to Shimla', 'Gear check and briefing'], 'Shimla'),
      day(2, 'Shimla to Kalpa', ['Long drive along the Sutlej through Kinnaur', 'Kinner Kailash views from Kalpa'], 'Kalpa'),
      day(3, 'Kalpa to Tabo', ['Nako village under snow', 'Tabo Monastery'], 'Tabo'),
      day(4, 'Tabo to Kaza', ['Dhankar Monastery', 'Arrive in Kaza and rest'], 'Kaza'),
      day(5, 'Kibber and Key', ['Key Monastery in winter', 'Snow-leopard tracking with local spotters near Kibber'], 'Kaza'),
      day(6, 'Langza, Hikkim and Komic', ['Snowbound high villages', 'Homestay lunch with a local family'], 'Kaza'),
      day(7, 'Kaza back to Kinnaur', ['Return drive through Spiti and Kinnaur'], 'Kalpa or Rampur'),
      day(8, 'Back to Chandigarh', ['Drive to Shimla and on to Chandigarh', 'Trip concludes']),
    ],
  },
  {
    ...base,
    id: 66,
    title: 'Shimla, Manali & Solang Classic',
    description: 'Himachal’s classic pair: colonial Shimla and Kufri, then Manali’s Old Town, Hadimba Temple, Solang Valley and a drive through the Atal Tunnel to Sissu.',
    duration: '6 Days',
    difficulty: 'Easy',
    image: img(66),
    category: 'leisure',
    location: 'Himachal Pradesh',
    highlights: ['Shimla Mall Road and the Ridge', 'Kufri', 'Solang Valley', 'Atal Tunnel to Sissu', 'Hadimba Temple', 'Old Manali'],
    bestSeason: 'Mar–Jun, Sep–Dec',
    faqs: faqs('March to June and September to December; December to February brings snow in Manali and Solang, with some road closures.'),
    itinerary: [
      day(1, 'Arrive in Shimla', ['Pickup from Chandigarh', 'Mall Road, the Ridge and Christ Church'], 'Shimla'),
      day(2, 'Kufri and Jakhu', ['Kufri', 'Jakhu Temple', 'Evening at leisure'], 'Shimla'),
      day(3, 'Shimla to Manali', ['Drive via Mandi and the Kullu valley', 'Optional river rafting near Kullu (seasonal)'], 'Manali', 'Shimla → Manali (about 8 hours)'),
      day(4, 'Solang and Sissu', ['Solang Valley', 'Through the Atal Tunnel to Sissu (weather permitting)'], 'Manali'),
      day(5, 'Manali town', ['Hadimba Temple', 'Vashisht hot springs', 'Old Manali and the Mall Road'], 'Manali'),
      day(6, 'Departure', ['Drop at Bhuntar airport or the Manali bus stand', 'Trip concludes']),
    ],
  },
];

// ── Tamil Nadu & Kodaikanal ────────────────────────────────────────────────
const tamilNadu: TourPackage[] = [
  {
    ...base,
    id: 85,
    title: 'Kodaikanal & Madurai: Hills and Temples',
    description: 'Madurai’s Meenakshi Amman Temple, then up to Kodaikanal in the Palani hills: the lake, Coaker’s Walk, Pillar Rocks, pine forests and the farming village of Poombarai.',
    duration: '5 Days',
    difficulty: 'Easy',
    image: img(85),
    category: 'leisure',
    location: 'Tamil Nadu',
    highlights: ['Meenakshi Amman Temple', 'Kodai Lake', 'Coaker’s Walk', 'Pillar Rocks', 'Pine forest', 'Poombarai village'],
    bestSeason: 'Oct–Jun',
    faqs: faqs('October to June. Kodaikanal is cool all year; April–June is the busiest season.', [TEMPLE_ETIQUETTE]),
    itinerary: [
      day(1, 'Arrive in Madurai', ['Pickup from Madurai airport or station', 'Thirumalai Nayak Palace', 'Evening at Meenakshi Amman Temple'], 'Madurai'),
      day(2, 'Madurai to Kodaikanal', ['Ghat-road drive into the Palani hills (about 4 hours)', 'Silver Cascade falls', 'Kodai Lake: boating or cycling', 'Sunset on Coaker’s Walk'], 'Kodaikanal'),
      day(3, 'Kodaikanal viewpoints', ['Pillar Rocks', 'Guna Caves (viewed from the trail)', 'Pine forest and Moir Point', 'Berijam Lake (forest-department permit, limited vehicles a day)'], 'Kodaikanal'),
      day(4, 'Poombarai and Mannavanur', ['Terraced farms of Poombarai village', 'Mannavanur lake and grasslands'], 'Kodaikanal'),
      day(5, 'Departure', ['Drive back to Madurai', 'Trip concludes']),
    ],
  },
  {
    ...base,
    id: 86,
    title: 'Ooty & Coonoor: Nilgiri Mountain Railway',
    description: 'The Nilgiris by toy train: Ooty’s lake and botanical garden, Doddabetta peak, tea factories, and the UNESCO-listed Nilgiri Mountain Railway down to Coonoor.',
    duration: '5 Days',
    difficulty: 'Easy',
    image: img(86),
    category: 'leisure',
    location: 'Tamil Nadu',
    highlights: ['Nilgiri Mountain Railway (UNESCO)', 'Doddabetta Peak', 'Government Botanical Garden', 'Tea factory visit', 'Dolphin’s Nose, Coonoor', 'Pykara Falls'],
    bestSeason: 'Oct–Jun',
    faqs: faqs('October to June; April–May is peak season. Toy-train seats are limited and are booked in advance once your dates are fixed.'),
    itinerary: [
      day(1, 'Coimbatore to Ooty', ['Pickup from Coimbatore airport or station', 'Drive up via Mettupalayam (about 3 hours)', 'Evening by Ooty Lake'], 'Ooty'),
      day(2, 'Ooty', ['Government Botanical Garden', 'Doddabetta Peak', 'Tea factory and museum', 'Rose Garden'], 'Ooty'),
      day(3, 'Toy train to Coonoor', ['Nilgiri Mountain Railway, Ooty to Coonoor', 'Sim’s Park', 'Dolphin’s Nose and Lamb’s Rock'], 'Coonoor'),
      day(4, 'Pykara', ['Pykara Falls and lake', 'Pine forest and Shooting Point'], 'Ooty'),
      day(5, 'Departure', ['Drive to Coimbatore', 'Trip concludes']),
    ],
  },
  {
    ...base,
    id: 87,
    title: 'Mahabalipuram, Pondicherry & Chennai Heritage Coast',
    description: 'Tamil Nadu’s coast: Chennai’s temples and Marina, Mahabalipuram’s UNESCO-listed shore temples and rock carvings, Pondicherry’s French Quarter and Auroville.',
    duration: '5 Days',
    difficulty: 'Easy',
    image: img(87),
    category: 'cultural',
    location: 'Tamil Nadu',
    highlights: ['Shore Temple, Mahabalipuram (UNESCO)', 'Pancha Rathas', 'Arjuna’s Penance', 'Pondicherry French Quarter', 'Auroville', 'Kapaleeshwarar Temple'],
    bestSeason: 'Nov–Feb',
    faqs: faqs('November to February, after the northeast monsoon and before the heat.', [TEMPLE_ETIQUETTE]),
    itinerary: [
      day(1, 'Chennai', ['Pickup from Chennai airport or station', 'Kapaleeshwarar Temple, Mylapore', 'Marina Beach at sunset'], 'Chennai'),
      day(2, 'Mahabalipuram', ['DakshinaChitra heritage village on the way', 'Shore Temple, Pancha Rathas and Arjuna’s Penance'], 'Mahabalipuram'),
      day(3, 'To Pondicherry', ['Coastal drive to Pondicherry', 'French Quarter walk and the Promenade', 'Sri Aurobindo Ashram'], 'Pondicherry'),
      day(4, 'Auroville', ['Auroville visitor centre and Matrimandir viewing point', 'Afternoon at Paradise Beach'], 'Pondicherry'),
      day(5, 'Departure', ['Drive to Chennai (about 3 hours)', 'Trip concludes']),
    ],
  },
  {
    ...base,
    id: 100,
    title: 'Ooty, Kodaikanal & Munnar: Three Hill Stations',
    description: 'South India’s three best-known hill stations in one private road trip: the Nilgiri toy train at Ooty, Kodaikanal’s lake and pine forests, and the tea hills of Munnar.',
    duration: '8 Days',
    difficulty: 'Easy',
    image: img(100),
    category: 'leisure',
    location: 'Tamil Nadu',
    highlights: ['Nilgiri Mountain Railway (UNESCO)', 'Doddabetta Peak', 'Kodai Lake', 'Pillar Rocks', 'Munnar tea estates', 'Eravikulam National Park'],
    bestSeason: 'Oct–Jun',
    faqs: faqs('October to June. April and May are the busiest months, so book hotels and toy-train seats early.', [E_PASS]),
    itinerary: [
      day(1, 'Coimbatore to Ooty', ['Pickup from Coimbatore airport or station', 'Drive up into the Nilgiris', 'Evening by Ooty Lake'], 'Ooty', 'Coimbatore → Ooty (about 3 hours)'),
      day(2, 'Ooty', ['Government Botanical Garden', 'Doddabetta Peak', 'Tea factory visit'], 'Ooty'),
      day(3, 'Toy train to Coonoor', ['Nilgiri Mountain Railway to Coonoor, subject to seats', 'Sim’s Park', 'Dolphin’s Nose viewpoint'], 'Ooty'),
      day(4, 'Ooty to Kodaikanal', ['Long drive across the plains, with a lunch stop', 'Evening at leisure'], 'Kodaikanal', 'Ooty → Kodaikanal (about 7 hours)'),
      day(5, 'Kodaikanal', ['Coaker’s Walk', 'Pillar Rocks and pine forest', 'Boating on Kodai Lake'], 'Kodaikanal'),
      day(6, 'Kodaikanal to Munnar', ['Drive down to Theni and up through Bodimettu', 'Tea estate views on the way in'], 'Munnar', 'Kodaikanal → Munnar (about 6 hours)'),
      day(7, 'Munnar', ['Eravikulam National Park (when open)', 'Tea Museum', 'Mattupetty Dam and Echo Point'], 'Munnar'),
      day(8, 'Departure', ['Drive to Kochi (about 4 hours)', 'Trip concludes']),
    ],
  },
];

// ── Temple circuits ────────────────────────────────────────────────────────
const temples: TourPackage[] = [
  {
    ...base,
    id: 90,
    title: 'Madurai, Rameswaram & Kanyakumari Temple Trail',
    description: 'South India’s great pilgrimage line: Madurai’s Meenakshi Amman Temple, Rameswaram’s Ramanathaswamy corridors and Dhanushkodi, then sunrise at Kanyakumari.',
    duration: '6 Days',
    difficulty: 'Easy',
    image: img(90),
    category: 'cultural',
    location: 'Tamil Nadu',
    highlights: ['Meenakshi Amman Temple', 'Ramanathaswamy Temple corridors', 'Pamban Bridge', 'Dhanushkodi', 'Vivekananda Rock Memorial', 'Suchindram Temple'],
    bestSeason: 'Oct–Mar',
    faqs: faqs('October to March for cooler weather.', [TEMPLE_ETIQUETTE]),
    itinerary: [
      day(1, 'Madurai', ['Pickup from Madurai airport or station', 'Meenakshi Amman Temple', 'Night ceremony when the deity is carried to the bed chamber'], 'Madurai'),
      day(2, 'To Rameswaram', ['Drive across the Pamban Bridge (about 4 hours)', 'Ramanathaswamy Temple and its long corridors'], 'Rameswaram'),
      day(3, 'Dhanushkodi', ['Dhanushkodi ghost town and Arichal Munai', 'Dr APJ Abdul Kalam National Memorial'], 'Rameswaram'),
      day(4, 'To Kanyakumari', ['Drive down the coast (about 5 hours)', 'Sunset at the southern tip of India'], 'Kanyakumari'),
      day(5, 'Kanyakumari', ['Sunrise at the shore', 'Ferry to the Vivekananda Rock Memorial and Thiruvalluvar Statue', 'Kumari Amman Temple', 'Suchindram Thanumalayan Temple'], 'Kanyakumari'),
      day(6, 'Departure', ['Drop at Trivandrum airport (about 2.5 hours) or Kanyakumari station', 'Trip concludes']),
    ],
  },
  {
    ...base,
    id: 91,
    title: 'Great Living Chola Temples & Navagraha Circuit',
    description: 'The Chola heartland: Srirangam, the three UNESCO-listed Great Living Chola Temples at Thanjavur, Darasuram and Gangaikonda Cholapuram, and the nine Navagraha temples around Kumbakonam.',
    duration: '5 Days',
    difficulty: 'Easy',
    image: img(91),
    category: 'cultural',
    location: 'Tamil Nadu',
    highlights: ['Brihadeeswarar Temple, Thanjavur (UNESCO)', 'Airavatesvara Temple, Darasuram (UNESCO)', 'Gangaikonda Cholapuram (UNESCO)', 'Navagraha temples', 'Srirangam Ranganathaswamy Temple'],
    bestSeason: 'Oct–Mar',
    faqs: faqs('October to March for cooler weather.', [TEMPLE_ETIQUETTE]),
    itinerary: [
      day(1, 'Tiruchirappalli', ['Pickup from Trichy airport or station', 'Srirangam Ranganathaswamy Temple', 'Rockfort Ucchi Pillayar Temple at sunset'], 'Trichy'),
      day(2, 'Thanjavur', ['Brihadeeswarar Temple', 'Thanjavur Palace and Saraswati Mahal Library', 'Thanjavur art-plate workshop'], 'Kumbakonam'),
      day(3, 'Chola masterpieces', ['Airavatesvara Temple, Darasuram', 'Gangaikonda Cholapuram'], 'Kumbakonam'),
      day(4, 'Navagraha circuit', ['The nine planetary temples around Kumbakonam, usually covered in one long day'], 'Kumbakonam'),
      day(5, 'Departure', ['Drive back to Trichy', 'Trip concludes']),
    ],
  },
  {
    ...base,
    id: 92,
    title: 'Pancha Bhoota Sthalam: The Five Elements Temples',
    description: 'The five Shiva temples of the elements: earth at Kanchipuram, air at Sri Kalahasti, fire at Tiruvannamalai, space at Chidambaram and water at Thiruvanaikaval.',
    duration: '6 Days',
    difficulty: 'Easy',
    image: img(92),
    category: 'cultural',
    location: 'Tamil Nadu',
    highlights: ['Ekambareswarar Temple, Kanchipuram (earth)', 'Srikalahasteeswara Temple (air)', 'Arunachaleswarar Temple, Tiruvannamalai (fire)', 'Thillai Nataraja Temple, Chidambaram (space)', 'Jambukeswarar Temple, Thiruvanaikaval (water)'],
    bestSeason: 'Oct–Mar',
    faqs: faqs('October to March. Tiruvannamalai is busiest on full-moon nights, when pilgrims walk the hill path.', [TEMPLE_ETIQUETTE]),
    itinerary: [
      day(1, 'Chennai to Kanchipuram', ['Pickup from Chennai airport or station', 'Ekambareswarar Temple (earth)', 'Kailasanathar Temple and a silk-weaving visit'], 'Kanchipuram'),
      day(2, 'Sri Kalahasti', ['Drive to Sri Kalahasti, Andhra Pradesh (about 3 hours)', 'Srikalahasteeswara Temple (air)'], 'Sri Kalahasti or Tirupati'),
      day(3, 'Tiruvannamalai', ['Drive to Tiruvannamalai', 'Arunachaleswarar Temple (fire)', 'Optional walk on the 14 km Girivalam path'], 'Tiruvannamalai'),
      day(4, 'Chidambaram', ['Drive to Chidambaram (about 3 hours)', 'Thillai Nataraja Temple (space)'], 'Chidambaram'),
      day(5, 'Thiruvanaikaval and Srirangam', ['Drive to Trichy', 'Jambukeswarar Temple (water)', 'Srirangam Ranganathaswamy Temple'], 'Trichy'),
      day(6, 'Departure', ['Drop at Trichy airport or station', 'Trip concludes']),
    ],
  },
  {
    ...base,
    id: 93,
    title: 'Kerala Temple Trail: Guruvayur to Padmanabhaswamy',
    description: 'Kerala’s great temples from north to south: Guruvayur, Thrissur’s Vadakkunnathan, Vaikom and Ambalappuzha, ending at Sri Padmanabhaswamy in Thiruvananthapuram.',
    duration: '5 Days',
    difficulty: 'Easy',
    image: img(93),
    category: 'cultural',
    location: 'Kerala',
    highlights: ['Guruvayur Sri Krishna Temple', 'Vadakkunnathan Temple, Thrissur', 'Vaikom Mahadeva Temple', 'Ambalappuzha Sri Krishna Temple', 'Sri Padmanabhaswamy Temple'],
    bestSeason: 'Sep–Mar',
    faqs: faqs('September to March; the June–August monsoon is very wet.', [TEMPLE_ETIQUETTE]),
    itinerary: [
      day(1, 'Kochi to Guruvayur', ['Pickup from Kochi airport or station', 'Guruvayur Sri Krishna Temple', 'Punnathur Kotta elephant sanctuary'], 'Guruvayur'),
      day(2, 'Thrissur', ['Vadakkunnathan Temple', 'Drive south toward Kottayam'], 'Kottayam'),
      day(3, 'Vaikom and Ambalappuzha', ['Vaikom Mahadeva Temple', 'Ambalappuzha Sri Krishna Temple, known for its palpayasam'], 'Alleppey'),
      day(4, 'To Thiruvananthapuram', ['Drive south (about 3.5 hours)', 'Attukal Bhagavathy Temple'], 'Thiruvananthapuram'),
      day(5, 'Padmanabhaswamy and departure', ['Morning darshan at Sri Padmanabhaswamy Temple (Hindus only, strict dress code)', 'Drop at Trivandrum airport or station']),
    ],
  },
  {
    ...base,
    id: 101,
    title: 'Madurai & Rameswaram Short Pilgrimage',
    description: 'A three-day pilgrimage for a long weekend: Madurai’s Meenakshi Amman Temple, Rameswaram’s Ramanathaswamy Temple and its 22 holy wells, and the road to Dhanushkodi.',
    duration: '3 Days',
    difficulty: 'Easy',
    image: img(101),
    category: 'cultural',
    location: 'Tamil Nadu',
    highlights: ['Meenakshi Amman Temple', 'Ramanathaswamy Temple', '22 holy wells (theerthams)', 'Pamban Bridge', 'Dhanushkodi'],
    bestSeason: 'Oct–Mar',
    faqs: faqs('October to March for cooler weather. New-moon days (Amavasya) are very crowded at Rameswaram.', [TEMPLE_ETIQUETTE]),
    itinerary: [
      day(1, 'Madurai', ['Pickup from Madurai airport or station', 'Thirumalai Nayak Palace', 'Evening at Meenakshi Amman Temple'], 'Madurai'),
      day(2, 'Rameswaram', ['Drive across to Rameswaram island', 'Ramanathaswamy Temple and the 22 holy wells', 'Dhanushkodi and Arichal Munai'], 'Rameswaram', 'Madurai → Rameswaram (about 3.5 hours)'),
      day(3, 'Departure', ['Sunrise at Agni Theertham', 'Dr APJ Abdul Kalam National Memorial', 'Drive back to Madurai', 'Trip concludes']),
    ],
  },
  {
    ...base,
    id: 102,
    title: 'Tiruvannamalai, Kanchipuram & Mahabalipuram',
    description: 'Four days from Chennai: the rock-cut monuments of Mahabalipuram, Kanchipuram’s great temples and silk looms, and Tiruvannamalai with its walk around Arunachala hill.',
    duration: '4 Days',
    difficulty: 'Easy',
    image: img(102),
    category: 'cultural',
    location: 'Tamil Nadu',
    highlights: ['Shore Temple, Mahabalipuram (UNESCO)', 'Ekambareswarar Temple, Kanchipuram', 'Kanchipuram silk weavers', 'Arunachaleswarar Temple', 'Girivalam walk (14 km)', 'Sri Ramanasramam'],
    bestSeason: 'Oct–Mar',
    faqs: faqs('October to March. Full-moon nights and Karthigai Deepam (November or December) are the great Girivalam dates, with very large crowds.', [TEMPLE_ETIQUETTE, { q: 'Do we have to walk the full Girivalam?', a: 'No. The full circuit is about 14 km and usually takes four to five hours. You can walk part of it, or go round by vehicle on ordinary days.' }]),
    itinerary: [
      day(1, 'Chennai to Mahabalipuram', ['Pickup from Chennai airport or station', 'Shore Temple, Pancha Rathas and Arjuna’s Penance'], 'Mahabalipuram', 'Chennai → Mahabalipuram (about 1.5 hours)'),
      day(2, 'Kanchipuram', ['Ekambareswarar and Kailasanathar temples', 'Varadharaja Perumal Temple', 'Visit to a silk-weaving workshop'], 'Kanchipuram', 'Mahabalipuram → Kanchipuram (about 2 hours)'),
      day(3, 'Tiruvannamalai', ['Arunachaleswarar Temple', 'Evening Girivalam walk around Arunachala hill'], 'Tiruvannamalai', 'Kanchipuram → Tiruvannamalai (about 3 hours)'),
      day(4, 'Departure', ['Morning at Sri Ramanasramam', 'Drive to Chennai (about 4.5 hours)', 'Trip concludes']),
    ],
  },
  {
    ...base,
    id: 103,
    title: 'Trichy, Thanjavur & Velankanni',
    description: 'River-delta temples and a coastal shrine: Srirangam and the Rockfort at Trichy, Thanjavur’s Big Temple, then the Basilica of Our Lady at Velankanni and Nagore Dargah.',
    duration: '4 Days',
    difficulty: 'Easy',
    image: img(103),
    category: 'cultural',
    location: 'Tamil Nadu',
    highlights: ['Srirangam Ranganathaswamy Temple', 'Rockfort Ucchi Pillayar Temple', 'Brihadeeswarar Temple, Thanjavur (UNESCO)', 'Basilica of Our Lady of Good Health, Velankanni', 'Nagore Dargah'],
    bestSeason: 'Oct–Mar',
    faqs: faqs('October to March; carry an umbrella in November and December. Velankanni’s annual feast runs from 29 August to 8 September and is extremely busy.', [TEMPLE_ETIQUETTE]),
    itinerary: [
      day(1, 'Tiruchirappalli', ['Pickup from Trichy airport or station', 'Srirangam Ranganathaswamy Temple', 'Rockfort at sunset'], 'Trichy'),
      day(2, 'Thanjavur', ['Brihadeeswarar Temple', 'Thanjavur Palace and Saraswati Mahal Library'], 'Thanjavur', 'Trichy → Thanjavur (about 1.5 hours)'),
      day(3, 'Velankanni and Nagore', ['Basilica of Our Lady of Good Health', 'Nagore Dargah', 'Evening by the sea'], 'Velankanni', 'Thanjavur → Velankanni (about 2.5 hours)'),
      day(4, 'Departure', ['Morning prayers at the basilica, if you wish', 'Drive to Trichy (about 4 hours)', 'Trip concludes']),
    ],
  },
  {
    ...base,
    id: 104,
    title: 'Arupadai Veedu: Six Abodes of Murugan',
    description: 'All six abodes of Lord Murugan in one private pilgrimage: Thiruthani, Swamimalai, Palani, Thiruparankundram, Pazhamudircholai and Tiruchendur by the sea.',
    duration: '6 Days',
    difficulty: 'Moderate',
    image: img(104),
    category: 'cultural',
    location: 'Tamil Nadu',
    highlights: ['Thiruthani', 'Swamimalai', 'Palani', 'Thiruparankundram', 'Pazhamudircholai', 'Tiruchendur seashore temple'],
    bestSeason: 'Oct–Mar',
    faqs: faqs('October to March. Thaipusam (January or February), Panguni Uthiram and Skanda Sashti draw very large crowds, so tell us if you want to come for a festival or avoid it.', [TEMPLE_ETIQUETTE, { q: 'Are there many steps?', a: 'Yes, at Palani, Thiruthani and Swamimalai. Palani also has a winch train and ropeway, which close at times for maintenance. Tell us if anyone in your group finds steps difficult.' }]),
    itinerary: [
      day(1, 'Chennai to Thiruthani', ['Pickup from Chennai airport or station', 'Thiruthani Murugan Temple', 'Continue to Kanchipuram'], 'Kanchipuram', 'Chennai → Thiruthani (about 2.5 hours)'),
      day(2, 'Swamimalai', ['Drive south to Kumbakonam', 'Swamimalai Swaminathaswamy Temple'], 'Kumbakonam', 'Kanchipuram → Kumbakonam (about 5.5 hours)'),
      day(3, 'Palani', ['Drive west to Palani', 'Evening darshan at the hill temple'], 'Palani', 'Kumbakonam → Palani (about 5 hours)'),
      day(4, 'Madurai', ['Thiruparankundram Temple', 'Pazhamudircholai Temple', 'Meenakshi Amman Temple in the evening'], 'Madurai', 'Palani → Madurai (about 2.5 hours)'),
      day(5, 'Tiruchendur', ['Drive to the coast', 'Tiruchendur Subramanya Swamy Temple by the sea'], 'Tiruchendur', 'Madurai → Tiruchendur (about 3.5 hours)'),
      day(6, 'Departure', ['Sunrise darshan', 'Drop at Thoothukudi airport or Madurai', 'Trip concludes']),
    ],
  },
];

/** Display order inside the expansion: Kerala, Himachal & Spiti, Tamil Nadu & Kodaikanal, then temple circuits. */
export const indiaExpansionTours: TourPackage[] = [...kerala, ...himachal, ...tamilNadu, ...temples].map(withSouthPrice);

/** Puts the owner's rates, inclusions and price answers on the tours in southRates.ts; leaves the others as they are. */
function withSouthPrice(tour: TourPackage): TourPackage {
  const plan = SOUTH_PLANS[tour.id];
  const forTwo = tour.id === KERALA_HONEYMOON_ID;
  if (!plan && !forTwo) return tour;
  const price = forTwo ? rupees(KERALA_HONEYMOON.from / 2) : rupees(INTERSTATE_SOUTH.has(tour.id) ? interstatePrice(southPrice(plan.days)) : southPrice(plan.days));
  const cost = forTwo
    ? `${keralaHoneymoonLine}. That covers the car, four room nights and the houseboat night. Other meals are extra.`
    : `${price} per person for 4 guests, the minimum for this tour. That covers the car, driver and a private room for two each night. Meals are extra. For a different number of guests, ask the desk for a quote.`;
  return {
    ...tour,
    price,
    fixedPrice: true,
    pickupDrop: forTwo ? 'Kochi' : plan.from,
    groupSize: forTwo ? '2 people (Couples only)' : 'Min 4 travellers',
    inclusions: forTwo ? HONEYMOON_INCLUSIONS : SOUTH_INCLUSIONS,
    exclusions: forTwo ? HONEYMOON_EXCLUSIONS : SOUTH_EXCLUSIONS,
    ...(forTwo && {
      suitePrice: rupees(KERALA_HONEYMOON.to / 2),
      suiteOption: { name: 'the top houseboat type', nights: 'Houseboat night', standard: 'Standard houseboat' },
      mealsNote: 'All meals on the houseboat; other meals on request',
    }),
    faqs: [
      { q: forTwo ? 'How much does it cost for a couple?' : 'How much does this tour cost?', a: cost },
      { q: 'Can the itinerary be changed?', a: 'Yes. Every trip is private, so days, stays and pace can be adjusted. The price changes with the number of days.' },
      ...(tour.faqs ?? []).filter((f) => !/^(How much|Who runs|Can the itinerary)/.test(f.q)),
    ],
  };
}
