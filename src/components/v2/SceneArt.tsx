/**
 * XTSY's illustrated scenes (January 2027 look): the hostel's real front and the places on its tours,
 * drawn in one style. Owner, 31 Dec 2026: every cover and card is illustrated, except rooms, which
 * always show their real photos; real photos of places go inside the pages.
 * AVIF in a few widths with one WebP fallback each, in public/img/art.
 */
import { useEffect, useState, type CSSProperties } from 'react';
import { cn } from '@/lib/utils';

const CARD = [480, 960] as const;
const WIDE = [640, 1280, 1920] as const;

/** AVIF widths, WebP width, height at that width, background while loading, and the alt text. */
const SCENES = {
  'hostel-front': [[1280, 1920, 2560], 1600, 911, '#C9DEDD', 'Illustration of the XTSY Travellers Hostel entrance: the woven bamboo tunnel on the left and the thatched bamboo hut with the lit XTSY sign on the right'],
  'hostel-front-phone': [[480, 640, 828, 1200], 828, 621, '#C9DEDD', 'Illustration of the XTSY Travellers Hostel entrance: the woven bamboo tunnel on the left and the thatched bamboo hut with the lit XTSY sign on the right'],
  journey: [WIDE, 1280, 578, '#A9CED4', 'Illustration of a car on a Meghalaya hill road between a lake, a waterfall and a clear river'],
  wedding: [WIDE, 1280, 720, '#F3CBA6', 'Illustration of a couple under a flower-covered bamboo arch above the clouds'],
  bridge: [CARD, 640, 480, '#2F6148', 'Illustration of two trekkers on the double-decker living root bridge'],
  dawki: [CARD, 640, 480, '#3D9F97', 'Illustration of a boat on the clear Umngot river at Dawki'],
  falls: [CARD, 640, 480, '#A7765A', 'Illustration of Nohkalikai Falls dropping into a turquoise pool'],
  road: [CARD, 640, 480, '#7FA35E', 'Illustration of a rider on a winding hill road'],
  umiam: [CARD, 640, 480, '#80A39C', 'Illustration of a rowing boat among the islands of Umiam Lake'],
  wards: [CARD, 640, 480, '#86B9A4', "Illustration of the arched footbridge at Ward's Lake, Shillong"],
  laitlum: [CARD, 640, 480, '#8DB594', 'Illustration of two walkers above the Laitlum canyons'],
  krang: [CARD, 640, 480, '#3FA8A8', 'Illustration of Krang Suri Falls and its turquoise pool'],
  assam: [CARD, 640, 480, '#A8BF72', 'Illustration of a one-horned rhino in the grassland of Kaziranga, Assam'],
  tawang: [CARD, 640, 480, '#A9C3D1', 'Illustration of a hilltop monastery below snowy mountains in Arunachal Pradesh'],
  nagaland: [CARD, 640, 480, '#E9B48C', 'Illustration of a hornbill over a hill village in Nagaland'],
  manipur: [CARD, 640, 480, '#7FB0BC', 'Illustration of a canoe among the floating islands of Loktak Lake, Manipur'],
  pets: [CARD, 640, 480, '#D9A45C', 'Illustration of a cat, a dog and a parakeet in a bamboo room'],
  groups: [CARD, 640, 480, '#27434A', 'Illustration of friends around a bonfire beside a bamboo hut'],
  work: [CARD, 640, 480, '#C79257', 'Illustration of a laptop and coffee at a window facing the pines'],
  wari: [CARD, 640, 480, '#5F8A78', 'Illustration of a wooden boat in the Wari Chora gorge'],
  cave: [CARD, 640, 480, '#4A3440', 'Illustration of a boat inside a Meghalaya river cave'],
  village: [CARD, 640, 480, '#8FBF5F', 'Illustration of a garden path through a bamboo village in Meghalaya'],
  camp: [CARD, 640, 480, '#8A7A88', 'Illustration of riverside tents and a campfire by the Umngot'],
  cathedral: [CARD, 640, 480, '#7FB2D6', 'Illustration of the blue cathedral in Shillong between cherry trees'],
  'phe-phe': [CARD, 640, 480, '#3B7F8A', 'Illustration of a waterfall and blue pool in the Jaintia Hills'],
  forest: [CARD, 640, 480, '#5F7F66', 'Illustration of walkers in a sacred forest in Meghalaya'],
  sela: [CARD, 640, 480, '#8FB4CC', 'Illustration of the gate and lake at Sela Pass, Arunachal Pradesh'],
  'pass-ride': [CARD, 640, 480, '#A9BCC8', 'Illustration of riders on a high mountain pass in Arunachal Pradesh'],
  tea: [CARD, 640, 480, '#6FA552', 'Illustration of tea pickers in an Assam tea garden'],
  dzukou: [CARD, 640, 480, '#8FBF62', 'Illustration of walkers among the lilies of the Dzukou valley, Nagaland'],
  kanchenjunga: [CARD, 640, 480, '#C9A9B0', 'Illustration of a monastery below Kanchenjunga at sunrise'],
  'snow-lake': [CARD, 640, 480, '#4F9AC8', 'Illustration of a high mountain lake with prayer flags in Sikkim'],
  dirang: [CARD, 640, 480, '#93B79A', 'Illustration of a mountain village and river in Arunachal Pradesh'],
  houseboat: [CARD, 640, 480, '#D9B080', 'Illustration of a houseboat on the Kerala backwaters'],
  munnar: [CARD, 640, 480, '#6FAE5A', 'Illustration of tea-covered hills in Kerala'],
  nets: [CARD, 640, 480, '#E0A97F', 'Illustration of Chinese fishing nets at Fort Kochi at sunset'],
  cliff: [CARD, 640, 480, '#C98A5A', 'Illustration of the red cliff and beach at Varkala'],
  periyar: [CARD, 640, 480, '#5F9F8A', 'Illustration of a boat and elephants on Periyar Lake'],
  athira: [CARD, 640, 480, '#7FA8A0', 'Illustration of Athirappilly Falls'],
  'kerala-temple': [CARD, 640, 480, '#DDB07F', 'Illustration of a Kerala temple with brass lamps'],
  bekal: [CARD, 640, 480, '#5F9FA3', 'Illustration of a sea fort on the Kerala coast'],
  gopuram: [CARD, 640, 480, '#CDB591', 'Illustration of a painted temple tower beside a lotus tank in Tamil Nadu'],
  shore: [CARD, 640, 480, '#D9B083', 'Illustration of the Shore Temple at Mahabalipuram'],
  train: [CARD, 640, 480, '#5F9F6A', 'Illustration of the Nilgiri mountain train on a viaduct'],
  kodai: [CARD, 640, 480, '#5F958C', 'Illustration of swan boats on Kodai Lake below Pillar Rocks'],
  pamban: [CARD, 640, 480, '#3FA3B8', 'Illustration of a train on the Pamban Bridge to Rameswaram'],
  thanjavur: [CARD, 640, 480, '#D9A06A', 'Illustration of the Brihadeeswarar Temple, Thanjavur'],
  pondicherry: [CARD, 640, 480, '#E0B060', 'Illustration of cyclists on a colourful street in Pondicherry'],
  murugan: [CARD, 640, 480, '#93A66F', 'Illustration of a hilltop temple and a peacock in Tamil Nadu'],
  pokhara: [CARD, 640, 480, '#6F9FC0', 'Illustration of boats on Phewa Lake below the Annapurna peaks, Nepal'],
  'tigers-nest': [CARD, 640, 480, '#8A958C', "Illustration of the Tiger's Nest monastery on its cliff, Bhutan"],
} as const satisfies Record<string, readonly [readonly number[], number, number, string, string]>;

/** Phones take the 828px cover even on very sharp screens: the 1200px one is almost twice the download for no visible gain. */
export const PHONE_COVER_SIZES = '(max-width: 500px) 70vw, 100vw';

export type SceneName = keyof typeof SCENES;

export const sceneAlt = (name: SceneName): string => SCENES[name][4];
export const sceneSrc = (name: SceneName): string => `/img/art/${name}-${SCENES[name][1]}.webp`;
export const sceneAvifSet = (name: SceneName): string => SCENES[name][0].map((w) => `/img/art/${name}-${w}.avif ${w}w`).join(', ');

/** Head preload for a page whose cover is <SceneArt eager> with the default sizes; the same files, so it downloads once. */
export const scenePreload = (name: SceneName) => ({
  preloadImage: `/img/art/${name}-${SCENES[name][0][1]}.avif`,
  preloadImageSrcSet: sceneAvifSet(name),
  preloadImageSizes: '(max-width: 768px) 100vw, 50vw',
});

export function SceneArt({ name, className, sizes = '(max-width: 768px) 100vw, 50vw', position, decorative, afterLoad, eager, style }: {
  name: SceneName;
  /** Size and shape of the frame; the picture fills it. */
  className?: string;
  sizes?: string;
  /** CSS object-position, e.g. "50% 80%". */
  position?: string;
  /** Hide from screen readers when the text beside it already says what it shows. */
  decorative?: boolean;
  /** Start downloading only after the page has loaded, so it never competes with the cover (LCP). */
  afterLoad?: boolean;
  /** The page's cover: load it first. */
  eager?: boolean;
  style?: CSSProperties;
}) {
  const [, w, h, bg, alt] = SCENES[name];
  const [ready, setReady] = useState(!afterLoad);
  useEffect(() => {
    if (!afterLoad) return;
    const go = () => setReady(true);
    if (document.readyState === 'complete') { go(); return; }
    window.addEventListener('load', go, { once: true });
    return () => window.removeEventListener('load', go);
  }, [afterLoad]);
  return (
    <span className={cn('relative block overflow-hidden', className)} style={{ background: bg, ...style }}>
      {ready && (
        <picture>
          <source type="image/avif" srcSet={sceneAvifSet(name)} sizes={sizes} />
          <img src={sceneSrc(name)} alt={decorative ? '' : alt} width={w} height={h} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} decoding="async" className="absolute inset-0 h-full w-full object-cover" style={position ? { objectPosition: position } : undefined} />
        </picture>
      )}
    </span>
  );
}
