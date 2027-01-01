/**
 * Trending pages (owner approved 11 Dec 2026, from the SEO/AEO audit). Each page answers a question
 * people are searching now, with dated, sourced facts:
 *  - Christmas & New Year in Shillong: December peak; Agoda ranked Shillong 3rd for Northeast
 *    year-end searches (Outlook Traveller, 9 Jan 2026). XTSY's 2nd anniversary falls at Christmas.
 *  - Meghalaya permit question: stays must register guests with the state (June 2025); an entry
 *    registration point at Umling was announced in July 2026 but was reported as not yet in force in
 *    mid-November 2026. Meghalaya Tourism: Indian nationals usually need no permit.
 *  - Mechuka: Wikipedia interest +77% year on year (Sep–Nov 2026 vs 2025); Adventure Racing World
 *    Series qualifier there in November 2026 (NE Now, 3 Dec 2025).
 *  - Haa, Bhutan: Wikipedia interest +324%; "Haa: Lay Mi Lay" brand launched March 2026 (ANN).
 *  - Nepal (owner: "add more pages to support Nepal tourism"): Pashupatinath (165k Wikipedia views a
 *    year), Janakpur (62k), Chitwan (34k), Poon Hill (16k), and the Kathmandu–Pokhara journey.
 * Facts checked 11 Dec 2026. Road distances from Guwahati are OSRM. XTSY owns no stay outside New
 * Shillong Township: hotels elsewhere come from XTSY's accommodation network on its tours.
 */
import type { SEOPageData } from './seoPages';

type Page = Omit<SEOPageData, 'category' | 'schemaType'> & { quickAnswer: string };

const CHECKED = '11 Dec 2026';
const WA_NE = 'https://wa.me/918837317070?text=Hi%2C%20I%27d%20like%20help%20planning%20a%20Meghalaya%20trip';
const WA_NB = 'https://wa.me/918837317070?text=Hi%2C%20I%27d%20like%20help%20planning%20a%20Nepal%20or%20Bhutan%20trip';
const NEPAL_DOCS = 'Indian citizens need no visa for Nepal; carry an original Indian passport or Voter ID card.';

/** Northeast pages: Christmas in Shillong, the Meghalaya permit question, Mechuka. */
const NE_PAGES: Page[] = [
  {
    slug: 'christmas-in-shillong',
    title: 'Christmas & New Year in Shillong 2026: What to Expect',
    metaDescription: 'Christmas and New Year in Shillong: lit-up streets, midnight Mass, carols, weather, crowds and when to book. Plus where to stay in New Shillong Township.',
    h1: 'Christmas and New Year in Shillong',
    intro: 'Christmas is the biggest celebration of the year in Shillong. About three in four people in Meghalaya are Christian (2011 Census), so the whole city lights up: churches fill for midnight Mass on 24 December, carol groups go house to house, and Police Bazar and Laitumkhrah are strung with lights through the last two weeks of December. New Year follows a week later.',
    quickAnswer: 'Come between about 20 December and 1 January. Expect lit-up streets in Police Bazar and Laitumkhrah, midnight Mass on 24 December (the Cathedral of Mary Help of Christians in Laitumkhrah is the best known), cold nights of about 4–14°C, heavy traffic and full hotels. Book your stay and transport early, and expect some shops to close on 25 December.',
    sections: [
      { heading: 'What Christmas in Shillong looks like', content: 'The celebration is mostly religious and family-centred, with the city decorated for it.', listItems: [
        'Midnight Mass on 24 December in churches across the city; the Cathedral of Mary Help of Christians in Laitumkhrah draws the largest crowds',
        'Carol singing, often door to door, in the week before Christmas',
        'Lights and stars along Police Bazar, Laitumkhrah and the main church streets',
        'Christmas Day itself is quiet: many families stay home and some shops and restaurants close',
        'New Year’s Eve is busy in the city centre; on 1 January many local families head out for picnics, so spots near Shillong get crowded',
      ] },
      { heading: 'Weather and what to pack', content: 'December in Shillong is dry and cold: typically about 4–14°C, colder at night and early morning. Pack warm layers, a jacket for evenings outdoors and comfortable shoes for walking between churches and markets.', listItems: [] },
      { heading: 'Crowds, traffic and booking', content: 'The last ten days of December are peak season.', listItems: [
        'Book stays and Guwahati–Shillong transport as early as you can',
        'Allow extra time on the Guwahati–Shillong road and inside the city in the evenings',
        'Plan day trips (Cherrapunji, Dawki, Laitlum) for weekdays and leave early',
        'Confirm restaurant opening hours on 25 December and 1 January',
      ] },
      { heading: 'Christmas at XTSY, New Shillong Township', content: 'XTSY Travellers Hostel marks its second anniversary this Christmas. The property is about 12 km from Police Bazar, so it is quiet at night while the city centre is a cab ride away.', listItems: [
        'Bonfire every night for in-house guests, open till late',
        'TAB Bistro on site: dinner 4:30–11 PM (last order 10:30 PM)',
        'Private parties on the property can be arranged and can run late into the night',
        'Dorms, private rooms and Experience by XTSY; book direct or on WhatsApp',
      ] },
      { heading: 'Sources', content: `Census of India 2011 (Meghalaya religion figures); Meghalaya Government statements on Christmas tourism (NE Now, 12 Jan 2026); Agoda year-end search ranking (Outlook Traveller, 9 Jan 2026). Checked ${CHECKED}.`, listItems: [] },
    ],
    faqs: [
      { question: 'Is Shillong good for Christmas?', answer: 'Yes. Christmas is Shillong’s biggest festival: streets are lit up, churches hold midnight Mass on 24 December and carol groups sing across the city. It is also peak season, so book early.' },
      { question: 'Where is midnight Mass in Shillong?', answer: 'Churches across the city hold midnight Mass on 24 December. The Cathedral of Mary Help of Christians in Laitumkhrah is the best known and the most crowded; arrive early.' },
      { question: 'How cold is Shillong at Christmas?', answer: 'Typically about 4–14°C in late December, colder at night. Bring warm layers and a jacket.' },
      { question: 'Are shops open in Shillong on Christmas Day?', answer: 'Many families stay home on 25 December and some shops and restaurants close. Confirm opening hours on the day, especially for dinner plans.' },
      { question: 'Where should I stay in Shillong for Christmas and New Year?', answer: 'Police Bazar and Laitumkhrah are closest to the lights and churches but are noisy and expensive at this time. New Shillong Township, where XTSY Travellers Hostel is, is quieter, about 12 km from Police Bazar, with a nightly bonfire for guests.' },
    ],
    keywords: ['christmas in shillong', 'shillong christmas 2026', 'new year in shillong', 'shillong in december', 'christmas in meghalaya', 'new year party shillong'],
    relatedSlugs: ['meghalaya-in-december', 'meghalaya-in-january', 'stays-in-shillong', 'shillong-weekend-trip'],
    ctaText: 'Book Christmas at XTSY', ctaLink: WA_NE,
  },
  {
    slug: 'meghalaya-permit-for-tourists',
    title: 'Do You Need a Permit for Meghalaya? Rules for 2026',
    metaDescription: 'No Inner Line Permit is needed for Meghalaya. What Indian and foreign tourists need: photo ID, registration at your stay, the planned entry registration, and rentals.',
    h1: 'Do You Need a Permit to Visit Meghalaya?',
    intro: 'No. Meghalaya has no Inner Line Permit (ILP), and Meghalaya Tourism says Indian nationals usually need no permit to visit. What you do need is a valid original photo ID, because every hotel, homestay and guest house must register its guests with the state. Foreign nationals register on arrival and may need extra permits for some border areas.',
    quickAnswer: 'No ILP is needed for Meghalaya. Indian tourists carry an original photo ID (Aadhaar, Voter ID, passport or driving licence); your stay registers you with the state. An ILP-style registration point at Umling (on the Guwahati–Shillong road) was announced in July 2026, but reports in mid-November 2026 said it was not yet in force, so check before you travel. Arunachal Pradesh, Nagaland, Mizoram and Manipur do need an ILP.',
    sections: [
      { heading: 'Indian tourists', content: 'No permit or ILP. Carry an original government photo ID for check-in: stays are required to record and register every guest.', listItems: [] },
      { heading: 'Foreign tourists', content: 'Meghalaya Tourism says foreign nationals must register on arrival and may need additional permits for certain border areas. Carry your passport and Indian visa, and ask your stay to complete the registration.', listItems: [] },
      { heading: 'The planned entry registration ("virtual ILP")', content: 'In July 2026 the state announced a compulsory registration for visitors at entry points, modelled on the ILP system but without a permit, starting with a centre at Umling in Ri-Bhoi district.', listItems: [
        'Status: reported as not yet in force in mid-November 2026',
        'It would ask for ID and the purpose of the visit',
        'Check the latest position with your stay or the Meghalaya Tourism helpline before you travel',
      ] },
      { heading: 'Rentals and self-drive', content: 'Since June 2025, renting out private (white-plate) cars and bikes to tourists is illegal in Meghalaya. Self-drive bikes and cars must come from operators licensed under the state’s Rent a Bike and Rent a Taxi rules (2026). XTSY arranges rentals through partner rental agencies.', listItems: [] },
      { heading: 'Going on to other Northeast states', content: 'Arunachal Pradesh, Nagaland, Mizoram and Manipur require an Inner Line Permit for Indian visitors from outside the state; apply online before you go. Assam, Tripura and Meghalaya do not.', listItems: [] },
      { heading: 'Sources', content: `Meghalaya Tourism FAQs; Outlook Traveller (19 Jun 2025) on guest registration; NE Now (16 Jun 2025) and The Northeast Post (25 May 2026) on vehicle rentals; News Arena (13 Jul 2026) on the planned entry registration. Rules are changing: confirm before you travel. Checked ${CHECKED}.`, listItems: [] },
    ],
    faqs: [
      { question: 'Is an Inner Line Permit required for Meghalaya?', answer: 'No. Meghalaya has no ILP. Indian tourists only need a valid original photo ID, which your stay uses to register you with the state.' },
      { question: 'Do foreigners need a permit for Meghalaya?', answer: 'Meghalaya Tourism says foreign nationals must register on arrival and may need extra permits for some border areas. Carry your passport and Indian visa.' },
      { question: 'Is tourist registration mandatory in Meghalaya?', answer: 'Stays must register every guest with the state. A separate registration at entry points (starting at Umling) was announced in July 2026 but was reported as not yet in force in mid-November 2026; check before you travel.' },
      { question: 'Can I rent a self-drive car or scooty in Meghalaya?', answer: 'Yes, from licensed rental operators only. Renting private vehicles to tourists has been illegal since June 2025. XTSY arranges rentals through partner rental agencies.' },
      { question: 'Which Northeast states need an ILP?', answer: 'Arunachal Pradesh, Nagaland, Mizoram and Manipur. Meghalaya, Assam and Tripura do not.' },
    ],
    keywords: ['meghalaya permit', 'ilp for meghalaya', 'is ilp required for meghalaya', 'meghalaya tourist registration', 'documents required for meghalaya trip', 'meghalaya entry permit'],
    relatedSlugs: ['how-to-reach-shillong', 'meghalaya-travel-guide', 'north-east-trip-guide', 'scooty-rental-shillong'],
    ctaText: 'Ask the XTSY desk', ctaLink: WA_NE,
  },
  {
    slug: 'mechuka-travel-guide',
    title: 'Mechuka Travel Guide: How to Reach, Permits & Best Time',
    metaDescription: 'Mechuka (Mechukha), Arunachal Pradesh: how to reach from Guwahati via Aalo, the Inner Line Permit, best months, Samten Yongcha monastery and what to see.',
    h1: 'Mechuka Travel Guide',
    intro: 'Mechuka (also spelled Mechukha) is a high valley in Shi Yomi district, Arunachal Pradesh, close to the border with Tibet. The Yargyap Chu (Siyom) river runs through meadows ringed by snow peaks, and the hilltop Samten Yongcha monastery is about 400 years old. It is remote, and getting more visitors: in November 2026 it hosted a qualifier of the Adventure Racing World Series.',
    quickAnswer: 'Mechuka is about 730 km by road from Guwahati, usually two days with a night in Aalo (Mechuka is about 187 km beyond Aalo). Indian visitors need an Arunachal Pradesh Inner Line Permit; apply online before you go. Go from October to March for clear skies (snow in mid-winter) or in April–May; avoid the June–September monsoon, when landslides close the road.',
    sections: [
      { heading: 'How to reach Mechuka', content: 'There is no regular commercial airport or railway in the valley.', listItems: [
        'From Guwahati by road: about 730 km; plan two days, usually via Aalo',
        'Nearest airports: Pasighat and Dibrugarh; nearest railhead: Murkongselek',
        'The Mechuka airstrip is an Indian Air Force Advanced Landing Ground; a government-supported helicopter service also flies in on some days',
      ] },
      { heading: 'Permits', content: 'Indian visitors from outside Arunachal Pradesh need an Inner Line Permit, applied for online. Foreign visitors need a Protected Area Permit; check that it covers Mechuka before you plan.', listItems: [] },
      { heading: 'What to see', content: 'Allow at least two full days in the valley.', listItems: [
        'Samten Yongcha monastery, about 400 years old, above the town',
        'The Yargyap Chu (Siyom) river and its meadows',
        'Guru Nanak Taposthan gurdwara and Hanuman Point',
        'Siko Dido waterfall at Irgo village',
        'Village walks among the Memba people, the main community around Mechuka',
      ] },
      { heading: 'Best time to visit', content: 'October to March gives clear skies; December to February is cold, with snow on the peaks and sometimes in the valley. April and May are mild. June to September is the monsoon, when the long mountain road is prone to landslides.', listItems: [] },
      { heading: 'Plan it with XTSY', content: 'XTSY plans Arunachal trips with a vehicle and driver from Guwahati, hotels from its accommodation network and help with the Inner Line Permit. Start or end with a night at XTSY in New Shillong Township.', listItems: [] },
      { heading: 'Sources', content: `Incredible India (Mechuka); Wikipedia (Mechuka: district, distance from Aalo, airstrip); NE Now (3 Dec 2025) on the Adventure Racing World Series qualifier; road distance from Guwahati: OSRM. Checked ${CHECKED}.`, listItems: [] },
    ],
    faqs: [
      { question: 'How do I reach Mechuka from Guwahati?', answer: 'By road, about 730 km: plan two days, usually with a night in Aalo. The nearest airports are Pasighat and Dibrugarh.' },
      { question: 'Do I need a permit for Mechuka?', answer: 'Yes. Indian visitors need an Arunachal Pradesh Inner Line Permit, applied for online; foreign visitors need a Protected Area Permit.' },
      { question: 'What is the best time to visit Mechuka?', answer: 'October to March for clear skies and snow peaks, or April–May for mild weather. Avoid the June–September monsoon.' },
      { question: 'Is there snowfall in Mechuka?', answer: 'The surrounding peaks are snow-capped in winter, and the valley can get snow in December–February.' },
    ],
    keywords: ['mechuka', 'mechukha', 'mechuka travel guide', 'how to reach mechuka', 'mechuka permit', 'mechuka best time to visit'],
    relatedSlugs: ['guwahati-to-tawang', 'guwahati-to-ziro', 'arunachal-pradesh-tour-packages', 'bike-trip-arunachal-pradesh'],
    ctaText: 'Plan Arunachal on WhatsApp', ctaLink: WA_NE,
  },
];

/** Nepal and Bhutan pages (category 'international', like nepalBhutan.ts). */
const NB_PAGES: Page[] = [
  {
    slug: 'haa-valley-bhutan',
    title: 'Haa Valley, Bhutan: Chele La, Temples & How to Visit',
    metaDescription: 'Haa Valley, Bhutan’s least visited valley: the drive over Chele La from Paro, the White and Black temples, best time, and the fee for Indian travellers.',
    h1: 'Haa Valley, Bhutan',
    intro: 'Haa is the quiet valley west of Paro, opened to tourists only in 2002 and still Bhutan’s least visited district: 1,859 tourists in 2025, under 1% of the country’s arrivals. You reach it over Chele La, one of the highest road passes in Bhutan. In March 2026 the district launched its own tourism brand, "Haa: Lay Mi Lay" (Beautiful Haa).',
    quickAnswer: 'Haa is a day trip or an overnight from Paro: about 65 km, 2–3 hours over the Chele La pass (about 3,988 m), with views of Jomolhari on clear days. See the White and Black temples (Lhakhang Karpo and Lhakhang Nagpo) and walk the valley villages. Go March–May or September–November. Indian travellers pay a Sustainable Development Fee of ₹1,200 per night.',
    sections: [
      { heading: 'Getting there', content: 'Haa is reached from Paro over Chele La.', listItems: [
        'From Paro: about 65 km, 2–3 hours by road',
        'Chele La pass, about 3,988 m: prayer flags, rhododendron forest and, on clear mornings, Jomolhari',
        'From Thimphu: about 3–4 hours via Paro and Chele La',
      ] },
      { heading: 'What to see', content: 'Haa is about villages and walks rather than big sights.', listItems: [
        'Lhakhang Karpo and Lhakhang Nagpo, the White and Black temples',
        'Farmhouse stays and village walks in the valley',
        'Red pandas and rhododendrons in the forests above the valley',
        'Local food such as hoentey (buckwheat dumplings)',
      ] },
      { heading: 'Best time to visit', content: 'March to May (rhododendrons on Chele La) and September to November (clear skies). Winter is cold and the pass can get snow; the June–August monsoon brings cloud.', listItems: [] },
      { heading: 'Entry for Indian travellers', content: 'Indian citizens need no visa for Bhutan but need an entry permit and pay a Sustainable Development Fee of ₹1,200 per person per night. Carry an original passport or Voter ID.', listItems: [] },
      { heading: 'Plan it with XTSY', content: 'XTSY plans Bhutan trips from Guwahati, with hotels from its accommodation network, a vehicle with driver and help with the entry permit.', listItems: [] },
      { heading: 'Sources', content: `Asia News Network (4 Mar 2026) on the Haa brand and 2025 arrivals; Consulate General of India, Phuentsholing (SDF for Indians). Checked ${CHECKED}.`, listItems: [] },
    ],
    faqs: [
      { question: 'How far is Haa from Paro?', answer: 'About 65 km, 2–3 hours by road over the Chele La pass.' },
      { question: 'Is Haa Valley worth visiting?', answer: 'Yes, if you want quiet: it is Bhutan’s least visited district, with village walks, the White and Black temples and the Chele La drive.' },
      { question: 'How high is Chele La?', answer: 'About 3,988 m, one of the highest road passes in Bhutan.' },
      { question: 'Do Indians need a permit for Haa?', answer: 'Indian travellers need a Bhutan entry permit and pay the Sustainable Development Fee of ₹1,200 per night; your tour operator or hotel arranges the permit.' },
    ],
    keywords: ['haa valley', 'haa bhutan', 'chele la pass', 'paro to haa', 'haa valley bhutan'],
    relatedSlugs: ['bhutan-trip-from-india', 'paro-tigers-nest-trek', 'thimphu-travel-guide', 'punakha-travel-guide'],
    ctaText: 'Plan Bhutan on WhatsApp', ctaLink: WA_NB,
  },
  {
    slug: 'pashupatinath-temple-guide',
    title: 'Pashupatinath Temple, Kathmandu: Visit, Aarti & Rules',
    metaDescription: 'Pashupatinath Temple in Kathmandu for Indian pilgrims: who may enter, the evening Bagmati aarti, Maha Shivaratri, dress, timings and how to combine it with Muktinath.',
    h1: 'Pashupatinath Temple, Kathmandu',
    intro: 'Pashupatinath is Nepal’s holiest Shiva temple, on the banks of the Bagmati in Kathmandu and part of the Kathmandu Valley World Heritage Site. For many Indian pilgrims it is the main reason to visit Nepal, often paired with Muktinath.',
    quickAnswer: 'Only Hindus may enter the main temple courtyard; others can see it from across the Bagmati. Go early morning for darshan or at dusk for the daily aarti on the river. Dress modestly; leather items stay outside. Maha Shivaratri (February–March) brings very large crowds. The temple is close to Kathmandu airport.',
    sections: [
      { heading: 'Visiting the temple', content: 'Plan two to three hours.', listItems: [
        'Hindus may enter the main courtyard for darshan; non-Hindus view from the east bank of the Bagmati',
        'The evening Bagmati aarti is held daily at dusk',
        'Arya Ghat, the cremation ghats, are on the riverbank: be respectful and do not photograph funerals',
        'Dress modestly; leather belts and bags are not allowed inside',
        'Visitors from outside Nepal may need a ticket for the complex; check the current rule and fee at the counter',
      ] },
      { heading: 'Maha Shivaratri', content: 'The festival in the Hindu month of Phalgun (February–March) draws pilgrims from across Nepal and India, including many sadhus. Expect long queues and road closures; book Kathmandu stays well ahead.', listItems: [] },
      { heading: 'Combine it with', content: 'Pilgrim routes that pair well with Pashupatinath:', listItems: [
        'Muktinath, the Vishnu temple above Jomsom (fly Kathmandu–Pokhara–Jomsom or drive)',
        'Janakpur Dham, birthplace of Sita, in southern Nepal',
        'Boudhanath and Swayambhunath stupas in Kathmandu',
      ] },
      { heading: 'Documents for Indians', content: NEPAL_DOCS, listItems: [] },
      { heading: 'Sources', content: `UNESCO (Kathmandu Valley World Heritage Site); Embassy of India, Kathmandu (documents). Checked ${CHECKED}.`, listItems: [] },
    ],
    faqs: [
      { question: 'Can non-Hindus enter Pashupatinath?', answer: 'Only Hindus may enter the main temple courtyard. Others can visit the wider complex and see the temple from the east bank of the Bagmati.' },
      { question: 'What time is the Pashupatinath aarti?', answer: 'The Bagmati aarti is held daily at dusk; arrive a little early for a place on the riverbank.' },
      { question: 'When is Maha Shivaratri at Pashupatinath?', answer: 'In the Hindu month of Phalgun, which falls in February or March. It is the busiest day of the year.' },
      { question: 'How far is Pashupatinath from Kathmandu airport?', answer: 'It is close to Tribhuvan International Airport, a short drive away in east Kathmandu.' },
    ],
    keywords: ['pashupatinath temple', 'pashupatinath nepal', 'pashupatinath aarti', 'pashupatinath darshan', 'pashupatinath and muktinath yatra'],
    relatedSlugs: ['kathmandu-travel-guide', 'muktinath-yatra', 'janakpur-dham-guide', 'nepal-trip-from-india'],
    ctaText: 'Plan Nepal on WhatsApp', ctaLink: WA_NB,
  },
  {
    slug: 'janakpur-dham-guide',
    title: 'Janakpur Dham, Nepal: Janaki Mandir & How to Reach',
    metaDescription: 'Janakpur Dham, birthplace of Sita: Janaki Mandir, Vivah Panchami, Ramayana circuit sites, and how to reach from Bihar by road or the Jaynagar–Janakpur train.',
    h1: 'Janakpur Dham, Nepal',
    intro: 'Janakpur in southern Nepal is revered as the birthplace of Sita and the place of her marriage to Ram, which makes it a key stop on the Ramayana circuit. Its centrepiece is the white marble Janaki Mandir, completed in 1910. It sits just across the border from Bihar.',
    quickAnswer: 'Janakpur is about 30 km from Jaynagar in Bihar: cross by road, or take the cross-border Jaynagar–Janakpur train. Kathmandu has short flights to Janakpur. See Janaki Mandir, Ram Mandir and the sacred ponds; the biggest festival is Vivah Panchami (November–December), which celebrates the wedding of Ram and Sita. Indians need no visa.',
    sections: [
      { heading: 'How to reach', content: 'Most Indian pilgrims come from Bihar.', listItems: [
        'From Jaynagar (Bihar): about 30 km by road, or the Jaynagar–Janakpur cross-border passenger train',
        'From Kathmandu: short flights to Janakpur airport, or a long day by road',
        'From the Northeast: by train to Bihar, then Jaynagar',
      ] },
      { heading: 'What to see', content: 'Allow a day in the town.', listItems: [
        'Janaki Mandir, the marble palace-temple of Sita, completed in 1910',
        'Ram Mandir and the Vivah Mandap, the wedding pavilion',
        'Dhanush Sagar, Ganga Sagar and the other sacred ponds',
        'Evening aarti at Janaki Mandir',
      ] },
      { heading: 'Festivals', content: 'Vivah Panchami (November–December) re-enacts the wedding of Ram and Sita and is the busiest time; Ram Navami (March–April) is also celebrated in a big way. Book stays early for both.', listItems: [] },
      { heading: 'Documents for Indians', content: NEPAL_DOCS, listItems: [] },
      { heading: 'Sources', content: `Embassy of India, Kathmandu (documents); Wikipedia (Janaki Mandir, Janakpur). Checked ${CHECKED}.`, listItems: [] },
    ],
    faqs: [
      { question: 'How do I reach Janakpur from India?', answer: 'Cross from Jaynagar in Bihar, about 30 km by road, or take the Jaynagar–Janakpur cross-border train. Indians need no visa.' },
      { question: 'Why is Janakpur famous?', answer: 'It is revered as the birthplace of Sita and the place of her marriage to Ram. The Janaki Mandir, completed in 1910, is the main temple.' },
      { question: 'When is Vivah Panchami in Janakpur?', answer: 'In November or December each year, on the fifth day of the bright half of the month of Margashirsha.' },
    ],
    keywords: ['janakpur', 'janakpur dham', 'janaki mandir', 'janakpur nepal', 'vivah panchami janakpur', 'jaynagar to janakpur'],
    relatedSlugs: ['pashupatinath-temple-guide', 'nepal-trip-from-india', 'kathmandu-travel-guide', 'lumbini-travel-guide'],
    ctaText: 'Plan Nepal on WhatsApp', ctaLink: WA_NB,
  },
  {
    slug: 'chitwan-national-park-guide',
    title: 'Chitwan National Park: Rhino Safari, Best Time & Getting There',
    metaDescription: 'Chitwan National Park, Nepal: one-horned rhinos and tigers, jeep and canoe safaris from Sauraha, the best months, and how to reach from Kathmandu or Pokhara.',
    h1: 'Chitwan National Park, Nepal',
    intro: 'Chitwan was Nepal’s first national park (1973) and has been a UNESCO World Heritage Site since 1984. Its grasslands and sal forest on the Rapti river hold one of the largest populations of the greater one-horned rhino, along with Bengal tigers, gharial crocodiles and hundreds of bird species.',
    quickAnswer: 'Base yourself in Sauraha. Go October to March for the best wildlife sightings and comfortable weather (February–March when the grass is cut is excellent for rhinos). Do a jeep safari and a canoe trip on the Rapti; two nights is enough. Chitwan is about 5–6 hours by road from Kathmandu or Pokhara, and Bharatpur airport is close by.',
    sections: [
      { heading: 'Getting there', content: 'Sauraha, on the park’s northern edge, is the usual base.', listItems: [
        'From Kathmandu or Pokhara: about 5–6 hours by road (tourist buses run daily)',
        'By air: flights from Kathmandu to Bharatpur, then a short drive',
        'From India: via the Sunauli or Birgunj crossings',
      ] },
      { heading: 'Things to do', content: 'Book activities with licensed guides at Sauraha.', listItems: [
        'Jeep safari into the park for rhino, deer and, with luck, tiger',
        'Canoe trip on the Rapti for gharials, mugger crocodiles and birds',
        'Guided jungle walk with licensed naturalists',
        'Tharu village visit and cultural evening',
      ] },
      { heading: 'Best time to visit', content: 'October to March is the main season. February and March, after the tall grass is cut, are among the best months for sightings. April–May is hot; June–September is the monsoon, when parts of the park close.', listItems: [] },
      { heading: 'Documents for Indians', content: NEPAL_DOCS, listItems: [] },
      { heading: 'Sources', content: `UNESCO World Heritage Centre (Chitwan National Park); Embassy of India, Kathmandu (documents). Checked ${CHECKED}.`, listItems: [] },
    ],
    faqs: [
      { question: 'What is the best time to visit Chitwan National Park?', answer: 'October to March; February and March are among the best months for rhino sightings, after the grass is cut. Avoid the June–September monsoon.' },
      { question: 'How many days do I need in Chitwan?', answer: 'Two nights in Sauraha is enough for a jeep safari, a canoe trip and a Tharu village visit.' },
      { question: 'How far is Chitwan from Kathmandu?', answer: 'About 5–6 hours by road, or a short flight to Bharatpur.' },
    ],
    keywords: ['chitwan national park', 'chitwan safari', 'chitwan nepal', 'sauraha', 'kathmandu to chitwan'],
    relatedSlugs: ['kathmandu-to-pokhara', 'pokhara-travel-guide', 'kathmandu-travel-guide', 'nepal-trip-from-india'],
    ctaText: 'Plan Nepal on WhatsApp', ctaLink: WA_NB,
  },
  {
    slug: 'poon-hill-trek',
    title: 'Poon Hill Trek, Nepal: Route, Days, Permits & Best Time',
    metaDescription: 'Ghorepani Poon Hill trek from Pokhara: the 4–5 day route via Ulleri and Ghorepani, sunrise over Dhaulagiri and Annapurna, permits, difficulty and best months.',
    h1: 'Ghorepani Poon Hill Trek',
    intro: 'Poon Hill is the most popular short trek in Nepal: a few days from Pokhara through rhododendron forest and Gurung and Magar villages to a 3,210 m viewpoint, where sunrise lights up Dhaulagiri, the Annapurna range and Machapuchare. No high altitude, no technical sections.',
    quickAnswer: 'Allow 4–5 days from Pokhara: drive to Nayapul or Ulleri, walk up to Ghorepani (about 2,860 m), climb Poon Hill (3,210 m) before dawn for sunrise, and return via Tadapani and Ghandruk. It is moderate (lots of stone steps). Go October–November or March–April (rhododendrons). You need an Annapurna Conservation Area permit; check the current guide rule with your trekking agency.',
    sections: [
      { heading: 'Typical route', content: 'A common 4–5 day loop from Pokhara:', listItems: [
        'Day 1: Pokhara to Nayapul/Ulleri by road, walk towards Ghorepani',
        'Day 2: reach Ghorepani (about 2,860 m)',
        'Day 3: pre-dawn climb to Poon Hill (3,210 m) for sunrise, then on to Tadapani',
        'Day 4: Tadapani to Ghandruk, a large Gurung village',
        'Day 5: down to the road and back to Pokhara',
      ] },
      { heading: 'Difficulty', content: 'Moderate: 5–7 hours of walking a day with many stone steps, but no high altitude. Fit beginners and families with older children manage it; good shoes and knees help.', listItems: [] },
      { heading: 'Permits and rules', content: 'You need an Annapurna Conservation Area Project (ACAP) permit. Nepal tightened rules for independent trekkers in 2023, so confirm whether you need a licensed guide with your trekking agency or the Nepal Tourism Board before you go.', listItems: [] },
      { heading: 'Best time', content: 'October–November for the clearest mountain views; March–April for rhododendrons in bloom. Winter is cold but often clear; the June–September monsoon brings cloud, leeches and slippery steps.', listItems: [] },
      { heading: 'Documents for Indians', content: NEPAL_DOCS, listItems: [] },
      { heading: 'Sources', content: `Nepal Tourism Board; Annapurna Conservation Area Project; Embassy of India, Kathmandu (documents). Checked ${CHECKED}.`, listItems: [] },
    ],
    faqs: [
      { question: 'How many days is the Poon Hill trek?', answer: 'Usually 4–5 days from Pokhara, including the drive to the trailhead and back.' },
      { question: 'How high is Poon Hill?', answer: '3,210 m. You sleep at Ghorepani, about 2,860 m, and climb to the top before dawn.' },
      { question: 'Is the Poon Hill trek difficult?', answer: 'Moderate: long days on stone steps but no high altitude. Fit beginners can do it.' },
      { question: 'What permit do I need for Poon Hill?', answer: 'An Annapurna Conservation Area (ACAP) permit. Check the current guide rule with your trekking agency.' },
    ],
    keywords: ['poon hill trek', 'ghorepani poon hill trek', 'poon hill nepal', 'short trek nepal', 'poon hill trek days'],
    relatedSlugs: ['pokhara-travel-guide', 'annapurna-base-camp-trek', 'kathmandu-to-pokhara', 'nepal-trip-from-india'],
    ctaText: 'Plan Nepal on WhatsApp', ctaLink: WA_NB,
  },
  {
    slug: 'kathmandu-to-pokhara',
    title: 'Kathmandu to Pokhara: Bus, Car or Flight, Time & Stops',
    metaDescription: 'Kathmandu to Pokhara: about 200 km on the Prithvi Highway, 6–8 hours by bus or car, or a 25–30 minute flight. Which to choose and the best stops on the way.',
    h1: 'Kathmandu to Pokhara: How to Travel',
    intro: 'Kathmandu to Pokhara is the most-travelled route in Nepal: about 200 km west along the Prithvi Highway, following the Trishuli river for much of the way. You can drive, take a tourist bus or fly.',
    quickAnswer: 'By road it is about 200 km and 6–8 hours, depending on traffic and road works. Tourist buses leave Kathmandu early each morning; a private car lets you stop. Flights take about 25–30 minutes and give mountain views on clear days. Good stops: the Manakamana cable car at Kurintar and a detour to the hill town of Bandipur.',
    sections: [
      { heading: 'Your options', content: 'Choose by time, budget and luggage.', listItems: [
        'Tourist bus: departs early morning, 6–8 hours, the most popular choice',
        'Private car or jeep: same time, but you choose the stops',
        'Flight: about 25–30 minutes; can be delayed by weather',
      ] },
      { heading: 'Stops on the way', content: 'Worth breaking the journey for:', listItems: [
        'Manakamana temple by cable car from Kurintar',
        'Bandipur, a preserved Newar hill town a short detour off the highway',
        'Mugling, the junction where the road to Chitwan turns south',
      ] },
      { heading: 'Tips', content: 'Leave early to avoid traffic leaving Kathmandu; in the June–September monsoon allow extra time for landslides.', listItems: [] },
      { heading: 'Documents for Indians', content: NEPAL_DOCS, listItems: [] },
      { heading: 'Sources', content: `Nepal Tourism Board; route distance: OSRM. Checked ${CHECKED}.`, listItems: [] },
    ],
    faqs: [
      { question: 'How long does it take from Kathmandu to Pokhara by road?', answer: 'About 6–8 hours for roughly 200 km, depending on traffic and road works.' },
      { question: 'Is it better to fly or drive from Kathmandu to Pokhara?', answer: 'Fly if you are short of time (about 25–30 minutes). Drive or take the tourist bus to save money and stop at Manakamana or Bandipur.' },
      { question: 'Can I visit Chitwan on the way to Pokhara?', answer: 'Yes. Turn south at Mugling for Chitwan, then continue to Pokhara; plan at least two nights in Chitwan.' },
    ],
    keywords: ['kathmandu to pokhara', 'kathmandu to pokhara bus', 'kathmandu to pokhara distance', 'kathmandu to pokhara flight', 'kathmandu pokhara by road'],
    relatedSlugs: ['pokhara-travel-guide', 'kathmandu-travel-guide', 'chitwan-national-park-guide', 'poon-hill-trek'],
    ctaText: 'Plan Nepal on WhatsApp', ctaLink: WA_NB,
  },
];

export const TRENDING_NE_PAGES: SEOPageData[] = NE_PAGES.map((p) => ({ ...p, category: 'travel-guides', schemaType: 'TravelGuide' }) as SEOPageData);
export const TRENDING_NB_PAGES: SEOPageData[] = NB_PAGES.map((p) => ({ ...p, category: 'international', schemaType: 'TravelGuide' }) as SEOPageData);
