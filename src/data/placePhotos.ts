/**
 * The photo of the exact place or activity a page heading names (owner, 4 Dec 2026: "images
 * should be relevant to the page heading"). Every photo is a reviewed, credited photograph
 * (Wikimedia Commons or Pexels, scripts/images/place-photos.ts) or the owner's own. Returns null
 * when no photo of that subject exists, so the page shows no picture rather than a stand-in.
 */
import { PLACE_PHOTOS } from './placePhotos.data';
import { SITE_PHOTOS, type SitePhoto } from './sitePhotos';
import { PEXELS_PHOTOS } from './pexelsPhotos';

export interface PlacePhoto { src: string; srcSet: string; avifSrcSet?: string; w: number; h: number; alt: string }

const big = (srcs: [number, string][]) => (srcs.find(([w]) => w >= 1280) ?? srcs[srcs.length - 1])?.[1] ?? '';
const fromSite = (p: SitePhoto | undefined): PlacePhoto | null => {
  if (!p?.srcs?.length) return null;
  return {
    src: big(p.srcs),
    srcSet: p.srcs.map(([w, u]) => `${u} ${w}w`).join(', '),
    ...(p.avifSrcs?.length ? { avifSrcSet: p.avifSrcs.map(([w, u]) => `${u} ${w}w`).join(', ') } : {}),
    w: p.w,
    h: p.h,
    alt: p.alt,
  };
};
/** The owner's own photos of places beyond the property (sent 4 Dec 2026). */
export const OWN_PLACE_PHOTOS: Record<string, SitePhoto> = {
  'own-wari-chora': {
    w: 948, h: 1600,
    srcs: [[480, '/img/o/xtsy-wari-chora-480.webp'], [828, '/img/o/xtsy-wari-chora-828.webp'], [948, '/img/o/xtsy-wari-chora-948.webp']],
    avifSrcs: [[480, '/img/o/xtsy-wari-chora-480.avif'], [828, '/img/o/xtsy-wari-chora-828.avif'], [948, '/img/o/xtsy-wari-chora-948.avif']],
    alt: 'Rafting through the Wari Chora gorge, East Garo Hills',
    by: 'XTSY', source: 'commons', page: 'https://xtsy.one', license: 'XTSY',
  },
};

/** A place photo, site photo or Pexels photo by key, or null. */
export function photoByKey(key: string): PlacePhoto | null {
  const hit = fromSite(OWN_PLACE_PHOTOS[key]) ?? fromSite(PLACE_PHOTOS[key]) ?? fromSite(SITE_PHOTOS[key]);
  if (hit) return hit;
  const px = PEXELS_PHOTOS[key];
  if (!px?.srcs?.length) return null;
  return { src: big(px.srcs), srcSet: px.srcs.map(([w, u]) => `${u} ${w}w`).join(', '), w: px.w, h: px.h, alt: px.alt };
}

/** The description of a reviewed place photo by any of its image addresses, so a reused photo keeps saying what it shows. */
export function placePhotoAltBySrc(src?: string): string | undefined {
  if (!src || !/\/img\/(pl|o)\//.test(src)) return undefined;
  const path = src.replace(/^https?:\/\/[^/]+/, '').split('?')[0];
  for (const p of [...Object.values(PLACE_PHOTOS), ...Object.values(OWN_PLACE_PHOTOS)]) {
    if (p.srcs.some(([, u]) => u === path) || p.avifSrcs?.some(([, u]) => u === path)) return p.alt;
  }
  return undefined;
}

/** Heading subject → photo keys, most specific first; the first key that has a photo is used. */
const SUBJECTS: [RegExp, string[]][] = [
  // Trending pages (11 Dec 2026)
  [/christmas/i, ['ne-shillong-cathedral']],
  [/mechu[kh]h?a/i, ['ne-mechuka']],
  [/\bhaa\b|chele ?la/i, ['nb-haa']],
  [/pashupatinath/i, ['nb-pashupatinath', 'nb-kathmandu']],
  [/janakpur|janaki/i, ['nb-janakpur']],
  [/chitwan/i, ['nb-chitwan']],
  [/poon ?hill|ghorepani/i, ['nb-poon-hill']],
  [/tiger'?s nest|taktsang/i, ['nb-tigers-nest']],
  [/punakha|dochula/i, ['nb-punakha']],
  [/thimphu/i, ['nb-thimphu']],
  [/bhutan/i, ['nb-bhutan']],
  [/everest/i, ['nb-everest']],
  [/annapurna/i, ['nb-annapurna']],
  [/muktinath/i, ['nb-muktinath']],
  [/pokhara/i, ['nb-pokhara']],
  [/lumbini/i, ['nb-lumbini']],
  [/kathmandu|pashupatinath/i, ['nb-kathmandu']],
  [/nepal/i, ['nb-nepal']],
  // Meghalaya attractions
  [/nohkalikai/i, ['vx-nohkalikai']],
  [/seven sisters?|nohsngithiang/i, ['vx-seven-sisters']],
  [/rainbow falls?/i, ['vx-rainbow-falls']],
  [/root bridge|nongriat/i, ['vx-root-bridge']],
  [/mawsmai/i, ['vx-mawsmai']],
  [/mawmluh/i, ['dest-krem-mawmluh']],
  [/garden of caves|laitmawsiang/i, ['dest-garden-of-caves']],
  [/eco park/i, ['dest-eco-park-sohra']],
  [/kynrem/i, ['dest-kynrem-falls']],
  [/elephant falls?/i, ['vx-elephant']],
  [/shillong peak/i, ['dest-shillong-peak']],
  [/laitlum/i, ['vx-laitlum']],
  [/umiam|barapani/i, ['vx-umiam']],
  [/krang su?h?uri|khrangsuri/i, ['vx-krang-suri']],
  [/wei sawdong/i, ['dest-wei-sawdong-falls']],
  [/mawphlang/i, ['dest-mawphlang-sacred-forest']],
  [/nartiang/i, ['dest-nartiang-monoliths']],
  [/langshiang/i, ['dest-langshiang-falls']],
  [/nongkhnum|weinia/i, ['dest-nongkhnum-island']],
  [/nongjrong/i, ['dest-nongjrong-sunrise-viewpoint']],
  [/kongthong/i, ['dest-kongthong']],
  [/wari ?chora/i, ['own-wari-chora']],
  [/tura peak/i, ['dest-tura-peak']],
  [/dainthlen/i, ['dest-dainthlen-falls']],
  [/arwah/i, ['dest-arwah-cave']],
  [/phe ?phe/i, ['dest-phe-phe-falls']],
  [/thadlaskein/i, ['dest-thadlaskein-lake']],
  [/mawjymbuin/i, ['dest-mawjymbuin-cave']],
  [/balpakram/i, ['dest-balpakram-national-park']],
  [/nokrek/i, ['dest-nokrek-biosphere-reserve']],
  [/siju/i, ['dest-siju-cave']],
  [/cherry blossom/i, ['act-cherry-blossom-shillong']],
  [/kayak/i, ['act-kayaking-meghalaya']],
  [/zip ?-?lin/i, ['act-zip-lining-meghalaya']],
  [/bird ?watching|birding/i, ['act-birdwatching-meghalaya']],
  // Meghalaya towns
  [/mawlynnong/i, ['vx-mawlynnong']],
  [/shnongpdeng|shnonpedeng/i, ['dest-shnongpdeng']],
  [/dawki|umngot/i, ['vx-dawki']],
  [/cherrapunj?i|cherrapunjee|sohra/i, ['vx-nohkalikai']],
  [/mawsynram/i, ['hero-mawsynram']],
  [/nongstoin|west khasi/i, ['hero-nongstoin']],
  [/jowai|jaintia/i, ['town-jowai']],
  [/\btura\b|garo hills/i, ['dest-tura-peak']],
  [/williamnagar/i, ['town-williamnagar']],
  [/baghmara/i, ['town-baghmara']],
  [/shillong/i, ['hero-shillong']],
  // Other Northeast places
  [/kamakhya/i, ['town-kamakhya']],
  [/kaziranga/i, ['sig-7n-guwahati-shillong-kaziranga-tour']],
  [/majuli/i, ['hero-majuli']],
  [/jorhat/i, ['town-jorhat']],
  [/tezpur/i, ['town-tezpur']],
  [/siva?sagar|sibsagar/i, ['town-sivasagar']],
  [/haflong/i, ['town-haflong']],
  [/guwahati/i, ['town-guwahati']],
  [/tawang/i, ['vx-tawang-monastery', 'tour-29']],
  [/bum ?la/i, ['vx-bumla']],
  [/bomdila/i, ['town-bomdila']],
  [/ziro/i, ['hero-ziro']],
  [/dirang/i, ['town-dirang']],
  [/itanagar/i, ['town-itanagar']],
  [/pasighat|siang/i, ['town-pasighat']],
  [/dzukou/i, ['tour-23']],
  [/kohima/i, ['vx-kohima', 'tour-230']],
  [/dimapur|kachari/i, ['town-dimapur']],
  [/mokokchung/i, ['town-mokokchung']],
  [/\bmon\b|longwa|konyak/i, ['town-mon']],
  [/loktak/i, ['town-loktak']],
  [/ukhrul|shirui/i, ['town-ukhrul']],
  [/imphal/i, ['town-imphal']],
  [/champhai/i, ['town-champhai']],
  [/reiek/i, ['town-reiek']],
  [/phawngpui|blue mountain/i, ['town-phawngpui']],
  [/aizawl|mizoram/i, ['hero-mizoram']],
  [/unakoti/i, ['town-unakoti']],
  [/agartala/i, ['town-agartala']],
  [/neermahal|melaghar/i, ['tour-26']],
  [/tripura/i, ['tour-26']],
  [/manipur/i, ['town-loktak', 'tour-24']],
  [/pelling|kanchenjunga|kangchenjunga/i, ['vx-kanchenjunga', 'tour-53']],
  [/gangtok/i, ['town-gangtok']],
  [/sikkim/i, ['vx-kanchenjunga']],
  [/nagaland/i, ['tour-23']],
  [/arunachal/i, ['vx-tawang-monastery']],
  [/assam/i, ['tour-22']],
  [/meghalaya|khasi/i, ['vx-khasi-hills']],
  [/backpacking india|backpacking in india/i, ['act-backpacking-india']],
];

/** The part of a heading that names the place: "Guwahati to Kohima" is about Kohima. */
function subjectOf(heading: string): string {
  const parts = heading.split(/\s+to\s+/i);
  return parts[parts.length - 1];
}

function match(text: string): PlacePhoto | null {
  for (const [re, keys] of SUBJECTS) {
    if (!re.test(text)) continue;
    for (const k of keys) {
      const p = photoByKey(k);
      if (p) return p;
    }
    return null;
  }
  return null;
}

/** Photo of the place or activity a heading names, or null when none has been reviewed. */
export function placePhotoFor(heading: string): PlacePhoto | null {
  return match(subjectOf(heading)) ?? match(heading);
}

/**
 * The reviewed replacement for a "Voyage by XTSY" library photo (not the owner's own, so not
 * shown), by its upload key. Undefined when the key is not one of them.
 */
export const VOYAGE_REPLACEMENT: Record<string, string> = {
  'xtsyvoyage/Dawki River.jpeg': 'vx-dawki',
  'xtsyvoyage/Dawki River 2.jpeg': 'vx-dawki',
  'xtsyvoyage/Dawki River 3.jpeg': 'vx-dawki',
  'xtsyvoyage/Umiam Lake.jpeg': 'vx-umiam',
  'xtsyvoyage/Umiam Lake 2.jpeg': 'vx-umiam',
  'xtsyvoyage/Nohkalikai Falls.jpeg': 'vx-nohkalikai',
  'xtsyvoyage/Nohkalikai Falls 2.jpeg': 'vx-nohkalikai',
  'xtsyvoyage/Mawlynnong.jpeg': 'vx-mawlynnong',
  'xtsyvoyage/Mawlynnong 2.jpeg': 'vx-mawlynnong',
  'xtsyvoyage/Mawsmai Cave.jpeg': 'vx-mawsmai',
  'xtsyvoyage/Mawsmai Cave-2.jpeg': 'vx-mawsmai',
  'xtsyvoyage/Nongriat Double Decker Root Bridge.jpeg': 'vx-root-bridge',
  'xtsyvoyage/Nongriat Double Decker Root Bridge and Rainbow Waterfall.jpeg': 'vx-rainbow-falls',
  'xtsyvoyage/Laitlum canyons.jpeg': 'vx-laitlum',
  'xtsyvoyage/Elephant Falls.jpeg': 'vx-elephant',
  'xtsyvoyage/Krang Shuri Waterfall.jpeg': 'vx-krang-suri',
  'xtsyvoyage/Seven Sister waterfalls.jpeg': 'vx-seven-sisters',
  'xtsyvoyage/Meghalaya Cover Image.jpeg': 'vx-khasi-hills',
  'xtsyvoyage/Arunachal Pradesh Cover Image.jpeg': 'vx-tawang-monastery',
  'xtsyvoyage/Assam Cover Image.jpeg': 'sig-7n-guwahati-shillong-kaziranga-tour',
  'xtsyvoyage/Nagaland Cover Image.jpeg': 'vx-kohima',
  'xtsyvoyage/Sikkim Cover Image.jpeg': 'vx-kanchenjunga',
  'xtsyvoyage/Bumla Pass Bike Expedition.jpeg': 'vx-bumla',
  'xtsyvoyage/Arunachal Winter Cultural Festival.jpeg': 'tour-21',
  'xtsyvoyage/Bhutan Mindful Kingdom Journey.jpeg': 'tour-305',
  'xtsyvoyage/Dravidian Architecture Masterclass.jpeg': 'tour-84',
  'xtsyvoyage/Himachal Yoga Retreat Program.jpeg': 'tour-205',
  'xtsyvoyage/Northeast Ecological Immersion.jpeg': 'tour-203',
};
