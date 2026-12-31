/**
 * Real, credited photos of the exact places a tour visits, for the inside of tour pages whose cover
 * is illustrated (owner, 31 Dec 2026). The list is strict on purpose: a photo shows only when the
 * text names that very place, so a temple in Tamil Nadu never gets a picture from Tawang.
 */
import { photoByKey, type PlacePhoto } from './placePhotos';

/** [the place as the page names it, photo key, caption: what the photo shows]. Specific places first. */
const PLACES: [RegExp, string, string][] = [
  // Meghalaya
  [/wari chora/i, 'own-wari-chora', 'Wari Chora gorge, Garo Hills'],
  [/siju cave/i, 'dest-siju-cave', 'Siju Cave, Garo Hills'],
  [/double.decker|nongriat(?! trek base)/i, 'vx-root-bridge', 'Double-decker root bridge, Nongriat'],
  [/rainbow falls/i, 'vx-rainbow-falls', 'Rainbow Falls, Nongriat'],
  [/krang su?h?ri/i, 'vx-krang-suri', 'Krang Suri Falls'],
  [/phe phe/i, 'dest-phe-phe-falls', 'Phe Phe Falls'],
  [/nohkalikai/i, 'vx-nohkalikai', 'Nohkalikai Falls, Cherrapunji'],
  [/dawki|umngot/i, 'vx-dawki', 'Umngot River at Dawki'],
  [/shnongpdeng|shnonpedeng/i, 'dest-shnongpdeng', 'Shnongpdeng, by the Umngot'],
  [/mawlynnong/i, 'vx-mawlynnong', 'Mawlynnong village'],
  [/laitlum/i, 'vx-laitlum', 'Laitlum Canyons'],
  [/mawphlang/i, 'dest-mawphlang-sacred-forest', 'Mawphlang Sacred Forest'],
  [/mawsmai/i, 'vx-mawsmai', 'Mawsmai Cave'],
  [/garden of caves/i, 'dest-garden-of-caves', 'Garden of Caves'],
  [/kongthong/i, 'dest-kongthong', 'Kongthong village'],
  [/mawsynram/i, 'hero-mawsynram', 'Mawsynram'],
  [/elephant falls/i, 'vx-elephant', 'Elephant Falls, Shillong'],
  [/ward.?s lake/i, 'dest-wards-lake', 'Ward’s Lake, Shillong'],
  [/umiam/i, 'vx-umiam', 'Umiam Lake'],
  [/shillong peak/i, 'dest-shillong-peak', 'Shillong seen from Shillong Peak'],
  [/night in jowai|nights in jowai|jowai market|return to jowai/i, 'town-jowai', 'Sunset at Jowai'],
  [/cherry blossom/i, 'act-cherry-blossom-shillong', 'Cherry blossom in Shillong'],
  // Assam, Arunachal Pradesh, Nagaland
  [/kamakhya/i, 'town-kamakhya', 'Kamakhya Temple, Guwahati'],
  [/kaziranga/i, 'sig-7n-guwahati-shillong-kaziranga-tour', 'One-horned rhino, Kaziranga'],
  [/majuli/i, 'hero-majuli', 'Majuli island'],
  [/bum ?la/i, 'vx-bumla', 'Bum La Pass'],
  [/tawang monastery|tawang's monaster|largest monastery/i, 'vx-tawang-monastery', 'Tawang Monastery'],
  [/bomdila/i, 'town-bomdila', 'Bomdila Monastery'],
  [/dirang (dzong|valley|hot|monastery)|drive to dirang|→ dirang|to dirang/i, 'town-dirang', 'Dirang valley'],
  [/ziro/i, 'hero-ziro', 'Ziro valley'],
  [/dzukou/i, 'tour-23', 'Dzukou valley, Nagaland'],
  [/war cemetery/i, 'tour-230', 'War memorial, Kohima'],
  [/kohima/i, 'vx-kohima', 'Kohima, Nagaland'],
  // Sikkim
  [/gurudongmar/i, 'tour-55', 'Gurudongmar Lake, Sikkim'],
  [/rumtek/i, 'tour-52', 'Rumtek Monastery, Sikkim'],
  [/kanchenjunga/i, 'vx-kanchenjunga', 'Kanchenjunga from Sikkim'],
  [/gangtok/i, 'town-gangtok', 'Gangtok'],
  // Kerala
  [/chinese fishing nets/i, 'tour-76', 'Chinese fishing nets, Fort Kochi'],
  [/athirappilly/i, 'tour-98', 'Athirappilly Falls'],
  [/eravikulam|munnar tea|munnar.*tea|tea hills/i, 'tour-74', 'Tea gardens in Munnar'],
  [/tea estate walk and tea museum|top station|tea estate views/i, 'tour-94', 'Tea gardens of Munnar'],
  [/houseboat/i, 'tour-75', 'Houseboat on the Alleppey backwaters'],
  [/periyar/i, 'tour-73', 'Periyar Lake'],
  [/varkala/i, 'tour-77', 'Varkala cliff'],
  [/padmanabhaswamy/i, 'tour-93', 'Sree Padmanabhaswamy Temple, Thiruvananthapuram'],
  [/banasura/i, 'tour-95', 'Hills seen from Banasura Sagar Dam, Wayanad'],
  [/thangalpara/i, 'tour-96', 'Thangalpara, Vagamon'],
  [/bekal fort/i, 'tour-97', 'Bekal Fort'],
  // Tamil Nadu
  [/^(?!.*tiruchendur).*shore temple/i, 'tour-84', 'Shore Temple, Mahabalipuram'],
  [/meenakshi/i, 'tour-90', 'Meenakshi Amman Temple, Madurai'],
  [/pamban/i, 'tour-101', 'Pamban Bridge, Rameswaram'],
  [/arunachaleswarar/i, 'tour-102', 'Arunachaleswarar Temple, Tiruvannamalai'],
  [/brihadee?s[wh]?/i, 'tour-82', 'Brihadeeswarar Temple, Thanjavur'],
  [/srirangam|ranganathaswamy/i, 'tour-81', 'Sri Ranganathaswamy Temple, Srirangam'],
  [/rock ?fort/i, 'tour-103', 'Rockfort temple, Tiruchirappalli'],
  [/tiruchendur/i, 'tour-104', 'Murugan temple by the sea, Tiruchendur'],
  [/nilgiri mountain railway/i, 'tour-86', 'Nilgiri Mountain Railway'],
  [/doddabetta/i, 'tour-100', 'Tea gardens of the Nilgiris near Ooty'],
  [/kodai lake/i, 'tour-85', 'Kodaikanal Lake'],
  [/arrive in kodaikanal|arrival in kodaikanal/i, 'tour-83', 'Kodaikanal Lake'],
  // Nepal and Bhutan
  [/boudh?anath/i, 'nb-kathmandu', 'Boudhanath Stupa, Kathmandu'],
  [/pashupatinath/i, 'nb-pashupatinath', 'Pashupatinath Temple, Kathmandu'],
  [/poon hill/i, 'nb-poon-hill', 'Sunrise from Poon Hill'],
  [/phewa/i, 'nb-pokhara', 'Phewa Lake, Pokhara'],
  [/tiger.?s nest|taktsang/i, 'nb-tigers-nest', 'Tiger’s Nest monastery, Paro'],
  [/thimphu/i, 'nb-thimphu', 'Tashichho Dzong, Thimphu'],
  [/punakha dzong|punakha valley|to punakha/i, 'nb-punakha', 'Punakha Dzong'],
];

export interface RealPhoto { caption: string; photo: PlacePhoto }

/**
 * Up to `max` photos of places named in these texts, in the order the texts name them, never the
 * same place twice; `skip` leaves out captions already shown.
 */
export function realPhotosIn(texts: string[], max: number, skip: string[] = []): RealPhoto[] {
  const seen = new Set(skip);
  const out: RealPhoto[] = [];
  for (const text of texts) {
    for (const [re, key, caption] of PLACES) {
      if (out.length >= max) return out;
      if (seen.has(caption) || !re.test(text)) continue;
      const photo = photoByKey(key);
      if (!photo) continue;
      seen.add(caption);
      out.push({ caption, photo });
    }
  }
  return out;
}

type Day = { title: string; activities: string[] };
/**
 * One real photo per day where the day visits a place we have a photo of; null for the other days.
 * Places named in a day's title are placed first, so a passing mention never takes a later day's photo.
 */
export function photosByDay(days: Day[]): (RealPhoto | null)[] {
  const used: string[] = [];
  const out: (RealPhoto | null)[] = days.map(() => null);
  const fill = (textsOf: (d: Day) => string[]) => days.forEach((d, i) => {
    // Gangaikonda Cholapuram has a temple of the same name: it must not borrow Thanjavur's photo.
    if (out[i] || /gangaikond/i.test(d.title)) return;
    const hit = realPhotosIn(textsOf(d), 1, used)[0];
    if (!hit) return;
    used.push(hit.caption);
    out[i] = hit;
  });
  fill((d) => [d.title]);
  fill((d) => d.activities);
  return out;
}
