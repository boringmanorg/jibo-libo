/** Inventory month grid: per room type price row (what /book charges each night) and price controls. Super admin only. */
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { Link } from '@tanstack/react-router';
import { BOOKING_ROOM_TYPES } from '@/booking/catalogue';
import { nightDemand, smartMultiplier, smartRate, type SmartRule } from '@/booking/smartPricing';
import { daysBetween } from '@/booking/dates';
import { getSearchDemand, getSmartPricing } from '@/admin/console.functions';
import { useRateOverrides, useSaveRates } from '@/admin/components/RateOverrides';
import type { CalendarCell } from '@/admin/inventoryCalendar';
import { cn } from '@/lib/utils';

const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`;

export interface PriceContext { rules: Map<string, SmartRule>; demand: number; seasonal: boolean; overrides: Map<string, number> }

export function usePriceContext(enabled: boolean): PriceContext | null {
  const smart = useServerFn(getSmartPricing);
  const demand = useServerFn(getSearchDemand);
  const s = useQuery({ queryKey: ['console', 'smart-pricing'], queryFn: () => smart(), enabled });
  const d = useQuery({ queryKey: ['console', 'search-demand'], queryFn: () => demand(), enabled });
  const o = useRateOverrides();
  if (!enabled || !s.data || !o.data) return null;
  const snap = d.data?.find((x) => x.propertyId === 'XTSY-SHL-HOSTEL');
  const age = snap ? Date.now() - Date.parse(snap.capturedAt) : Infinity;
  const demandMultiplier = age < 14 * 86_400_000 ? snap!.multiplier : 1;
  const seasonWeeks = age < 60 * 86_400_000 && snap?.season && Object.keys(snap.season.weeks).length ? snap.season.weeks : undefined;
  const overrides = new Map(o.data.overrides.map((x) => [`${x.roomTypeId}|${x.night}`, x.rupees]));
  const rules = new Map<string, SmartRule>();
  for (const r of s.data) rules.set(r.roomTypeId, { ...r, ...(demandMultiplier !== 1 ? { demandMultiplier } : {}), ...(seasonWeeks ? { seasonWeeks } : {}) });
  for (const x of o.data.overrides) {
    const r = rules.get(x.roomTypeId) ?? { roomTypeId: x.roomTypeId, enabled: false, minRupees: 0, maxRupees: 0 };
    if (!r.enabled) (r.overrides ??= {})[x.night] = x.rupees;
    rules.set(x.roomTypeId, r);
  }
  return { rules, demand: demandMultiplier, seasonal: !!seasonWeeks, overrides };
}

/** Rupees /book charges for this night, worked out the same way as the booking engine. */
export function nightPrice(ctx: PriceContext, roomTypeId: string, cell: CalendarCell, today: string) {
  const room = BOOKING_ROOM_TYPES.find((r) => r.id === roomTypeId);
  if (!room) return null;
  const rule = ctx.rules.get(roomTypeId);
  const rupees = smartRate(room.rate, rule, cell.free, room.units, cell.night, today) / 100;
  const kind: 'smart' | 'manual' | 'standard' = rule?.enabled ? 'smart' : ctx.overrides.has(`${roomTypeId}|${cell.night}`) ? 'manual' : 'standard';
  const occupancy = room.units ? Math.min(1, Math.max(0, (room.units - cell.free) / room.units)) : 0;
  return { rupees, base: room.rate / 100, kind, occupancy, step: smartMultiplier(occupancy, daysBetween(today, cell.night)), search: nightDemand(rule, cell.night, today) };
}

export function PriceCells({ ctx, roomTypeId, cells, today }: { ctx: PriceContext; roomTypeId: string; cells: CalendarCell[]; today: string }) {
  return <>{cells.map((cell) => {
    const p = nightPrice(ctx, roomTypeId, cell, today);
    const past = cell.night < today;
    return <td key={cell.night} className="border-b border-xt-line p-1">
      {p && !past ? <span title={p.kind === 'smart' ? `${Math.round(p.occupancy * 100)}% taken · ×${p.step}${p.search.season !== 1 ? ` · season ×${p.search.season}` : ''}${p.search.momentum !== 1 ? ` · search now ×${p.search.momentum}` : ''}` : p.kind === 'manual' ? 'Manual price' : 'Standard rate'}
        className={cn('flex h-9 min-w-[2.75rem] items-center justify-center rounded-lg px-1 text-[11px] font-bold tabular-nums',
          p.kind === 'smart' ? (p.rupees > p.base ? 'bg-xt-crimson/10 text-xt-crimson-dark' : p.rupees < p.base ? 'bg-xt-leaf/20 text-xt-ink' : 'bg-xt-sand text-xt-ink') : p.kind === 'manual' ? 'bg-xt-ink text-xt-sand' : 'text-xt-mute')}>
        {inr(Math.round(p.rupees))}</span> : <span className="block h-9" aria-hidden />}
    </td>;
  })}</>;
}

export function PriceControls({ ctx, roomTypeId, cells, today }: { ctx: PriceContext; roomTypeId: string; cells: CalendarCell[]; today: string }) {
  const room = BOOKING_ROOM_TYPES.find((r) => r.id === roomTypeId);
  const rule = ctx.rules.get(roomTypeId);
  const smartOn = !!rule?.enabled;
  const firstNight = cells.find((c) => c.night >= today)?.night ?? today;
  const [from, setFrom] = useState(firstNight);
  const [to, setTo] = useState(firstNight);
  const [price, setPrice] = useState('');
  const m = useSaveRates(() => setPrice(''));
  if (!room) return null;
  const upcoming = cells.filter((c) => c.night >= today).map((c) => nightPrice(ctx, roomTypeId, c, today)!.rupees);
  const avg = upcoming.length ? Math.round(upcoming.reduce((a, b) => a + b, 0) / upcoming.length) : 0;
  const n = Number(price);
  const why = smartOn ? `Rises as the room fills (50% +5%, 75% +15%, 90% +25%); −10% when under 30% taken 2 days or less ahead${ctx.seasonal ? '; follows the Google search season (busy weeks up to +12%, quiet down to −8%)' : ''}${ctx.demand !== 1 ? `; × ${ctx.demand} current search demand within 3 weeks` : ''}.` : '';
  const chip = 'inline-flex items-center gap-1 rounded-full bg-xt-cream px-2.5 py-1 text-xs';
  return <div className="space-y-2 px-3 py-2 text-sm">
    <div className="flex flex-wrap items-center gap-1.5">
      <span title={why || undefined} className={cn('inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold', smartOn ? 'bg-xt-crimson/10 text-xt-crimson-dark' : 'bg-xt-sand text-xt-ink')}>
        <span className={cn('h-1.5 w-1.5 rounded-full', smartOn ? 'bg-xt-crimson' : 'bg-xt-mute')} aria-hidden />{smartOn ? 'Smart pricing on' : 'Smart pricing off'}
      </span>
      <span className={chip}><span className="text-xt-mute">Base</span><b className="tabular-nums">{inr(room.rate / 100)}</b></span>
      {smartOn && rule && <span className={chip}><span className="text-xt-mute">Limits</span><b className="tabular-nums">{inr(rule.minRupees)}–{inr(rule.maxRupees)}</b></span>}
      {upcoming.length > 0 && <span className={chip}><span className="text-xt-mute">Month</span><b className="tabular-nums">{inr(Math.min(...upcoming))}–{inr(Math.max(...upcoming))}</b><span className="text-xt-mute">· avg {inr(avg)}</span></span>}
      <Link to="/admin/pricing" className="ml-auto inline-flex min-h-12 items-center px-2 text-xs font-bold text-xt-crimson hover:underline">Settings →</Link>
    </div>
    {smartOn ? <p className="text-xs text-xt-mute">{why} Manual prices are off for this room type.</p> : (
      <fieldset aria-label="Manual price" disabled={m.isPending} className="flex flex-wrap items-end gap-2">
        <label className="text-xs font-semibold text-xt-mute">From<input type="date" min={today} value={from} onChange={(e) => setFrom(e.target.value)} className="mt-0.5 block h-12 rounded-lg border border-xt-line bg-white px-2 text-base" /></label>
        <label className="text-xs font-semibold text-xt-mute">To<input type="date" min={from} value={to} onChange={(e) => setTo(e.target.value)} className="mt-0.5 block h-12 rounded-lg border border-xt-line bg-white px-2 text-base" /></label>
        <input type="number" min={1} inputMode="numeric" aria-label={`${room.name} manual nightly price`} placeholder="₹ before tax" value={price} onChange={(e) => setPrice(e.target.value)} className="h-12 w-32 rounded-lg border border-xt-line bg-white px-3 text-base" />
        <button type="button" disabled={!(n >= 1) || to < from} onClick={() => m.mutate({ roomTypeIds: [roomTypeId], from, to, rupees: n })} className="min-h-12 rounded-full bg-xt-ink px-5 text-sm font-bold text-xt-sand disabled:opacity-40">Set price</button>
        <button type="button" disabled={to < from} onClick={() => m.mutate({ roomTypeIds: [roomTypeId], from, to, rupees: null })} className="min-h-12 rounded-full px-3 text-sm font-bold text-xt-crimson disabled:opacity-40">Clear range</button>
      </fieldset>
    )}
  </div>;
}
