import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { Copy, Link2, Ban, RotateCcw } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { getSalesFolio } from '@/admin/sales.functions';
import { cancelSalesBooking, recordSalesRefund, saveSalesPaymentRequest } from '@/admin/bookingLifecycle.functions';
import { bookingLifecycle, cancellationRefund, validPaymentRequest } from '@/admin/bookingLifecycle';
import { SALES_METHODS, type SalesMethod } from '@/admin/sales';

const today = () => new Date(Date.now() + 5.5 * 3600_000).toISOString().slice(0, 10);
const inr = (v: number) => `₹${v.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;
const field = 'mt-1 h-12 w-full min-w-0 rounded-md border border-input bg-background px-3 text-base';

export function BookingActions({ enquiryId, estimate }: { enquiryId: string; estimate: number }) {
  const get = useServerFn(getSalesFolio);
  const q = useQuery({ queryKey: ['console', 'sales-folio', enquiryId], queryFn: () => get({ data: { enquiryId } }) });
  const cancel = useServerFn(cancelSalesBooking);
  const refund = useServerFn(recordSalesRefund);
  const saveLink = useServerFn(saveSalesPaymentRequest);
  const qc = useQueryClient();
  const [by, setBy] = useState<'guest' | 'property'>('guest');
  const [reason, setReason] = useState('');
  const [url, setUrl] = useState('');
  const [expiresOn, setExpiresOn] = useState(today);
  const [refundAmount, setRefundAmount] = useState('');
  const [method, setMethod] = useState<SalesMethod>('upi');
  const [refundedOn, setRefundedOn] = useState(today);
  const [reference, setReference] = useState('');
  const done = (message: string) => { toast.success(message); void qc.invalidateQueries({ queryKey: ['console'] }); };
  const fail = (e: Error) => toast.error(e.message);
  const cancelM = useMutation({ mutationFn: () => cancel({ data: { enquiryId, by, reason } }), onSuccess: () => done('Booking cancelled; payment history preserved'), onError: fail });
  const refundM = useMutation({ mutationFn: () => refund({ data: { enquiryId, amount: Number(refundAmount), method, refundedOn, reference } }), onSuccess: () => { setRefundAmount(''); setReference(''); done('Returned payment recorded'); }, onError: fail });
  const linkM = useMutation({ mutationFn: (request: { url: string; amount: number; expiresOn: string } | null) => saveLink({ data: { enquiryId, request } }), onSuccess: () => done('Payment request updated'), onError: fail });
  if (q.error) return <p role="alert" className="text-sm text-destructive">{q.error.message}</p>;
  if (!q.data) return null;
  const f = q.data;
  const paid = f.payments.reduce((a, p) => a + p.amount, 0);
  const refunded = f.refunds.reduce((a, p) => a + p.amount, 0);
  const state = bookingLifecycle(f.status, f.invoice?.total ?? estimate, paid, f.cancellation, refunded);
  const request = f.paymentRequest;
  const linkValid = request && state.canRequestPayment && validPaymentRequest(request, state.balance, today());
  return <section className="space-y-4" aria-label="Booking management">
    <div className="flex flex-wrap items-start justify-between gap-3"><h3 className="font-bold">Booking management</h3><span className="text-sm font-semibold text-primary">{state.paymentStatus}</span></div>
    <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4 text-sm">
      <div><dt className="text-muted-foreground">{f.invoice ? 'Invoiced' : 'Quoted'}</dt><dd className="mt-1 break-words font-bold tabular-nums">{inr(f.invoice?.total ?? estimate)}</dd></div>
      <div><dt className="text-muted-foreground">Received</dt><dd className="mt-1 break-words font-bold tabular-nums">{inr(paid)}</dd></div>
      <div><dt className="text-muted-foreground">{state.cancelled ? 'Refund pending' : 'Balance'}</dt><dd className="mt-1 break-words font-bold tabular-nums">{inr(state.cancelled ? state.refundDue : state.balance)}</dd></div>
      <div><dt className="text-muted-foreground">Refunded</dt><dd className="mt-1 break-words font-bold tabular-nums">{inr(refunded)}</dd></div>
    </dl>
    {f.cancellation ? <div className="space-y-2 border-l-2 border-destructive pl-3 text-sm"><p className="font-semibold">Cancelled by {f.cancellation.by === 'guest' ? 'guest' : 'property'} · {f.cancellation.at.slice(0, 10)}</p><p className="break-words">{f.cancellation.reason}</p>{f.cancellation.by === 'guest' && paid > 0 && <p className="text-muted-foreground">The booking payment is retained under the non-refundable policy. No further balance is requested.</p>}</div> : <p className="text-sm text-muted-foreground">{paid > 0 && !f.invoice ? 'Payment received. Invoice not issued yet.' : !state.balance ? 'No further payment needed.' : 'Awaiting the remaining payment.'}</p>}
    {state.canRequestPayment && <details className="border-t border-border pt-2"><summary className="flex min-h-12 cursor-pointer items-center gap-2 font-semibold"><Link2 className="h-4 w-4" aria-hidden />Payment link</summary>
      {request && <div className="flex flex-wrap items-center gap-2 py-2"><span className="text-sm">{linkValid ? `Ready · ${inr(request.amount)} · expires ${request.expiresOn}` : 'Outdated or expired — replace before sharing'}</span><Button variant="outline" className="min-h-12" disabled={!linkValid} onClick={() => void navigator.clipboard.writeText(request.url).then(() => toast.success('Payment link copied'), () => toast.error('Could not copy the link'))}><Copy aria-hidden />Copy payment link</Button><Button variant="ghost" className="min-h-12" disabled={linkM.isPending} onClick={() => linkM.mutate(null)}>Remove link</Button></div>}
      <div className="grid gap-3 sm:grid-cols-2"><label className="text-sm sm:col-span-2">Zoho payment link<input type="url" aria-label="Zoho payment link" value={url} onChange={(e) => setUrl(e.target.value)} className={field} /></label><label className="text-sm">Expires on<input type="date" min={today()} value={expiresOn} onChange={(e) => setExpiresOn(e.target.value)} className={field} /></label><div className="flex items-end"><Button className="min-h-12 w-full" disabled={linkM.isPending || !url} onClick={() => linkM.mutate({ url, amount: state.balance, expiresOn })}>Save link for {inr(state.balance)}</Button></div></div>
      <p className="mt-2 text-xs text-muted-foreground">Payment collection is not activated here. Paste a link created manually for this exact balance. A link does not mark the guest paid.</p>
    </details>}
    {!state.cancelled && <details className="border-t border-border pt-2"><summary className="flex min-h-12 cursor-pointer items-center gap-2 font-semibold text-destructive"><Ban className="h-4 w-4" aria-hidden />Cancel booking</summary><div className="grid gap-3 sm:grid-cols-2"><label className="text-sm">Cancelled by<select className={field} value={by} onChange={(e) => setBy(e.target.value as 'guest' | 'property')}><option value="guest">Guest — payment non-refundable</option><option value="property">Property — return payment received</option></select></label><label className="text-sm">Cancellation reason<input aria-label="Cancellation reason" maxLength={500} className={field} value={reason} onChange={(e) => setReason(e.target.value)} /></label></div><p className="my-3 text-sm">Received {inr(paid)} · refund owed {inr(cancellationRefund(by, paid))}. Invoices and payments stay on record; only this booking’s reservations are released. Assigned guests must be checked out first.</p><Button variant="destructive" className="min-h-12" disabled={reason.trim().length < 5 || cancelM.isPending} onClick={() => { if (window.confirm(`Cancel this booking? ${inr(cancellationRefund(by, paid))} will be marked for manual refund. No money is sent automatically.`)) cancelM.mutate(); }}>Confirm cancellation</Button></details>}
    {state.refundDue > 0 && <details open className="border-t border-border pt-2"><summary className="flex min-h-12 cursor-pointer items-center gap-2 font-semibold"><RotateCcw className="h-4 w-4" aria-hidden />Record returned payment</summary><div className="grid gap-3 sm:grid-cols-2"><label className="text-sm">Amount returned<input aria-label="Refund amount" type="number" min="0.01" step="0.01" max={state.refundDue} className={field} value={refundAmount} onChange={(e) => setRefundAmount(e.target.value)} /></label><label className="text-sm">Refund method<select className={field} value={method} onChange={(e) => setMethod(e.target.value as SalesMethod)}>{SALES_METHODS.map((m) => <option key={m.id} value={m.id}>{m.label}</option>)}</select></label><label className="text-sm">Returned on<input type="date" max={today()} className={field} value={refundedOn} onChange={(e) => setRefundedOn(e.target.value)} /></label><label className="text-sm">Transaction reference<input aria-label="Refund transaction reference" className={field} value={reference} onChange={(e) => setReference(e.target.value)} maxLength={300} /></label></div><Button className="mt-3 min-h-12" disabled={refundM.isPending || !(Number(refundAmount) > 0) || Number(refundAmount) > state.refundDue || reference.trim().length < 3} onClick={() => { if (window.confirm(`Confirm ${inr(Number(refundAmount))} has already been returned?`)) refundM.mutate(); }}>Record refund received by guest</Button><p className="mt-2 text-xs text-muted-foreground">Record only money already returned. This does not send a refund.</p></details>}
    {f.refunds.length > 0 && <ul className="divide-y divide-border text-sm">{f.refunds.map((r, i) => <li key={i} className="flex flex-wrap justify-between gap-2 py-2"><span className="min-w-0 break-words">{r.refundedOn} · {r.method} · {r.reference}</span><strong>{inr(r.amount)} returned</strong></li>)}</ul>}
  </section>;
}