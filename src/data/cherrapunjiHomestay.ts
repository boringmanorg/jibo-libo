import roomOne from '@/assets/cherrapunji-homestay-room-1.jpeg.asset.json';
import roomTwo from '@/assets/cherrapunji-homestay-room-2.jpeg.asset.json';
import roomThree from '@/assets/cherrapunji-homestay-room-3.jpeg.asset.json';

/** Owner-confirmed rates and photograph-supported facilities; not live inventory. */
export const CHERRAPUNJI_HOMESTAY = {
  name: 'House of XTSY 1011, Sohra',
  location: 'In the heart of Sohra (Cherrapunji)',
  guests: 2,
  advancePercent: 50,
  plans: [
    { name: 'Stay only', price: 2600 },
    { name: 'With breakfast', price: 2900 },
  ],
  amenities: ['Double bed', 'Sofa seating', 'Table', 'Mirror', 'Bedside lighting', 'Curtains'],
  photos: [
    { src: roomOne.url, alt: 'House of XTSY 1011, Sohra double room with sofa seating, table and mirror' },
    { src: roomTwo.url, alt: 'House of XTSY 1011, Sohra wood-panelled room with double bed and bedside lighting' },
    { src: roomThree.url, alt: 'House of XTSY 1011, Sohra room with double bed, curtains and seating area' },
  ],
} as const;

export const CHERRAPUNJI_AVAILABILITY_MESSAGE = `Hi XTSY! Please check availability for ${CHERRAPUNJI_HOMESTAY.name}. Check-in: … Check-out: … Guests: 2. Plan: stay only (₹2,600/night) or with breakfast (₹2,900/night). I understand a 50% advance is required to book.`;
/** Property facts are owner supplied; the tourism source supports destination context only. */
export const SOHRA_SEARCH = {
  path: '/stays/cherrapunji-homestay',
  listingUrl: 'https://www.airbnb.co.in/rooms/1841182653837808616',
  title: `${CHERRAPUNJI_HOMESTAY.name} | Cherrapunji Homestay`,
  description: `${CHERRAPUNJI_HOMESTAY.name}: Cherrapunji homestay for two. ₹2,600 stay only or ₹2,900 with breakfast per night; 50% advance. Availability on WhatsApp.`,
  source: { label: 'Meghalaya Tourism: Sohra', url: 'https://www.meghalayatourism.in/explore/destinations/by-region/khasi-hills/sohra/' },
  planning: 'Meghalaya Tourism places Sohra in the East Khasi Hills and describes road connections from Shillong, with Nohkalikai Falls, Arwah Cave and Mawsmai Cave among its sights. Ask the XTSY desk for the room directions and confirm your dates before travelling.',
} as const;

export const SOHRA_FAQS = [
  { q: 'Is House of XTSY 1011 in Sohra or Shillong?', a: `${CHERRAPUNJI_HOMESTAY.name} is in the heart of Sohra (Cherrapunji). It is a Cherrapunji homestay, separate from XTSY Travellers Hostel in New Shillong Township.` },
  { q: 'What is the nightly price for two guests?', a: 'Stay only is ₹2,600 per night for two guests; with breakfast it is ₹2,900 per night for two guests. A 50% advance payment is required for booking.' },
  { q: 'How do I check availability and book?', a: 'Send your check-in and check-out dates, two-guest requirement and preferred plan to the XTSY desk on WhatsApp. The desk confirms availability and booking arrangements; this homestay has no online booking engine or live availability.' },
];
