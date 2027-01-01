/**
 * The whole TAB Bistro menu, laid out like the printed card: one coloured band per section with its
 * illustration and serving time, every dish with its veg / egg / non-veg mark. Nothing is hidden behind
 * a tab, so guests, search engines and AI assistants all read the same menu.
 */
import { tm } from '@/lib/tm';
import { DIET_LABEL, menuSections, SERVING_LABEL, type Diet, type MenuCategory, type MenuSection } from '@/data/tabBistroMenu';
import { BISTRO_BREAKFAST, BISTRO_BREAKFAST_LAST_ORDER, BISTRO_EVENING, BISTRO_LAST_ORDER } from '@/data/tabBistroHours';
import { BistroArt, type BistroArtName } from './BistroArt';

interface Look { bg: string; fg: string; pill: string; pillFg: string; bar: string; barFg: string; price: string; art: BistroArtName[]; ground?: string; /** A full page of its own on the printed card: taller band, larger dishes. */ big?: boolean }

/** Colours sampled from the printed menu, one look per section. */
const LOOK: Record<string, Look> = {
  breakfast: { bg: '#FFC21A', fg: '#2B1608', pill: '#2B1608', pillFg: '#FFF6DF', bar: '#FFC21A', barFg: '#2B1608', price: '#7A4300', art: ['dosa', 'masala-omelette', 'aloo-paratha', 'puri-sabji'], ground: 'repeating-conic-gradient(from 0deg at 82% 40%, rgba(255,255,255,.2) 0deg 7deg, transparent 7deg 15deg)' },
  sandwiches: { bg: '#2F6B14', fg: '#FFFDF6', pill: '#FFC21A', pillFg: '#2B1608', bar: '#2F6B14', barFg: '#FFFDF6', price: '#2A5F12', art: ['sandwiches'] },
  maggi: { bg: '#FFC21A', fg: '#2B1608', pill: '#2B1608', pillFg: '#FFF6DF', bar: '#FFC21A', barFg: '#2B1608', price: '#7A4300', art: ['maggi'] },
  'coffee-and-shakes': { bg: '#2E150C', fg: '#FFF1D6', pill: '#F7B25A', pillFg: '#2B1608', bar: '#4A2413', barFg: '#FFF1D6', price: '#6B3A17', art: ['latte', 'cold-coffee', 'milkshake'] },
  'south-indian': { bg: '#0B5A34', fg: '#FFFDF6', pill: '#FFC21A', pillFg: '#2B1608', bar: '#0B5A34', barFg: '#FFFDF6', price: '#0B5A34', art: ['south-indian', 'parotta', 'chicken-65'] },
  'italian-continental': { bg: '#C62A18', fg: '#FFFDF6', pill: '#FFC21A', pillFg: '#2B1608', bar: '#C62A18', barFg: '#FFFDF6', price: '#B12413', art: ['pasta', 'fries'] },
  indian: { bg: '#7A2814', fg: '#FFFDF6', pill: '#F7B25A', pillFg: '#2B1608', bar: '#7A2814', barFg: '#FFFDF6', price: '#7A2814', art: ['paneer-curry', 'chicken-curry', 'dal', 'papad-rice'] },
  biryani: { bg: '#F28A12', fg: '#2B1608', pill: '#2B1608', pillFg: '#FFF6DF', bar: '#F28A12', barFg: '#2B1608', price: '#8F4600', art: ['biryani', 'chicken-65'], ground: 'repeating-conic-gradient(from 0deg at 78% 50%, rgba(255,255,255,.18) 0deg 7deg, transparent 7deg 14deg)', big: true },
  chinese: { bg: '#C41212', fg: '#FFFDF6', pill: '#FFC21A', pillFg: '#2B1608', bar: '#C41212', barFg: '#FFFDF6', price: '#B40F0F', art: ['hakka-noodles', 'drums', 'soup', 'fried-rice'], ground: 'repeating-radial-gradient(circle at 50% 100%, transparent 0 9px, rgba(255,255,255,.09) 9px 11px) 0 0/64px 32px' },
  tandoori: { bg: '#24120D', fg: '#FFFDF6', pill: '#F7B25A', pillFg: '#2B1608', bar: '#B0440F', barFg: '#FFFDF6', price: '#A13D0C', art: ['tandoor', 'tikka-plate', 'kulcha'], ground: 'radial-gradient(120% 90% at 80% 115%, rgba(226,72,27,.75), transparent 62%)' },
  desserts: { bg: '#4A2413', fg: '#FFE3B0', pill: '#F7B25A', pillFg: '#2B1608', bar: '#4A2413', barFg: '#FFE3B0', price: '#6B3A17', art: ['ice-cream-chocolate', 'ice-cream-cashew'] },
};

const TIME: Record<MenuSection['serving'], { pill: string; last: string }> = {
  morning: { pill: BISTRO_BREAKFAST.label, last: `Last order ${BISTRO_BREAKFAST_LAST_ORDER.label}.` },
  'all-day': { pill: `${BISTRO_BREAKFAST.label} and ${BISTRO_EVENING.label}`, last: `Last orders ${BISTRO_BREAKFAST_LAST_ORDER.label} and ${BISTRO_LAST_ORDER.label}.` },
  evening: { pill: BISTRO_EVENING.label, last: `Last order ${BISTRO_LAST_ORDER.label}.` },
};

const MARK: Record<Diet, string> = { veg: '#15803D', egg: '#A16207', 'non-veg': '#B91C1C' };

/** The square mark used on Indian menus: green dot veg, yellow dot egg, red triangle non-veg. */
export function DietMark({ diet, labelled = true }: { diet: Diet; labelled?: boolean }) {
  const c = MARK[diet];
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" className="mt-[3px] shrink-0" {...(labelled ? { role: 'img', 'aria-label': DIET_LABEL[diet] } : { 'aria-hidden': true })}>
      <rect x="1" y="1" width="14" height="14" fill="#fff" stroke={c} strokeWidth="1.8" />
      {diet === 'non-veg' ? <path d="M8 4.2 12 11.6H4z" fill={c} /> : <circle cx="8" cy="8" r="3.4" fill={c} />}
    </svg>
  );
}

function Category({ c, look, hideTitle }: { c: MenuCategory; look: Look; hideTitle: boolean }) {
  return (
    <div className={`mb-7 ${hideTitle ? '' : 'break-inside-avoid'}`}>
      {!hideTitle && <h4 className="m-0 mb-1 px-3 py-1.5 font-display text-[21px] font-normal leading-none tracking-[0.03em]" style={{ background: look.bar, color: look.barFg }}>{tm(c.title)}</h4>}
      <ul className="m-0 list-none p-0">
        {c.items.map((it) => (
          <li key={it.name} className={`flex break-inside-avoid items-start gap-2.5 border-b border-[#E7DCC8] text-[#2B1608] last:border-0 ${look.big ? 'py-3 text-[18px] leading-snug sm:text-[22px]' : 'py-2 text-[16px] leading-snug'}`}>
            <DietMark diet={it.diet} />
            <span className="grow font-semibold">{tm(it.label ?? it.name)}</span>
            <span className="shrink-0 font-extrabold tabular-nums" style={{ color: look.price }}>{it.price}</span>
          </li>
        ))}
      </ul>
      {c.note && <p className="m-0 mt-1 text-[14px] font-semibold text-[#6B5A48]">{c.note}</p>}
    </div>
  );
}

function Band({ s }: { s: MenuSection }) {
  const look = LOOK[s.id];
  const time = TIME[s.serving];
  const bare = s.categories.length === 1; // one list: its heading would only repeat the section name
  const single = bare && s.serving === 'morning'; // sandwiches and Maggi sit side by side
  const long = s.label.length > 12;
  const lead = look.art.slice(0, 1);
  const rest = look.art.slice(1);
  return (
    <article id={`menu-${s.id}`} aria-labelledby={`menu-${s.id}-title`} className={`scroll-mt-[186px] sm:scroll-mt-[204px] overflow-hidden rounded-[28px] bg-[#FFFDF8] ${single ? '' : 'lg:col-span-2'}`}>
      <header className={`relative flex items-center overflow-hidden px-6 py-7 sm:px-9 ${look.big ? 'min-h-[280px] sm:min-h-[420px]' : 'min-h-[230px] sm:min-h-[260px]'}`} style={{ backgroundColor: look.bg, color: look.fg }}>
        {look.ground && <span aria-hidden="true" className="absolute inset-0" style={{ background: look.ground }} />}
        <div className="relative z-10 flex max-w-[58%] flex-col items-start gap-3 sm:max-w-[46%]">
          <span className="border-[1.5px] border-current px-2 py-0.5 font-display text-[15px] leading-tight tracking-[0.08em]">{SERVING_LABEL[s.serving]}</span>
          <h3 id={`menu-${s.id}-title`} className={`xt-display m-0 font-normal leading-[0.9] ${long ? 'text-[34px] sm:text-[56px]' : 'text-[42px] sm:text-[64px]'}`}>{tm(s.label)}</h3>
          <p className="m-0 inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[14px] font-extrabold leading-tight" style={{ background: look.pill, color: look.pillFg }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true" className="shrink-0"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
            {time.pill}
          </p>
          <p className="m-0 text-[14px] font-semibold leading-snug">{[s.note, time.last].filter(Boolean).join(' ')}</p>
        </div>
        <div className={`pointer-events-none absolute inset-y-0 right-0 flex w-[46%] items-center justify-end ${single ? 'sm:w-[50%]' : 'sm:w-[54%]'}`}>
          {rest.map((n, i) => <BistroArt key={n} name={n} sizes="200px" className={`absolute h-auto w-[32%] ${['hidden sm:block sm:left-0 sm:bottom-3', 'hidden lg:block lg:left-[25%] lg:top-3', 'hidden lg:block lg:-left-[27%] lg:top-5'][i]}`} />)}
          {lead.map((n) => <BistroArt key={n} name={n} sizes={look.big ? '(min-width: 640px) 520px, 220px' : '(min-width: 640px) 320px, 200px'} className={`relative h-auto ${n === 'dosa' ? '-mr-6 w-[112%] sm:w-[72%]' : n === 'tandoor' ? '-mr-1 max-h-[215px] w-auto sm:mr-6 sm:max-h-[245px]' : look.big ? '-mr-10 w-[128%] max-w-none sm:mr-0 sm:w-[86%] lg:w-[74%]' : '-mr-8 max-h-[250px] w-auto max-w-[118%] object-contain sm:-mr-2 sm:max-h-[290px]'}`} />)}
        </div>
      </header>
      <div className={`px-5 pb-1 pt-6 sm:px-9 ${single || look.big ? '' : 'gap-x-10 sm:columns-2'}`}>
        {s.categories.map((c) => <Category key={c.title} c={c} look={look} hideTitle={bare} />)}
      </div>
    </article>
  );
}

export function BistroMenu() {
  return (
    <div className="flex flex-col gap-6">
      <nav aria-label="Menu sections" className="sticky top-[108px] z-20 -mx-4 flex gap-2 overflow-x-auto bg-[#F7E2B5] px-4 py-3 sm:top-[122px] sm:mx-0 sm:px-0 xl:justify-between xl:gap-1">
        {menuSections.map((s) => (
          <a key={s.id} href={`#menu-${s.id}`} className="xt-chip flex h-11 shrink-0 items-center rounded-full border-2 border-[#B3262E] bg-[#FFFDF8] px-4 text-[15px] xl:px-3 font-extrabold text-[#8F1A22] hover:bg-[#B3262E] hover:text-white">{s.label}</a>
        ))}
      </nav>
      <p className="m-0 flex flex-wrap items-center gap-x-5 gap-y-1 text-[15px] font-bold text-[#2B1608]">
        {(Object.keys(DIET_LABEL) as Diet[]).map((d) => <span key={d} className="inline-flex items-start gap-1.5"><DietMark diet={d} labelled={false} />{DIET_LABEL[d]}</span>)}
        <span>Prices in rupees, no GST added.</span>
      </p>
      <div className="grid gap-6 lg:grid-cols-2">
        {menuSections.map((s) => <Band key={s.id} s={s} />)}
      </div>
    </div>
  );
}
