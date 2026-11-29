import { seasonMultiplier, weekOfYear, type Season } from '@/booking/demandIntent';
import { addDays } from '@/booking/dates';
import { cn } from '@/lib/utils';

/** Next 12 weeks of the Google search season forecast that smart pricing applies to each night. */
export function SeasonForecast({ season, today, area }: { season: Season | null | undefined; today: string; area: string }) {
  const ready = !!season && Object.keys(season.weeks).length > 0;
  const weeks = Array.from({ length: 12 }, (_, i) => {
    const start = addDays(today as never, i * 7) as string;
    const w = weekOfYear(start);
    const index = season?.index[w] ?? 1;
    return { start, index, factor: season?.weeks[w] ?? seasonMultiplier(index) };
  });
  return <div className="rounded-2xl border border-xt-line bg-white p-4">
    <h3 className="font-extrabold text-xt-ink">Season forecast · {area}</h3>
    {!ready
      ? <p className="mt-1 text-sm text-xt-mute">{season ? `Only ${season.yearImpressions} Google appearances in the past year — at least 300 are needed before the season can move prices.` : 'Press “Refresh Google data” to build the forecast from a year of searches.'}</p>
      : <>
        <p className="mt-1 text-sm text-xt-mute">Based on how often people searched for these places in the same weeks last year ({season!.yearImpressions.toLocaleString('en-IN')} appearances). Smart pricing applies this to each night automatically, inside your limits.</p>
        <ul className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-6">
          {weeks.map((w) => <li key={w.start} title={`Search level ${Math.round(w.index * 100)}% of a normal week`}
            className={cn('rounded-xl p-2 text-center text-xs', w.factor > 1 ? 'bg-xt-crimson/10 text-xt-crimson-dark' : w.factor < 1 ? 'bg-xt-leaf/20 text-xt-ink' : 'bg-xt-sand text-xt-ink')}>
            <span className="block font-semibold">{new Date(`${w.start}T00:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', timeZone: 'UTC' })}</span>
            <span className="block text-sm font-extrabold tabular-nums">{w.factor === 1 ? 'Normal' : `${w.factor > 1 ? '+' : '−'}${Math.round(Math.abs(w.factor - 1) * 100)}%`}</span>
          </li>)}
        </ul>
      </>}
  </div>;
}
