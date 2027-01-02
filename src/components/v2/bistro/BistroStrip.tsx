/**
 * Illustrated strip for the restaurant guides: a few dishes from the TAB Bistro menu that fit the
 * guide, with today's menu prices and a link to the full menu.
 */
import { Link } from '@/lib/router-compat';
import { menuSections, type MenuItem } from '@/data/tabBistroMenu';
import { BISTRO_HOURS_SHORT } from '@/data/tabBistroHours';
import { BistroArt, type BistroArtName } from './BistroArt';
import { DietMark } from './BistroMenu';

type Pick = readonly [dish: string, art: BistroArtName];
const PICKS: { match: RegExp; bg: string; fg: string; dishes: readonly Pick[] }[] = [
  { match: /breakfast|brunch/, bg: '#FFC21A', fg: '#2B1608', dishes: [['Masala Dosa', 'dosa'], ['Aloo Stuffed Paratha', 'aloo-paratha'], ['Masala Omelette', 'masala-omelette'], ['Puri Sabji (3 pcs)', 'puri-sabji']] },
  { match: /chinese|noodle/, bg: '#C41212', fg: '#FFFDF6', dishes: [['Burned Garlic Chicken Hakka Noodles', 'hakka-noodles'], ['Drums of Heaven, 6 pcs', 'drums'], ['Burned Garlic Veg Fried Rice', 'fried-rice'], ['Hot & Sour Soup, Veg', 'soup']] },
  { match: /biryani/, bg: '#F28A12', fg: '#2B1608', dishes: [['XTSY Chicken Biryani', 'biryani'], ['Tandoori Chicken Tikka', 'tikka-plate'], ['Chicken Curry', 'chicken-curry'], ['Yellow Dal Tadka', 'dal']] },
  { match: /tandoor/, bg: '#24120D', fg: '#FFFDF6', dishes: [['Tandoori Chicken Tikka', 'tikka-plate'], ['Paneer Tikka Masala', 'paneer-curry'], ['Plain Kulcha', 'kulcha'], ['Yellow Dal Tadka', 'dal']] },
  { match: /veg-|vegetarian/, bg: '#2F6B14', fg: '#FFFDF6', dishes: [['Paneer Butter Masala', 'paneer-curry'], ['Yellow Dal Tadka', 'dal'], ['Plain Kulcha', 'kulcha'], ['Masala Dosa', 'dosa']] },
  { match: /caf|coffee|dessert|shake/, bg: '#2E150C', fg: '#FFF1D6', dishes: [['Cappuccino', 'latte'], ['Cold Coffee', 'cold-coffee'], ['Chicken & Cheese Sandwich', 'sandwiches'], ['Ice Cream of Choice, 1 scoop', 'ice-cream-chocolate']] },
  { match: /./, bg: '#7A2814', fg: '#FFFDF6', dishes: [['XTSY Chicken Biryani', 'biryani'], ['Paneer Butter Masala', 'paneer-curry'], ['Burned Garlic Chicken Hakka Noodles', 'hakka-noodles'], ['Tandoori Chicken Tikka', 'tikka-plate']] },
];

const byName = new Map<string, MenuItem>(menuSections.flatMap((s) => s.categories.flatMap((c) => c.items.map((i) => [i.name, i] as const))));

export function BistroStrip({ slug }: { slug: string }) {
  const p = PICKS.find((x) => x.match.test(slug))!;
  const dishes = p.dishes.flatMap(([name, art]) => { const it = byName.get(name); return it ? [{ it, art }] : []; });
  return (
    <aside aria-label="From the TAB Bistro menu" className="overflow-hidden rounded-[28px] px-5 py-8 sm:px-10" style={{ background: p.bg, color: p.fg }}>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <div>
          <p className="xt-display m-0 text-[36px] leading-none sm:text-[48px]">From the TAB Bistro menu</p>
          <p className="m-0 mt-2 text-[16px] font-bold">{BISTRO_HOURS_SHORT}</p>
        </div>
        <Link to="/tab-bistro" className="xt-btn flex h-12 items-center rounded-full bg-[#FFFDF6] px-6 text-[16px] font-extrabold text-[#8F1A22] hover:text-[#8F1A22]">See the full menu</Link>
      </div>
      <ul className="m-0 grid list-none grid-cols-2 gap-x-4 gap-y-7 p-0 lg:grid-cols-4">
        {dishes.map(({ it, art }) => (
          <li key={it.name} className="flex flex-col items-center gap-3 text-center">
            <BistroArt name={art} decorative sizes="(min-width: 1024px) 200px, 40vw" className="h-[120px] w-full object-contain sm:h-[160px]" />
            <span className="flex items-start justify-center gap-1.5 text-[16px] font-bold leading-snug"><DietMark diet={it.diet} />{it.name}, {it.price}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
}
