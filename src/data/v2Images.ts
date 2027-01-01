import { SITE_PHOTOS } from './sitePhotos';
/**
 * Real photos used by the 2026 redesign. Everything comes from the Lovable CDN
 * (src/data/cdnImageMap.ts): XTSY's own rooms, property, TAB Bistro, the Dawki
 * partner campsite and Voyage by XTSY destination photos. No AI or stock images.
 */
import { cdn, cdnMany } from './cdnImages';
import { ROOM_IMAGES } from '@/config/roomTypes';
import { BISTRO_COVER } from './bistroCover';

const sitePhoto = (key: string) => { const p = SITE_PHOTOS[key]; return p ? (p.srcs.find(([w]) => w >= 1280) ?? p.srcs[p.srcs.length - 1])?.[1] ?? '' : ''; };

export const IMG = {
  suite: ROOM_IMAGES['xtsy-270'] ?? [],
  femaleDorm: ROOM_IMAGES['4-bed-female-only-dorm'] ?? [],
  mixedDorm: ROOM_IMAGES['6-bed-mixed-dorm'] ?? [],
  // Chosen in the Sept 2026 cover audit: exterior in the pines, terraces, common spaces.
  // (Property Image 1 and Images 4 are curtain close-ups. Images 2 and 3, the gate and driveway, were removed at the owner's request on 25 Dec 2026.)
  property: cdnMany(['xtsy/Property Images 8.jpg', 'xtsy/Property Images 6.jpg', 'xtsy/Property Images 15.jpg', 'xtsy/Property Images 9.jpg', 'xtsy/Property Images 13.jpg', 'xtsy/Property Images 22.jpg', 'xtsy/Property Images 25.JPG', 'xtsy/Property Images 21.jpg']),
  king: ROOM_IMAGES['king-double-room'] ?? [],
  bistro: [BISTRO_COVER, ...cdnMany(['xtsy/TAB Bistro by XTSY.jpeg'])],
  campsite: cdnMany([
    'xtsy-adventure-campsite/Dawki Campsite 4.jpeg',
    'xtsy-adventure-campsite/Dawki Campsite 1.jpeg',
    'xtsy-adventure-campsite/Dawki Campsite 2.jpeg',
  ]),
  dawki: cdn('xtsyvoyage/Dawki River.jpeg'),
  dawki2: cdn('xtsyvoyage/Dawki River 2.jpeg'),
  umiam: cdn('xtsyvoyage/Umiam Lake.jpeg'),
  nohkalikai: cdn('xtsyvoyage/Nohkalikai Falls.jpeg'),
  mawlynnong: cdn('xtsyvoyage/Mawlynnong.jpeg'),
  mawsmai: cdn('xtsyvoyage/Mawsmai Cave.jpeg'),
  rootBridge: cdn('xtsyvoyage/Nongriat Double Decker Root Bridge.jpeg'),
  laitlum: cdn('xtsyvoyage/Laitlum canyons.jpeg'),
  elephant: cdn('xtsyvoyage/Elephant Falls.jpeg'),
  krangSuri: cdn('xtsyvoyage/Krang Shuri Waterfall.jpeg'),
  sevenSisters: cdn('xtsyvoyage/Seven Sister waterfalls.jpeg'),
  meghalaya: cdn('xtsyvoyage/Meghalaya Cover Image.jpeg'),
  arunachal: cdn('xtsyvoyage/Arunachal Pradesh Cover Image.jpeg'),
  assam: cdn('xtsyvoyage/Assam Cover Image.jpeg'),
  nagaland: cdn('xtsyvoyage/Nagaland Cover Image.jpeg'),
  sikkim: cdn('xtsyvoyage/Sikkim Cover Image.jpeg'),
  bumla: cdn('xtsyvoyage/Bumla Pass Bike Expedition.jpeg'),
  /** A Royal Enfield Himalayan (reviewed Commons photo) for bike rentals. */
  royalEnfield: sitePhoto('in-bike-himalayan-any'),
};

export const first = (list: string[] | string): string => (Array.isArray(list) ? list[0] ?? '' : list);

/** Named cover photos for each page (all real XTSY photos). */
export const COVERS = {
  // Owner, 5 Dec 2026: every XTSY Travellers Hostel cover is the bamboo entrance with the lit XTSY sign.
  home: cdn('xtsy/Property Images 8.jpg'),
  about: cdn('xtsy/Property Images 8.jpg'),
  contact: cdn('xtsy/Property Images 9.jpg'),
  pet: cdn('xtsy/Property Images 15.jpg'),
  petGallery: cdnMany(['xtsy/Property Images 13.jpg', 'xtsy/Property Images 25.JPG', 'xtsy/Property Images 22.jpg']),
  groups: cdn('xtsy/Property Images 12.jpg'),
  commonRoom: cdn('xtsy/Property Images 16.jpg'),
  /** Owner, 25 Dec 2026: the hostel cover, not the terrace seating. */
  workation: cdn('xtsy/Property Images 8.jpg'),
  women: cdn('xtsy/4 Bed Female Dormitory 2.jpg'),
  wedding: cdn('xtsy-270/XTSY270 6.JPG'),
  terrace: cdn('xtsy/Property Images 21.jpg'),
};

export const HERO_IMAGE = {
  src: COVERS.home,
  // Owner, 5 Dec 2026: the hostel entrance with the bamboo walkway and lit XTSY sign is the cover everywhere.
  alt: 'XTSY Travellers Hostel entrance with its bamboo walkway and lit XTSY sign, New Shillong Township',
  position: '72% 50%',
  /** Phones: the whole landscape photo sits above the headline (owner, 5 Dec 2026: the sign must show). */
  mobile: {
    /** AVIF first (about 35% smaller); WebP for browsers without AVIF. */
    avifSrc: '/img/o/xtsy-hostel-front-828.avif',
    avifSrcSet: '/img/o/xtsy-hostel-front-480.avif 480w, /img/o/xtsy-hostel-front-640.avif 640w, /img/o/xtsy-hostel-front-828.avif 828w',
    src: '/img/o/xtsy-hostel-front-828.webp',
    srcSet: '/img/o/xtsy-hostel-front-480.webp 480w, /img/o/xtsy-hostel-front-640.webp 640w, /img/o/xtsy-hostel-front-828.webp 828w',
  },
};

/** Rendered width of the homepage photo; the head preload uses the same value. */
export const HERO_SIZES = '(max-width: 1023px) 100vw, 60vw';
