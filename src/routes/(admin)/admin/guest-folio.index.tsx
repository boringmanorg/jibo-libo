import { createFileRoute, Link } from '@tanstack/react-router';
import { useQuery } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { useState } from 'react';
import { Search, Users, ReceiptText } from 'lucide-react';
import { listGuestFolios, listSalesInvoices } from '@/admin/sales.functions';
import { PageHead, Panel } from '@/admin/components/ConsoleBits';
import { useConsoleProperty, useConsoleScope } from '@/admin/consoleScope';
import { buildRouteHead } from '@/lib/seo-head';
import { GuestMovements } from '@/admin/components/GuestMovements';
import { SheetRosterRefresh } from '@/admin/components/SheetRosterRefresh';
import { Button } from '@/components/ui/button';

export const Route = createFileRoute('/(admin)/admin/guest-folio/')({
  head: () => buildRouteHead({ path: '/admin/guest-folio', title: 'Guest Folio — XTSY Console', description: 'Private guest records, payments and invoices per property.', noIndex: true }),
  component: GuestFolioList,
});

const inr = (n: number) => `₹${n.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;
const PROP: Record<string, string> = { 'XTSY-SHL-HOSTEL': 'Hostel', 'XTSY-SHN-CAMP': 'Camp' };
type PropId = 'XTSY-SHL-HOSTEL' | 'XTSY-SHN-CAMP';

function GuestFolioList() {
  const list = useServerFn(listGuestFolios);
  const invoices = useServerFn(listSalesInvoices);
  const property = useConsoleProperty() as PropId | undefined;
  const isSuper = useConsoleScope() === 'super';
  const [tab, setTab] = useState<'guests' | 'invoices'>('guests');
  const [q, setQ] = useState('');
  const [seg, setSeg] = useState<'all' | 'due' | 'repeat' | 'uninvoiced'>('all');
  const [day, setDay] = useState(() => new Date(Date.now() + 5.5 * 3600_000).toISOString().slice(0, 10));
  const guests = useQuery({ queryKey: ['console', 'guest-folio', property ?? 'all', q], queryFn: () => list({ data: { propertyId: property, q: q || undefined } }) });
  const inv = useQuery({ queryKey: ['console', 'sales-invoices', property ?? 'all'], queryFn: () => invoices({ data: { propertyId: property } }), enabled: tab === 'invoices' });
  const all = guests.data ?? [];
  const segs = [
    ['all', 'All', all.length], ['due', 'Balance due', all.filter((x) => x.balance > 0).length],
    ['repeat', 'Repeat guests', all.filter((x) => x.stays > 1).length], ['uninvoiced', 'Not invoiced', all.filter((x) => x.billed === 0).length],
  ] as const;
  const g = all.filter((x) => seg === 'due' ? x.balance > 0 : seg === 'repeat' ? x.stays > 1 : seg === 'uninvoiced' ? x.billed === 0 : true);
  const due = all.reduce((a, x) => a + Math.max(0, x.balance), 0);

  return (
    <div className="space-y-4">
      <PageHead title="Guest Folio" sub={`Every guest's stays, payments and invoices in one place${isSuper && !property ? ', across all properties' : ''}.`}><SheetRosterRefresh /></PageHead>
      <div className="grid gap-3 sm:grid-cols-3">
        <Panel><p className="text-sm text-xt-mute">Guests</p><p className="text-3xl font-extrabold tabular-nums">{all.length}</p></Panel>
        <Panel><p className="text-sm text-xt-mute">Collected</p><p className="text-3xl font-extrabold tabular-nums">{inr(all.reduce((a, x) => a + x.paid, 0))}</p></Panel>
        <Panel><p className="text-sm text-xt-mute">Balance due on invoices</p><p className={`text-3xl font-extrabold tabular-nums ${due > 0 ? 'text-xt-crimson' : ''}`}>{inr(due)}</p></Panel>
      </div>
      <div className="flex flex-wrap items-center gap-2" role="tablist">
        {([['guests', 'Guests', Users], ['invoices', 'Invoices', ReceiptText]] as const).map(([id, label, Icon]) => (
          <Button key={id} role="tab" aria-selected={tab === id} variant={tab === id ? 'default' : 'outline'} onClick={() => setTab(id)} className="min-h-12"><Icon className="h-4 w-4" aria-hidden />{label}</Button>
        ))}
        {tab === 'guests' && <label className="relative ml-auto w-full sm:w-72"><Search className="absolute left-3 top-3.5 h-4 w-4 text-xt-mute" aria-hidden /><input aria-label="Search guests" placeholder="Name or WhatsApp number" value={q} onChange={(e) => setQ(e.target.value)} className="h-11 w-full rounded-full border border-xt-line bg-white pl-9 pr-3 text-base" /></label>}
      </div>
      {tab === 'guests' && <div className="flex gap-2 overflow-x-auto pb-1" aria-label="Guest filters">{segs.map(([id, label, n]) => <button key={id} type="button" aria-pressed={seg === id} onClick={() => setSeg(id)} className={`inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-bold transition ${seg === id ? 'border-xt-ink bg-xt-ink text-xt-paper' : 'border-xt-line bg-white text-xt-ink hover:border-xt-crimson'}`}>{label}<span className={`rounded-full px-2 py-0.5 text-xs tabular-nums ${seg === id ? 'bg-white/20' : 'bg-xt-cream'}`}>{n}</span></button>)}</div>}
      {tab === 'guests' ? (
        <Panel>
          {guests.isLoading ? <p className="text-xt-mute">Loading…</p> : g.length === 0 && seg !== 'all' ? <p className="text-xt-mute">No guests match this filter.</p> : g.length === 0 ? <p className="text-xt-mute">No guests yet. Guests appear here once they send a WhatsApp enquiry.</p> : (
            <ul className="divide-y divide-xt-line">{g.map((x) => (
              <li key={x.key}>
                <Link to="/admin/guest-folio/$key" params={{ key: x.key }} search={{ ...(property ? { property } : {}) }} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3 hover:bg-xt-cream/50 lg:grid-cols-[minmax(0,1fr)_8rem_8rem_8rem]">
                  <span className="min-w-0"><span className="block truncate font-semibold text-xt-ink">{x.name}</span><span className="text-sm text-xt-mute">{x.phone} · {x.stays} stay{x.stays === 1 ? '' : 's'} · {x.propertyIds.map((p) => PROP[p] ?? p).join(', ')}</span></span>
                  <span className="hidden text-right text-sm lg:block">Billed<br /><b>{inr(x.billed)}</b></span>
                  <span className="hidden text-right text-sm lg:block">Paid<br /><b>{inr(x.paid)}</b></span>
                  <span className={`text-right text-sm ${x.balance > 0 ? 'text-xt-crimson' : 'text-xt-pine'}`}>{x.balance > 0 ? <>Due<br /><b>{inr(x.balance)}</b></> : x.billed > 0 ? 'Settled' : <span className="text-xt-mute">Not invoiced</span>}</span>
                </Link>
              </li>))}</ul>
          )}
        </Panel>
      ) : (
        <Panel>
          {inv.isLoading ? <p className="text-xt-mute">Loading…</p> : (inv.data ?? []).length === 0 ? <p className="text-xt-mute">No invoices yet.</p> : (
            <ul className="divide-y divide-xt-line">{(inv.data ?? []).map((i) => (
              <li key={i.id}><Link to="/admin/sales-invoices/$id" params={{ id: i.id }} className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 py-3 hover:bg-xt-cream/50">
                <span className="min-w-0"><span className="block font-mono font-semibold text-xt-ink">{i.number}</span><span className="text-sm text-xt-mute">{i.guestName} · {i.reference} · {PROP[i.propertyId] ?? i.propertyId} · {new Date(i.issuedAt).toLocaleDateString('en-IN')}</span></span>
                <span className="text-right text-sm"><b>{inr(i.total)}</b><br /><span className={i.balance > 0 ? 'text-xt-crimson' : 'text-xt-pine'}>{i.balance > 0 ? `Due ${inr(i.balance)}` : 'Paid'}</span></span>
              </Link></li>))}</ul>
          )}
        </Panel>
      )}
      <section className="border-t border-xt-line pt-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3"><h2 className="text-xl font-bold">Room guests by date</h2><label className="text-sm font-semibold">Stay date<input type="date" aria-label="Guest stay date" value={day} onChange={(e) => { if (e.target.value) setDay(e.target.value); }} className="ml-2 h-12 max-w-full rounded-lg border border-xt-line bg-background px-3 text-base" /></label></div>
        <GuestMovements day={day} {...(property ? { propertyId: property } : {})} />
      </section>
    </div>
  );
}
