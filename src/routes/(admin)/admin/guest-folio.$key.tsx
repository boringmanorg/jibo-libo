import { createFileRoute, Link } from '@tanstack/react-router';
import { useQuery } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import { getGuestFolio } from '@/admin/sales.functions';
import { SALES_METHODS } from '@/admin/sales';
import { PageHead, Panel } from '@/admin/components/ConsoleBits';
import { useConsoleProperty } from '@/admin/consoleScope';
import { buildRouteHead } from '@/lib/seo-head';
import { SalesFolio } from '@/admin/components/SalesFolio';
import { Button } from '@/components/ui/button';
import { GuestPortalInvite } from '@/admin/components/GuestPortalInvite';

export const Route = createFileRoute('/(admin)/admin/guest-folio/$key')({ head: () => buildRouteHead({ path: '/admin/guest-folio', title: 'Guest Details & Payments — XTSY Console', description: 'Private guest stays, room assignments and payment history.', noIndex: true }), component: GuestFolioDetail });

const inr = (n: number) => `₹${n.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;
const PROP: Record<string, string> = { 'XTSY-SHL-HOSTEL': 'XTSY Travellers Hostel', 'XTSY-SHN-CAMP': 'Shnonpedeng Riverside Camping' };

function GuestFolioDetail() {
  const { key } = Route.useParams();
  const get = useServerFn(getGuestFolio);
  const property = useConsoleProperty();
  const propertyId = property === 'XTSY-SHL-HOSTEL' || property === 'XTSY-SHN-CAMP' ? property : undefined;
  const q = useQuery({ queryKey: ['console', 'guest-folio', 'one', key, propertyId], queryFn: () => get({ data: { key, ...(propertyId ? { propertyId } : {}) } }) });
  if (q.isLoading) return <p className="text-xt-mute">Loading…</p>;
  if (q.error || !q.data) return <p className="text-destructive">{(q.error as Error)?.message ?? 'Guest not found.'}</p>;
  const { summary: s, stays, payments } = q.data;
  const refOf = new Map(stays.map((x) => [x.enquiryId, x.reference]));
  return (
    <div className="space-y-4">
      <Link to="/admin/guest-folio" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-xt-mute hover:text-xt-ink"><ArrowLeft className="h-4 w-4" aria-hidden />All guests</Link>
      <PageHead title={s.name} sub={`${s.stays} stay${s.stays === 1 ? '' : 's'} · ${s.propertyIds.map((p) => PROP[p] ?? p).join(', ')}`} />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Panel><p className="text-sm text-xt-mute">WhatsApp</p><a className="inline-flex min-h-11 items-center gap-2 font-mono font-semibold text-xt-pine" href={`https://wa.me/${key.length === 10 ? `91${key}` : key}`} target="_blank" rel="noreferrer"><MessageCircle className="h-4 w-4" aria-hidden />{s.phone}</a></Panel>
        <Panel><p className="text-sm text-xt-mute">Billed</p><p className="text-2xl font-extrabold tabular-nums">{inr(s.billed)}</p></Panel>
        <Panel><p className="text-sm text-xt-mute">Paid</p><p className="text-2xl font-extrabold tabular-nums">{inr(s.paid)}</p></Panel>
        <Panel><p className="text-sm text-xt-mute">Balance due</p><p className={`text-2xl font-extrabold tabular-nums ${s.balance > 0 ? 'text-xt-crimson' : 'text-xt-pine'}`}>{inr(s.balance)}</p></Panel>
      </div>
      <Panel>
        <h2 className="text-lg font-extrabold text-xt-ink">Stays</h2>
        <ul className="mt-2 divide-y divide-xt-line">{stays.map((x) => (
          <li key={x.enquiryId} className="space-y-3 py-4 text-sm">
            <div className="flex flex-wrap items-start justify-between gap-3"><span className="min-w-0 break-words"><span className="font-semibold text-xt-ink">{x.checkIn} → {x.checkOut}</span> · {x.guests} guest{x.guests === 1 ? '' : 's'} · <span className="font-mono">{x.reference}</span><br /><span className="text-xt-mute">{PROP[x.propertyId] ?? x.propertyId} · {x.status} · paid {inr(x.paid)}</span><span className="mt-1 block font-semibold">{x.rooms.length ? `${x.rooms.join(', ')} · ${x.allocationStatus.replace(/_/g, ' ')}` : 'Awaiting staff allocation'}</span></span>
            {x.invoice && <Button asChild variant="outline" className="min-h-12"><Link to="/admin/sales-invoices/$id" params={{ id: x.invoice.id }}>{x.invoice.number}</Link></Button>}</div>
            {(x.status === 'confirmed' || x.status === 'cancelled') && <details><summary className="flex min-h-12 cursor-pointer items-center font-semibold text-xt-crimson">Manage booking, payments &amp; invoice</summary><SalesFolio portalInvitation={false} e={{ id: x.enquiryId, summary: x.reference, estimate_rupees: x.estimate, check_in: x.checkIn, check_out: x.checkOut }} /></details>}
            <GuestPortalInvite enquiryId={x.enquiryId} invoiceAvailable={!!x.invoice} />
          </li>))}</ul>
      </Panel>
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
