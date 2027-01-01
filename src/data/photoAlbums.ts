/**
 * The real photo gallery (owner, 1 Jan 2027): XTSY's own photos of every stay and room, grouped the way
 * guests choose them. Covers and activity cards are illustrated; these photos are always one tap away.
 */
import { ROOM_IMAGES } from '@/config/roomTypes';
import { BOOKING_URL } from './booking';
import { cdn } from './cdnImages';
import { CHERRAPUNJI_HOMESTAY } from './cherrapunjiHomestay';
import type { AlbumId } from './realPhotoPaths';
import { CAMP_PHOTOS } from './shnonpedengCamp';
import { COVERS } from './v2Images';

export interface AlbumPhoto { src: string; alt: string }
export interface Album {
  id: AlbumId;
  town: 'Shillong' | 'Sohra' | 'Shnonpedeng';
  title: string;
  line: string;
  /** The page or booking link this album belongs to. */
  to: string;
  cta: string;
  photos: AlbumPhoto[];
}

const own = (n: number, alt: string): AlbumPhoto => ({ src: cdn(`xtsy/Property Images ${n}.jpg`), alt });
/** Captions follow the order in src/config/roomTypes.ts and say what each photo shows. */
const room = (id: string, captions: string[]): AlbumPhoto[] => (ROOM_IMAGES[id] ?? []).map((src, i) => ({ src, alt: captions[i] ?? captions[0] }));
/** Dorm sets share balcony and view photos: the caption comes from the file, so each one is described truthfully. */
const DORM: [RegExp, string][] = [
  [/6-bed-mixed-dormitory-(1|2)-/, 'White and pink wooden bunks in the mixed dorm'],
  [/6-bed-mixed-dormitory-3-/, 'Bunk, lockers and window in the mixed dorm'],
  [/6-bed-mixed-dormitory-4-/, 'Locker and window in the mixed dorm'],
  [/6-bed-mixed-dormitory-(5|6)-/, 'The pines seen from the mixed dorm'],
  [/6-bed-mixed-dormitory-7-/, 'Balcony of the mixed dorm'],
  [/6-bed-mixed-dormitory-8-/, 'Bathroom of the mixed dorm'],
  [/6-bed-mixed-dormitory-9-/, 'Washbasin of the mixed dorm'],
  [/4-bed-female-dormitory-(2-)?\d{3}/, 'Bunks in the women-only dorm'],
  [/4-bed-female-dormitory-3-/, 'Window beside a bed in the women-only dorm'],
  [/4-bed-female-dormitory-(4|5)-/, 'The pines seen from the women-only dorm'],
  [/4-bed-female-dormitory-(6|7)-/, 'Balcony of the women-only dorm'],
  [/4-bed-female-dormitory-8-/, 'Bathroom of the women-only dorm'],
];
const dorm = (ids: string[], fallback: string): AlbumPhoto[] =>
  [...new Set(ids.flatMap((id) => ROOM_IMAGES[id] ?? []))].map((src) => ({ src, alt: DORM.find(([re]) => re.test(src))?.[1] ?? fallback }));

export const ALBUMS: Album[] = [
  {
    id: 'hostel', town: 'Shillong', title: 'XTSY Travellers Hostel', line: 'The entrance, terrace and games room in New Shillong Township.', to: '/stays/best-hostel-in-shillong', cta: 'See the hostel',
    photos: [
      { src: COVERS.home, alt: 'The bamboo entrance and the lit XTSY sign' }, own(6, 'The hostel among the pines'), own(21, 'The rooftop terrace'), own(12, 'Table tennis and foosball in the games room'),
      own(22, 'Prayer flags over the terrace'), own(15, 'Terrace seating facing the pine hill'), own(16, 'The table tennis table'), own(17, 'A mural inside the hostel'),
    ],
  },
  { id: 'mixed-dorm', town: 'Shillong', title: 'Mixed dorms', line: 'Bunks, lockers, balcony and bathroom.', to: BOOKING_URL, cta: 'Check availability', photos: dorm(['6-bed-mixed-dorm', '8-bed-mixed-dorm'], 'Mixed dorm at XTSY Travellers Hostel') },
  { id: 'female-dorm', town: 'Shillong', title: 'Women-only dorm', line: 'The 4-bed dorm, with its balcony and bathroom. Currently sold out.', to: '/stays/female-travellers', cta: 'See the women-only dorm', photos: dorm(['4-bed-female-only-dorm'], 'Women-only dorm at XTSY Travellers Hostel') },
  { id: 'king-room', town: 'Shillong', title: 'King Room with Mountain View', line: 'The private room and the view from its window.', to: BOOKING_URL, cta: 'Check availability', photos: room('king-double-room', ['The King Room, with its bed and corner windows', 'Seating by the window in the King Room', 'The pine hill seen from the King Room window', 'Bathroom of the King Room']) },
  { id: 'experience', town: 'Shillong', title: 'Experience by XTSY', line: 'The glass suite for two: inside, outside and the bathroom.', to: '/stays/experience-by-xtsy', cta: 'See the suite', photos: room('xtsy-270', [
    'Inside the glass suite: bed, red armchair and flower wall', 'The bed and flower wall under the glass roof', 'Red armchairs and glass table in the suite', 'The suite from outside, lit in the evening', 'Terrace seating beside the lit suite', 'The rain shower under the glass roof', 'Washbasin and mirror in the suite',
  ]) },
  { id: 'tab-bistro', town: 'Shillong', title: 'TAB Bistro by XTSY', line: 'The bamboo restaurant at the hostel.', to: '/tab-bistro', cta: 'See the menu', photos: [
    { src: cdn('xtsy/TAB Bistro by XTSY 1.jpeg'), alt: 'A table under the lit TAB Bistro sign' }, { src: cdn('xtsy/TAB Bistro by XTSY.jpeg'), alt: 'The bamboo counter at TAB Bistro' },
  ] },
  { id: 'sohra', town: 'Sohra', title: 'House of XTSY, Sohra', line: 'Wood-panelled rooms in Sohra (Cherrapunji).', to: '/stays/cherrapunji-homestay', cta: 'See the house', photos: CHERRAPUNJI_HOMESTAY.photos.map((p) => ({ src: p.src, alt: p.alt })) },
  { id: 'shnonpedeng', town: 'Shnonpedeng', title: 'Shnonpedeng Riverside Camping by XTSY', line: 'The partner camp beside the Umngot.', to: '/stays/campsite-dawki', cta: 'See the camp', photos: CAMP_PHOTOS },
];

export const albumById = (id: string): Album | undefined => ALBUMS.find((a) => a.id === id);
