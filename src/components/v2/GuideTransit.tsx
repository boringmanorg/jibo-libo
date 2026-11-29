/**
 * Guide-page travel widgets: the Quick Facts bar, the transit table and the route calculator.
 * Every figure comes from the shared planning estimates in src/lib/travel (the same ones the trip
 * assistant uses), so guides never carry hand-typed distances that could drift.
 */
import { useMemo, useState } from 'react';
import type { GuideTransit } from '@/lib/seo/guidePageData';
import { PLACES, PLACE_BY_ID, CLUSTERS } from '@/lib/travel/places';
import { travel, pointOfHub, pointOfPlace, type Point } from '@/lib/travel/routing';
import type { HubId } from '@/lib/travel/places';

const fmtH = (h: number) => (h < 1 ? `${Math.max(15, Math.round(h * 60))} min` : `${Math.round(h * 4) / 4} h`);

export function QuickFactsBar({ t }: { t: GuideTransit }) {
  const fromXtsy = t.rows[0];
  const facts = [
    fromXtsy && { k: 'From XTSY, New Shillong', v: `~${fmtH(fromXtsy.hours)} · ${fromXtsy.km} km` },
    { k: 'Time on the ground', v: `about ${fmtH(t.visitHours)}` },
    { k: 'Trip type', v: t.dayTrip ? 'Day trip from Shillong' : 'Plan a night nearby' },
    t.season && { k: 'Best time', v: t.season },
    { k: 'State', v: t.state },
  ].filter(Boolean) as { k: string; v: string }[];
  return (
    <dl data-quick-facts className="m-0 grid gap-px overflow-hidden rounded-[20px] bg-xt-cream sm:grid-cols-2 lg:grid-cols-5">
      {facts.map((f) => (
        <div key={f.k} className="flex min-w-0 flex-col gap-1 bg-white px-4 py-3">
          <dt className="text-[12px] font-extrabold uppercase tracking-wide text-xt-mute">{f.k}</dt>
          <dd className="m-0 text-[14px] font-semibold leading-snug text-xt-ink">{f.v}</dd>
        </div>
      ))}
    </dl>
  );
}

export function TransitTable({ t }: { t: GuideTransit }) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="xt-display m-0 text-[32px] leading-none sm:text-[40px]">Getting to {t.place}</h2>
      <div className="overflow-x-auto rounded-[20px] bg-white">
        <table className="w-full border-collapse text-left text-[15px]">
          <caption className="px-5 pt-4 text-left text-[13px] text-xt-mute">Planning estimates by road; real times vary with weather and traffic.</caption>
          <thead>
            <tr className="text-[13px] uppercase tracking-wide text-xt-mute">
              <th scope="col" className="px-5 py-3 font-extrabold">From</th>
              <th scope="col" className="px-5 py-3 font-extrabold">Distance</th>
              <th scope="col" className="px-5 py-3 font-extrabold">Drive time</th>
            </tr>
          </thead>
          <tbody>
            {t.rows.map((r) => (
              <tr key={r.from} className="border-t border-xt-cream">
                <th scope="row" className="px-5 py-3 font-bold">{r.from}</th>
                <td className="px-5 py-3">{r.flight ? 'Flight' : `~${r.km} km`}</td>
                <td className="px-5 py-3">~{fmtH(r.hours)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

const ORIGINS: HubId[] = ['xtsy', 'shillong', 'gau', 'guwahati', 'sohra', 'dawki', 'jowai'];
const MEGHALAYA_PLACES = PLACES.filter((p) => CLUSTERS[p.cluster].state === 'Meghalaya' || p.cluster === 'guwahati');

export function RouteCalculator({ defaultPlaceId }: { defaultPlaceId?: string | undefined }) {
  const [from, setFrom] = useState<HubId>('xtsy');
  const [to, setTo] = useState<string>(defaultPlaceId && PLACE_BY_ID[defaultPlaceId] ? defaultPlaceId : 'nohkalikai');
  const leg = useMemo(() => {
    const p = PLACE_BY_ID[to];
    if (!p) return null;
    const a: Point = pointOfHub(from);
    return travel(a, pointOfPlace(p));
  }, [from, to]);
  const sel = 'h-12 w-full rounded-xl border-[1.5px] border-xt-stone bg-white px-3 text-[16px] font-semibold text-xt-ink';
  return (
    <section aria-labelledby="route-calc" className="flex flex-col gap-4 rounded-[24px] bg-xt-blush p-6">
      <h2 id="route-calc" className="xt-display m-0 text-[28px] leading-none sm:text-[34px]">Route distance calculator</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="flex flex-col gap-1 text-[13px] font-extrabold text-xt-mute">From
          <select className={sel} value={from} onChange={(e) => setFrom(e.target.value as HubId)}>
            {ORIGINS.map((h) => <option key={h} value={h}>{pointOfHub(h).label}</option>)}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-[13px] font-extrabold text-xt-mute">To
          <select className={sel} value={to} onChange={(e) => setTo(e.target.value)}>
            {MEGHALAYA_PLACES.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
        </label>
      </div>
      {leg && (
        <p aria-live="polite" className="m-0 text-[17px] text-xt-ink">
          <strong>~{leg.km} km</strong> · about <strong>{fmtH(leg.hours)}</strong> by road
          {leg.via.length > 0 && <span className="text-xt-mute"> via {leg.via.join(', ')}</span>}
        </p>
      )}
      <p className="m-0 text-[13px] text-xt-mute">Estimates for planning only. Hill roads slow down in rain and fog; the XTSY desk can book a cab on WhatsApp.</p>
    </section>
  );
}
