import { Link } from '@tanstack/react-router';
import { AlertTriangle, ArrowRight, Flame, Snowflake } from 'lucide-react';
import { bookingSignals, roomHeat, type SignalKind } from '@/admin/bookingSignals';
import type { CalendarRow } from '@/admin/inventoryCalendar';
import { cn } from '@/lib/utils';

const short = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', timeZone: 'UTC' });
const wd = new Intl.DateTimeFormat('en-IN', { weekday: 'narrow', timeZone: 'UTC' });
const d = (n: string) => short.format(new Date(`${n}T00:00:00Z`));

const META: Record<SignalKind, { label: string; icon: typeof Flame; tone: string; advice: (superAdmin: boolean) => string }> = {
  sold_out: { label: 'Sold out', icon: AlertTriangle, tone: 'border-xt-crimson/30 bg-xt-blush text-xt-crimson-dark', advice: () => 'Point new enquiries to another room type or nearby dates.' },
  selling_fast: { label: 'Selling fast', icon: Flame, tone: 'border-amber-300 bg-amber-50 text-amber-900', advice: (s) => (s ? 'Check smart pricing limits for these nights.' : 'Few left — confirm pending enquiries first.') },
  soft_soon: { label: 'Quiet soon', icon: Snowflake, tone: 'border-sky-200 bg-sky-50 text-sky-900', advice: () => 'Follow up open enquiries and walk-ins for these nights.' },
};

/** Next-14-night booking intelligence from live inventory: alerts plus a room-by-night heat map. */
export function BookingSignals({ rows, superAdmin }: { rows: CalendarRow[]; superAdmin: boolean }) {
  const signals = bookingSignals(rows);
  const heat = roomHeat(rows);
  const nights = heat[0]?.cells.map((c) => c.night) ?? [];
  if (!heat.length) return null;
  return <section aria-label="Booking intelligence" className="space-y-4 rounded-[28px] border border-xt-line bg-white p-5 sm:p-6">
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-3">
      <div className="min-w-0"><p className="text-xs font-bold uppercase tracking-[0.2em] text-xt-mute">Booking intelligence</p><h2 className="mt-1 text-xl font-extrabold text-xt-ink">Next 14 nights</h2></div>
      <Link to={superAdmin ? '/admin/pricing' : '/admin/inventory'} search={{ property: 'XTSY-SHL-HOSTEL' }} className="inline-flex min-h-12 shrink-0 items-center gap-1 text-sm font-bold text-xt-crimson">{superAdmin ? 'Smart pricing' : 'Inventory'} <ArrowRight className="h-4 w-4" /></Link>
    </div>
    {signals.length === 0 ? <p className="rounded-2xl bg-xt-cream px-4 py-3 text-sm text-xt-mute">Steady: no room type is sold out, nearly full or unusually quiet in the next 14 nights.</p> : (
      <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">{signals.slice(0, 9).map((s) => {
        const m = META[s.kind]; const Icon = m.icon;
        return <li key={`${s.kind}-${s.roomId}`} className={cn('rounded-2xl border p-4 text-sm', m.tone)}>
          <p className="flex items-center gap-2 font-extrabold"><Icon className="h-4 w-4 shrink-0" aria-hidden />{m.label} · <span className="min-w-0 truncate">{s.roomName}</span></p>
          <p className="mt-1">{s.nights.length === 1 ? d(s.nights[0]!) : `${s.nights.length} nights · ${d(s.nights[0]!)} – ${d(s.nights[s.nights.length - 1]!)}`}{s.kind !== 'sold_out' && ` · ${s.occ}% taken`}</p>
          <p className="mt-1 text-xs opacity-80">{m.advice(superAdmin)}</p>
        </li>;
      })}</ul>
    )}
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] border-separate border-spacing-1 text-xs">
        <thead><tr><th className="text-left font-semibold text-xt-mute">Room type</th>{nights.map((n) => <th key={n} className="font-semibold text-xt-mute"><span className="block">{wd.format(new Date(`${n}T00:00:00Z`))}</span>{n.slice(8)}</th>)}</tr></thead>
        <tbody>{heat.map((r) => <tr key={r.roomId}><th scope="row" className="max-w-[9rem] truncate pr-2 text-left font-semibold text-xt-ink">{r.roomName}</th>{r.cells.map((c) => <td key={c.night} title={c.occ === null ? 'Not in sheet' : `${c.occ}% taken · ${c.free} free`} className={cn('h-8 rounded-md text-center font-bold tabular-nums', c.occ === null ? 'bg-xt-cream text-xt-mute' : c.free === 0 ? 'bg-xt-crimson text-white' : c.occ >= 80 ? 'bg-amber-300 text-amber-950' : c.occ >= 50 ? 'bg-amber-100 text-amber-900' : 'bg-emerald-50 text-emerald-800')}>{c.occ === null ? '·' : c.free}</td>)}</tr>)}</tbody>
      </table>
      <p className="mt-2 text-xs text-xt-mute">Numbers are beds/rooms still free. Red = sold out, amber = 80%+ taken.</p>
    </div>
  </section>;
}
