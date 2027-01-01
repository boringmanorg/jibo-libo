import roomOne from '@/assets/cherrapunji-homestay-room-1.jpeg.asset.json';
import roomTwo from '@/assets/cherrapunji-homestay-room-2.jpeg.asset.json';
import roomThree from '@/assets/cherrapunji-homestay-room-3.jpeg.asset.json';
import { HOSTEL_POLICIES } from './hostelPolicies';

/** Owner-confirmed rates and photograph-supported facilities; not live inventory. */
export const CHERRAPUNJI_HOMESTAY = {
  name: 'House of XTSY, Sohra',
  location: 'In Sohra (Cherrapunji), East Khasi Hills, about 3 km from Mawsmai Cave',
  bedrooms: 3,
  guests: 2,
  advancePercent: 50,
  plans: [
    { name: 'Stay only', price: 2600 },
    { name: 'With breakfast', price: 2900 },
  ],
  amenities: ['Double bed', 'Private bathroom', 'Wi-Fi', 'Free parking', 'Breakfast plan', 'Sofa seating', 'Table', 'Mirror', 'Bedside lighting', 'Curtains'],
  photos: [
    { src: roomOne.url, alt: 'House of XTSY, Sohra double room with sofa seating, table and mirror' },
    { src: roomTwo.url, alt: 'House of XTSY, Sohra wood-panelled room with double bed and bedside lighting' },
    { src: roomThree.url, alt: 'House of XTSY, Sohra room with double bed, curtains and seating area' },
  ],
} as const;

/** House rules confirmed by the owner, 22 Dec 2026. Check-in and check-out follow XTSY Travellers Hostel. */
export const SOHRA_HOUSE_RULES = [
  { label: 'Check-in', value: `From ${HOSTEL_POLICIES.checkIn}` },
  { label: 'Check-out', value: `By ${HOSTEL_POLICIES.checkOut}` },
  { label: 'Children', value: 'Welcome. Children under 5 stay free.' },
  { label: 'Pets', value: 'Allowed, with additional charges. Ask the desk before booking.' },
  { label: 'Smoking', value: 'Allowed.' },
  { label: 'Cancellation', value: 'The 50% advance is non-refundable.' },
] as const;

export const CHERRAPUNJI_AVAILABILITY_MESSAGE = `Hi XTSY! Please check availability for ${CHERRAPUNJI_HOMESTAY.name}. Check-in: … Check-out: … Guests: 2. Plan: stay only (₹2,600/night) or with breakfast (₹2,900/night). I understand a 50% advance is required to book.`;
/** Property facts are owner supplied; the tourism source supports destination context only. */
export const SOHRA_SEARCH = {
  path: '/stays/cherrapunji-homestay',
  listingUrl: 'https://www.airbnb.co.in/rooms/1841182653837808616',
  title: `${CHERRAPUNJI_HOMESTAY.name} | Cherrapunji Homestay`,
  description: `${CHERRAPUNJI_HOMESTAY.name}: Cherrapunji homestay for two. ₹2,600 stay only or ₹2,900 with breakfast per night; 50% advance. Availability on WhatsApp.`,
  source: { label: 'Meghalaya Tourism: Sohra', url: 'https://www.meghalayatourism.in/explore/destinations/by-region/khasi-hills/sohra/' },
  planning: 'Sohra is about 54 km from Shillong by road, in the East Khasi Hills. Ask the XTSY desk for the room directions and confirm your dates before travelling.',
} as const;

/**
 * Guest-planning facts. Each destination fact is backed by two independent sources
 * (logged in the private fact register, checked 22 Dec 2026). Property facts are owner confirmed.
 */
export const SOHRA_GUIDE = {
  house: [
    'Three bedrooms, each with its own private bathroom.',
    'Wi-Fi, free parking on site and an optional breakfast plan.',
    'Mawsmai Cave is about 3 km away; Orange Roots restaurant is about 3 km away.',
    'Rates shown are per night for two guests. Travelling as a bigger group? Ask the desk about the other rooms.',
  ],
  gettingThere: [
    'From Shillong: about 54 km by road. Taxis can be hired in Shillong for the drive.',
    'From Guwahati: travel to Shillong first, then continue to Sohra. XTSY Travellers Hostel in New Shillong Township makes an easy overnight stop on the way.',
    'Plan to arrive in daylight. Hill roads get dark early, especially in winter, and mist is common.',
  ],
  weather: [
    'Sohra is one of the wettest places on Earth, with more than 10,000 mm of rain in an average year.',
    'June and July are the wettest months. December to February are the driest, with clear views and cool days.',
    'January averages about 12 °C, so bring a warm layer. In the monsoon, waterfalls are at their fullest but views can be lost in cloud.',
    'Pack a rain jacket, quick-dry clothes and shoes with good grip for wet steps and trails.',
  ],
  sights: [
    { name: 'Mawsmai Cave', to: '/destinations/meghalaya/cherrapunji/mawsmai-cave', note: 'A walk-through cave about 3 km from the house.' },
    { name: 'Nohkalikai Falls', to: '/destinations/meghalaya/cherrapunji/nohkalikai-falls', note: 'A tall plunge waterfall seen from a viewpoint above the gorge.' },
    { name: 'Nohsngithiang (Seven Sisters) Falls', to: '/destinations/meghalaya/cherrapunji/seven-sisters-falls', note: 'A fall of several streams about 4 km from Sohra town, at its fullest from June to September.' },
    { name: 'Arwah Cave', to: '/destinations/meghalaya/cherrapunji/arwah-cave', note: 'A limestone cave on a forest path, known for fossils in its walls.' },
    { name: 'Dainthlen Falls', to: '/destinations/meghalaya/cherrapunji/dainthlen-falls', note: 'A waterfall on the plateau near Sohra town.' },
    { name: 'Nongriat living root bridges', to: '/destinations/meghalaya/cherrapunji/double-decker-living-root-bridge', note: 'Living root bridges in the valley below Sohra. A steep stepped trail; start early and wear shoes with grip.' },
  ],
  sources: [
    { label: 'Meghalaya Tourism: Sohra', url: 'https://www.meghalayatourism.in/explore/destinations/by-region/khasi-hills/sohra/' },
    { label: 'Sohra Civil Sub-Division, Government of Meghalaya', url: 'https://sohra.gov.in/' },
    { label: 'eMeghalaya: Sohra (Cherrapunjee)', url: 'https://emeghalaya.com/tourism/sohra-cherrapunjee' },
  ],
} as const;

export const SOHRA_FAQS = [
  { q: 'Where is House of XTSY, Sohra?', a: `${CHERRAPUNJI_HOMESTAY.name} is in Sohra (Cherrapunji), about 3 km from Mawsmai Cave. It is a Cherrapunji homestay, separate from XTSY Travellers Hostel in New Shillong Township.` },
  { q: 'What is the nightly price for two guests?', a: 'Stay only is ₹2,600 per night for two guests; with breakfast it is ₹2,900 per night for two guests. A 50% advance payment is required for booking.' },
  { q: 'How do I check availability and book?', a: 'Send your check-in and check-out dates, two-guest requirement and preferred plan to the XTSY desk on WhatsApp. The desk confirms availability and booking arrangements; this homestay has no online booking engine or live availability.' },
  { q: 'How many rooms are there, and do they have private bathrooms?', a: 'The house has three bedrooms, and each has its own private bathroom. The rates shown are per night for two guests; ask the desk if you need more than one room.' },
  { q: 'Is there Wi-Fi and parking?', a: 'Yes. The house has Wi-Fi and free parking on site.' },
  { q: 'How far is Sohra from Shillong, and how do I get there?', a: 'Sohra is about 54 km from Shillong by road. Most guests come by taxi or their own car from Shillong. From Guwahati, travel to Shillong first and continue to Sohra.' },
  { q: 'When is the best time to stay in Sohra?', a: 'December to February are the driest months, with clear views and cool days. June and July are the wettest, when the waterfalls are fullest but clouds can hide the views. Sohra gets more than 10,000 mm of rain in an average year, so pack rain gear in any season.' },
  { q: 'What is close to the house?', a: 'Mawsmai Cave and Orange Roots restaurant are each about 3 km away. Nohkalikai Falls, Seven Sisters Falls, Arwah Cave, Dainthlen Falls and the Nongriat living root bridges are all in the Sohra area.' },
  { q: 'Who runs House of XTSY, Sohra?', a: 'House of XTSY, Sohra is a trusted accommodation partner of Voyage by XTSY. You book through the XTSY desk on WhatsApp, which stays your contact.' },
  { q: 'What are the check-in and check-out times?', a: `Check-in is from ${HOSTEL_POLICIES.checkIn} and check-out is by ${HOSTEL_POLICIES.checkOut}, the same as XTSY Travellers Hostel.` },
  { q: 'Are children and pets allowed?', a: 'Yes. Children are welcome, and children under 5 stay free. Pets are allowed with additional charges; ask the desk about your pet before booking.' },
  { q: 'Is smoking allowed?', a: 'Yes, smoking is allowed at the house.' },
  { q: 'What is the cancellation policy?', a: 'A 50% advance confirms the booking, and the advance is non-refundable.' },
];

/** The house's cover and card photo. */
export const SOHRA_COVER = CHERRAPUNJI_HOMESTAY.photos[1];
