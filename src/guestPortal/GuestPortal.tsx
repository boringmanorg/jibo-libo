import { useState } from 'react';
import { useMutation, useQueryClient, useSuspenseQuery } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { Link } from '@tanstack/react-router';
import { BedDouble, CalendarDays, CheckCircle2, CreditCard, Download, FileText, LogOut, RefreshCw, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import logo from '@/assets/xtsy-brand-logo.webp';
import { getGuestPortal, guestPortalLogin, guestPortalLogout } from './portal.functions';
import { portalPaymentSummary, type PortalBooking } from './model';
import { bookingLifecycle } from '@/admin/bookingLifecycle';
import { guestInvoiceHtml } from './invoice';

const inr = (n: number) => `₹${n.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;
const date = (d: string) => new Date(`${d}T12:00:00+05:30`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' });
const methods: Record<string, string> = { cash: 'Cash', upi: 'UPI', card: 'Card', bank_transfer: 'Bank transfer', other: 'Other' };
const PORTAL_KEY = ['guest-portal', 'account'];

export default function GuestPortal() {
  const get = useServerFn(getGuestPortal);
  const q = useSuspenseQuery({ queryKey: PORTAL_KEY, queryFn: () => get(), staleTime: 0, retry: false });
  return <div className="min-h-screen bg-background text-foreground">
    <header className="border-b border-border"><div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4 sm:px-6"><img src={logo} width={96} height={40} alt="XTSY" className="h-10 w-24 object-contain" /><span className="flex items-center gap-2 text-sm font-medium text-muted-foreground"><ShieldCheck className="h-4 w-4" aria-hidden />Guest portal</span></div></header>
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      {q.data ? <GuestAccount data={q.data} refreshing={q.isFetching} onRefresh={() => void q.refetch()} /> : <GuestSignIn />}
    </main>
  </div>;
}

export function PortalLoading() { return <p role="status" className="p-6 text-muted-foreground">Loading your stay…</p>; }

function GuestSignIn() {
  const login = useServerFn(guestPortalLogin);
  const qc = useQueryClient();
  const [identifier, setIdentifier] = useState('');
  const [dob, setDob] = useState('');
  const [consent, setConsent] = useState(false);
  const m = useMutation({ mutationFn: () => login({ data: { identifier, dob } }), onSuccess: (r) => { if (r.ok) void qc.invalidateQueries({ queryKey: PORTAL_KEY }); } });
  const error = m.data && !m.data.ok ? m.data.error : m.error ? 'Sign-in could not be completed. Please try again.' : '';
  const field = 'mt-2 h-12 w-full rounded-md border border-input bg-background px-3 text-base';
  return <section className="mx-auto max-w-md space-y-6 py-8">
    <div><p className="text-sm font-medium text-primary">Your XTSY stay</p><h1 className="mt-2 text-3xl font-bold">Welcome, traveller</h1><p className="mt-3 text-muted-foreground">Open your booking with the email you booked with, or your booking reference, plus your date of birth.</p></div>
    <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); m.mutate(); }}>
      <label className="block text-sm font-medium">Booking email or booking reference<input className={field} required autoComplete="email" inputMode="email" placeholder="you@example.com or XTSY-AB12C" maxLength={254} value={identifier} onChange={(e) => setIdentifier(e.target.value)} /></label>
      <label className="block text-sm font-medium">Date of birth<input type="date" className={field} required max={new Date().toISOString().slice(0, 10)} value={dob} onChange={(e) => setDob(e.target.value)} /></label>
      <label className="flex min-h-12 items-start gap-3 text-sm leading-6"><input type="checkbox" className="mt-1 h-5 w-5 shrink-0 accent-primary" checked={consent} onChange={(e) => setConsent(e.target.checked)} /><span>I agree to the <Link to="/about/terms-of-service" className="underline">terms</Link> and <Link to="/about/privacy-policy" className="underline">privacy policy</Link>.</span></label>
      <Button type="submit" className="min-h-12 w-full" disabled={!consent || m.isPending}>{m.isPending ? 'Checking…' : 'Open my booking'}</Button>
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
    </form>
    <p className="text-sm text-muted-foreground">Can’t get in? Ask the desk to enable your guest portal and check the date of birth on your booking.</p>
  </section>;
}

function GuestAccount({ data, refreshing, onRefresh }: { data: NonNullable<Awaited<ReturnType<typeof getGuestPortal>>>; refreshing: boolean; onRefresh: () => void }) {
  const logout = useServerFn(guestPortalLogout);
  const qc = useQueryClient();
  const signOut = useMutation({ mutationFn: () => logout(), onSettled: () => { qc.setQueryData(PORTAL_KEY, null); } });
  const name = data.bookings[0]?.guestName ?? '';
  return <div className="space-y-8">
    <div className="flex flex-wrap items-start justify-between gap-4"><div className="min-w-0"><p className="text-sm text-muted-foreground">Your XTSY stay</p><h1 className="mt-1 break-words text-3xl font-bold">{name ? `Hello, ${name}` : 'Your stays'}</h1><p className="mt-2 break-all text-sm text-muted-foreground">Signed in with {data.signedInWith}</p></div><div className="flex gap-2"><Button variant="outline" className="h-12 w-12" title="Refresh booking and payments" aria-label="Refresh booking and payments" disabled={refreshing} onClick={onRefresh}><RefreshCw aria-hidden className={refreshing ? 'animate-spin' : ''} /></Button><Button variant="outline" className="min-h-12" disabled={signOut.isPending} onClick={() => signOut.mutate()}><LogOut aria-hidden />Sign out</Button></div></div>
    <section><h2 className="text-xl font-bold">Your bookings</h2><div className="mt-4 space-y-8">{data.bookings.map((booking) => <BookingDetails key={booking.reference} booking={booking} />)}</div></section>
  </div>;
}

function BookingDetails({ booking: b }: { booking: PortalBooking }) {
  const payment = portalPaymentSummary(b.total, b.payments, b.isEstimate);
  const lifecycle = bookingLifecycle(b.status, b.total, payment.paid, b.cancellation, b.refunds.reduce((s, r) => s + r.amount, 0));
  const [showInvoice, setShowInvoice] = useState(() => new URLSearchParams(window.location.search).get('view') === 'invoice');
  const download = () => {
    const html = guestInvoiceHtml(b, new URL(logo, window.location.origin).href);
    const url = URL.createObjectURL(new Blob([html], { type: 'text/html;charset=utf-8' }));
    const a = document.createElement('a'); a.href = url; a.download = `${b.invoiceNumber ?? b.reference}.html`; a.click(); URL.revokeObjectURL(url);
  };
  return <article className="rounded-lg border border-border">
    <div className="flex flex-wrap justify-between gap-3 border-b border-border p-5"><div className="min-w-0"><h3 className="break-words text-lg font-bold">{b.propertyName}</h3><p className="mt-1 text-sm text-muted-foreground">{b.guestName} · {b.guests} guest{b.guests === 1 ? '' : 's'}</p><p className="mt-1 font-mono text-sm">{b.reference}</p></div><span className="flex items-center gap-2 self-start text-sm font-semibold capitalize text-primary"><CheckCircle2 className="h-4 w-4" aria-hidden />{b.status.replace(/_/g, ' ')}</span></div>
    <dl className="grid gap-5 p-5 sm:grid-cols-3"><div><dt className="flex items-center gap-2 text-sm text-muted-foreground"><CalendarDays className="h-4 w-4" aria-hidden />Check-in</dt><dd className="mt-2 font-semibold">{date(b.checkIn)}</dd></div><div><dt className="text-sm text-muted-foreground">Check-out</dt><dd className="mt-2 font-semibold">{date(b.checkOut)}</dd></div><div><dt className="flex items-center gap-2 text-sm text-muted-foreground"><BedDouble className="h-4 w-4" aria-hidden />Room / bed</dt><dd className="mt-2 break-words font-semibold">{b.rooms.length ? b.rooms.join(', ') : 'Awaiting staff allocation'}</dd>{b.roomTypes.length > 0 && <dd className="mt-1 text-sm text-muted-foreground">{b.roomTypes.join(' · ')}</dd>}</div></dl>
    <section className="border-t border-border p-5"><div className="flex flex-wrap justify-between gap-3"><h4 className="flex items-center gap-2 font-semibold"><CreditCard className="h-5 w-5" aria-hidden />Payments</h4><span className="text-sm font-semibold text-primary">{lifecycle.cancelled ? lifecycle.paymentStatus : payment.status}</span></div><dl className="mt-4 grid grid-cols-3 gap-3"><div><dt className="text-xs text-muted-foreground">{b.isEstimate ? 'Estimate' : 'Invoice total'}</dt><dd className="mt-1 break-words text-lg font-bold tabular-nums">{inr(b.total)}</dd></div><div><dt className="text-xs text-muted-foreground">Paid</dt><dd className="mt-1 break-words text-lg font-bold tabular-nums">{inr(payment.paid)}</dd></div><div><dt className="text-xs text-muted-foreground">{lifecycle.cancelled ? 'Refund pending' : b.isEstimate ? 'Estimated balance' : 'Balance due'}</dt><dd className="mt-1 break-words text-lg font-bold tabular-nums">{inr(lifecycle.cancelled ? lifecycle.refundDue : payment.balance)}</dd></div></dl>{lifecycle.cancelled && <p className="mt-3 text-sm text-muted-foreground">{b.cancellation?.by === 'guest' ? 'Your booking is cancelled. The booking payment is non-refundable; no further balance is requested.' : 'Your booking was cancelled by the property. Any pending refund is handled by the desk.'}</p>}
      {b.paymentRequest && <Button asChild className="mt-4 min-h-12"><a href={b.paymentRequest.url} target="_blank" rel="noopener noreferrer">Pay {inr(b.paymentRequest.amount)}</a></Button>}
      {b.invoiceNumber && <p className="mt-4 break-words text-sm text-muted-foreground">Invoice {b.invoiceNumber}</p>}
      {b.invoice && <div className="mt-3 flex flex-wrap gap-2"><Button variant="outline" className="min-h-12" onClick={() => setShowInvoice(!showInvoice)}><FileText aria-hidden />{showInvoice ? 'Hide invoice' : 'View invoice'}</Button><Button variant="outline" className="min-h-12" onClick={download}><Download aria-hidden />Download invoice</Button></div>}
      {showInvoice && b.invoice && <section aria-label="Booking invoice" className="mt-4 space-y-3 border-y border-border py-4"><h4 className="font-semibold">{b.invoice.legalName} · {b.invoice.number}</h4><p className="whitespace-pre-line text-sm text-muted-foreground">{b.invoice.address}</p><p className="text-sm">{b.invoice.gstin ? `GSTIN: ${b.invoice.gstin}` : 'Not registered for GST; no GST charged.'}</p><ul className="divide-y divide-border text-sm">{b.invoice.lines.map((l, i) => <li key={i} className="flex justify-between gap-3 py-2"><span className="min-w-0 break-words">{l.description}{b.invoice?.gstin ? ` · includes ${l.gstRate}% GST` : ''}</span><strong className="shrink-0">{inr(l.amount)}</strong></li>)}</ul><p className="font-semibold">Invoice total {inr(b.total)}</p></section>}
      {b.payments.length ? <ul className="mt-4 divide-y divide-border text-sm">{b.payments.map((p, i) => <li key={i} className="flex justify-between gap-3 py-3"><span>{date(p.paidOn)}<span className="block text-muted-foreground">{methods[p.method] ?? p.method}</span></span><strong className="tabular-nums">{inr(p.amount)}</strong></li>)}</ul> : <p className="mt-4 text-sm text-muted-foreground">No payments recorded.</p>}
      {b.refunds.map((r, i) => <p key={i} className="mt-3 text-sm">{inr(r.amount)} returned · {date(r.refundedOn)} · {methods[r.method] ?? r.method}</p>)}
    </section>
  </article>;
}