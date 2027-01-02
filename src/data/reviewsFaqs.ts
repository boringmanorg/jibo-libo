import { GOOGLE_RATING } from './brandFacts';
import { REVIEWS_READ } from './reviewsPage';

/** The hostel's own Google Maps pin. */
export const GOOGLE_PROFILE_URL = 'https://maps.app.goo.gl/UnP9PfbSJdafMFMM6';

export const REVIEWS_FAQS: { q: string; a: string }[] = [
  { q: 'Is XTSY Travellers Hostel good?', a: `It is rated ${GOOGLE_RATING.value} out of 5 on Google from ${GOOGLE_RATING.count} reviews. Of the ${REVIEWS_READ.total} reviews online on ${REVIEWS_READ.on}, ${REVIEWS_READ.stars[0][1]} gave five stars and ${REVIEWS_READ.stars[1][1]} gave four.` },
  { q: 'What do guests complain about?', a: 'Mostly the distance from central Shillong. The hostel is on Mawdiangdiang Road in New Shillong Township, about 12 km from Police Bazar, so plan for a cab or a scooty.' },
  { q: 'What do guests like most?', a: 'The staff come up in most written reviews, followed by the food at TAB Bistro and the clean rooms.' },
  { q: 'Are these reviews edited?', a: 'No. They are copied from Google as guests wrote them, newest first, and low ratings are not left out. You can read every review on our Google profile.' },
];
