import { Link } from '@tanstack/react-router';
import { useQuery } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { getInventoryGuests } from '../guestMovements.functions';
import { guestMovements } from '../guestMovements';
import { guestKey } from '../guestFolio';
import { findRoomType } from '@/booking/catalogue';
import { Button } from '@/components/ui/button';

export function GuestMovements({ day, propertyId, roomTypeId }: { day: string; propertyId?: 'XTSY-SHL-HOSTEL' | 'XTSY-SHN-CAMP'; roomTypeId?: string }) {
  const fetchGuests = useServerFn(getInventoryGuests);
  const q = useQuery({ queryKey: ['console', 'guest-movements', day, propertyId, roomTypeId], queryFn: () => fetchGuests({ data: { day, ...(propertyId ? { propertyId } : {}), ...(roomTypeId ? { roomTypeId } : {}) } }) });
  const groups = guestMovements(q.data ?? [], day);
  if (q.error) return <p role="alert" className="text-sm text-destructive">Could not load guest movements. Please try again.</p>;
  return <section aria-label="Guest movements" className="space-y-4">
    {q.isLoading ? <p className="text-sm text-muted-foreground">Loading guests…</p> : ([['arrivals', 'Arriving'], ['inHouse', 'In house'], ['departures', 'Checking out']] as const).map(([key, label]) => <div key={key}>
      <h3 className="text-base font-bold text-xt-ink">{label} · {groups[key].reduce((n, g) => n + g.guests, 0)} guests</h3>
      {!groups[key].length ? <p className="mt-1 text-sm text-xt-mute">No guests recorded.</p> : <ul className="mt-2 divide-y divide-xt-line">{groups[key].map((g) => <li key={g.id} className="flex flex-wrap items-start justify-between gap-2 py-3 text-sm">
        <div className="min-w-0"><strong className="block text-xt-ink">{g.name} · {g.guests} guest{g.guests === 1 ? '' : 's'}</strong>
          <p className="text-xt-mute">{g.reference} · {g.phone}</p>
          <p className="text-xt-mute">{g.roomTypeIds.map((id) => findRoomType(id)?.name ?? id).join(', ')}{g.units.length ? ` · ${g.units.join(', ')}` : ' · awaiting staff allocation'}</p>
          <p className="text-xs text-xt-mute">{g.checkIn} → {g.checkOut}{g.status === 'checked_out' ? ' · Checked out' : ''}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {g.invoiceId && <Button asChild variant="outline" className="min-h-12"><Link to="/admin/sales-invoices/$id" params={{ id: g.invoiceId }}>{g.invoiceNumber ?? 'Invoice'}</Link></Button>}
          {guestKey(g.phone).length === 10 && <Button asChild variant="ghost" className="min-h-12"><Link to="/admin/guest-folio/$key" params={{ key: guestKey(g.phone) }} search={{ ...(propertyId ? { property: propertyId } : {}) }}>Guest record</Link></Button>}
        </div>
      </li>)}</ul>}
    </div>)}
  </section>;
}