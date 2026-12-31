/**
 * Food illustrations for TAB Bistro by XTSY: the artwork of the printed menu (January 2027), plus a
 * few dishes drawn in the same flat style. Transparent AVIF with a small WebP fallback, two sizes
 * each, in public/img/bistro.
 */
import type { CSSProperties } from 'react';

/** Width and height of the large file, and the alt text. */
const ART = {
  'aloo-paratha': [553, 560, 'Aloo stuffed paratha with butter'],
  'biryani': [553, 560, 'Chicken biryani in a copper pot'],
  'black-coffee': [359, 367, 'Cup of black tea'],
  'catering-spread': [1000, 476, 'Catering spread of biryani, curries and kulcha on a banana leaf'],
  'chicken-65': [340, 348, 'Crispy Chicken 65 with lemon'],
  'chicken-curry': [560, 470, 'Chicken curry in a copper bowl'],
  'chilli-cheese-toast': [560, 471, 'Chilli cheese toast'],
  'cold-coffee': [560, 503, 'Cold coffee with ice'],
  'dal': [536, 456, 'Bowl of dal'],
  'dosa': [560, 220, 'Masala dosa on a banana leaf'],
  'drums': [552, 560, 'Drums of Heaven in a pan'],
  'eggs-pan': [560, 513, 'Fried eggs in a pan'],
  'espresso': [428, 437, 'Cup of espresso'],
  'fresh-lime': [328, 337, 'Glass of fresh lime'],
  'fried-rice': [433, 468, 'Bowl of fried rice'],
  'fries': [530, 283, 'French fries'],
  'hakka-noodles': [560, 490, 'Hakka noodles with chopsticks'],
  'ice-cream-cashew': [552, 560, 'Chocolate ice cream with cashews'],
  'ice-cream-chocolate': [552, 560, 'Vanilla ice cream with chocolate syrup'],
  'kulcha': [449, 357, 'Kulcha'],
  'latte': [545, 560, 'Cappuccino with leaf art'],
  'maggi': [556, 560, 'Bowl of Maggi with egg'],
  'masala-omelette': [555, 560, 'Masala omelette with toast and chutney'],
  'menu-cover': [1100, 1145, 'TAB Bistro by XTSY menu cover with noodles, biryani, coffee, eggs, paneer curry and a sandwich'],
  'milkshake': [375, 357, 'Vanilla milkshake'],
  'paneer-curry': [560, 469, 'Paneer butter masala'],
  'parotta': [560, 430, 'Flaky parotta'],
  'parotta-roll': [560, 441, 'Chicken and egg parotta rolls'],
  'pasta': [547, 560, 'Arrabbiata pasta with fries'],
  'poha': [526, 560, 'Bowl of North Indian poha'],
  'puri-sabji': [555, 560, 'Puri with sabji'],
  'sandwiches': [422, 560, 'Two toasted sandwiches'],
  'skewers': [560, 193, 'Tandoori chicken and paneer skewers'],
  'soup': [496, 504, 'Bowl of soup'],
  'south-indian': [560, 302, 'Parotta with chicken gravy'],
  'tandoor': [410, 560, 'Coal tandoor with skewers'],
  'tea': [474, 349, 'Cup of chai'],
  'tikka-plate': [554, 560, 'Plate of tandoori tikka'],
  'toast': [300, 301, 'Butter toast'],
  'veg-pakoda': [555, 560, 'Veg pakoda with mint chutney'],
} as const satisfies Record<string, readonly [number, number, string]>;

export type BistroArtName = keyof typeof ART;

export function BistroArt({ name, className = '', sizes = '240px', eager = false, decorative = false, style }: { name: BistroArtName; className?: string; sizes?: string; eager?: boolean; decorative?: boolean; style?: CSSProperties }) {
  const [w, h, alt] = ART[name];
  const src = `/img/bistro/${name}`;
  // The small file is half the large one, except the cover (640 and 1100 px wide).
  const small = name === 'menu-cover' ? 640 : Math.round(w / 2);
  return (
    <picture className="contents">
      <source type="image/avif" srcSet={`${src}-s.avif ${small}w, ${src}-l.avif ${w}w`} sizes={sizes} />
      <img src={`${src}-s.webp`} alt={decorative ? '' : alt} width={w} height={h} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} decoding="async" className={className} style={style} />
    </picture>
  );
}
