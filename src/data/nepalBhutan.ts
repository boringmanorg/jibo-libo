/**
 * Nepal and Bhutan guides (owner, 10 Dec 2026: "deep focus on Nepal and Bhutan; add only places with
 * high search demand"). Places were picked by a year of English Wikipedia page views (Dec 2025 – Nov
 * 2026, a stand-in for search demand): Kathmandu 493k, Everest base camps 182k, Lumbini 165k,
 * Pashupatinath 165k, Thimphu 156k, Muktinath 111k, Pokhara 110k, Paro Taktsang 100k, Annapurna
 * Circuit 57k + Sanctuary 27k, Punakha Dzong + Punakha 32k. Lower-demand places are covered inside
 * these pages, not on their own.
 *
 * Facts are from the sources named on each page, checked 10 Dec 2026. Entry rules change, so every
 * rules answer tells travellers to confirm before they go. Road distances from Guwahati are OSRM.
 * XTSY owns no stay in Nepal or Bhutan: hotels come from XTSY's accommodation network on its tours.
 */
import type { SEOPageData } from './seoPages';

type Page = Omit<SEOPageData, 'category' | 'schemaType'> & { quickAnswer: string };

export const NB_CHECKED = '10 Dec 2026';
const WA = 'https://wa.me/918837317070?text=Hi%2C%20I%27d%20like%20help%20planning%20a%20Nepal%20or%20Bhutan%20trip';
const NEPAL_TOUR = '/tours/nepal-himalayan-culture-trek-lite';
const BHUTAN_TOUR = '/tours/bhutan-mindful-kingdom-journey';
const TRI = '/tours/tri-nation-himalayan-motorbike-expedition';

const NEPAL_DOCS = 'Indian citizens need no visa for Nepal. Carry an original Indian passport or Voter ID card; children carry a passport or birth certificate. Rules change, so confirm with the airline or the border post before you travel.';
const BHUTAN_DOCS = 'Indian citizens need no visa for Bhutan. Carry an original Indian passport (valid at least six months) or Voter ID, and two passport photos; children under 18 carry a birth certificate in English or a passport and travel with a guardian. You get an entry permit on arrival, pay the Sustainable Development Fee of ₹1,200 per person per night (under-6s free, 6–12 half), and stay in hotels certified by Bhutan\'s Department of Tourism.';

const tours = (...links: [string, string][]) => ({ heading: 'Plan it with XTSY', content: 'XTSY plans these trips for you and your own companions, with hotels from its accommodation network, a vehicle with driver and help with permits. Ask the desk on WhatsApp for a quote for your dates.', listItems: links.map(([to, label]) => `${label}: xtsy.one${to}`) });

export const NEPAL_BHUTAN_PAGES: Page[] = [
  {
    slug: 'nepal-trip-from-india',
    title: 'Nepal Trip from India: Documents, Routes & Best Time',
    metaDescription: 'Planning Nepal from India: no visa for Indians, which ID to carry, flights and border crossings (Kakarbhitta from the Northeast), best months and where to go.',
    h1: 'Nepal Trip from India: A Practical Guide',
    intro: 'Nepal is the easiest foreign trip for Indian travellers: no visa, Indian rupees widely accepted near the border, and a short flight or a long drive. This guide covers the documents, the ways in (including from Guwahati and the Northeast), the best months and the places most people go.',
    quickAnswer: `${NEPAL_DOCS} Fly to Kathmandu, or cross by road at Kakarbhitta (from Siliguri, about 450 km from Guwahati), Sunauli (for Lumbini) or Raxaul. The best months are October–November and March–May.`,
    sections: [
      { heading: 'Documents for Indians', content: NEPAL_DOCS, listItems: [] },
      { heading: 'Ways in', content: 'Choose by where you start.', listItems: [
        'By air: direct flights from several Indian cities to Kathmandu',
        'From Guwahati and the Northeast: drive or take a train to Siliguri/New Jalpaiguri, then cross at Panitanki–Kakarbhitta (about 450 km, 9–10 hours by road from Guwahati)',
        'From Uttar Pradesh: Sunauli–Bhairahawa, the crossing for Lumbini (about 30 minutes from Bhairahawa) and the road to Pokhara',
        'From Bihar: Raxaul–Birgunj, for the road to Kathmandu',
      ] },
      { heading: 'Best time to go', content: 'October and November give the clearest mountain views. March to May is warm with rhododendrons in bloom. June to September is the monsoon, with landslides on mountain roads; December to February is cold in the hills and snowy at altitude.', listItems: [] },
      { heading: 'Where people go', content: 'By search interest, in this order.', listItems: [
        'Kathmandu: Pashupatinath, Swayambhunath, Boudhanath and the Durbar Squares',
        'Everest Base Camp trek (5,364 m)',
        'Lumbini, birthplace of the Buddha',
        'Muktinath, the Vishnu temple above Jomsom',
        'Pokhara: Phewa Lake, Sarangkot sunrise and the Annapurna views',
        'Annapurna Base Camp and the Annapurna Circuit treks',
      ] },
      tours([NEPAL_TOUR, 'Nepal Himalayan Culture & Trek Lite (7 days)'], [TRI, 'Tri-Nation Himalayan motorbike expedition (India, Nepal, Bhutan)']),
      { heading: 'Sources', content: `Embassy of India, Kathmandu; Wikipedia (Lumbini); route distances from OSRM. Checked ${NB_CHECKED}.`, listItems: [] },
    ],
    faqs: [
      { question: 'Do Indians need a passport for Nepal?', answer: 'No. An original Indian passport or Voter ID card is accepted; no visa is needed. Children carry a passport or birth certificate. Confirm with your airline before flying.' },
      { question: 'How do I go to Nepal from Guwahati?', answer: 'Fly to Kathmandu via an Indian hub, or go by road or train to Siliguri and cross at Panitanki–Kakarbhitta, about 450 km and 9–10 hours by road from Guwahati.' },
      { question: 'What is the best time to visit Nepal?', answer: 'October–November for clear mountain views, and March–May for warm days and rhododendrons. Avoid mountain roads in the June–September monsoon.' },
      { question: 'Can XTSY plan a Nepal trip?', answer: 'Yes. XTSY plans Nepal trips with hotels from its accommodation network, a vehicle with driver and permit help. Message the desk on WhatsApp with your dates.' },
    ],
    keywords: ['nepal trip from india', 'nepal tour package from india', 'nepal tour from guwahati', 'documents for nepal for indians', 'nepal by road from india'],
    relatedSlugs: ['india-to-nepal-by-road', 'kathmandu-travel-guide', 'pokhara-travel-guide', 'everest-base-camp-trek', 'muktinath-yatra', 'lumbini-travel-guide', 'bhutan-trip-from-india'],
    ctaText: 'Plan Nepal on WhatsApp', ctaLink: WA,
  },
  {
    slug: 'kathmandu-travel-guide',
    title: 'Kathmandu Guide: Pashupatinath, Stupas & Durbar Squares',
    metaDescription: 'Kathmandu for Indian travellers: Pashupatinath, Swayambhunath, Boudhanath, the three Durbar Squares, how many days, best time, and onward to Pokhara.',
    h1: 'Kathmandu Travel Guide',
    intro: 'Kathmandu is where most Nepal trips begin. The valley holds seven monument zones on UNESCO\'s World Heritage list, among them Pashupatinath, Swayambhunath, Boudhanath and the Durbar Squares of Kathmandu, Patan and Bhaktapur.',
    quickAnswer: 'Give Kathmandu two to three days: Pashupatinath and Boudhanath on one day, Swayambhunath and Kathmandu Durbar Square on another, and Patan or Bhaktapur on a third. Pokhara is about 200 km west (6–8 hours by road, or a 25–30 minute flight).',
    sections: [
      { heading: 'What to see', content: 'The essentials, most of them in the Kathmandu Valley World Heritage Site.', listItems: [
        'Pashupatinath: the great Shiva temple on the Bagmati; only Hindus may enter the main temple',
        'Swayambhunath: the hilltop stupa above the city, known for its monkeys',
        'Boudhanath: one of the largest stupas in the world, centre of Tibetan Buddhist life in the city',
        'Kathmandu Durbar Square, Patan Durbar Square and Bhaktapur Durbar Square: palaces, temples and courtyards of the old kingdoms',
        'Nagarkot: a hill town about an hour away for Himalayan sunrise views',
      ] },
      { heading: 'How long and when', content: 'Two to three days. October–November and March–May are the best months; the valley is dusty in the dry season and wet from June to September.', listItems: [] },
      { heading: 'Documents', content: NEPAL_DOCS, listItems: [] },
      tours([NEPAL_TOUR, 'Nepal Himalayan Culture & Trek Lite (Kathmandu and Pokhara, 7 days)']),
      { heading: 'Sources', content: `UNESCO (Kathmandu Valley, inscribed 1979); Wikipedia (Pashupatinath Temple, Swayambhunath, Boudhanath). Checked ${NB_CHECKED}.`, listItems: [] },
    ],
    faqs: [
      { question: 'How many days are enough for Kathmandu?', answer: 'Two to three days for Pashupatinath, Swayambhunath, Boudhanath and the Durbar Squares, with a day for Patan or Bhaktapur.' },
      { question: 'Can non-Hindus enter Pashupatinath?', answer: 'Only Hindus may enter the main temple courtyard. Everyone can walk the grounds and the ghats along the Bagmati.' },
      { question: 'How far is Pokhara from Kathmandu?', answer: 'About 200 km: 6–8 hours by road or a 25–30 minute flight.' },
    ],
    keywords: ['kathmandu travel guide', 'places to visit in kathmandu', 'pashupatinath temple', 'kathmandu tour package', 'kathmandu from india'],
    relatedSlugs: ['nepal-trip-from-india', 'pokhara-travel-guide', 'muktinath-yatra', 'lumbini-travel-guide'],
    ctaText: 'Plan Nepal on WhatsApp', ctaLink: WA,
  },
  {
    slug: 'everest-base-camp-trek',
    title: 'Everest Base Camp Trek: Route, Days, Altitude & Season',
    metaDescription: 'Everest Base Camp trek from Lukla: 5,364 m base camp, Kala Patthar viewpoint, about 12–14 days with acclimatisation, best seasons, permits and fitness.',
    h1: 'Everest Base Camp Trek',
    intro: 'The trek to Everest Base Camp (South), at 5,364 m in Nepal\'s Khumbu region, starts with a flight to Lukla and climbs through Sherpa villages and the Sagarmatha National Park. Most people allow 12 to 14 days from Lukla and back, including rest days to acclimatise.',
    quickAnswer: 'Everest Base Camp (South) is at 5,364 m (17,598 ft). Fly Kathmandu–Lukla, then trek via Namche Bazaar and Dingboche, with acclimatisation days, to base camp and the Kala Patthar viewpoint at 5,545 m. Allow 12–14 days. Best seasons: March–May and October–November.',
    sections: [
      { heading: 'The route', content: 'The classic route from Lukla.', listItems: [
        'Lukla to Namche Bazaar: about two days, with a rest day at Namche',
        'Namche to Dingboche: about two days, with another rest day',
        'Dingboche to Gorak Shep and Everest Base Camp: about two days',
        'Kala Patthar (5,545 m) at dawn for the best view of Everest, then the walk back to Lukla',
      ] },
      { heading: 'Fitness and altitude', content: 'No climbing skills are needed, but you walk 5–7 hours a day for nearly two weeks at high altitude. Altitude sickness is the main risk: follow the rest days, climb slowly, drink water and turn back if symptoms worsen.', listItems: [] },
      { heading: 'Permits and documents', content: `${NEPAL_DOCS} The trek needs a Sagarmatha National Park entry permit and the local Khumbu area permit; a registered trekking agency or guide arranges them.`, listItems: [] },
      { heading: 'When to go', content: 'March–May and October–November. Lukla flights are often delayed by weather, so keep a spare day or two at the end.', listItems: [] },
      tours([TRI, 'Tri-Nation Himalayan motorbike expedition'], [NEPAL_TOUR, 'Nepal Himalayan Culture & Trek Lite, for a gentler first trip']),
      { heading: 'Sources', content: `Wikipedia (Everest base camps). Checked ${NB_CHECKED}.`, listItems: [] },
    ],
    faqs: [
      { question: 'How high is Everest Base Camp?', answer: 'The South Base Camp in Nepal is at 5,364 m (17,598 ft). The Kala Patthar viewpoint above it is 5,545 m.' },
      { question: 'How many days does the Everest Base Camp trek take?', answer: 'About 12–14 days from Lukla and back, including acclimatisation days at Namche Bazaar and Dingboche.' },
      { question: 'Can a beginner do the Everest Base Camp trek?', answer: 'Fit beginners can, with training beforehand and a slow pace. No technical climbing is involved, but altitude is the real challenge.' },
      { question: 'When is the best time for the Everest Base Camp trek?', answer: 'March–May and October–November, when skies are clearest and the trails are open.' },
    ],
    keywords: ['everest base camp trek', 'ebc trek', 'everest base camp trek from india', 'everest base camp altitude', 'everest base camp trek days'],
    relatedSlugs: ['nepal-trip-from-india', 'annapurna-base-camp-trek', 'kathmandu-travel-guide'],
    ctaText: 'Ask about Nepal treks', ctaLink: WA,
  },
  {
    slug: 'lumbini-travel-guide',
    title: 'Lumbini Travel Guide: Buddha\'s Birthplace from India',
    metaDescription: 'Lumbini, birthplace of the Buddha and a UNESCO World Heritage Site: Maya Devi Temple, Ashoka Pillar, the monastic zone, and reaching it via Sunauli.',
    h1: 'Lumbini: Birthplace of the Buddha',
    intro: 'Lumbini, in southern Nepal near the Indian border, is where Queen Maya gave birth to Siddhartha Gautama, the Buddha. It became a UNESCO World Heritage Site in 1997 and is one of the four great Buddhist pilgrimage sites.',
    quickAnswer: 'Lumbini is about 30 minutes by road from Bhairahawa, across the Sunauli border from Uttar Pradesh; Gautam Buddha Airport at Bhairahawa is the nearest airport. One day covers the Maya Devi Temple, the Ashoka Pillar and the monasteries. Indians need no visa.',
    sections: [
      { heading: 'What to see', content: 'The sacred garden and the monastic zone.', listItems: [
        'Maya Devi Temple: the site traditionally held to be the Buddha\'s birthplace',
        'Ashoka Pillar: the inscribed column marking Emperor Ashoka\'s visit',
        'The sacred pond (Puskarini) beside the temple',
        'The monastic zone: monasteries built by Buddhist countries from around the world',
      ] },
      { heading: 'Getting there', content: 'Cross at Sunauli (from Gorakhpur in Uttar Pradesh) to Bhairahawa, then drive about 30 minutes. From Kathmandu or Pokhara, it is a long day by road or a short flight to Bhairahawa.', listItems: [] },
      { heading: 'Documents', content: NEPAL_DOCS, listItems: [] },
      tours([NEPAL_TOUR, 'Nepal Himalayan Culture & Trek Lite']),
      { heading: 'Sources', content: `UNESCO and Wikipedia (Lumbini). Checked ${NB_CHECKED}.`, listItems: [] },
    ],
    faqs: [
      { question: 'How do I reach Lumbini from India?', answer: 'Cross the border at Sunauli from Gorakhpur, then drive about 30 minutes from Bhairahawa. Gautam Buddha Airport at Bhairahawa is the nearest airport.' },
      { question: 'How many days are enough for Lumbini?', answer: 'One full day covers the Maya Devi Temple, the Ashoka Pillar and the main monasteries.' },
      { question: 'Is Lumbini a UNESCO site?', answer: 'Yes, since 1997.' },
    ],
    keywords: ['lumbini', 'lumbini travel guide', 'how to reach lumbini from india', 'buddha birthplace', 'lumbini tour'],
    relatedSlugs: ['nepal-trip-from-india', 'kathmandu-travel-guide', 'muktinath-yatra'],
    ctaText: 'Plan Nepal on WhatsApp', ctaLink: WA,
  },
  {
    slug: 'muktinath-yatra',
    title: 'Muktinath Yatra from India: Route, Permits & Best Time',
    metaDescription: 'Muktinath Yatra for Indian pilgrims: Kathmandu–Pokhara–Jomsom route, flight or road, the ACAP permit, altitude (about 3,800 m), best months and days needed.',
    h1: 'Muktinath Yatra from India',
    intro: 'Muktinath, in Nepal\'s Mustang district at the foot of the Thorong La pass, is sacred to Hindus as Mukti Kshetra, the place of liberation, and to Buddhists as Chumig Gyatsa, the hundred waters. Pilgrims bathe under its 108 spouts, and the Kali Gandaki below is known for Shaligram stones.',
    quickAnswer: 'Route: Kathmandu → Pokhara (25–30 minute flight or 7–9 hours by road) → Jomsom (20 minute flight or 8–10 hours by jeep) → Muktinath (1–1.5 hours by jeep). The temple is at about 3,760–3,800 m. You need an ACAP permit (Annapurna Conservation Area). Best months: March–May and September–November.',
    sections: [
      { heading: 'Route and time', content: 'Most pilgrims fly Pokhara–Jomsom and take a jeep up; the road option takes two long days.', listItems: [
        'Kathmandu to Pokhara: flight 25–30 minutes, or 7–9 hours by road',
        'Pokhara to Jomsom: flight about 20 minutes (book early; weather cancellations are common), or 8–10 hours by shared jeep',
        'Jomsom to Muktinath: 1–1.5 hours by jeep, then a short walk to the temple',
        'Helicopter day trips from Kathmandu or Pokhara are also available',
      ] },
      { heading: 'Permits and documents', content: `${NEPAL_DOCS} Muktinath is inside the Annapurna Conservation Area, so you need an ACAP permit, issued in Kathmandu or Pokhara.`, listItems: [] },
      { heading: 'Altitude and season', content: 'At about 3,800 m, altitude sickness is possible: go slowly, drink water and spend a night at Jomsom if you can. March–May and September–November are best; June–August brings landslides and December–February snow and severe cold.', listItems: [] },
      tours([NEPAL_TOUR, 'Nepal Himalayan Culture & Trek Lite (Kathmandu and Pokhara)']),
      { heading: 'Sources', content: `Wikipedia (Muktinath); Namaste India Trip, Muktinath Yatra guide (updated 26 Jul 2026). Checked ${NB_CHECKED}.`, listItems: [] },
    ],
    faqs: [
      { question: 'How do I go to Muktinath from India?', answer: 'Reach Kathmandu or Pokhara, then fly or drive to Jomsom and take a jeep for the last 1–1.5 hours to Muktinath.' },
      { question: 'Do Indians need a permit for Muktinath?', answer: 'No visa is needed, but an ACAP permit for the Annapurna Conservation Area is required, issued in Kathmandu or Pokhara. Carry your passport or Voter ID.' },
      { question: 'What is the altitude of Muktinath?', answer: 'About 3,760–3,800 m, so plan for altitude: go slowly and rest at Jomsom if you can.' },
      { question: 'When is the best time for Muktinath Yatra?', answer: 'March–May and September–November. Avoid the monsoon and the snowy winter months.' },
    ],
    keywords: ['muktinath yatra', 'muktinath yatra from india', 'muktinath temple', 'muktinath tour package', 'how to reach muktinath'],
    relatedSlugs: ['pokhara-travel-guide', 'nepal-trip-from-india', 'kathmandu-travel-guide'],
    ctaText: 'Plan Muktinath on WhatsApp', ctaLink: WA,
  },
  {
    slug: 'pokhara-travel-guide',
    title: 'Pokhara Travel Guide: Phewa Lake, Sarangkot & Treks',
    metaDescription: 'Pokhara for Indian travellers: Phewa Lake, Sarangkot sunrise, the World Peace Pagoda, Poon Hill and Annapurna treks, how far from Kathmandu and how long to stay.',
    h1: 'Pokhara Travel Guide',
    intro: 'Pokhara, Nepal\'s lake town, sits under the Annapurna range. It is the base for the Annapurna treks and for Muktinath, and the gentlest place in Nepal to spend a few slow days.',
    quickAnswer: 'Pokhara is about 200 km west of Kathmandu: 6–8 hours by road or a 25–30 minute flight. Give it two or three days for Phewa Lake, Sarangkot sunrise, the World Peace Pagoda and a short trek such as Poon Hill.',
    sections: [
      { heading: 'What to see and do', content: 'Easy days around the lake, with the mountains behind.', listItems: [
        'Phewa Lake: boats to the Tal Barahi temple on its island',
        'Sarangkot: sunrise over the Annapurnas and Machhapuchhre; also the paragliding launch',
        'World Peace Pagoda: the white stupa on the ridge above the lake',
        'Poon Hill: a short trek from Pokhara for a famous Annapurna sunrise',
      ] },
      { heading: 'Onward', content: 'Pokhara is the start for the Annapurna Base Camp and Circuit treks and for the Jomsom–Muktinath route.', listItems: [] },
      { heading: 'Documents', content: NEPAL_DOCS, listItems: [] },
      tours([NEPAL_TOUR, 'Nepal Himalayan Culture & Trek Lite (Pokhara lakeside and Poon Hill)']),
      { heading: 'Sources', content: `Wikipedia (Pokhara, Phewa Lake, Sarangkot). Checked ${NB_CHECKED}.`, listItems: [] },
    ],
    faqs: [
      { question: 'How far is Pokhara from Kathmandu?', answer: 'About 200 km: 6–8 hours by road or a 25–30 minute flight.' },
      { question: 'How many days are enough for Pokhara?', answer: 'Two or three days, or more if you add a trek.' },
      { question: 'Where is the best sunrise in Pokhara?', answer: 'Sarangkot, on the hill above the lake, or Poon Hill on a short trek.' },
    ],
    keywords: ['pokhara travel guide', 'places to visit in pokhara', 'pokhara from kathmandu', 'sarangkot sunrise', 'pokhara tour package'],
    relatedSlugs: ['annapurna-base-camp-trek', 'muktinath-yatra', 'kathmandu-travel-guide', 'nepal-trip-from-india'],
    ctaText: 'Plan Nepal on WhatsApp', ctaLink: WA,
  },
  {
    slug: 'annapurna-base-camp-trek',
    title: 'Annapurna Base Camp Trek & Annapurna Circuit Guide',
    metaDescription: 'Annapurna Base Camp (4,130 m) and the Annapurna Circuit over Thorong La: days, difficulty, permits (ACAP), best seasons, and starting from Pokhara.',
    h1: 'Annapurna Base Camp Trek and the Annapurna Circuit',
    intro: 'The Annapurna region above Pokhara has Nepal\'s two most popular treks after Everest: Annapurna Base Camp, in the Annapurna Sanctuary ringed by peaks, and the longer Annapurna Circuit over the Thorong La pass, which ends near Muktinath.',
    quickAnswer: 'Annapurna Base Camp (4,130 m): about 7–10 days from Pokhara, moderate. Annapurna Circuit: about 12–18 days, crossing Thorong La at 5,416 m. Both need an ACAP permit. Best seasons: March–May and October–November.',
    sections: [
      { heading: 'Annapurna Base Camp', content: 'Through rhododendron forest and Gurung villages to the Annapurna Sanctuary, a basin of glaciers ringed by Annapurna I and Machhapuchhre. About 7–10 days from Pokhara; good for a first Himalayan trek with some training.', listItems: [] },
      { heading: 'Annapurna Circuit', content: 'A longer loop round the massif, up the Marsyangdi valley and over Thorong La (5,416 m) down to Muktinath and the Kali Gandaki valley. About 12–18 days depending on where you start and finish; roads now reach parts of the route.', listItems: [] },
      { heading: 'Permits and documents', content: `${NEPAL_DOCS} Both treks need an ACAP permit (Annapurna Conservation Area), issued in Kathmandu or Pokhara.`, listItems: [] },
      tours([NEPAL_TOUR, 'Nepal Himalayan Culture & Trek Lite (Poon Hill and Annapurna views without high altitude)']),
      { heading: 'Sources', content: `Wikipedia (Annapurna Sanctuary, Annapurna Circuit, Thorong La). Checked ${NB_CHECKED}.`, listItems: [] },
    ],
    faqs: [
      { question: 'How high is Annapurna Base Camp?', answer: 'About 4,130 m, in the Annapurna Sanctuary.' },
      { question: 'Which is harder, Annapurna Base Camp or Everest Base Camp?', answer: 'Annapurna Base Camp is lower (4,130 m against 5,364 m) and shorter, so most people find it easier.' },
      { question: 'Do I need a permit for the Annapurna treks?', answer: 'Yes, an ACAP permit for the Annapurna Conservation Area, issued in Kathmandu or Pokhara.' },
    ],
    keywords: ['annapurna base camp trek', 'annapurna circuit trek', 'abc trek', 'annapurna base camp altitude', 'annapurna trek from india'],
    relatedSlugs: ['pokhara-travel-guide', 'everest-base-camp-trek', 'muktinath-yatra'],
    ctaText: 'Ask about Nepal treks', ctaLink: WA,
  },
  {
    slug: 'bhutan-trip-from-india',
    title: 'Bhutan Trip from India: Permit, SDF ₹1,200 & Routes',
    metaDescription: 'Bhutan for Indians: no visa, the entry permit, the ₹1,200-a-night SDF, documents, certified hotels, and the road in from Guwahati via Samdrup Jongkhar or Phuentsholing.',
    h1: 'Bhutan Trip from India: A Practical Guide',
    intro: 'Bhutan is close to the Northeast: Samdrup Jongkhar, a Bhutanese border town, is under 100 km from Guwahati. Indians need no visa, but since 2022 travel beyond the border towns needs a permit and a daily Sustainable Development Fee. This guide sets out the rules, the routes and the places most people go.',
    quickAnswer: `${BHUTAN_DOCS} From Guwahati, Samdrup Jongkhar is about 94 km (2.5–3 hours) and Phuentsholing about 340 km (7–8 hours). Or fly to Paro.`,
    sections: [
      { heading: 'Rules for Indians', content: BHUTAN_DOCS, listItems: [
        'Day visitors to Phuentsholing only need no entry permit, just a one-time online registration',
        'Up to 24 hours in Samtse, Phuentsholing, Gelephu or Samdrup Jongkhar is free of the SDF',
        'Indian-registered vehicles going beyond Rinchending check post pay a Green Tax of Nu 4,500 a day and register on the check-post system',
        'Road entry permits are issued at the immigration offices in Phuentsholing, Gelephu, Samdrup Jongkhar and Samtse; by air, at Paro',
        'Indian rupees: notes up to ₹500, ₹25,000 in total; RuPay cards and UPI apps work in many places (turn on international UPI first)',
      ] },
      { heading: 'Ways in', content: 'Pick the crossing nearest your start.', listItems: [
        'From Guwahati: Samdrup Jongkhar, about 94 km (2.5–3 hours), on the road to eastern Bhutan',
        'From Guwahati or Siliguri: Jaigaon–Phuentsholing, about 340 km from Guwahati (7–8 hours), the main road to Thimphu and Paro',
        'By air: Paro is Bhutan\'s international airport, with flights from several Indian cities',
      ] },
      { heading: 'Best time', content: 'March–May for rhododendrons and clear days, and September–November for festivals and the clearest mountain views. June–August is the monsoon.', listItems: [] },
      { heading: 'Where people go', content: 'By search interest.', listItems: [
        'Thimphu, the capital: Tashichho Dzong and the Buddha Dordenma statue',
        'Paro and Tiger\'s Nest (Paro Taktsang) monastery',
        'Punakha: Punakha Dzong and the Dochula pass on the way',
      ] },
      tours([BHUTAN_TOUR, 'Bhutan Mindful Kingdom Journey (Paro, Thimphu and Punakha, 6 days)'], [TRI, 'Tri-Nation Himalayan motorbike expedition']),
      { heading: 'Sources', content: `Consulate General of India, Phuentsholing: Guidelines for Indians visiting Bhutan; Embassy of India, Thimphu: travel information for Indians (checked 22 Dec 2026); Wikipedia (Visa policy of Bhutan); road distances from OSRM. Checked ${NB_CHECKED}.`, listItems: [] },
    ],
    faqs: [
      { question: 'Do Indians need a visa for Bhutan?', answer: 'No. Indians get an entry permit on arrival with an original passport or Voter ID, and pay the Sustainable Development Fee of ₹1,200 per person per night beyond the border towns.' },
      { question: 'What is the SDF for Indians in Bhutan?', answer: '₹1,200 per person per night. Children aged 5 and under are exempt and children aged 6–12 pay half. Up to 24 hours in the border towns is free.' },
      { question: 'How do I go to Bhutan from Guwahati?', answer: 'By road to Samdrup Jongkhar (about 94 km, 2.5–3 hours) or to Phuentsholing (about 340 km, 7–8 hours), or fly Guwahati–Paro.' },
      { question: 'Can I take my own car into Bhutan?', answer: 'Yes, with your licence, RC (vehicle no more than 10 years old), insurance and emission certificate. Beyond Rinchending check post, a Green Tax of Nu 4,500 a day applies.' },
    ],
    keywords: ['bhutan trip from india', 'bhutan from india', 'bhutan permit for indians', 'bhutan sdf for indians', 'bhutan from guwahati', 'bhutan tour package from india'],
    relatedSlugs: ['thimphu-travel-guide', 'paro-tigers-nest-trek', 'punakha-travel-guide', 'nepal-trip-from-india'],
    ctaText: 'Plan Bhutan on WhatsApp', ctaLink: WA,
  },
  {
    slug: 'thimphu-travel-guide',
    title: 'Thimphu Travel Guide: Dzong, Buddha Dordenma & Days',
    metaDescription: 'Thimphu, Bhutan\'s capital: Tashichho Dzong, the Buddha Dordenma statue, the Memorial Chorten and weekend market, how many days, and the drive from Paro.',
    h1: 'Thimphu Travel Guide',
    intro: 'Thimphu, Bhutan\'s capital, is the first stop on most Bhutan trips. It has no traffic lights, a great white dzong that houses the government and the central monk body, and a giant gilded Buddha on the hill above the valley.',
    quickAnswer: 'Give Thimphu two days: Tashichho Dzong, the Buddha Dordenma statue, the National Memorial Chorten, the weekend market and the Motithang takin reserve. Paro airport is about an hour and a half away by road.',
    sections: [
      { heading: 'What to see', content: 'The essentials.', listItems: [
        'Tashichho Dzong: the fortress-monastery that houses the throne room and government offices',
        'Buddha Dordenma: the huge gilded Buddha on the hill above the city',
        'National Memorial Chorten: where locals walk circuits through the day',
        'Centenary Farmers\' Market (weekends) and the handicraft bazaar',
        'Motithang Takin Preserve: Bhutan\'s national animal',
      ] },
      { heading: 'Rules for Indians', content: BHUTAN_DOCS, listItems: [] },
      tours([BHUTAN_TOUR, 'Bhutan Mindful Kingdom Journey (Paro, Thimphu and Punakha)']),
      { heading: 'Sources', content: `Wikipedia (Thimphu, Tashichho Dzong); Consulate General of India, Phuentsholing. Checked ${NB_CHECKED}.`, listItems: [] },
    ],
    faqs: [
      { question: 'How many days are enough for Thimphu?', answer: 'Two days covers the dzong, the Buddha Dordenma, the Memorial Chorten and the markets.' },
      { question: 'How far is Thimphu from Paro?', answer: 'About an hour and a half by road.' },
      { question: 'What is the SDF for Indians?', answer: '₹1,200 per person per night, with half for children aged 6–12 and none for children 5 and under.' },
    ],
    keywords: ['thimphu travel guide', 'places to visit in thimphu', 'thimphu bhutan', 'buddha dordenma', 'tashichho dzong'],
    relatedSlugs: ['bhutan-trip-from-india', 'paro-tigers-nest-trek', 'punakha-travel-guide'],
    ctaText: 'Plan Bhutan on WhatsApp', ctaLink: WA,
  },
  {
    slug: 'paro-tigers-nest-trek',
    title: 'Tiger\'s Nest Trek, Paro: Altitude, Time & Tips',
    metaDescription: 'Paro Taktsang (Tiger\'s Nest): the monastery at 3,120 m, about 900 m above the valley, 10 km from Paro; the hike, how long it takes, and what to carry.',
    h1: 'Tiger\'s Nest (Paro Taktsang) Trek',
    intro: 'Paro Taktsang, the Tiger\'s Nest, clings to a cliff about 900 m above the Paro valley. It is Bhutan\'s best-known sight and the walk up is the highlight of most Bhutan trips.',
    quickAnswer: 'Tiger\'s Nest is at 3,120 m (10,240 ft), about 900 m above the valley floor and 10 km north of Paro. The trail climbs through pine forest past a cafeteria viewpoint and crosses a bridge by a 60 m waterfall. Plan a full morning or a day: most people take 2–3 hours up and a little less down.',
    sections: [
      { heading: 'The hike', content: 'Start early from the car park below the cliff. The trail is steady and well used: forest path to the cafeteria viewpoint, then steps down and up across the waterfall bridge to the monastery gate. Ponies can be hired for the first half.', listItems: [] },
      { heading: 'Tips', content: 'For an easier climb.', listItems: [
        'Do it near the end of your trip, after a few days at altitude',
        'Wear proper shoes and carry water and a warm layer',
        'Bags, cameras and phones are left at the entrance lockers',
        'Dress modestly for the monastery: long sleeves and long trousers or skirts',
      ] },
      { heading: 'Rules for Indians', content: BHUTAN_DOCS, listItems: [] },
      tours([BHUTAN_TOUR, 'Bhutan Mindful Kingdom Journey (includes the Tiger\'s Nest hike)']),
      { heading: 'Sources', content: `Wikipedia (Paro Taktsang). Checked ${NB_CHECKED}.`, listItems: [] },
    ],
    faqs: [
      { question: 'How high is Tiger\'s Nest?', answer: '3,120 m (10,240 ft), about 900 m above the Paro valley.' },
      { question: 'How long is the Tiger\'s Nest hike?', answer: 'Most people take 2–3 hours up and a little less down; allow a full morning.' },
      { question: 'Is the Tiger\'s Nest trek difficult?', answer: 'Moderate. It is steady uphill at altitude, so go slowly and do it after a few days in Bhutan.' },
    ],
    keywords: ['tigers nest trek', 'paro taktsang', 'tiger nest monastery', 'tigers nest hike time', 'paro bhutan'],
    relatedSlugs: ['bhutan-trip-from-india', 'thimphu-travel-guide', 'punakha-travel-guide'],
    ctaText: 'Plan Bhutan on WhatsApp', ctaLink: WA,
  },
  {
    slug: 'punakha-travel-guide',
    title: 'Punakha Travel Guide: Punakha Dzong & Dochula Pass',
    metaDescription: 'Punakha in Bhutan: Punakha Dzong at the meeting of the Pho Chhu and Mo Chhu, the Dochula pass and its 108 chortens on the drive from Thimphu, and when to go.',
    h1: 'Punakha Travel Guide',
    intro: 'Punakha, Bhutan\'s old capital, lies in a warm valley where two rivers meet. Its dzong is the most beautiful in the country, and the road from Thimphu crosses the Dochula pass with its 108 memorial chortens.',
    quickAnswer: 'Punakha is about 3 hours by road from Thimphu over the Dochula pass. See Punakha Dzong at the meeting of the Pho Chhu and Mo Chhu rivers, the suspension bridge, and Chimi Lhakhang. Spring (March–April) is warm, with jacarandas at the dzong.',
    sections: [
      { heading: 'What to see', content: 'A day or two in the valley.', listItems: [
        'Punakha Dzong: the great dzong between the Pho Chhu and Mo Chhu rivers',
        'Punakha suspension bridge, one of the longest in Bhutan',
        'Dochula pass: 108 chortens and Himalayan views on clear days',
        'Chimi Lhakhang: the temple of the "Divine Madman", a short walk through rice fields',
      ] },
      { heading: 'Rules for Indians', content: BHUTAN_DOCS, listItems: [] },
      tours([BHUTAN_TOUR, 'Bhutan Mindful Kingdom Journey (includes Punakha)']),
      { heading: 'Sources', content: `Wikipedia (Punakha Dzong, Punakha). Checked ${NB_CHECKED}.`, listItems: [] },
    ],
    faqs: [
      { question: 'How far is Punakha from Thimphu?', answer: 'About 3 hours by road, over the Dochula pass.' },
      { question: 'What is special about Punakha Dzong?', answer: 'It stands where the Pho Chhu and Mo Chhu rivers meet and is often called the most beautiful dzong in Bhutan.' },
      { question: 'When is the best time to visit Punakha?', answer: 'March–May and September–November. The valley is warmer than Thimphu, so it is pleasant in winter too.' },
    ],
    keywords: ['punakha', 'punakha dzong', 'dochula pass', 'punakha travel guide', 'thimphu to punakha'],
    relatedSlugs: ['bhutan-trip-from-india', 'thimphu-travel-guide', 'paro-tigers-nest-trek'],
    ctaText: 'Plan Bhutan on WhatsApp', ctaLink: WA,
  },
];

export const NEPAL_BHUTAN_NEW_PAGES: SEOPageData[] = NEPAL_BHUTAN_PAGES.map((p) => ({ ...p, category: 'international', schemaType: 'TravelGuide' }) as SEOPageData);
