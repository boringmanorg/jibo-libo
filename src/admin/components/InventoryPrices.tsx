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
  return <div className="grid gap-3 p-3 text-sm md:grid-cols-2">
    <div className="space-y-1 rounded-2xl bg-xt-cream p-3">
      <p className="font-extrabold text-xt-ink">{smartOn ? 'Smart pricing is on' : 'Smart pricing is off'}</p>
      <p className="text-xt-mute">Standard rate {inr(room.rate / 100)} before tax.{smartOn && rule ? ` Smart prices stay between ${inr(rule.minRupees)} and ${inr(rule.maxRupees)}.` : ''}</p>
      {upcoming.length > 0 && <p className="text-xt-ink">This month from today: lowest {inr(Math.min(...upcoming))}, highest {inr(Math.max(...upcoming))}, average {inr(avg)}.</p>}
      {smartOn && <p className="text-xs text-xt-mute">Price rises as the room fills (50% +5%, 75% +15%, 90% +25%), drops 10% when under 30% taken two days or less ahead{ctx.seasonal ? ', then follows the Google search season for that week (busy weeks up to +12%, quiet weeks down to −8%)' : ''}{ctx.demand !== 1 ? `, and × ${ctx.demand} for current search demand on nights within 3 weeks` : ''}.</p>}
      <Link to="/admin/pricing" className="inline-flex min-h-12 items-center font-bold text-xt-crimson underline">Smart pricing settings</Link>
    </div>
    <fieldset disabled={smartOn || m.isPending} className="space-y-2 rounded-2xl border border-xt-line p-3 disabled:opacity-60">
      <legend className="px-1 font-extrabold text-xt-ink">Manual price</legend>
      {smartOn ? <p className="text-xt-mute">Manual price changes are turned off while smart pricing is on for this room type.</p> : <p className="text-xt-mute">Set a nightly price (₹, before tax) for a date range.</p>}
      <div className="grid grid-cols-2 gap-2">
        <label className="text-xs font-semibold">From<input type="date" min={today} value={from} onChange={(e) => setFrom(e.target.value)} className="mt-1 h-12 w-full rounded-xl border border-xt-line px-2 text-base" /></label>
        <label className="text-xs font-semibold">To<input type="date" min={from} value={to} onChange={(e) => setTo(e.target.value)} className="mt-1 h-12 w-full rounded-xl border border-xt-line px-2 text-base" /></label>
      </div>
      <div className="flex gap-2">
        <input type="number" min={1} inputMode="numeric" aria-label={`${room.name} manual nightly price`} placeholder="₹ before tax" value={price} onChange={(e) => setPrice(e.target.value)} className="h-12 min-w-0 flex-1 rounded-xl border border-xt-line px-3 text-base" />
        <button type="button" disabled={smartOn || !(n >= 1) || to < from} onClick={() => m.mutate({ roomTypeIds: [roomTypeId], from, to, rupees: n })} className="min-h-12 shrink-0 rounded-full bg-xt-ink px-5 font-bold text-xt-sand disabled:opacity-40">Set price</button>
      </div>
      <button type="button" disabled={smartOn || to < from} onClick={() => m.mutate({ roomTypeIds: [roomTypeId], from, to, rupees: null })} className="min-h-12 w-full rounded-full text-sm font-bold text-xt-crimson disabled:opacity-40">Clear manual prices in this range</button>
    </fieldset>
  </div>;
}
