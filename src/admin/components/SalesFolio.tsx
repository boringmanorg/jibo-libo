import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { Link } from '@tanstack/react-router';
import { useState } from 'react';
import { toast } from 'sonner';
import { Plus, Trash2 } from 'lucide-react';
import { deleteSalesPayment, getSalesFolio, issueSalesInvoice, recordSalesPayment } from '@/admin/sales.functions';
import { DEFAULT_GST_RATE, GST_RATES, SALES_METHODS, folioTotals, gstBreakdown, type FolioLine, type GstRate, type SalesMethod } from '@/admin/sales';
import { Button } from '@/components/ui/button';
import { GuestPortalInvite } from './GuestPortalInvite';
import { BookingActions } from './BookingActions';
import { bookingLifecycle } from '@/admin/bookingLifecycle';

const todayIso = () => new Date(Date.now() + 5.5 * 3600_000).toISOString().slice(0, 10);
const inr = (n: number) => `₹${n.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;
const input = 'h-12 w-full min-w-0 rounded-lg border border-xt-line bg-background px-3 text-base';

/** Payments and invoice for one confirmed enquiry. */
export function SalesFolio({ e, portalInvitation = true }: { e: { id: string; summary: string; estimate_rupees: number; check_in: string; check_out: string }; portalInvitation?: boolean }) {
  const qc = useQueryClient();
  const get = useServerFn(getSalesFolio);
  const key = ['console', 'sales-folio', e.id];
  const q = useQuery({ queryKey: key, queryFn: () => get({ data: { enquiryId: e.id } }) });
  const refresh = () => void qc.invalidateQueries({ queryKey: ['console'] });
  const fail = (err: unknown) => toast.error((err as Error).message);
  const record = useServerFn(recordSalesPayment);
  const remove = useServerFn(deleteSalesPayment);
  const issue = useServerFn(issueSalesInvoice);
  const [pay, setPay] = useState({ amount: '', method: 'upi' as SalesMethod, paidOn: todayIso(), note: '' });
  const first = String(e.summary).split(' | ')[0] ?? 'Accommodation';
  const [lines, setLines] = useState<FolioLine[]>([{ description: `${first}, ${e.check_in} to ${e.check_out}`, amount: Number(e.estimate_rupees) || 0 }]);
  const payM = useMutation({ mutationFn: () => record({ data: { enquiryId: e.id, amount: Number(pay.amount), method: pay.method, paidOn: pay.paidOn, note: pay.note || undefined } }), onSuccess: () => { toast.success('Payment recorded'); setPay({ ...pay, amount: '', note: '' }); refresh(); }, onError: fail });
  const delM = useMutation({ mutationFn: (id: string) => remove({ data: { id, enquiryId: e.id } }), onSuccess: () => { toast.success('Payment removed'); refresh(); }, onError: fail });
  const invM = useMutation({ mutationFn: () => issue({ data: { enquiryId: e.id, lines: lines.map((l) => (q.data?.gstRegistered ? { ...l, gstRate: l.gstRate ?? DEFAULT_GST_RATE } : { description: l.description, amount: l.amount })) } }), onSuccess: (r) => { toast.success(`Invoice ${r.number} issued`); refresh(); }, onError: fail });
  if (q.error) return <p role="alert" className="text-sm text-destructive">{q.error.message}</p>;
  if (!q.data) return <p className="text-sm text-xt-mute">Loading payments…</p>;
  const t = folioTotals(lines, q.data.payments);
  const invoiced = q.data.invoice;
  const reg = q.data.gstRegistered;
  const paid = q.data.payments.reduce((a, p) => a + p.amount, 0);
  const lifecycle = bookingLifecycle(q.data.status, invoiced?.total ?? e.estimate_rupees, paid, q.data.cancellation, q.data.refunds.reduce((a, r) => a + r.amount, 0));
  const gst = reg ? gstBreakdown(lines.map((l) => ({ ...l, gstRate: l.gstRate ?? DEFAULT_GST_RATE }))) : null;
  return (
    <div className="mt-4 space-y-4 border-t border-xt-line pt-4">
      <BookingActions enquiryId={e.id} estimate={e.estimate_rupees} />
      {portalInvitation && <GuestPortalInvite enquiryId={e.id} invoiceAvailable={!!invoiced} />}
      <div>
        <p className="text-sm font-bold text-xt-ink">Payments</p>
        {q.data.payments.length === 0 ? <p className="text-sm text-xt-mute">No payments recorded yet.</p> : (
          <ul className="mt-1 divide-y divide-xt-line text-sm">{q.data.payments.map((p) => (
            <li key={p.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 py-1.5">
              <span className="min-w-0 break-words">{p.paidOn} · {SALES_METHODS.find((m) => m.id === p.method)?.label}{p.note && <span className="block text-xt-mute">{p.note}</span>}</span>
              <span className="flex items-center gap-2 font-semibold">{inr(p.amount)}{!invoiced && !lifecycle.cancelled && <Button type="button" variant="ghost" aria-label="Remove payment" title="Remove payment" disabled={delM.isPending} onClick={() => { if (window.confirm('Remove this payment record? Only use this to correct an entry, not to record a refund.')) delM.mutate(p.id); }} className="h-12 w-12"><Trash2 className="h-4 w-4" /></Button>}</span>
            </li>))}</ul>
        )}
        {invoiced && !lifecycle.cancelled && (() => { const due = Math.round((invoiced.total - paid) * 100) / 100; return due > 0 ? (
          <p className="mt-2 flex flex-wrap items-center gap-2 text-sm"><span className="font-semibold text-xt-crimson">Balance due {inr(due)}</span><Button type="button" variant="outline" onClick={() => setPay({ ...pay, amount: String(due) })} className="min-h-12">Fill balance</Button></p>
        ) : <p className="mt-2 text-sm font-semibold text-xt-pine">Fully paid</p>; })()}
        {lifecycle.canRecordPayment && <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-3">
          <input className={input} type="number" min={1} inputMode="decimal" placeholder="₹ amount" aria-label="Amount paid" value={pay.amount} onChange={(ev) => setPay({ ...pay, amount: ev.target.value })} />
          <select className={input} aria-label="Payment method" value={pay.method} onChange={(ev) => setPay({ ...pay, method: ev.target.value as SalesMethod })}>{SALES_METHODS.map((m) => <option key={m.id} value={m.id}>{m.label}</option>)}</select>
          <input className={input} type="date" max={todayIso()} aria-label="Paid on" value={pay.paidOn} onChange={(ev) => setPay({ ...pay, paidOn: ev.target.value })} />
          <input className={input} placeholder="UPI ref / note" aria-label="Payment note" value={pay.note} onChange={(ev) => setPay({ ...pay, note: ev.target.value })} />
          <Button disabled={payM.isPending || !(Number(pay.amount) > 0)} onClick={() => payM.mutate()} className="min-h-12">{payM.isPending ? 'Recording…' : 'Record payment'}</Button>
        </div>}
      </div>

      {invoiced ? (
        <Button asChild className="min-h-12"><Link to="/admin/sales-invoices/$id" params={{ id: invoiced.id }}>Open invoice {invoiced.number}</Link></Button>
      ) : !lifecycle.cancelled && q.data.payments.length > 0 && (
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2"><p className="text-sm font-bold text-xt-ink">Invoice lines</p><Link to="/admin/invoices" className="inline-flex min-h-11 items-center text-sm font-semibold text-xt-crimson">Business &amp; GST details</Link></div>
          <p className="text-xs text-xt-mute">Pre-filled from the enquiry quote. Add late check-out, meals or other charges before issuing; an issued invoice cannot be changed.{reg ? ' Amounts include GST; pick the rate for each line.' : ''}</p>
          <ul className="mt-2 space-y-2">{lines.map((l, i) => (
            <li key={i} className={reg ? 'grid grid-cols-1 gap-2 sm:grid-cols-[minmax(0,1fr)_6rem_5rem_auto]' : 'grid grid-cols-1 gap-2 sm:grid-cols-[minmax(0,1fr)_6rem_auto]'}>
              <input className={input} aria-label="Line description" value={l.description} onChange={(ev) => setLines(lines.map((x, j) => (j === i ? { ...x, description: ev.target.value } : x)))} />
              <input className={input} type="number" inputMode="decimal" aria-label="Line amount" value={l.amount || ''} onChange={(ev) => setLines(lines.map((x, j) => (j === i ? { ...x, amount: Number(ev.target.value) } : x)))} />
              {reg && <select className={input} aria-label="GST rate" value={l.gstRate ?? DEFAULT_GST_RATE} onChange={(ev) => setLines(lines.map((x, j) => (j === i ? { ...x, gstRate: Number(ev.target.value) as GstRate } : x)))}>{GST_RATES.map((r) => <option key={r} value={r}>{r}% GST</option>)}</select>}
              <Button type="button" variant="ghost" aria-label="Remove line" title="Remove line" disabled={lines.length === 1} onClick={() => setLines(lines.filter((_, j) => j !== i))} className="h-12 w-12"><Trash2 className="h-4 w-4" /></Button>
            </li>))}</ul>
          <Button type="button" variant="ghost" onClick={() => setLines([...lines, { description: '', amount: 0 }])} className="mt-2 min-h-12"><Plus className="h-4 w-4" />Add line</Button>
          {gst && <p className="mt-2 text-sm text-xt-mute">Taxable {inr(gst.taxable)} · CGST {inr(gst.cgst)} · SGST {inr(gst.sgst)}</p>}
          <p className="mt-2 text-sm">Total {inr(t.total)} · Paid {inr(t.paid)} · <span className="font-semibold">Balance {inr(t.balance)}</span></p>
          <Button type="button" disabled={invM.isPending} onClick={() => invM.mutate()} className="mt-2 min-h-12">Generate invoice</Button>
        </div>
      )}
    </div>
  );
}
