/**
 * Deeper editorial content for the ten highest-intent guides (/guides/$slug).
 *
 * Appended after each guide's own sections and FAQs by the guide loader, so the visible FAQ and
 * the FAQPage JSON-LD stay identical. Drive times and distances are NOT written here: the page's
 * transit table computes them from the shared travel estimates in src/lib/travel, so they cannot
 * drift between guides. No entry fees, fares or opening hours are stated, because local bodies
 * change them; readers are told to check on the spot or ask the XTSY desk.
 */
import type { SEOFaq, SEOSection } from './seoPages';

export interface GuideDepth { sections: SEOSection[]; faqs: SEOFaq[] }

const STAY = 'XTSY Travellers Hostel in New Shillong Township';

export const GUIDE_DEPTH: Record<string, GuideDepth> = {
  'wei-sawdong-falls-meghalaya': {
    sections: [
      { heading: 'Planning a safe visit', content: 'The trail down to Wei Sawdong is steep and slippery, with makeshift bamboo ladders on the lower sections. Treat it as a short trek, not a viewpoint stop. Go in dry weather, start before midday so you are back on the road in daylight, and skip the lower pools after heavy rain.', listItems: ['Shoes with real grip (not sandals)', 'Water and a light snack', 'A dry bag for phone and camera', 'Ask locally whether the trail is open after rain'] },
      { heading: 'Combining it with the rest of Sohra', content: `Wei Sawdong sits off the Shillong–Sohra road, so it fits on the way to or back from Cherrapunji. A full day from ${STAY} can pair it with Nohkalikai, Seven Sisters Falls and Mawsmai Cave. Leave the Double Decker root bridge for another day: the 3,500-step trek needs a day of its own.` },
    ],
    faqs: [
      { question: 'Can I do Wei Sawdong as a day trip from Shillong?', answer: `Yes. It is on the Shillong–Sohra road, so most travellers visit it as part of a Cherrapunji day trip from Shillong and sleep back at ${STAY}.` },
      { question: 'Is Wei Sawdong safe in the monsoon?', answer: 'The falls are fullest in the monsoon, but the trail and ladders are at their most slippery. Visit only in dry spells, stay at the upper viewpoints if it has rained, and never swim in fast water.' },
      { question: 'Can children or older travellers visit Wei Sawdong?', answer: 'The top viewpoint is manageable for most people. The climb down to the lower pools is steep with ladders, so it suits confident, fit walkers only.' },
    ],
  },
  'elephant-falls-shillong': {
    sections: [
      { heading: 'What to expect on the day', content: 'Elephant Falls is the easiest big waterfall to reach from Shillong: a paved path and steps lead down past the tiers to the lowest viewing point. Allow about an hour on site. It gets busy on weekends and holidays, so a morning visit is calmer and better for photos.' },
      { heading: 'Pair it with Shillong Peak', content: `Shillong Peak is a few minutes up the same road, so the two make an easy half-day from ${STAY}. Shillong Peak sits inside an Air Force area: carry government photo ID, and foreign nationals should check before going as entry may be refused.` },
    ],
    faqs: [
      { question: 'How long do you need at Elephant Falls?', answer: 'About an hour is enough to walk down to all the viewing points and back up.' },
      { question: 'Is Elephant Falls worth visiting in winter?', answer: 'Yes, though the flow is lower than in the monsoon. The paths are drier and the light is clearer, which many photographers prefer.' },
      { question: 'Can I combine Elephant Falls with Shillong Peak?', answer: 'Yes. They are on the same road just outside Shillong and make an easy half-day trip. Carry photo ID for Shillong Peak.' },
    ],
  },
  'guwahati-to-shillong': {
    sections: [
      { heading: 'Choosing how to travel', content: 'Most travellers use one of three options: a private cab booked in advance (best with luggage or a group), a shared taxi from Guwahati (cheapest, leaves when full), or a self-drive rental. The road climbs into the hills after Jorabat, so allow extra time in rain or fog and avoid arriving late at night if you are new to hill roads.', listItems: ['Private cab: door to door, from the airport or railway station', 'Shared taxi: fixed seats, leaves when full', 'Self-drive: car or bike rentals in Assam and Meghalaya'] },
      { heading: 'Arriving in New Shillong', content: `${STAY} is on Mawdiangdiang Road, on the Guwahati side of Shillong, so you reach it before the city traffic. Check-in is 12 PM and check-out 11 AM; message the desk on WhatsApp if your flight lands early and you need your luggage held.` },
    ],
    faqs: [
      { question: 'What is the best time of day to drive from Guwahati to Shillong?', answer: 'Morning departures avoid the evening traffic around Jorabat and reach the hills in daylight. In the monsoon, leave extra time for slow stretches.' },
      { question: 'Can XTSY arrange a cab from Guwahati airport?', answer: 'Yes. Message the XTSY desk on WhatsApp with your flight time and group size and we will arrange a pickup to the hostel.' },
      { question: 'Is the Guwahati to Shillong road open at night?', answer: 'The road stays open, but hill driving at night is slower and harder in fog or rain. If you land late, consider a cab with a driver who knows the route.' },
    ],
  },
  'krang-suri-falls-meghalaya': {
    sections: [
      { heading: 'Swimming safely', content: 'Krang Suri is known for its blue-green pool. Life jackets are required to swim, and you should stay out of the water after heavy rain, when the current under the falls gets strong. Changing rooms and the swimming area rules are set by the local managers, so follow their instructions on the day.' },
      { heading: 'Building a Jaintia Hills day', content: `Krang Suri is in the Jaintia Hills, east of Shillong, so it pairs naturally with Jowai and Thadlaskein Lake, or the Nartiang Monoliths. It is a full day from ${STAY}; start early to enjoy the pool before it gets busy.` },
    ],
    faqs: [
      { question: 'Do I need a life jacket at Krang Suri?', answer: 'Yes. Life jackets are required for swimming in the pool.' },
      { question: 'When is Krang Suri water clearest?', answer: 'The water is usually at its bluest in the dry months. After heavy rain it can turn cloudy and swimming may be restricted.' },
      { question: 'What can I combine with Krang Suri Falls?', answer: 'Jowai, Thadlaskein Lake and the Nartiang Monoliths are all in the Jaintia Hills and fit into the same day.' },
    ],
  },
  'dawki-river-boating': {
    sections: [
      { heading: 'When the water is clear', content: 'The Umngot is usually glass-clear only in the dry months, roughly November to March. In the monsoon it turns muddy and boating may stop. Mornings are calmer and less crowded than afternoons, especially on weekends.' },
      { heading: 'Making a full day of it', content: `Dawki pairs with Mawlynnong village and Shnongpdeng, where you can kayak, swim or camp by the same river. From ${STAY} most travellers leave early, boat at Dawki, walk Mawlynnong and return the same evening.` },
    ],
    faqs: [
      { question: 'Is Dawki boating open in the monsoon?', answer: 'It can stop when the river is high and muddy. The clear-water season is roughly November to March.' },
      { question: 'Can I see Bangladesh from Dawki?', answer: 'Yes. The river runs along the India–Bangladesh border, and the plains are visible downstream. Do not cross the marked border area.' },
      { question: 'Dawki or Shnongpdeng — which is better?', answer: 'Dawki is the classic boating spot; Shnongpdeng, a short drive upstream, is quieter and better for kayaking, swimming and riverside camping.' },
    ],
  },
  'laitlum-canyons-shillong': {
    sections: [
      { heading: 'Sunrise or the trek down', content: 'Most visitors walk a few minutes from the parking area to the ridge for the canyon views, which are best soon after sunrise before clouds rise. The stone steps down to Rasong village are a real trek: steep on the way back up, so allow a few hours and carry water.' },
      { heading: 'Getting there early', content: `Laitlum is one of the closest viewpoints to ${STAY}, which makes a dawn visit realistic. Book a cab the evening before, and check the weather: on a clouded-in morning the canyon can disappear entirely.` },
    ],
    faqs: [
      { question: 'What is the best time to visit Laitlum Canyons?', answer: 'Early morning in the dry months (about October to April) gives the clearest views before clouds fill the valley.' },
      { question: 'Is the trek to Rasong village difficult?', answer: 'Going down is easy; coming back up the long flight of steps is tiring. Moderate fitness, water and a few hours are needed.' },
      { question: 'Can I go to Laitlum without a car?', answer: 'There is no reliable public transport to the viewpoint, so a cab or rented two-wheeler from Shillong is the practical option.' },
    ],
  },
  'umiam-lake-shillong': {
    sections: [
      { heading: 'Things to do at the lake', content: 'Umiam (Barapani) is a large reservoir on the Guwahati–Shillong road. Visitors come for viewpoints along the highway, water sports and sunsets. Activity counters and timings change with the season, so check what is running when you arrive.', listItems: ['Highway viewpoints over the water', 'Kayaking and boating where operating', 'Sunset from the lakeside', 'Photography stops on the way to or from Guwahati'] },
      { heading: 'An easy add-on', content: `Umiam sits between Guwahati and New Shillong, so it fits on the arrival or departure drive. From ${STAY} it is also a short evening trip for sunset.` },
    ],
    faqs: [
      { question: 'Is Umiam Lake the same as Barapani?', answer: 'Yes. Umiam Lake is widely called Barapani, meaning "big water".' },
      { question: 'Can I visit Umiam Lake on the way from Guwahati?', answer: 'Yes. It is on the main Guwahati–Shillong road, so it makes an easy stop on arrival or departure.' },
      { question: 'When is the best time to see Umiam Lake?', answer: 'Late afternoon to sunset gives the best light. The monsoon brings mist and fuller water; winter gives clearer skies.' },
    ],
  },
  'nohkalikai-falls-guide': {
    sections: [
      { heading: 'Seeing the falls at their best', content: 'Nohkalikai is one of the tallest plunge waterfalls in India and is seen from a viewpoint near Sohra, so no trek is needed. It is fullest in the monsoon (June–September), but cloud can hide it completely; October and November often give a strong flow with clearer views.' },
      { heading: 'A Sohra day from Shillong', content: `Most travellers visit Nohkalikai as part of a Cherrapunji day from ${STAY}, adding Seven Sisters Falls, Mawsmai Cave and Wei Sawdong on the way. Start early: cloud often builds over the gorge by early afternoon.` },
    ],
    faqs: [
      { question: 'Do you need to trek to see Nohkalikai Falls?', answer: 'No. The main view is from a viewpoint reached by road near Sohra.' },
      { question: 'What is the best month to see Nohkalikai?', answer: 'June to September for the strongest flow, October to November for strong flow with clearer skies.' },
      { question: 'Can I see Nohkalikai on a day trip from Shillong?', answer: 'Yes. It is part of the standard Cherrapunji day trip from Shillong.' },
    ],
  },
  'shillong-to-cherrapunji-road-trip': {
    sections: [
      { heading: 'Stops along the way', content: 'The road from Shillong to Sohra crosses open plateau and passes several well-known stops, so plan the drive as part of the day rather than just transport.', listItems: ['Mawkdok Dympep Valley viewpoint', 'Wei Sawdong Falls (short trek)', 'Nohkalikai Falls viewpoint', 'Seven Sisters Falls', 'Mawsmai Cave'] },
      { heading: 'Weather and timing', content: `Sohra is one of the rainiest places in India. Mornings are usually clearer than afternoons, so leave ${STAY} early and keep the viewpoints for the first half of the day. In the monsoon, fog can slow the plateau road considerably.` },
    ],
    faqs: [
      { question: 'Is one day enough for Cherrapunji?', answer: 'One day covers the main viewpoints, falls and caves. Add a second day, ideally with a night near Tyrna or Nongriat, for the Double Decker root bridge trek.' },
      { question: 'Should I self-drive from Shillong to Cherrapunji?', answer: 'Confident hill drivers manage it well in dry weather. In fog or heavy rain a local driver is safer.' },
      { question: 'What should I carry for a Cherrapunji day trip?', answer: 'A rain jacket in any season, shoes with grip, water, cash for small local counters and a charged phone.' },
    ],
  },
  'mawlynnong-cleanest-village': {
    sections: [
      { heading: 'Visiting respectfully', content: 'Mawlynnong is a living village, not a museum. Use the bamboo dustbins, stay on the paths, ask before photographing people or homes, and keep noise down.' },
      { heading: 'Pairing with Dawki', content: `Mawlynnong is close to Dawki, so the two are usually combined in one long day from ${STAY}: boat on the Umngot in the morning while the light is good, then walk the village and the nearby root bridge in the afternoon.` },
    ],
    faqs: [
      { question: 'How much time do I need in Mawlynnong?', answer: 'About two hours covers the village walk, the sky platform and the nearby root bridge.' },
      { question: 'Can I stay overnight in Mawlynnong?', answer: 'The village has a few homestays. The XTSY desk can book a trusted partner stay, or you can return to Shillong the same evening.' },
      { question: 'Is Mawlynnong good for families?', answer: 'Yes. Paths are easy, the village is calm, and the root bridge walk is short.' },
    ],
  },
};

/** Appends the guide's deeper sections and FAQs, skipping any question it already answers. */
export function withGuideDepth<T extends { slug: string; sections: SEOSection[]; faqs: SEOFaq[] }>(page: T): T {
  const d = GUIDE_DEPTH[page.slug];
  if (!d) return page;
  const asked = new Set(page.faqs.map((f) => f.question.toLowerCase()));
  const headings = new Set(page.sections.map((s) => s.heading.toLowerCase()));
  return {
    ...page,
    sections: [...page.sections, ...d.sections.filter((s) => !headings.has(s.heading.toLowerCase()))],
    faqs: [...page.faqs, ...d.faqs.filter((f) => !asked.has(f.question.toLowerCase()))],
  };
}
