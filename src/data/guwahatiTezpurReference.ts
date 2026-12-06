/** Reviewed road-planning reference, not a live fare, timetable or traffic feed. */
import type { SEOPageData } from './seoPages';

export const GUWAHATI_TEZPUR = {
  slug: 'guwahati-to-tezpur',
  from: 'Guwahati city',
  to: 'Tezpur',
  km: 180,
  hours: 4,
  reviewed: '2026-12-06',
  sources: [
    { label: 'Tour My India — reaching Tezpur', url: 'https://www.tourmyindia.com/states/assam/how-to-reach-tezpur.html' },
    { label: 'ONE Cabs — Guwahati–Tezpur road route', url: 'https://www.onenortheastcabs.in/routes/guwahati-to-tezpur' },
  ],
};

const routeAnswer = `Guwahati city to Tezpur is approximately ${GUWAHATI_TEZPUR.km} km by road; allow about ${GUWAHATI_TEZPUR.hours} hours of driving. A private cab or self-drive car suits a door-to-door journey, while buses are another option. Distance and time depend on your pickup point, chosen route, traffic and stops; these are planning estimates, not live road conditions.`;

/** Run after generic normalization so brand/region boilerplate cannot replace the route answer. */
export function withGuwahatiTezpurReference(page: SEOPageData): SEOPageData {
  if (page.slug !== GUWAHATI_TEZPUR.slug) return page;
  return {
    ...page,
    metaDescription: 'Guwahati to Tezpur: about 180 km and 4 hours by road. Compare bus, cab and self-drive options, with pickup tips and journey-planning advice.',
    intro: routeAnswer,
    quickAnswer: routeAnswer,
    sections: page.sections.map((section) => /^How to Reach Tezpur/i.test(section.heading) ? {
      ...section,
      content: `Travel from Guwahati city to Tezpur by road, allowing approximately ${GUWAHATI_TEZPUR.km} km and ${GUWAHATI_TEZPUR.hours} hours. These figures start in Guwahati city, not at Guwahati airport or XTSY in New Shillong. Confirm the exact pickup and drop-off addresses before choosing a route or accepting a quote.`,
      listItems: [
        'Private cab: confirm vehicle, luggage space, pickup address and all charges with the operator.',
        'Bus: confirm the departure stop, Tezpur arrival stop, current service and fare with the operator.',
        'Self-drive: check the chosen route and road conditions before departure; allow time for traffic and breaks.',
        'Airport pickup: calculate the journey separately from Guwahati airport; the city estimate is not an airport-transfer distance.',
      ],
    } : section),
  };
}