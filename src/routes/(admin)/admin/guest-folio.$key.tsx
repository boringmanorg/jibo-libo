import { useState } from 'react';
import { createFileRoute, Link } from '@tanstack/react-router';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { ArrowLeft, BedDouble, CalendarDays, Check, IdCard, Mail, MessageCircle, Users } from 'lucide-react';
import { changeStayGuests, getGuestFolio } from '@/admin/sales.functions';
import { SALES_METHODS } from '@/admin/sales';
import { ARRIVAL_STEPS, arrivalStage } from '@/admin/arrivalStage';
import { PageHead, Panel } from '@/admin/components/ConsoleBits';
import { useConsoleProperty } from '@/admin/consoleScope';
import { buildRouteHead } from '@/lib/seo-head';
import { SalesFolio } from '@/admin/components/SalesFolio';
import { Button } from '@/components/ui/button';
import { GuestPortalInvite } from '@/admin/components/GuestPortalInvite';
import { cn } from '@/lib/utils';

export const Route = createFileRoute('/(admin)/admin/guest-folio/$key')({ head: () => buildRouteHead({ path: '/admin/guest-folio', title: 'Guest Details & Payments — XTSY Console', description: 'Private guest stays, room assignments and payment history.', noIndex: true }), component: GuestFolioDetail });

const inr = (n: number) => `₹${n.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;
const PROP: Record<string, string> = { 'XTSY-SHL-HOSTEL': 'XTSY Travellers Hostel', 'XTSY-SHN-CAMP': 'Shnonpedeng Riverside Camping' };
const localToday = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const nights = (a: string, b: string) => Math.max(0, Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 86400000));

function GroupSize({ enquiryId, guests, onSaved }: { enquiryId: string; guests: number; onSaved: () => void }) {
  const save = useServerFn(changeStayGuests);
  const [count, setCount] = useState(guests);
  const [reason, setReason] = useState('');
  const m = useMutation({ mutationFn: save, onSuccess: () => { setReason(''); onSaved(); } });
  const changed = count !== guests;
  return (
    <div className="rounded-2xl border border-xt-line p-4">
      <p className="flex items-center gap-2 font-semibold text-xt-ink"><Users className="h-4 w-4" aria-hidden />Group size</p>
      <p className="mt-1 text-xs text-xt-mute">Someone joined or dropped out? Change it here. Prices are not recalculated: record any extra payment or refund under Manage booking.</p>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <Button type="button" variant="outline" className="h-12 w-12 text-lg" aria-label="One guest fewer" disabled={count <= 1} onClick={() => setCount((c) => Math.max(1, c - 1))}>−</Button>
        <span className="min-w-12 text-center text-2xl font-extrabold tabular-nums" aria-live="polite">{count}</span>
        <Button type="button" variant="outline" className="h-12 w-12 text-lg" aria-label="One guest more" disabled={count >= 60} onClick={() => setCount((c) => Math.min(60, c + 1))}>+</Button>
      </div>
      {changed && <div className="mt-3 grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto]">
        <input aria-label="Reason for the change" className="min-h-12 w-full rounded-xl border border-xt-line px-3 text-base" placeholder="Reason, e.g. friend joined at the desk" value={reason} onChange={(e) => setReason(e.target.value)} />
        <Button type="button" className="min-h-12" disabled={reason.trim().length < 3 || m.isPending} onClick={() => m.mutate({ data: { enquiryId, guests: count, reason } })}>{m.isPending ? 'Saving…' : `Save ${guests} → ${count}`}</Button>
      </div>}
      {m.error && <p role="alert" className="mt-2 text-sm text-destructive">{(m.error as Error).message}</p>}
    </div>
  );
}

function GuestFolioDetail() {
  const { key } = Route.useParams();
  const get = useServerFn(getGuestFolio);
  const qc = useQueryClient();
  const property = useConsoleProperty();
  const propertyId = property === 'XTSY-SHL-HOSTEL' || property === 'XTSY-SHN-CAMP' ? property : undefined;
  const qk = ['console', 'guest-folio', 'one', key, propertyId];
  const q = useQuery({ queryKey: qk, queryFn: () => get({ data: { key, ...(propertyId ? { propertyId } : {}) } }) });
  if (q.isLoading) return <p className="text-xt-mute">Loading…</p>;
  if (q.error || !q.data) return <p className="text-destructive">{(q.error as Error)?.message ?? 'Guest not found.'}</p>;
  const { summary: s, stays, payments } = q.data;
  const refOf = new Map(stays.map((x) => [x.enquiryId, x.reference]));
  const today = localToday();
  const refresh = () => void qc.invalidateQueries({ queryKey: ['console', 'guest-folio'] });
  return (
    <div className="space-y-4">
      <Link to="/admin/guest-folio" className="inline-flex min-h-12 items-center gap-2 text-sm font-semibold text-xt-mute hover:text-xt-ink"><ArrowLeft className="h-4 w-4" aria-hidden />All guests</Link>
      <PageHead title={s.name} sub={`${s.stays} stay${s.stays === 1 ? '' : 's'} · ${s.propertyIds.map((p) => PROP[p] ?? p).join(', ')}`} />

      <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <Panel>
          <h2 className="text-sm font-bold uppercase tracking-wide text-xt-mute">Guest</h2>
          <ul className="mt-2 space-y-1 text-sm">
            <li><a className="inline-flex min-h-12 items-center gap-2 font-mono font-semibold text-xt-pine" href={`https://wa.me/${key.length === 10 ? `91${key}` : key}`} target="_blank" rel="noreferrer"><MessageCircle className="h-4 w-4" aria-hidden />{s.phone}</a></li>
            <li className="flex min-h-12 min-w-0 items-center gap-2"><Mail className="h-4 w-4 shrink-0 text-xt-mute" aria-hidden /><span className="truncate">{s.email ?? 'No email given'}</span></li>
            <li className="flex min-h-12 items-center gap-2"><CalendarDays className="h-4 w-4 text-xt-mute" aria-hidden />{s.dob ? `Born ${s.dob}` : 'Date of birth not given'}</li>
          </ul>
        </Panel>
        <div className="grid grid-cols-3 gap-3">
          <Panel><p className="text-sm text-xt-mute">Billed</p><p className="text-xl font-extrabold tabular-nums sm:text-2xl">{inr(s.billed)}</p></Panel>
          <Panel><p className="text-sm text-xt-mute">Paid</p><p className="text-xl font-extrabold tabular-nums sm:text-2xl">{inr(s.paid)}</p></Panel>
          <Panel><p className="text-sm text-xt-mute">Balance</p><p className={cn('text-xl font-extrabold tabular-nums sm:text-2xl', s.balance > 0 ? 'text-xt-crimson' : 'text-xt-pine')}>{inr(s.balance)}</p></Panel>
        </div>
      </div>

      <h2 className="pt-2 text-lg font-extrabold text-xt-ink">Stays</h2>
      {stays.map((x) => {
        const st = arrivalStage({ status: x.status, checkIn: x.checkIn, checkOut: x.checkOut, paid: x.paid, rooms: x.rooms, allocationStatus: x.allocationStatus, checkInReceived: !!x.checkIn_ }, today);
        const active = st.id !== 'cancelled' && st.id !== 'checked_out';
        return (
          <Panel key={x.enquiryId}>
            <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start">
              <div className="min-w-0">
                <p className="text-xl font-extrabold text-xt-ink">{x.checkIn} → {x.checkOut}</p>
                <p className="mt-1 text-sm text-xt-mute">{nights(x.checkIn, x.checkOut)} night{nights(x.checkIn, x.checkOut) === 1 ? '' : 's'} · {x.guests} guest{x.guests === 1 ? '' : 's'} · <span className="font-mono">{x.reference}</span> · {PROP[x.propertyId] ?? x.propertyId}</p>
              </div>
              <span className={cn('w-fit rounded-full px-3 py-1.5 text-sm font-bold', st.id === 'cancelled' ? 'bg-xt-blush text-xt-crimson-dark' : st.id === 'in_house' || st.id === 'departing' ? 'bg-xt-pine text-xt-paper' : 'bg-xt-sand text-xt-ink')}>{st.label}</span>
            </div>

            {st.step >= 0 && <ol className="mt-4 grid grid-cols-5 gap-1" aria-label="Arrival progress">{ARRIVAL_STEPS.map((label, i) => (
              <li key={label} className="min-w-0"><span className={cn('block h-1.5 rounded-full', i <= st.step ? 'bg-xt-pine' : 'bg-xt-line')} /><span className={cn('mt-1 block truncate text-[11px] sm:text-xs', i === st.step ? 'font-bold text-xt-ink' : 'text-xt-mute')}>{label}</span></li>))}</ol>}

            <p className="mt-4 rounded-2xl bg-xt-cream p-3 text-sm text-xt-ink"><strong>Next: </strong>{st.next}</p>

            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <div className="space-y-2 rounded-2xl border border-xt-line p-4 text-sm">
                <p className="flex items-center gap-2 font-semibold text-xt-ink"><BedDouble className="h-4 w-4" aria-hidden />{x.rooms.length ? x.rooms.join(', ') : 'No room assigned yet'}</p>
                <p className="flex items-center gap-2 text-xt-ink"><IdCard className="h-4 w-4" aria-hidden />{x.checkIn_ ? <>Self check-in received · {x.checkIn_.totalGuests} guest{x.checkIn_.totalGuests === 1 ? '' : 's'} {x.checkIn_.verified && <span className="inline-flex items-center gap-1 font-semibold text-xt-pine"><Check className="h-4 w-4" aria-hidden />matched by mobile + DOB</span>}</> : 'No self check-in yet'}</p>
                {x.checkIn_ && x.checkIn_.totalGuests !== x.guests && <p className="font-semibold text-xt-crimson">Check-in says {x.checkIn_.totalGuests} guests, booking says {x.guests}. Update the group size if that’s right.</p>}
                <p className="text-xt-mute">Paid {inr(x.paid)}{x.invoice ? ` of ${inr(x.invoice.total)}` : ''}</p>
                <div className="flex flex-wrap gap-2 pt-1">
                  <Button asChild variant="outline" className="min-h-12"><Link to="/admin/check-in">Open check-ins</Link></Button>
                  {x.invoice && <Button asChild variant="outline" className="min-h-12"><Link to="/admin/sales-invoices/$id" params={{ id: x.invoice.id }}>{x.invoice.number}</Link></Button>}
                </div>
              </div>
              {active ? <GroupSize key={x.guests} enquiryId={x.enquiryId} guests={x.guests} onSaved={refresh} /> : <div className="rounded-2xl border border-dashed border-xt-line p-4 text-sm text-xt-mute">This stay is closed.</div>}
            </div>

            {x.deskNote && <details className="mt-3 text-sm"><summary className="flex min-h-12 cursor-pointer items-center font-semibold text-xt-ink">Desk notes</summary><p className="whitespace-pre-wrap text-xt-mute">{x.deskNote}</p></details>}
            {(x.status === 'confirmed' || x.status === 'cancelled') && <details className="mt-1"><summary className="flex min-h-12 cursor-pointer items-center font-semibold text-xt-crimson">Manage booking, payments &amp; invoice</summary><SalesFolio portalInvitation={false} e={{ id: x.enquiryId, summary: x.reference, estimate_rupees: x.estimate, check_in: x.checkIn, check_out: x.checkOut }} /></details>}
            <div className="mt-2"><GuestPortalInvite enquiryId={x.enquiryId} invoiceAvailable={!!x.invoice} /></div>
          </Panel>
        );
      })}

      <Panel>
        <h2 className="text-lg font-extrabold text-xt-ink">Payments</h2>
        {payments.length === 0 ? <p className="mt-2 text-sm text-xt-mute">No payments recorded.</p> : (
          <ul className="mt-2 divide-y divide-xt-line text-sm">{payments.map((p) => (
            <li key={p.id} className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 py-3"><span className="min-w-0 break-words"><strong className="block">{SALES_METHODS.find((m) => m.id === p.method)?.label ?? p.method}</strong>{p.paidOn} · <span className="font-mono">{refOf.get(p.enquiryId)}</span>{p.note && <span className="block text-xt-mute">{p.note}</span>}</span><b className="tabular-nums">{inr(p.amount)}</b></li>))}</ul>
        )}
      </Panel>
    </div>
  );
}
