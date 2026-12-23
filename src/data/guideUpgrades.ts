/**
 * Four Meghalaya guides rewritten on 23 Dec 2026 (the fifth, the 5-day plan, is in BlogItinerary5Day.tsx).
 * Same addresses. What changed: the root-bridge trek has its own day; the compulsory guide rule
 * (East Khasi Hills, July 2025) replaces "a guide is optional"; "fly from Guwahati to Guwahati" is gone;
 * unsourced trip-cost ranges, airline names and "first-aid trained guides" are removed.
 * Fares are the ranges checked in the fact audit (#213); drive times match src/lib/travel/routing.ts.
 */
import type { SEOPageData } from './seoPages';
import { SATURDAY_GROUP_TOUR as T } from './saturdayGroupTour';

type Upgrade = Pick<SEOPageData, 'slug' | 'title' | 'metaDescription' | 'h1' | 'intro' | 'sections' | 'faqs' | 'keywords' | 'relatedSlugs'> & { quickAnswer: string };
const g = (slug: string) => `/guides/${slug}`;
const src = (t: string) => ({ heading: 'Sources', content: `${t} Checked 23 December 2026.`, listItems: [] as string[] });
const TOUR = `₹${T.pricePerPerson.toLocaleString('en-IN')}`;
const GUIDE_RULE = 'Since July 2025, a registered guide is compulsory for treks in East Khasi Hills district, which includes Nongriat.';
const SATURDAY = {
  heading: 'Prefer to join a tour?',
  content: `XTSY’s Saturday group tour covers Guwahati, Shillong, Cherrapunji and Jowai in ${T.duration.toLowerCase()} for ${TOUR} per person, on the ${T.schedule}, with a minimum of ${T.minGroup} guests. Transport, three hostel nights and breakfast are included.`,
  listItems: [] as string[],
  links: [{ to: '/tours/meghalaya-tour-packages', label: 'Saturday group tour' }],
};

export const GUIDE_UPGRADES: Upgrade[] = [
  {
    slug: 'meghalaya-itinerary',
    title: 'Meghalaya Itinerary: 3, 5 and 7 Day Plans That Work',
    metaDescription: 'Meghalaya itinerary for 3, 5 and 7 days from Guwahati: realistic drive times, a full day for the root bridge trek, closed days, fares and guide rules.',
    h1: 'Meghalaya Itinerary: 3, 5 and 7 Day Plans',
    intro: 'Most Meghalaya plans fail for the same reason: they put Cherrapunji’s waterfalls and the 3,500-step root bridge trek on one day. These plans do not. Each starts and ends in Guwahati and allows for hill roads, closed days and an early sunset.',
    quickAnswer: 'Five days suits most first visits: day 1 Guwahati to Shillong, day 2 Cherrapunji’s waterfalls and cave, day 3 the double-decker root bridge trek, day 4 Dawki and Mawlynnong, day 5 Laitlum and back to Guwahati. With three days, skip the trek; with seven, add Krang Suri and Mawphlang.',
    sections: [
      { heading: '3 days: Shillong and Cherrapunji', content: 'A long weekend without the trek. Sleep in Shillong both nights.', listItems: [
        'Day 1: Guwahati to Shillong, 3 to 4 hours. Umiam Lake on the way, Ward’s Lake or Police Bazar in the evening',
        'Day 2: Cherrapunji (Sohra), about 2 hours each way. Nohkalikai Falls, Mawsmai Cave, Seven Sisters Falls viewpoint',
        'Day 3: Laitlum Canyons in the morning, then Elephant Falls and back to Guwahati',
      ] },
      { heading: '5 days: the best first trip', content: 'Two nights in Shillong, two around Sohra, then home. This gives the trek a day of its own.', listItems: [
        'Day 1: Guwahati to Shillong. Umiam Lake, then the city',
        'Day 2: To Sohra. Nohkalikai Falls, Mawsmai Cave, Seven Sisters Falls. Sleep in Sohra',
        'Day 3: Nongriat trek from Tyrna, about 3,500 steps down and the same back up. Sleep in Sohra or in Nongriat village',
        'Day 4: Dawki for the Umngot River and Mawlynnong village, then Shillong for the night',
        'Day 5: Laitlum Canyons early, then Guwahati. Book a flight after 6 PM',
      ], links: [{ to: '/tours/5-day-meghalaya-itinerary', label: '5-day plan in detail' }, { to: g('living-root-bridges-meghalaya'), label: 'Root bridge trek' }] },
      { heading: '7 days: add the Jaintia Hills', content: 'Follow days 1 to 4 above, then slow down.', listItems: [
        'Day 5: Krang Suri Falls and Jowai, about 1½ hours from New Shillong to Jowai',
        'Day 6: Mawphlang Sacred Forest and Laitlum Canyons, with an easy evening in Shillong',
        'Day 7: Shillong Peak or Elephant Falls, then Guwahati',
      ] },
      { heading: 'Closed days to plan around', content: 'These catch people out most often.', listItems: [
        'Shillong Peak is closed on Wednesdays and open 9 AM to 3:30 PM on other days',
        'Mawlynnong is closed to day visitors on Sundays',
        'Dawki boating can stop after heavy rain, mostly from June to September',
        `Trekking: ${GUIDE_RULE}`,
      ] },
      { heading: 'Getting around, with fares', content: 'Shared taxis link the main towns but do not wait at viewpoints. For sightseeing days, split a hired cab.', listItems: [
        'Guwahati to Shillong shared taxi: ₹400–700 a seat',
        'Guwahati to Shillong private cab: ₹2,400–4,500',
        'Guwahati to Shillong bus: ₹150–350',
      ], links: [{ to: g('guwahati-to-shillong'), label: 'Guwahati to Shillong' }] },
      SATURDAY,
      src('Opening days and fares: XTSY fact audit, December 2026, two sources each. Trekking rule: KRC Times and Virthli, 1 July 2025. Drive times are planning estimates.'),
    ],
    faqs: [
      { question: 'How many days are enough for Meghalaya?', answer: 'Five days covers Shillong, Cherrapunji, the root bridge trek, Dawki and Mawlynnong. Seven adds the Jaintia Hills at an easier pace.' },
      { question: 'Can I do Meghalaya in 3 days?', answer: 'Yes, for Shillong and Cherrapunji. Leave out the double-decker root bridge, which needs a full day.' },
      { question: 'Can I see Cherrapunji and the double-decker root bridge in one day?', answer: 'Not comfortably. The trek alone takes 5 to 7 hours with about 3,500 steps each way. Stay a night in Sohra and give it its own day.' },
      { question: 'Where should I stay for a Meghalaya trip?', answer: 'Shillong for most nights and Sohra for the night before the trek. XTSY Travellers Hostel is in New Shillong Township, about 2 hours from Sohra and 2½ hours from Dawki.' },
      { question: 'What is the best month for this itinerary?', answer: 'October to April for dry trails and clear water at Dawki. June to September for the fullest waterfalls, with rain and slower roads.' },
    ],
    keywords: ['meghalaya itinerary', 'meghalaya itinerary 5 days', 'meghalaya itinerary 7 days', 'meghalaya itinerary 3 days', 'meghalaya trip plan', 'meghalaya itinerary from guwahati'],
    relatedSlugs: ['living-root-bridges-meghalaya', 'guwahati-to-shillong', '7-day-meghalaya-itinerary', '10-day-meghalaya-itinerary', 'meghalaya-permit-for-tourists'],
  },
  {
    slug: 'guwahati-to-shillong',
    title: 'Guwahati to Shillong: Taxi, Bus, Fares and Time (2026)',
    metaDescription: 'Guwahati to Shillong is about 100 km, 3 to 4 hours by road. Shared taxi ₹400–700, cab ₹2,400–4,500, bus ₹150–350, plus airport and night travel tips.',
    h1: 'Guwahati to Shillong: Taxi, Bus, Fares and Time',
    intro: 'Shillong has no railway station and only a small airport, so most visitors arrive in Guwahati and finish the trip by road. It is about 100 km on NH-6, climbing into the hills after Jorabat. Here is what each option costs and who it suits.',
    quickAnswer: 'Guwahati to Shillong is about 100 km and takes 3 to 4 hours by road. A shared taxi costs ₹400–700 a seat, a private cab ₹2,400–4,500 and a bus ₹150–350. There is no train to Shillong. From Guwahati airport allow up to 4 hours.',
    sections: [
      { heading: 'Ways to travel, with fares', content: 'Fares move with season, fuel and time of day. Agree the price and the drop-off point before you leave.', listItems: [
        'Shared taxi or Sumo: ₹400–700 a seat, leaves when full; from Paltan Bazar and the airport',
        'Private cab: ₹2,400–4,500 for the car; best for luggage, families and late arrivals',
        'Bus: ₹150–350, slower but the cheapest; from Paltan Bazar and ISBT',
        'Helicopter: about ₹2,200, few seats, and flights depend on the weather',
      ] },
      { heading: 'From Guwahati airport', content: 'The airport is west of the city, so allow up to 4 hours to Shillong, and more in the evening.  If you land after about 5 PM, book a cab in advance: shared taxis thin out as it gets dark.', listItems: [] },
      { heading: 'From Guwahati railway station', content: 'Shared taxis and buses leave from Paltan Bazar, beside the station. Trains from Delhi, Kolkata and other cities end or stop in Guwahati; none goes to Shillong.', listItems: [] },
      { heading: 'Stops on the way', content: 'With your own cab, Umiam Lake is the easy stop, about 15 km before Shillong. Nongpoh, around halfway, is the usual break for food and toilets.', listItems: [] },
      { heading: 'Do you need a permit?', content: 'No. Carry original photo ID. A visitor registration point at Umling, on this road, was announced in July 2026, but reports in mid-November 2026 said it had not started.', listItems: [], links: [{ to: g('meghalaya-permit-for-tourists'), label: 'Meghalaya entry rules' }] },
      { heading: 'Drop-off in New Shillong', content: 'Shared taxis usually stop in the city centre, about 12 km from New Shillong Township. For IIM, NIFT, NEIGRIHMS or XTSY Travellers Hostel, ask for a New Shillong drop before you pay.', listItems: [] },
      src('Fares: XTSY fact audit, December 2026, two sources each. Entry registration: The Shillong Times, 15 July 2026, and Breeziah, November 2026.'),
    ],
    faqs: [
      { question: 'What is the distance from Guwahati to Shillong?', answer: 'About 100 km by road from the city, and about 120 km from Guwahati airport.' },
      { question: 'How long does Guwahati to Shillong take?', answer: '3 to 4 hours in normal traffic. Allow more in rain, fog, and on weekend evenings.' },
      { question: 'What is the taxi fare from Guwahati to Shillong?', answer: 'A shared taxi seat is ₹400–700. A private cab is ₹2,400–4,500, depending on the car and season.' },
      { question: 'Is there a train from Guwahati to Shillong?', answer: 'No. Shillong has no railway station. Guwahati is the railhead, and you continue by road.' },
      { question: 'Can I travel from Guwahati to Shillong at night?', answer: 'The road stays open, but fog and trucks make it slower. Book a cab with a driver who knows the route instead of relying on shared taxis.' },
    ],
    keywords: ['guwahati to shillong', 'guwahati to shillong taxi fare', 'guwahati to shillong distance', 'guwahati airport to shillong', 'guwahati to shillong bus', 'guwahati to shillong shared taxi', 'guwahati to shillong time'],
    relatedSlugs: ['how-to-reach-shillong', 'meghalaya-itinerary', 'meghalaya-permit-for-tourists', 'new-shillong-township-guide'],
  },
  {
    slug: 'living-root-bridges-meghalaya',
    title: 'Living Root Bridges, Meghalaya: Trek, Steps, Guide Rule',
    metaDescription: 'Living root bridges in Meghalaya: the double-decker trek at Nongriat, 3,500 steps each way, the compulsory guide rule, best months and an easy option.',
    h1: 'Living Root Bridges of Meghalaya',
    intro: 'Khasi and Jaintia villagers grow these bridges from the roots of rubber fig trees, training them across streams for years until they can carry people. The famous one is the double-decker at Nongriat, below Cherrapunji. It is a hard walk. There is an easy bridge too, near Mawlynnong.',
    quickAnswer: 'The double-decker living root bridge is at Nongriat, near Cherrapunji. You walk about 3,500 steps down from Tyrna village and climb the same back, 5 to 7 hours in all. A registered guide has been compulsory since July 2025. For an easy visit, see the Riwai bridge near Mawlynnong instead.',
    sections: [
      { heading: 'The double-decker trek', content: 'The path drops from Tyrna on stone and concrete steps, crosses two wire suspension bridges and reaches Nongriat village. Going down takes 1½ to 2 hours and is hard on the knees. The climb back is the real test.', listItems: [
        'Start: Tyrna village, 30 to 45 minutes by road from Sohra',
        'Steps: about 3,500 each way',
        'Time: 5 to 7 hours in all, including a rest at the bridge',
        'Guide: around ₹800 one way',
        'Fees: a small village entry fee and camera fee, paid in cash',
        'Food: simple shops on the way and meals in Nongriat',
      ] },
      { heading: 'You need a registered guide', content: `${GUIDE_RULE} The district administration ordered it after accidents and a crime involving visitors. Many older guides still say a guide is optional. Expect to pay around ₹800 one way, and agree the cost of the return walk before you set off.`, listItems: [] },
      { heading: 'The easy option: Riwai', content: 'The single root bridge at Riwai, near Mawlynnong, is a 10 to 15 minute walk from the road. It suits children, older travellers and anyone with knee trouble, and fits into a Dawki day. Avoid Sundays, when Mawlynnong is closed to day visitors.', listItems: [], links: [{ to: '/destinations/meghalaya/mawlynnong', label: 'Mawlynnong' }] },
      { heading: 'When to go', content: 'October to April, when the steps are drier and there are fewer leeches. In the monsoon the steps are slippery and streams rise fast, so ask locally before starting.', listItems: [] },
      { heading: 'Who should not do the trek', content: 'Skip Nongriat if you have heart, breathing or serious knee problems, or have not climbed long stairs recently. There is no road out: if you are hurt, you must be carried up.', listItems: [] },
      { heading: 'Plan the day', content: 'Sleep in Sohra the night before and start from Tyrna by 7 or 8 AM. Staying in Nongriat splits the climb over two days and leaves time for Rainbow Falls, further up the valley. Rooms there are basic.', listItems: [
        'Shoes with real grip, not sandals',
        'At least a litre of water, snacks and cash',
        'A light rain jacket, and a dry bag for your phone',
        'Swimwear if you want to use the pools',
      ], links: [{ to: '/stays/cherrapunji-homestay', label: 'Stay in Sohra' }, { to: g('meghalaya-itinerary'), label: 'Fit it into your trip' }] },
      { heading: 'Look after the bridges', content: 'They are living trees. Do not cut, carve or hang from the roots, follow the limit on how many people may cross, and take your plastic back up with you.', listItems: [] },
      src('KRC Times and Virthli, 1 July 2025 (guide order); Tour Meghalaya and Discover with Dheeraj, October–December 2026 (steps, times, Riwai).'),
    ],
    faqs: [
      { question: 'How many steps is the double-decker root bridge?', answer: 'About 3,500 steps down from Tyrna and the same back up.' },
      { question: 'Is a guide compulsory for Nongriat?', answer: 'Yes. East Khasi Hills district made a registered guide compulsory for treks in July 2025.' },
      { question: 'Can I visit the double-decker bridge as a day trip from Shillong?', answer: 'It is possible with a very early start, but it is a long day: about 2 hours of driving each way plus 5 to 7 hours of walking. A night in Sohra is far better.' },
      { question: 'Is there a root bridge without a long trek?', answer: 'Yes. The Riwai bridge near Mawlynnong is a 10 to 15 minute walk.' },
      { question: 'How are living root bridges made?', answer: 'Villagers guide the roots of the rubber fig, Ficus elastica, across a stream and let them thicken. It takes many years, and the bridge grows stronger with age.' },
      { question: 'How much does a guide for the Nongriat trek cost?', answer: 'Around ₹800 one way. Agree with the guide before you start what the return walk will cost. Transport and entry fees are separate.' },
    ],
    keywords: ['living root bridges meghalaya', 'double decker living root bridge', 'nongriat trek', 'double decker root bridge steps', 'nongriat trek guide compulsory', 'riwai root bridge', 'root bridge cherrapunji'],
    relatedSlugs: ['meghalaya-itinerary', 'guwahati-to-shillong', 'meghalaya-permit-for-tourists', 'northeast-india-road-trip-routes'],
  },
  {
    slug: 'how-to-reach-shillong',
    title: 'How to Reach Shillong by Air, Train and Road (2026)',
    metaDescription: 'How to reach Shillong: fly or take a train to Guwahati, then 3 to 4 hours by road. Shillong’s own airport, fares, and routes from Delhi, Kolkata and Sylhet.',
    h1: 'How to Reach Shillong by Air, Train and Road',
    intro: 'There is no train to Shillong, and its own airport has few flights. For almost everyone the answer is the same: get to Guwahati, then travel three to four hours by road.',
    quickAnswer: 'Fly or take a train to Guwahati, then continue about 100 km by road to Shillong, 3 to 4 hours. A shared taxi costs ₹400–700 a seat and a private cab ₹2,400–4,500. Shillong Airport at Umroi has a few flights, so check it first if you are coming from Kolkata.',
    sections: [
      { heading: 'By air', content: 'Guwahati airport (GAU) has direct flights from most big Indian cities and is 3 to 4 hours from Shillong by road. Shillong Airport (SHL) at Umroi is much closer but has few flights, and hill weather cancels some of them.', listItems: [
        'Guwahati airport to Shillong: about 120 km',
        'Shillong Airport to XTSY in New Shillong Township: 42 km',
        'Keep at least 5 hours between leaving Shillong and a flight from Guwahati',
      ] },
      { heading: 'By train', content: 'Guwahati is the main railway station for Shillong, with trains from Delhi, Kolkata and other cities. Shared taxis and buses to Shillong leave from Paltan Bazar, next to the station.', listItems: [] },
      { heading: 'By road from Guwahati', content: 'The road is NH-6, past Umiam Lake.', listItems: ['Shared taxi: ₹400–700 a seat', 'Private cab: ₹2,400–4,500', 'Bus: ₹150–350'], links: [{ to: g('guwahati-to-shillong'), label: 'Guwahati to Shillong in detail' }] },
      { heading: 'From your city', content: 'Step-by-step guides for the most common starting points:', listItems: [], links: [
        { to: g('how-to-reach-meghalaya-from-delhi'), label: 'From Delhi' }, { to: g('how-to-reach-meghalaya-from-kolkata'), label: 'From Kolkata' },
        { to: g('how-to-reach-meghalaya-from-mumbai'), label: 'From Mumbai' }, { to: g('how-to-reach-meghalaya-from-bangalore'), label: 'From Bangalore' },
      ] },
      { heading: 'From Bangladesh', content: 'The Tamabil–Dawki crossing links Sylhet with Meghalaya, and Dawki is about 80 km from Shillong. Arrange your Indian visa beforehand and confirm it allows entry at Dawki; visas are not issued at the border.', listItems: [] },
      { heading: 'Getting to New Shillong', content: 'IIM Shillong, NIFT, NEIGRIHMS and XTSY Travellers Hostel are in New Shillong Township, about 12 km from Police Bazar. Ask your driver for this drop-off, because shared taxis usually stop in the centre.', listItems: [], links: [{ to: g('new-shillong-township-guide'), label: 'New Shillong guide' }] },
      src('Meghalaya Tourism (air, rail and road); fares from the XTSY fact audit, December 2026, two sources each.'),
    ],
    faqs: [
      { question: 'Which is the nearest railway station to Shillong?', answer: 'Guwahati is the main one, about 100 km away. Shillong has no railway station.' },
      { question: 'Does Shillong have an airport?', answer: 'Yes, at Umroi, north of the city, with a small number of flights. Most visitors use Guwahati, which has far more.' },
      { question: 'What is the cheapest way to reach Shillong?', answer: 'A bus from Guwahati, ₹150–350, or a shared taxi seat at ₹400–700.' },
      { question: 'Do I need a permit for Shillong?', answer: 'No. Carry original photo ID; foreign visitors need a passport and valid Indian visa.' },
    ],
    keywords: ['how to reach shillong', 'shillong nearest railway station', 'shillong airport', 'shillong by train', 'how to reach shillong from delhi', 'how to reach shillong from kolkata', 'guwahati airport to shillong'],
    relatedSlugs: ['guwahati-to-shillong', 'new-shillong-township-guide', 'meghalaya-itinerary', 'meghalaya-permit-for-tourists'],
  },
];
