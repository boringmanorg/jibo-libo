/** Illustrated covers of the fixed pages, by address (owner, 31 Dec 2026). Guides are in guideScenes.ts, tours in tourScenes.ts. */
import type { SceneName } from '@/components/v2/SceneArt';

const group = (base: string, map: Record<string, SceneName>) => Object.fromEntries(Object.entries(map).map(([k, v]) => [base + k, v]));

export const PAGE_SCENES: Record<string, SceneName> = {
  ...group('/tours', {
    '': 'journey', '/backpacking-india': 'train', '/3-day-meghalaya-itinerary': 'umiam', '/5-day-meghalaya-itinerary': 'bridge',
    '/budget-trip-to-meghalaya': 'village', '/meghalaya-adventure-tour': 'zipline', '/motorbike-expedition-northeast-india': 'pass-ride',
    '/4x4-expedition-meghalaya': 'road', '/meghalaya-couple-tour-package': 'couple', '/meghalaya-tour-packages': 'journey',
    '/plan-trip-with-ai': 'planner', '/shillong-tour-package': 'wards', '/xtsy-rentals': 'garage', '/destination-wedding-shillong': 'wedding',
  }),
  // Stays: illustrated covers, with the real rooms further down
  ...group('/stays', {
    '': 'groups',    '/best-hostel-in-shillong': 'hostel-front-phone', '/budget-hostels-shillong': 'groups', '/hostel-near-me': 'township', '/hotels-in-shillong': 'lookout',
    '/luxury-glamping-shillong': 'suite', '/campsite-dawki': 'camp', '/cherrapunji-homestay': 'falls', '/experience-by-xtsy': 'suite', '/female-travellers': 'women', '/group-bookings-meghalaya': 'groups',
    '/pet-friendly': 'pets', '/workation': 'work',
  }),
  ...group('/about', {
    '': 'hostel-front-phone', '/contact': 'desk', '/contact-us': 'desk', '/faq': 'desk', '/safety-house-rules': 'groups', '/xtsy-facts': 'hostel-front-phone',
    '/pricing-cancellation-policy': 'planner', '/refund-cancellation-policy': 'planner', '/privacy-policy': 'planner', '/privacy': 'planner', '/terms-of-service': 'planner',
  }),
  ...group('/guides', {
    '/best-time-to-visit-meghalaya': 'monsoon', '/hidden-places-in-meghalaya': 'phe-phe', '/meghalaya-festivals': 'festival', '/places-to-visit-in-meghalaya': 'bridge',
    '/things-to-do-in-meghalaya': 'journey', '/meghalaya-waterfalls': 'monsoon', '/meghalaya-caves': 'cave', '/meghalaya-villages': 'village', '/meghalaya-viewpoints': 'laitlum',
  }),
  ...group('/travel-guide', { '/how-to-reach-meghalaya': 'brahmaputra', '/meghalaya-for-international-tourists': 'planner', '/guwahati-to-shillong-transport': 'road' }),
  ...group('/destinations', {
    '': 'journey', '/meghalaya': 'laitlum', '/meghalaya/shillong': 'cathedral', '/meghalaya/cherrapunji': 'falls', '/meghalaya/dawki': 'dawki', '/meghalaya/jowai': 'krang',
    '/meghalaya/mawlynnong': 'village', '/meghalaya/mawsynram': 'monsoon', '/meghalaya/nongstoin': 'steps', '/meghalaya/tura': 'wari',
    '/assam': 'tea', '/assam/guwahati': 'brahmaputra', '/assam/jorhat': 'tea', '/assam/kaziranga': 'assam', '/assam/majuli': 'brahmaputra',
    '/arunachal-pradesh': 'sela', '/arunachal-pradesh/tawang': 'tawang', '/arunachal-pradesh/ziro': 'ziro', '/arunachal-pradesh/dirang': 'dirang', '/arunachal-pradesh/itanagar': 'dirang',
    '/nagaland': 'dzukou', '/nagaland/kohima': 'nagaland', '/nagaland/dimapur': 'nagaland', '/nagaland/mokokchung': 'nagaland',
    '/manipur': 'manipur', '/manipur/imphal': 'manipur', '/manipur/ukhrul': 'manipur',
    '/mizoram': 'aizawl', '/mizoram/aizawl': 'aizawl', '/mizoram/phawngpui': 'aizawl', '/mizoram/reiek': 'aizawl',
    '/tripura': 'neermahal', '/tripura/agartala': 'neermahal', '/tripura/neermahal': 'neermahal', '/tripura/unakoti': 'neermahal',
    '/sikkim': 'kanchenjunga', '/sikkim/gangtok': 'kanchenjunga', '/sikkim/pelling': 'kanchenjunga',
  }),
};
