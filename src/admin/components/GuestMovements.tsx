import { Link } from '@tanstack/react-router';
import { useQuery } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { getInventoryGuests } from '../guestMovements.functions';
import { guestMovements } from '../guestMovements';
import { guestKey } from '../guestFolio';
import { findRoomType } from '@/booking/catalogue';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import type { MovementGuest } from '../guestMovements';
import { SheetFolioForm } from './SheetFolioForm';
import { todayInIndiaIso } from '../dateRange';

export function GuestMovements({ day, propertyId, roomTypeId }: { day: string; propertyId?: 'XTSY-SHL-HOSTEL' | 'XTSY-SHN-CAMP'; roomTypeId?: string }) {
  const fetchGuests = useServerFn(getInventoryGuests);
  const q = useQuery({ queryKey: ['console', 'guest-movements', day, propertyId, roomTypeId], queryFn: () => fetchGuests({ data: { day, ...(propertyId ? { propertyId } : {}), ...(roomTypeId ? { roomTypeId } : {}) } }) });
  const groups = guestMovements(q.data ?? [], day);
  const [picked, setPicked] = useState<MovementGuest | null>(null);
  if (q.error) return <p role="alert" className="text-sm text-destructive">Could not load guest movements. Please try again.</p>;
  return <section aria-label="Guest movements" className="space-y-4">
    {q.isLoading ? <p className="text-sm text-muted-foreground">Loading guests…</p> : ([['arrivals', 'Check-in'], ['inHouse', 'Stayover'], ['departures', 'Check-out'], ['uncertain', 'Stay dates incomplete']] as const).map(([key, label]) => <div key={key}>
      <h3 className="text-base font-bold text-xt-ink">{label} · {groups[key].length} record{groups[key].length === 1 ? '' : 's'}{key === 'arrivals' && groups.arrivals.some((g) => g.checkInMark) ? <span className="ml-2 text-sm font-semibold text-xt-mute">· {groups.arrivals.filter((g) => g.checkInMark === 'in_house').length} checked in, {groups.arrivals.filter((g) => g.checkInMark === 'awaiting').length} not yet at the desk</span> : null}</h3>
      {!groups[key].length ? <p className="mt-1 text-sm text-xt-mute">No guests recorded.</p> : <ul className="mt-2 divide-y divide-xt-line">{(key === 'arrivals' ? [...groups[key]].sort((a, b) => markOrder(a) - markOrder(b)) : groups[key]).map((g) => <li key={g.id} className="flex flex-wrap items-start justify-between gap-2 py-3 text-sm">
        <div className="min-w-0 break-words"><strong className="block text-xt-ink">{g.name}{g.guests > 0 ? ` · ${g.guests} guest${g.guests === 1 ? '' : 's'}` : ' · count not recorded'}<CheckInBadge mark={g.checkInMark} /></strong>
          <p className="text-xt-mute">{g.source === 'sheet' ? `Sheet record${g.channel ? ` · ${g.channel}` : ''}` : `${g.reference} · ${g.phone}`}</p>
          <p className="text-xt-mute">{g.roomTypeIds.map((id) => findRoomType(id)?.name ?? id).join(', ')}{g.units.length ? ` · ${g.units.join(', ')}` : ' · awaiting staff allocation'}</p>
          <p className="text-xs text-xt-mute">{g.arrivalKnown === false ? `On or before ${g.checkIn}` : g.checkIn} → {g.departureKnown === false ? 'Check-out not confirmed' : g.checkOut}{g.status === 'checked_out' ? ' · Checked out' : ''}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {g.source === 'sheet' && <Button variant="outline" className="min-h-12" onClick={() => setPicked(g)}>{g.checkOut >= todayInIndiaIso() ? 'Create guest folio' : 'Guest details'}</Button>}
          {g.invoiceId && <Button asChild variant="outline" className="min-h-12"><Link to="/admin/sales-invoices/$id" params={{ id: g.invoiceId }}>{g.invoiceNumber ?? 'Invoice'}</Link></Button>}
          {guestKey(g.phone).length === 10 && <Button asChild variant="ghost" className="min-h-12"><Link to="/admin/guest-folio/$key" params={{ key: guestKey(g.phone) }} search={{ ...(propertyId ? { property: propertyId } : {}) }}>Guest record</Link></Button>}
        </div>
      </li>)}</ul>}
    </div>)}
    {q.data?.some((g) => g.source === 'sheet') && <p className="text-xs text-xt-mute">Sheet notes and console bookings are separate records until their booking identity is confirmed.</p>}
    {picked && <div className="border-t border-xt-line pt-4" aria-label="Sheet guest details">
      <div className="flex items-start justify-between gap-2"><h3 className="text-lg font-bold text-xt-ink">{picked.name}</h3><Button variant="ghost" className="min-h-12" onClick={() => setPicked(null)}>Close details</Button></div>
      <dl className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
        <div><dt className="text-xt-mute">Assigned room</dt><dd className="font-semibold">{picked.units.join(', ')}</dd></div>
        <div><dt className="text-xt-mute">Check-in status</dt><dd><CheckInBadge mark={picked.checkInMark} fallback /></dd></div>
        <div><dt className="text-xt-mute">Booking source</dt><dd>{picked.channel || 'Not recorded'}</dd></div>
        <div><dt className="text-xt-mute">Check-in</dt><dd>{picked.arrivalKnown === false ? `On or before ${picked.checkIn}` : picked.checkIn}</dd></div>
        <div><dt className="text-xt-mute">Check-out</dt><dd>{picked.departureKnown === false ? `After last recorded night; confirm with desk` : picked.checkOut}</dd></div>
        <div className="sm:col-span-2"><dt className="text-xt-mute">Original Sheet note</dt><dd className="break-words">{picked.note}</dd></div>
        <div className="sm:col-span-2"><dt className="text-xt-mute">Payments &amp; WhatsApp</dt><dd>Not recorded in this Sheet note. No payment or guest-number match has been assumed.</dd></div>
      </dl>
      <div className="mt-4"><SheetFolioForm key={picked.id} guest={picked} today={todayInIndiaIso()} /></div>
    </div>}
  </section>;
}

const markOrder = (g: MovementGuest) => g.checkInMark === 'in_house' ? 0 : g.checkInMark === 'awaiting' ? 1 : 2;
/** Red Sheet text = checked in; black = not yet. Shown only when the colour was read on the last "Refresh Sheet guests". */
function CheckInBadge({ mark, fallback = false }: { mark?: 'in_house' | 'awaiting'; fallback?: boolean }) {
  if (mark === 'in_house') return <span className="ml-2 inline-block rounded-full bg-xt-crimson px-2 py-0.5 align-middle text-xs font-bold text-white">In-house</span>;
  if (mark === 'awaiting') return <span className="ml-2 inline-block rounded-full border border-xt-line bg-xt-cream px-2 py-0.5 align-middle text-xs font-bold text-xt-ink">Awaiting check-in</span>;
  return fallback ? <span className="text-xt-mute">Not read yet — press Refresh Sheet guests</span> : null;
}
