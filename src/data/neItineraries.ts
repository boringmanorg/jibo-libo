/**
 * Northeast itinerary pages, rebuilt on their existing addresses (SEO plan step 4, owner approved 5 Dec 2026).
 * Every distance and time is taken from the source named beside it; nothing is guessed. No stay is offered
 * outside New Shillong and no tour is linked (owner: "not now"). No Manipur pages (owner: not now). No Sikkim.
 *
 * Sources (opened 5 Dec 2026):
 *  - Kaziranga distances and ranges: forest.assam.gov.in/taxonomy/term/5807; 2026-27 season opened 3 Oct 2026 (Telangana Today/PTI)
 *  - Pobitora 56 km from Guwahati: incredibleindia.gov.in
 *  - Majuli ferry 7:30 AM–3:30 PM from Nimati Ghat: majuli.assam.gov.in/tourist-place-detail/479
 *  - Guwahati–Tezpur 164 km; Dirang–Tawang 137 km / ~6 h; Sela Pass 4,215 m: Outlook Traveller road trip Guwahati–Tawang
 *  - Ziro 115 km / ~3.5 h from Itanagar; Naharlagun station ~100 km: Wikipedia (Ziro)
 *  - Ganga Lake ~6 km from Itanagar: Wikipedia (Ganga Lake)
 *  - Nagaland ILP online only since 1 Jan 2025: ilp.nagaland.gov.in, Northeast Now (28 May 2025)
 *  - Khonoma ~20 km west of Kohima: Eastern Mirror; Dzükou ~2 h drive to base, 4–5 h trek one way: incredibleindia.gov.in
 *  - Mizoram temporary ILP up to 15 days, issued at Lengpui, not at road check gates: aizawl.nic.in
 *  - Reiek 29 km from Aizawl: Wikipedia (Reiek); Vantawng Falls 750 ft, ~3 h by road: aizawl.nic.in
 *  - Neermahal 53 km, Sepahijala 25 km: tripura.gov.in; Udaipur ~53 km: Outlook Traveller; Kailashahar 178 km by road: unakoti.nic.in
 */
import type { SEOPageData } from './seoPages';

type Page = Pick<SEOPageData, 'slug' | 'title' | 'metaDescription' | 'h1' | 'intro' | 'quickAnswer' | 'sections' | 'faqs' | 'keywords' | 'relatedSlugs' | 'ctaText' | 'ctaLink'>;

const wa = (text: string) => `https://wa.me/918837317070?text=${encodeURIComponent(text)}`;
const PLAN_CTA = 'Ask the XTSY desk on WhatsApp';

const ILP = {
  arunachal: 'Indian visitors need an Inner Line Permit (e-ILP), applied for online at arunachalilp.com before the trip. Foreign nationals need a Protected Area Permit. Check the fee on the portal; it depends on the number of days.',
  nagaland: 'Indian visitors need an Inner Line Permit. Since 1 January 2025 it is issued online only, at ilp.nagaland.gov.in. Foreign nationals register on arrival as the portal explains.',
  mizoram: 'Indian visitors need an Inner Line Permit. The temporary permit is valid for up to 15 days, applied for online at ilp.mizoram.gov.in or issued on arrival at Lengpui Airport. It is not issued at road check gates.',
};

const ASSAM_RELATED = ['2-day-assam-itinerary', '3-day-assam-itinerary', '4-day-assam-itinerary', 'north-east-trip-guide'];
const ARUNACHAL_RELATED = ['2-day-arunachal-pradesh-itinerary', '3-day-arunachal-pradesh-itinerary', '4-day-arunachal-pradesh-itinerary', 'north-east-trip-guide'];
const NAGALAND_RELATED = ['2-day-nagaland-itinerary', '3-day-nagaland-itinerary', 'north-east-trip-guide'];
const MIZORAM_RELATED = ['2-day-mizoram-itinerary', '3-day-mizoram-itinerary', 'north-east-trip-guide'];
const TRIPURA_RELATED = ['2-day-tripura-itinerary', '3-day-tripura-itinerary', 'north-east-trip-guide'];
const rel = (list: string[], self: string) => list.filter((s) => s !== self);

export const NE_ITINERARY_PAGES: Page[] = [
  // ── Assam ──────────────────────────────────────────────────────────
  {
    slug: '2-day-assam-itinerary',
    title: '2 Day Assam Itinerary: Guwahati, Kamakhya & Pobitora',
    metaDescription: 'A 2 day Assam plan from Guwahati: Kamakhya Temple, Umananda Island and a rhino safari at Pobitora, 56 km away. Best season, how to reach and tips.',
    h1: '2 Day Assam Itinerary: Guwahati, Kamakhya and Pobitora',
    intro: 'Two days in Assam fit well around Guwahati: the Kamakhya Temple and the Brahmaputra on day one, and one-horned rhino at Pobitora Wildlife Sanctuary, 56 km away, on day two. Kaziranga needs at least three days.',
    quickAnswer: 'Day 1: Kamakhya Temple, Umananda Island and the Brahmaputra riverfront in Guwahati. Day 2: a morning safari at Pobitora Wildlife Sanctuary, 56 km from Guwahati, for one-horned rhino. No permit is needed. Best season: November to April.',
    sections: [
      { heading: 'Day-by-day plan', content: 'Both days start and end in Guwahati, so there is no hotel change.', listItems: [
        'Day 1 — Kamakhya Temple on Nilachal Hill early, before the queues build; ferry to Umananda Island; evening on the Brahmaputra riverfront.',
        'Day 2 — Pobitora Wildlife Sanctuary, 56 km from Guwahati, for a morning safari among one-horned rhino; Assam State Museum in the afternoon.',
      ] },
      { heading: 'Quick facts', content: 'The essentials for planning this trip.', listItems: [
        'Start: Guwahati (airport GAU, main railway hub)',
        'Pobitora: 56 km from Guwahati',
        'Permit: none needed in Assam',
        'Best season: November to April',
      ] },
      { heading: 'Add a day', content: 'With a third day, go to Kaziranga instead: the Central Range at Kohora is about 250 km and 5 hours from Guwahati. Or head south to Shillong in Meghalaya.', listItems: [] },
    ],
    faqs: [
      { question: 'Can I see Kaziranga in a 2 day Assam trip?', answer: 'Only in a rush. Kohora, the main Kaziranga gate, is about 250 km and 5 hours from Guwahati each way. In two days, Pobitora (56 km from Guwahati) is the easier place to see one-horned rhino.' },
      { question: 'Do I need a permit for Assam?', answer: 'No. Assam has no Inner Line Permit. You need one only if you continue into Arunachal Pradesh, Nagaland, Mizoram or Manipur.' },
      { question: 'What is the best time for this trip?', answer: 'November to April, when the weather is dry and the wildlife parks are open.' },
    ],
    keywords: ['2 day assam itinerary', 'guwahati 2 days', 'kamakhya umananda pobitora', 'assam trip plan'],
    relatedSlugs: rel(ASSAM_RELATED, '2-day-assam-itinerary'),
    ctaText: PLAN_CTA, ctaLink: wa('Hi XTSY, I am planning 2 days in Assam'),
  },
  {
    slug: '3-day-assam-itinerary',
    title: '3 Day Assam Itinerary: Guwahati & Kaziranga Safari',
    metaDescription: 'A 3 day Assam plan: Guwahati and Kamakhya, then two safaris in Kaziranga\'s Central and Western ranges. Distances, season and how to reach.',
    h1: '3 Day Assam Itinerary: Guwahati and Kaziranga',
    intro: 'Three days give you Guwahati and a proper Kaziranga visit. Kohora, the park\'s Central Range and main tourist hub, is about 250 km and 5 hours from Guwahati by NH 37.',
    quickAnswer: 'Day 1: Kamakhya Temple, then drive to Kohora, Kaziranga (about 250 km, 5 hours). Day 2: morning safari in the Central Range, afternoon safari in the Western Range at Bagori. Day 3: back to Guwahati. Best season: November to April.',
    sections: [
      { heading: 'Day-by-day plan', content: 'Spend nights 1 and 2 near Kohora so both safaris start fresh.', listItems: [
        'Day 1 — Kamakhya Temple early, then drive to Kohora, about 250 km and 5 hours by NH 37.',
        'Day 2 — Morning jeep safari in the Central Range at Kohora; afternoon safari in the Western Range at Bagori, about 12 km away.',
        'Day 3 — A last look at the tea gardens around Kohora, drive back to Guwahati.',
      ] },
      { heading: 'Quick facts', content: 'The essentials for planning this trip.', listItems: [
        'Start: Guwahati (airport GAU)',
        'Kaziranga base: Kohora, about 250 km and 5 hours from Guwahati',
        'Safari ranges: Central (Kohora), Western (Bagori), Eastern (Agaratoli), Burapahar',
        'Season: the park reopened for 2026-27 on 3 October 2026 and closes for the monsoon each year',
        'Permit: none needed in Assam',
      ] },
    ],
    faqs: [
      { question: 'How far is Kaziranga from Guwahati?', answer: 'Kohora, the Central Range and main tourist hub, is about 250 km from Guwahati, roughly 5 hours by road on NH 37 (Assam Forest Department).' },
      { question: 'When is Kaziranga open?', answer: 'The park opens after the monsoon and closes before the next one. For 2026-27 it reopened on 3 October 2026. Check the forest department for the closing date.' },
      { question: 'Which safari range is best?', answer: 'The Central Range at Kohora is the busiest and easiest to reach. The Western Range at Bagori, about 12 km away, is a good second safari the same day.' },
    ],
    keywords: ['3 day assam itinerary', 'guwahati kaziranga 3 days', 'kaziranga safari plan', 'assam trip 3 days'],
    relatedSlugs: rel(ASSAM_RELATED, '3-day-assam-itinerary'),
    ctaText: PLAN_CTA, ctaLink: wa('Hi XTSY, I am planning 3 days in Assam'),
  },
  {
    slug: '4-day-assam-itinerary',
    title: '4 Day Assam Itinerary: Kaziranga, Jorhat & Majuli Island',
    metaDescription: 'A 4 day Assam plan: Kaziranga safari, then Jorhat and the ferry to Majuli, the river island of satras. Distances, ferry times and season.',
    h1: '4 Day Assam Itinerary: Kaziranga, Jorhat and Majuli',
    intro: 'Four days take you from Guwahati to Kaziranga and on to Majuli, the Brahmaputra river island known for its satras (Vaishnavite monasteries). Ferries to Majuli leave Nimati Ghat near Jorhat between 7:30 AM and 3:30 PM.',
    quickAnswer: 'Day 1: Guwahati to Kohora, Kaziranga (about 250 km, 5 hours). Day 2: morning safari, then Jorhat (88–105 km, about 2 hours). Day 3: ferry from Nimati Ghat to Majuli for the satras. Day 4: ferry back, fly out of Jorhat or drive to Guwahati.',
    sections: [
      { heading: 'Day-by-day plan', content: 'Catch the Majuli ferry in the morning; the last departure is 3:30 PM.', listItems: [
        'Day 1 — Guwahati to Kohora, about 250 km and 5 hours by road.',
        'Day 2 — Morning safari in the Central Range, then drive to Jorhat: 88–105 km, about 2 hours.',
        'Day 3 — Ferry from Nimati Ghat to Kamalabari or Afalamukh Ghat on Majuli (7:30 AM–3:30 PM, bookable online with Assam Inland Water Transport); satras and mask-making at Samaguri.',
        'Day 4 — Morning ferry back to Nimati Ghat; fly out of Jorhat or drive back to Guwahati.',
      ] },
      { heading: 'Quick facts', content: 'The essentials for planning this trip.', listItems: [
        'Start: Guwahati (GAU); end: Jorhat (JRH) or Guwahati',
        'Kohora to Jorhat: 88–105 km, about 2 hours',
        'Majuli ferry: Nimati Ghat, 7:30 AM to 3:30 PM',
        'Permit: none needed in Assam',
        'Best season: November to April',
      ] },
    ],
    faqs: [
      { question: 'How do I reach Majuli?', answer: 'By ferry from Nimati Ghat near Jorhat to Kamalabari or Afalamukh Ghat. Ferries run between 7:30 AM and 3:30 PM and can be booked online with Assam Inland Water Transport (Majuli district administration).' },
      { question: 'Is one night enough on Majuli?', answer: 'One night lets you see two or three satras and Samaguri\'s mask-makers. Add a night for the villages and the river at sunset.' },
      { question: 'Do I need a permit?', answer: 'No permit is needed anywhere on this route; all of it is in Assam.' },
    ],
    keywords: ['4 day assam itinerary', 'kaziranga majuli itinerary', 'jorhat majuli ferry', 'assam 4 days'],
    relatedSlugs: rel(ASSAM_RELATED, '4-day-assam-itinerary'),
    ctaText: PLAN_CTA, ctaLink: wa('Hi XTSY, I am planning 4 days in Assam'),
  },
  // ── Arunachal Pradesh ──────────────────────────────────────────────
  {
    slug: '2-day-arunachal-pradesh-itinerary',
    title: '2 Day Arunachal Itinerary: Itanagar, Ita Fort & Ganga Lake',
    metaDescription: 'A 2 day Arunachal Pradesh plan around Itanagar: Ita Fort, the state museum, Buddha Vihar and Ganga Lake, 6 km away. Permit, season and how to reach.',
    h1: '2 Day Arunachal Pradesh Itinerary: Itanagar',
    intro: 'Two days in Arunachal Pradesh are best spent in and around Itanagar, the capital. Tawang and Ziro need longer. Indian visitors need an Inner Line Permit before they arrive.',
    quickAnswer: 'Day 1: arrive at Naharlagun station or Donyi Polo Airport; Jawaharlal Nehru State Museum and Buddha Vihar. Day 2: Ita Fort and Ganga Lake (Gyakar Sinyi), about 6 km from Itanagar. Apply for the Inner Line Permit online first.',
    sections: [
      { heading: 'Day-by-day plan', content: 'Both nights in Itanagar.', listItems: [
        'Day 1 — Arrive at Naharlagun railway station or Donyi Polo Airport (Hollongi); Jawaharlal Nehru State Museum, Buddha Vihar.',
        'Day 2 — Ita Fort; Ganga Lake (Gyakar Sinyi), about 6 km from Itanagar; leave in the afternoon.',
      ] },
      { heading: 'Permit', content: ILP.arunachal, listItems: [] },
      { heading: 'Quick facts', content: 'The essentials for planning this trip.', listItems: [
        'Base: Itanagar',
        'Arrive: Naharlagun station or Donyi Polo Airport, Hollongi',
        'Ganga Lake: about 6 km from Itanagar',
        'Best season: October to April',
      ] },
    ],
    faqs: [
      { question: 'Can I visit Tawang in 2 days?', answer: 'No. From Tezpur, Dirang alone takes most of a day and Dirang to Tawang over Sela Pass is another 137 km and about 6 hours. Allow at least five days from Guwahati.' },
      { question: 'Do I need a permit for Itanagar?', answer: 'Yes. Indian visitors need an Inner Line Permit for all of Arunachal Pradesh, applied for online at arunachalilp.com.' },
    ],
    keywords: ['2 day arunachal itinerary', 'itanagar 2 days', 'ita fort ganga lake', 'arunachal short trip'],
    relatedSlugs: rel(ARUNACHAL_RELATED, '2-day-arunachal-pradesh-itinerary'),
    ctaText: PLAN_CTA, ctaLink: wa('Hi XTSY, I am planning 2 days in Arunachal Pradesh'),
  },
  {
    slug: '3-day-arunachal-pradesh-itinerary',
    title: '3 Day Arunachal Itinerary: Ziro Valley & Apatani Villages',
    metaDescription: 'A 3 day Arunachal Pradesh plan for Ziro Valley: 115 km from Itanagar, Apatani villages, rice fields and pine hills. Permit, season and how to reach.',
    h1: '3 Day Arunachal Pradesh Itinerary: Ziro Valley',
    intro: 'Ziro is the best three-day trip in Arunachal Pradesh: a high valley of rice fields and pine hills, home of the Apatani, whose valley is on UNESCO\'s tentative World Heritage list. It is about 115 km and 3.5 hours by road from Itanagar.',
    quickAnswer: 'Day 1: Itanagar or Naharlagun to Ziro, about 115 km and 3.5 hours. Day 2: Apatani villages such as Hong and Hari, the rice fields and pine trails. Day 3: a morning walk, drive back. Apply for the Inner Line Permit online first.',
    sections: [
      { heading: 'Day-by-day plan', content: 'Two nights in Ziro.', listItems: [
        'Day 1 — Itanagar or Naharlagun station to Ziro, about 115 km and 3.5 hours by road.',
        'Day 2 — Apatani villages such as Hong and Hari; the wet rice fields the Apatani are known for; pine-forest walks.',
        'Day 3 — Morning walk in the valley, drive back to Naharlagun (about 100 km) for the train or flight.',
      ] },
      { heading: 'Permit', content: ILP.arunachal, listItems: [] },
      { heading: 'Quick facts', content: 'The essentials for planning this trip.', listItems: [
        'Ziro: about 115 km and 3.5 hours from Itanagar',
        'Nearest railway station: Naharlagun, about 100 km',
        'Best season: October to April',
      ] },
    ],
    faqs: [
      { question: 'How far is Ziro from Itanagar?', answer: 'About 115 km, roughly three and a half hours by road. Naharlagun railway station is about 100 km away.' },
      { question: 'Who are the Apatani?', answer: 'The Apatani are the people of the Ziro valley. Unlike most of Arunachal, they farm permanent wet rice fields, and their valley is on UNESCO\'s tentative World Heritage list.' },
    ],
    keywords: ['3 day arunachal itinerary', 'ziro valley 3 days', 'ziro itinerary', 'apatani villages'],
    relatedSlugs: rel(ARUNACHAL_RELATED, '3-day-arunachal-pradesh-itinerary'),
    ctaText: PLAN_CTA, ctaLink: wa('Hi XTSY, I am planning 3 days in Arunachal Pradesh'),
  },
  {
    slug: '4-day-arunachal-pradesh-itinerary',
    title: '4 Day Arunachal Itinerary: Dirang, Sela Pass & Tawang',
    metaDescription: 'A 4 day Arunachal plan from Tezpur to Dirang, over Sela Pass (4,215 m) to Tawang Monastery. Distances, permit, season and road conditions.',
    h1: '4 Day Arunachal Pradesh Itinerary: Dirang, Sela Pass and Tawang',
    intro: 'Four days take you from Tezpur in Assam to Tawang: Dirang the first night, then over Sela Pass at 4,215 m. Guwahati to Tezpur is 164 km and about 4 hours, so from Guwahati allow a fifth day.',
    quickAnswer: 'Day 1: Tezpur to Dirang via Bhalukpong and Bomdila. Day 2: Dirang to Tawang over Sela Pass (4,215 m), 137 km and about 6 hours. Day 3: Tawang Monastery and the War Memorial. Day 4: back to Dirang or Bomdila. Apply for the Inner Line Permit first.',
    sections: [
      { heading: 'Day-by-day plan', content: 'Start early each day; mountain roads are slow.', listItems: [
        'Day 1 — Tezpur to Dirang via Bhalukpong and Bomdila.',
        'Day 2 — Dirang to Tawang over Sela Pass (4,215 m): 137 km, about 6 hours.',
        'Day 3 — Tawang Monastery and the Tawang War Memorial.',
        'Day 4 — Tawang back to Dirang or Bomdila. Guwahati is a fifth day.',
      ] },
      { heading: 'Permit', content: ILP.arunachal, listItems: [] },
      { heading: 'Quick facts', content: 'The essentials for planning this trip.', listItems: [
        'Guwahati to Tezpur: 164 km, about 4 hours',
        'Dirang to Tawang: 137 km, about 6 hours',
        'Sela Pass: 4,215 m',
        'Best season: October to April; snow can close Sela Pass in winter',
      ] },
    ],
    faqs: [
      { question: 'How long is the drive to Tawang?', answer: 'Two days from Tezpur: Tezpur to Dirang, then Dirang to Tawang over Sela Pass, 137 km and about 6 hours. Guwahati to Tezpur adds 164 km and about 4 hours.' },
      { question: 'Is Sela Pass open in winter?', answer: 'It is usually open, but heavy snowfall can close it for a day or more. Keep a buffer day between December and February.' },
    ],
    keywords: ['4 day arunachal itinerary', 'tawang itinerary', 'sela pass dirang tawang', 'tawang trip plan'],
    relatedSlugs: rel(ARUNACHAL_RELATED, '4-day-arunachal-pradesh-itinerary'),
    ctaText: PLAN_CTA, ctaLink: wa('Hi XTSY, I am planning 4 days in Arunachal Pradesh'),
  },
  // ── Nagaland ───────────────────────────────────────────────────────
  {
    slug: '2-day-nagaland-itinerary',
    title: '2 Day Nagaland Itinerary: Kohima, Kisama & Khonoma',
    metaDescription: 'A 2 day Nagaland plan: Kohima War Cemetery, Kisama Heritage Village and Khonoma, 20 km from Kohima. Inner Line Permit, season and how to reach.',
    h1: '2 Day Nagaland Itinerary: Kohima, Kisama and Khonoma',
    intro: 'Two days in Nagaland centre on Kohima, about 75 km and 3 hours uphill from Dimapur. Indian visitors need an Inner Line Permit, issued online only since January 2025.',
    quickAnswer: 'Day 1: Dimapur to Kohima (about 75 km, 3 hours); Kohima War Cemetery and the market. Day 2: Khonoma, about 20 km west of Kohima, and Kisama Heritage Village. Apply for the Inner Line Permit online first.',
    sections: [
      { heading: 'Day-by-day plan', content: 'Both nights in Kohima.', listItems: [
        'Day 1 — Dimapur (airport DMU, railway station) to Kohima, about 75 km and 3 hours; Kohima War Cemetery; the local market.',
        'Day 2 — Khonoma, about 20 km west of Kohima; Kisama Heritage Village, the Hornbill Festival ground near Kohima.',
      ] },
      { heading: 'Permit', content: ILP.nagaland, listItems: [] },
      { heading: 'Hornbill Festival', content: 'The Hornbill Festival runs from 1 to 10 December at Kisama. Kohima fills up months ahead for those dates.', listItems: [] },
      { heading: 'Quick facts', content: 'The essentials for planning this trip.', listItems: [
        'Start: Dimapur (DMU)',
        'Kohima: about 75 km and 3 hours from Dimapur',
        'Khonoma: about 20 km west of Kohima',
        'Best season: October to May',
      ] },
    ],
    faqs: [
      { question: 'Do I need a permit for Nagaland?', answer: 'Yes. Indian visitors need an Inner Line Permit, applied for online at ilp.nagaland.gov.in. Offline applications stopped on 1 January 2025.' },
      { question: 'How far is Kohima from Dimapur?', answer: 'About 75 km, roughly 3 hours uphill by road.' },
    ],
    keywords: ['2 day nagaland itinerary', 'kohima 2 days', 'khonoma kisama', 'nagaland trip plan'],
    relatedSlugs: rel(NAGALAND_RELATED, '2-day-nagaland-itinerary'),
    ctaText: PLAN_CTA, ctaLink: wa('Hi XTSY, I am planning 2 days in Nagaland'),
  },
  {
    slug: '3-day-nagaland-itinerary',
    title: '3 Day Nagaland Itinerary: Kohima, Khonoma & Dzükou Valley',
    metaDescription: 'A 3 day Nagaland plan: Kohima, a day trek to Dzükou Valley, and Khonoma. Drive and trek times, Inner Line Permit, Hornbill dates and season.',
    h1: '3 Day Nagaland Itinerary: Kohima, Khonoma and Dzükou Valley',
    intro: 'Three days add Dzükou Valley to Kohima and Khonoma. The base is about 2 hours from Kohima, and the trek in from Viswema takes 4 to 5 hours one way, so most people stay a night in the valley or start before dawn.',
    quickAnswer: 'Day 1: Dimapur to Kohima (about 75 km, 3 hours), War Cemetery. Day 2: Dzükou Valley from Viswema, about 2 hours to the base and a 4–5 hour trek one way. Day 3: Khonoma (20 km from Kohima) and Kisama, back to Dimapur. Apply for the Inner Line Permit first.',
    sections: [
      { heading: 'Day-by-day plan', content: 'Dzükou is a long day; start before sunrise.', listItems: [
        'Day 1 — Dimapur to Kohima, about 75 km and 3 hours; Kohima War Cemetery.',
        'Day 2 — Dzükou Valley: about 2 hours by road to the base, then 4–5 hours\' trek one way from the Viswema side (the Jakhama side is steeper, with thousands of steps).',
        'Day 3 — Khonoma, about 20 km west of Kohima; Kisama Heritage Village; back to Dimapur.',
      ] },
      { heading: 'Permit', content: ILP.nagaland, listItems: [] },
      { heading: 'Hornbill Festival', content: 'The Hornbill Festival runs from 1 to 10 December at Kisama. Kohima fills up months ahead for those dates.', listItems: [] },
      { heading: 'Quick facts', content: 'The essentials for planning this trip.', listItems: [
        'Kohima: about 75 km and 3 hours from Dimapur',
        'Dzükou: about 2 hours to the base, 4–5 hours\' trek one way',
        'Khonoma: about 20 km west of Kohima',
        'Best season: October to May; avoid July to September on the Dzükou trail',
      ] },
    ],
    faqs: [
      { question: 'Can Dzükou Valley be done as a day trip?', answer: 'Only with a very early start: about 2 hours to the base and 4–5 hours\' trek each way. Many trekkers spend a night in the valley.' },
      { question: 'Which Dzükou route is easier?', answer: 'The Viswema route: a steep start, then easy walking. The Jakhama route has thousands of steps and is harder.' },
    ],
    keywords: ['3 day nagaland itinerary', 'nagaland tour plan for 3 days', 'dzukou valley trek', 'kohima khonoma'],
    relatedSlugs: rel(NAGALAND_RELATED, '3-day-nagaland-itinerary'),
    ctaText: PLAN_CTA, ctaLink: wa('Hi XTSY, I am planning 3 days in Nagaland'),
  },
  // ── Mizoram ────────────────────────────────────────────────────────
  {
    slug: '2-day-mizoram-itinerary',
    title: '2 Day Mizoram Itinerary: Aizawl & Reiek',
    metaDescription: 'A 2 day Mizoram plan: Aizawl\'s hills and Bara Bazar, then Reiek, 29 km away, with its Mizo heritage village. Inner Line Permit, season and how to reach.',
    h1: '2 Day Mizoram Itinerary: Aizawl and Reiek',
    intro: 'Two days in Mizoram cover Aizawl and Reiek, a peak 29 km from the city with a reconstructed Mizo village. Flights land at Lengpui, about 32 km from Aizawl.',
    quickAnswer: 'Day 1: arrive at Lengpui (about 32 km from Aizawl); Bara Bazar, Solomon\'s Temple, Durtlang Hills. Day 2: Reiek, 29 km from Aizawl, and its Mizo heritage village. Get the Inner Line Permit online or on arrival at Lengpui.',
    sections: [
      { heading: 'Day-by-day plan', content: 'Both nights in Aizawl.', listItems: [
        'Day 1 — Lengpui Airport to Aizawl, about 32 km; Bara Bazar; Solomon\'s Temple; Durtlang Hills at sunset.',
        'Day 2 — Reiek, 29 km from Aizawl: the peak and the reconstructed Mizo village with traditional houses of several Mizo groups.',
      ] },
      { heading: 'Permit', content: ILP.mizoram, listItems: [] },
      { heading: 'Quick facts', content: 'The essentials for planning this trip.', listItems: [
        'Arrive: Lengpui Airport, about 32 km from Aizawl',
        'Reiek: 29 km from Aizawl',
        'Best season: October to March',
      ] },
    ],
    faqs: [
      { question: 'How do I get the Mizoram Inner Line Permit?', answer: 'Apply online at ilp.mizoram.gov.in, or get it on arrival at Lengpui Airport. The temporary permit is valid for up to 15 days. It is not issued at road check gates.' },
      { question: 'How far is Reiek from Aizawl?', answer: '29 km. The reconstructed Mizo village there is kept by the state tourism department.' },
    ],
    keywords: ['2 day mizoram itinerary', 'aizawl 2 days', 'reiek aizawl', 'mizoram trip plan'],
    relatedSlugs: rel(MIZORAM_RELATED, '2-day-mizoram-itinerary'),
    ctaText: PLAN_CTA, ctaLink: wa('Hi XTSY, I am planning 2 days in Mizoram'),
  },
  {
    slug: '3-day-mizoram-itinerary',
    title: '3 Day Mizoram Itinerary: Aizawl, Reiek & Vantawng Falls',
    metaDescription: 'A 3 day Mizoram plan: Aizawl, Vantawng Falls (750 ft, about 3 hours away) and Reiek, 29 km from Aizawl. Inner Line Permit, season and how to reach.',
    h1: '3 Day Mizoram Itinerary: Aizawl, Reiek and Vantawng Falls',
    intro: 'Three days add Vantawng Falls, Mizoram\'s highest at 750 ft, near Thenzawl and about 3 hours from Aizawl by road. Reiek, 29 km from Aizawl, fits on the last day before the flight.',
    quickAnswer: 'Day 1: Lengpui to Aizawl (about 32 km); Bara Bazar and Durtlang Hills. Day 2: Vantawng Falls near Thenzawl, 750 ft, about 3 hours each way. Day 3: Reiek (29 km), then Lengpui. Get the Inner Line Permit online or on arrival at Lengpui.',
    sections: [
      { heading: 'Day-by-day plan', content: 'All three nights in Aizawl.', listItems: [
        'Day 1 — Lengpui Airport to Aizawl, about 32 km; Bara Bazar; Solomon\'s Temple; Durtlang Hills.',
        'Day 2 — Vantawng Falls near Thenzawl, 750 ft and the state\'s highest, about 3 hours by road each way.',
        'Day 3 — Reiek, 29 km from Aizawl, then Lengpui for the flight.',
      ] },
      { heading: 'Permit', content: ILP.mizoram, listItems: [] },
      { heading: 'Quick facts', content: 'The essentials for planning this trip.', listItems: [
        'Arrive: Lengpui Airport, about 32 km from Aizawl',
        'Vantawng Falls: 750 ft, about 3 hours from Aizawl',
        'Reiek: 29 km from Aizawl',
        'Best season: October to March',
      ] },
    ],
    faqs: [
      { question: 'How far is Vantawng Falls from Aizawl?', answer: 'About 3 hours by road; the falls are near Thenzawl in Serchhip district and drop 750 ft.' },
      { question: 'How do I get the Mizoram Inner Line Permit?', answer: 'Apply online at ilp.mizoram.gov.in, or get it on arrival at Lengpui Airport. The temporary permit is valid for up to 15 days.' },
    ],
    keywords: ['3 day mizoram itinerary', 'mizoram itinerary 3 days', 'vantawng falls', 'aizawl reiek'],
    relatedSlugs: rel(MIZORAM_RELATED, '3-day-mizoram-itinerary'),
    ctaText: PLAN_CTA, ctaLink: wa('Hi XTSY, I am planning 3 days in Mizoram'),
  },
  // ── Tripura (new pages) ────────────────────────────────────────────
  {
    slug: '2-day-tripura-itinerary',
    title: '2 Day Tripura Itinerary: Agartala, Neermahal & Udaipur',
    metaDescription: 'A 2 day Tripura plan: Ujjayanta Palace and Sepahijala, then Tripura Sundari Temple in Udaipur and Neermahal water palace, 53 km from Agartala.',
    h1: '2 Day Tripura Itinerary: Agartala, Udaipur and Neermahal',
    intro: 'Two days in Tripura cover Agartala and the south: Ujjayanta Palace and Sepahijala on day one, then the Tripura Sundari Temple at Udaipur and Neermahal, the water palace on Rudrasagar Lake. No permit is needed.',
    quickAnswer: 'Day 1: Ujjayanta Palace in Agartala and Sepahijala Wildlife Sanctuary, 25 km away. Day 2: Tripura Sundari Temple at Udaipur (about 53 km) and Neermahal (53 km from Agartala). No permit needed. Best season: October to March.',
    sections: [
      { heading: 'Day-by-day plan', content: 'Both nights in Agartala.', listItems: [
        'Day 1 — Ujjayanta Palace in the centre of Agartala; Sepahijala Wildlife Sanctuary, 25 km away.',
        'Day 2 — Tripura Sundari Temple at Udaipur, about 53 km by road; Neermahal water palace on Rudrasagar Lake, 53 km from Agartala.',
      ] },
      { heading: 'Quick facts', content: 'The essentials for planning this trip.', listItems: [
        'Start: Agartala (airport IXA, railway station)',
        'Sepahijala: 25 km; Neermahal: 53 km; Udaipur: about 53 km',
        'Permit: none needed in Tripura',
        'Best season: October to March',
      ] },
    ],
    faqs: [
      { question: 'Do I need a permit for Tripura?', answer: 'No. Tripura has no Inner Line Permit for Indian visitors.' },
      { question: 'How far is Neermahal from Agartala?', answer: '53 km (Government of Tripura). It sits in Rudrasagar Lake and is reached by boat.' },
    ],
    keywords: ['2 day tripura itinerary', 'agartala 2 days', 'neermahal udaipur tripura', 'tripura trip plan'],
    relatedSlugs: rel(TRIPURA_RELATED, '2-day-tripura-itinerary'),
    ctaText: PLAN_CTA, ctaLink: wa('Hi XTSY, I am planning 2 days in Tripura'),
  },
  {
    slug: '3-day-tripura-itinerary',
    title: '3 Day Tripura Itinerary: Agartala, Neermahal & Unakoti',
    metaDescription: 'A 3 day Tripura plan: Agartala, Neermahal and Udaipur, then the Unakoti rock carvings near Kailashahar, 178 km from Agartala. Season and how to reach.',
    h1: '3 Day Tripura Itinerary: Agartala, Neermahal and Unakoti',
    intro: 'Three days add Unakoti, the rock-cut carvings near Kailashahar in the north. Kailashahar is 178 km from Agartala by road, so day three is a long one; Kumarghat, 26 km from Kailashahar, is the nearest railway station.',
    quickAnswer: 'Day 1: Ujjayanta Palace and Sepahijala (25 km). Day 2: Tripura Sundari Temple at Udaipur and Neermahal (53 km). Day 3: Unakoti near Kailashahar, 178 km from Agartala by road. No permit needed.',
    sections: [
      { heading: 'Day-by-day plan', content: 'Nights 1 and 2 in Agartala; on day 3 start early.', listItems: [
        'Day 1 — Ujjayanta Palace; Sepahijala Wildlife Sanctuary, 25 km from Agartala.',
        'Day 2 — Tripura Sundari Temple at Udaipur; Neermahal on Rudrasagar Lake, 53 km from Agartala.',
        'Day 3 — Unakoti rock carvings near Kailashahar, 178 km from Agartala by road. Kumarghat station, 26 km from Kailashahar, is the rail option.',
      ] },
      { heading: 'Quick facts', content: 'The essentials for planning this trip.', listItems: [
        'Start: Agartala (IXA)',
        'Kailashahar (for Unakoti): 178 km from Agartala',
        'Nearest station to Unakoti: Kumarghat, 26 km from Kailashahar',
        'Permit: none needed; best season: October to March',
      ] },
    ],
    faqs: [
      { question: 'How far is Unakoti from Agartala?', answer: 'Unakoti is near Kailashahar, which is 178 km from Agartala by road (Unakoti district administration). Kumarghat railway station is 26 km from Kailashahar.' },
      { question: 'What is Unakoti?', answer: 'A hillside of large rock-cut carvings and stone images near Kailashahar in north Tripura, a protected heritage site.' },
    ],
    keywords: ['3 day tripura itinerary', 'unakoti trip', 'agartala neermahal unakoti', 'tripura 3 days'],
    relatedSlugs: rel(TRIPURA_RELATED, '3-day-tripura-itinerary'),
    ctaText: PLAN_CTA, ctaLink: wa('Hi XTSY, I am planning 3 days in Tripura'),
  },
];

/** Slugs that are new pages (no address existed before). */
export const NE_ITINERARY_NEW_SLUGS = ['2-day-tripura-itinerary', '3-day-tripura-itinerary'];

/** The full page records for the new slugs, in the shape the guide pages expect. */
export const NE_ITINERARY_NEW_PAGES: SEOPageData[] = NE_ITINERARY_PAGES.filter((p) => NE_ITINERARY_NEW_SLUGS.includes(p.slug)).map((p) => ({
  ...p, category: 'itineraries', schemaType: 'TouristTrip',
}) as SEOPageData);
