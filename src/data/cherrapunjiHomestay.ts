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