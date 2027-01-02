/**
 * Which real photo each page's cover shows (owner, 1 Jan 2027: original photos on every cover
 * and card). A page normally uses its own reviewed photo;
 * this list covers pages without one, or where that photo is a general view or shows a close-up face.
 * Every place named here is one the page talks about.
 */
const g = (base: string, map: Record<string, string>) => Object.fromEntries(Object.entries(map).map(([k, v]) => [base + k, v]));

export const COVER_PHOTO: Record<string, string> = {
  ...g('/guides/', {
    // Meghalaya, by subject and month
    'meghalaya-waterfalls': 'tour-201', 'meghalaya-caves': 'vx-mawsmai', 'meghalaya-villages': 'vx-mawlynnong', 'meghalaya-viewpoints': 'vx-laitlum',
    'meghalaya-travel-guide': 'vx-seven-sisters', 'things-to-do-meghalaya': 'vx-krang-suri', 'things-to-do-in-meghalaya': 'vx-laitlum', 'meghalaya-itinerary': 'sig-4n-5d-shillong-meghalaya-tour',
    'trekking-in-meghalaya': 'vx-root-bridge', 'meghalaya-backpacking-guide': 'tour-701', 'meghalaya-tour-packages-pillar': 'tour-4', 'backpacking-northeast-india': 'exp-guwahati-to-tawang',
    'budget-trip-meghalaya': 'vx-mawlynnong', '4-day-meghalaya-itinerary': 'vx-dawki', '6-day-meghalaya-itinerary': 'sig-6d-shillong-meghalaya-tour', '7-day-meghalaya-itinerary': 'tour-1',
    '8-day-meghalaya-itinerary': 'tour-6', '10-day-meghalaya-itinerary': 'sig-5d-meghalaya-trip-package', 'solo-trip-meghalaya': 'vx-laitlum', 'north-east-trip-guide': 'hero-ziro',
    'offbeat-meghalaya': 'dest-phe-phe-falls', 'meghalaya-in-january': 'dest-nongjrong-sunrise-viewpoint', 'meghalaya-in-february': 'vx-umiam', 'meghalaya-in-march': 'dest-mawphlang-sacred-forest',
    'meghalaya-in-april': 'vx-umiam', 'meghalaya-in-may': 'vx-laitlum', 'meghalaya-in-june': 'tour-8', 'meghalaya-in-july': 'vx-seven-sisters', 'meghalaya-in-august': 'tour-701',
    'meghalaya-in-september': 'sig-6d-shillong-meghalaya-tour', 'meghalaya-in-october': 'vx-dawki', 'meghalaya-in-november': 'act-cherry-blossom-shillong', 'meghalaya-in-december': 'ne-shillong-cathedral',
    'weekend-meghalaya-trip': 'vx-umiam', '2-day-meghalaya-trip': 'sig-4n-5d-shillong-meghalaya-tour', 'pre-wedding-shoot-meghalaya': 'couple-meghalaya-1', 'meghalaya-monsoon-travel-guide': 'vx-seven-sisters',
    'meghalaya-tour-package-3-days': 'tour-4', 'meghalaya-tour-package-5-days': 'vx-nohkalikai', 'meghalaya-tour-package-7-days': 'tour-1', 'meghalaya-honeymoon-package': 'vx-umiam',
    'honeymoon-package-meghalaya': 'sig-4n-5d-shillong-meghalaya-tour', 'meghalaya-adventure-package': 'act-zip-lining-meghalaya', 'meghalaya-photography-tour': 'dest-nongjrong-sunrise-viewpoint',
    'guwahati-to-meghalaya-road-trip': 'exp-guwahati-to-shillong', 'how-to-reach-meghalaya-from-delhi': 'exp-guwahati-to-shillong', 'how-to-reach-meghalaya-from-kolkata': 'vx-umiam',
    'how-to-reach-meghalaya-from-mumbai': 'exp-guwahati-to-shillong', 'how-to-reach-meghalaya-from-bangalore': 'vx-umiam', 'meghalaya-road-trip-guide': 'tour-701', 'northeast-india-road-trip-routes': 'exp-guwahati-to-tawang',
    'bike-trip-meghalaya': 'tour-702', 'northeast-india-permits-ilp-pap': 'vx-tawang-monastery', 'northeast-india-itinerary-10-days': 'hero-majuli', 'northeast-india-itinerary-2-weeks': 'vx-tawang-monastery',
    'northeast-india-travel-guide-for-first-timers': 'tour-1', 'is-northeast-india-safe-for-tourists': 'exp-guwahati-to-shillong', 'best-time-to-visit-northeast-india': 'tour-22', 'guwahati-to-mon': '',
    // Patient pages: the city, never a picture standing in for the hospital
    'neigrihms-medical-travel-assistance': 'hero-shillong', 'neigrihms-opd-timings-and-departments': 'hero-shillong', 'neigrihms-international-patients': 'hero-shillong',
    // India-wide
    'places-to-visit-in-india-in-january': 'ne-shillong-cathedral', 'places-to-visit-in-india-in-february': 'tour-75', 'places-to-visit-in-india-in-march': 'act-backpacking-india',
    'places-to-visit-in-india-in-april': 'sig-7n-guwahati-shillong-kaziranga-tour', 'places-to-visit-in-india-in-may': 'tour-95', 'places-to-visit-in-india-in-june': 'tour-100', 'places-to-visit-in-india-in-july': 'tour-23',
    'places-to-visit-in-india-in-august': 'tour-71', 'places-to-visit-in-india-in-september': 'hero-ziro', 'places-to-visit-in-india-in-october': 'hero-majuli', 'places-to-visit-in-india-in-november': 'act-backpacking-india',
    'places-to-visit-in-india-in-december': 'tour-4', 'places-to-visit-in-india-in-winter': 'vx-dawki', 'places-to-visit-in-india-in-summer': 'vx-tawang-monastery', 'places-to-visit-in-india-in-monsoon': 'tour-98',
    'new-year-trips-in-india': 'tour-76', 'long-weekends-2027-india-trips': 'tour-29', 'best-solo-trips-in-india': 'hero-majuli', 'best-trips-for-couples-in-india': 'tour-71', 'best-family-trips-in-india': 'sig-7n-guwahati-shillong-kaziranga-tour',
    'weekend-getaways-from-kolkata': 'vx-umiam', 'weekend-getaways-from-bangalore': 'tour-86', 'weekend-getaways-from-delhi': 'tour-33', 'weekend-getaways-from-mumbai': 'tour-71', 'weekend-getaways-from-chennai': 'tour-84',
    'weekend-getaways-from-hyderabad': 'tour-75', 'weekend-getaways-from-coimbatore': 'tour-74', 'where-to-go-in-india-2027': 'tour-29', 'where-to-travel-in-india-right-now': 'vx-nohkalikai', 'india-itinerary-2-weeks': 'sig-7n-guwahati-shillong-kaziranga-tour',
    'india-itinerary-3-weeks': 'exp-guwahati-to-tawang', 'best-time-to-visit-india': 'tour-65', 'india-to-nepal-by-road': 'nb-kathmandu', 'offbeat-places-in-india-2027': 'tour-23', 'safest-places-in-india-for-solo-female-travellers': 'tour-76',
    // TAB Bistro: its one approved photo (owner, 1 Jan 2027: the counter photo is never shown)
    'biryani-in-shillong': 'xtsy-tab-bistro-by-xtsy-1', 'cafes-in-shillong': 'xtsy-tab-bistro-by-xtsy-1', 'restaurant-near-nift-shillong': 'xtsy-tab-bistro-by-xtsy-1', 'restaurant-near-neigrims-shillong': 'xtsy-tab-bistro-by-xtsy-1',
    'birthday-party-restaurant-shillong': 'xtsy-tab-bistro-by-xtsy-1', 'pure-veg-restaurant-shillong': 'xtsy-tab-bistro-by-xtsy-1',
  }),
  ...g('/tours/', {
    'northeast-ecological-immersion': 'dest-mawphlang-sacred-forest', 'tri-nation-himalayan-motorbike-expedition': 'exp-guwahati-to-tawang',
    'shillong-winter-cultural-sojourn': 'ne-shillong-cathedral', 'bumla-pass-bike-expedition': 'vx-bumla', '4x4-expedition-meghalaya': 'exp-meghalaya-loop', 'motorbike-expedition-northeast-india': 'tour-703',
    'meghalaya-adventure-tour': 'vx-root-bridge', 'xtsy-rentals': 'in-car-innova-crysta', 'destination-wedding-shillong': 'xtsy-270-xtsy270-6', 'meghalaya-couple-tour-package': 'couple-meghalaya-1',
    'destination-wedding-meghalaya': 'couple-laitlum', 'destination-wedding-nongjrong': 'dest-nongjrong-sunrise-viewpoint', 'destination-wedding-dawki': 'vx-dawki',
  }),
  ...g('/stays', {
    '': 'xtsy-property-images-27', '/best-hostel-in-shillong': 'xtsy-hostel-front', '/budget-hostels-shillong': 'xtsy-property-images-21', '/hostel-near-me': 'xtsy-property-images-9', '/experience-by-xtsy': 'xtsy-270-xtsy270-6', '/campsite-dawki': 'shnonpedeng-camp-3',
    '/cherrapunji-homestay': 'vx-nohkalikai', '/female-travellers': 'xtsy-property-images-22', '/group-bookings-meghalaya': 'xtsy-property-images-12', '/pet-friendly': 'xtsy-property-images-15', '/workation': 'xtsy-hostel-front',
  }),
  ...g('/about', { '': 'xtsy-hostel-front', '/faq': 'xtsy-hostel-front', '/reviews': 'xtsy-hostel-front', '/safety-house-rules': 'xtsy-property-images-21' }),
  '/destinations/assam/guwahati': 'exp-guwahati-to-shillong',
  '/guides/weekend-getaways-from-guwahati': 'exp-guwahati-to-shillong',
  '/guides/corporate-retreat-guwahati': 'exp-guwahati-to-shillong',
  '/guides/bike-trip-guwahati': 'exp-guwahati-to-shillong',
  '/expeditions': 'tour-702',
  '/travel-guide/guwahati-to-shillong-transport': 'exp-guwahati-to-shillong',
  '/destinations/manipur': 'town-loktak',
  '/destinations': 'tour-1',
  '/destinations/meghalaya': 'vx-seven-sisters',
};
