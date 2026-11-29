import { Suspense, useEffect, useState } from 'react';
import { useMutation, useQueryClient, useSuspenseQuery } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { Link } from '@tanstack/react-router';
import { BedDouble, CalendarDays, CheckCircle2, CreditCard, Download, FileText, LogOut, RefreshCw, ShieldCheck, UserRound } from 'lucide-react';
import { LovableMark } from '@lovable.dev/cloud-auth-js/react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import logo from '@/assets/xtsy-brand-logo.webp';
import { getGuestClient } from './client';
import { guestSignIn } from './auth';
import { acceptPortalInvitation, getGuestPortal, updateGuestProfile } from './portal.functions';
import { PORTAL_TOKEN_PATTERN, portalPaymentSummary, type PortalBooking } from './model';
import { bookingLifecycle } from '@/admin/bookingLifecycle';
import { guestInvoiceHtml } from './invoice';

const inr = (n: number) => `₹${n.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;
const date = (d: string) => new Date(`${d}T12:00:00+05:30`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' });
const INVITE_STORE = 'xtsy-guest-invitation';
const methods: Record<string, string> = { cash: 'Cash', upi: 'UPI', card: 'Card', bank_transfer: 'Bank transfer', other: 'Other' };

function currentInvitation() {
  const hash = new URLSearchParams(window.location.hash.slice(1)).get('invite');
  return hash ?? sessionStorage.getItem(INVITE_STORE) ?? '';
}

export default function GuestPortal() {
  const identity = useSuspenseQuery({ queryKey: ['guest-portal', 'identity'], queryFn: async () => {
    const { data, error } = await getGuestClient().auth.getUser();
    if (error || !data.user) return null;
    return { id: data.user.id, email: data.user.email ?? '' };
  }, staleTime: 0, retry: false });
  return <div className="min-h-screen bg-background text-foreground">
    <header className="border-b border-border"><div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4 sm:px-6"><img src={logo} width={96} height={40} alt="XTSY" className="h-10 w-24 object-contain" /><span className="flex items-center gap-2 text-sm font-medium text-muted-foreground"><ShieldCheck className="h-4 w-4" aria-hidden />Guest portal</span></div></header>
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      {identity.data ? <Suspense fallback={<PortalLoading />}><GuestAccount userId={identity.data.id} email={identity.data.email} /></Suspense> : <GuestSignIn />}
    </main>
  </div>;
}

export function PortalLoading() { return <p role="status" className="p-6 text-muted-foreground">Loading your stay…</p>; }

function GuestSignIn() {
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const start = async (provider: 'google' | 'lovable') => {
    setError(''); setBusy(true);
    const token = currentInvitation();
    if (PORTAL_TOKEN_PATTERN.test(token)) sessionStorage.setItem(INVITE_STORE, token);
    try { await guestSignIn(provider); } catch { setError('Sign-in could not be completed. Please try again.'); } finally { setBusy(false); }
  };
  return <section className="mx-auto max-w-md space-y-6 py-8">
    <div><p className="text-sm font-medium text-primary">Your XTSY stay</p><h1 className="mt-2 text-3xl font-bold">Welcome, traveller</h1><p className="mt-3 text-muted-foreground">Sign in to your guest account.</p></div>
    <label className="flex min-h-12 items-start gap-3 text-sm leading-6"><input type="checkbox" className="mt-1 h-5 w-5 shrink-0 accent-primary" checked={consent} onChange={(e) => setConsent(e.target.checked)} /><span>I agree to the <Link to="/about/terms-of-service" className="underline">terms</Link> and <Link to="/about/privacy-policy" className="underline">privacy policy</Link> for my guest account.</span></label>
    <div className="space-y-3"><Button variant="outline" className="guest-google-button min-h-12 w-full gap-2.5 font-medium" disabled={!consent || busy} onClick={() => void start('google')}><svg aria-hidden="true" className="h-[18px] w-[18px]" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>Continue with Google</Button><Button variant="outline" className="min-h-12 w-full" disabled={!consent || busy} onClick={() => void start('lovable')}><LovableMark />Continue with Lovable</Button></div>
    {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
  </section>;
}

function GuestAccount({ userId, email }: { userId: string; email: string }) {
  const get = useServerFn(getGuestPortal);
  const accept = useServerFn(acceptPortalInvitation);
  const update = useServerFn(updateGuestProfile);
  const qc = useQueryClient();
  const key = ['guest-portal', 'account', userId];
  const q = useSuspenseQuery({ queryKey: key, queryFn: () => get(), staleTime: 0, retry: false });
  const [invite, setInvite] = useState(currentInvitation);
  useEffect(() => {
    const read = () => setInvite(currentInvitation());
    window.addEventListener('hashchange', read);
    return () => window.removeEventListener('hashchange', read);
  }, []);
  const [name, setName] = useState(q.data.profile.name);
  const [phone, setPhone] = useState(q.data.profile.phone);
  const fail = (e: Error) => toast.error(e.message);
  const claim = useMutation({ mutationFn: () => accept({ data: { token: invite } }), onSuccess: () => { sessionStorage.removeItem(INVITE_STORE); window.history.replaceState(null, '', window.location.pathname + window.location.search); setInvite(''); void q.refetch(); toast.success('Stay linked to your account'); }, onError: fail });
  const save = useMutation({ mutationFn: () => update({ data: { name, phone } }), onSuccess: () => { void q.refetch(); toast.success('Profile saved'); }, onError: fail });
  const signOut = async () => {
    await qc.cancelQueries({ queryKey: ['guest-portal'] });
    qc.setQueryData(['guest-portal', 'identity'], null);
    qc.removeQueries({ queryKey: ['guest-portal', 'account'] });
    sessionStorage.removeItem(INVITE_STORE);
    window.history.replaceState(null, '', window.location.pathname);
    await getGuestClient().auth.signOut({ scope: 'local' });
    await qc.invalidateQueries({ queryKey: ['guest-portal', 'identity'] });
  };
  return <div className="space-y-8">
    <div className="flex flex-wrap items-start justify-between gap-4"><div className="min-w-0"><p className="text-sm text-muted-foreground">Your XTSY account</p><h1 className="mt-1 break-words text-3xl font-bold">{q.data.profile.name || 'Your stays'}</h1><p className="mt-2 break-all text-sm text-muted-foreground">{email}</p></div><div className="flex gap-2"><Button variant="outline" className="h-12 w-12" title="Refresh booking and payments" aria-label="Refresh booking and payments" disabled={q.isFetching} onClick={() => void q.refetch()}><RefreshCw aria-hidden className={q.isFetching ? 'animate-spin' : ''} /></Button><Button variant="outline" className="min-h-12" onClick={() => void signOut()}><LogOut aria-hidden />Sign out</Button></div></div>
    {invite && <section className="border-y border-border py-5"><h2 className="text-lg font-semibold">Booking invitation</h2>{PORTAL_TOKEN_PATTERN.test(invite) ? <Button className="mt-3 min-h-12" disabled={claim.isPending} onClick={() => claim.mutate()}><ShieldCheck aria-hidden />{claim.isPending ? 'Connecting…' : 'Connect your stay'}</Button> : <p role="alert" className="mt-2 text-sm text-destructive">This invitation is invalid. Ask the desk for a new link.</p>}{claim.error && <p role="alert" className="mt-3 text-sm text-destructive">{claim.error.message}</p>}</section>}
    <section><h2 className="text-xl font-bold">Your bookings</h2>{!q.data.bookings.length ? <p className="mt-4 text-muted-foreground">No stays linked to this account yet.</p> : <div className="mt-4 space-y-8">{q.data.bookings.map((booking) => <BookingDetails key={booking.reference} booking={booking} />)}</div>}</section>
    <details className="border-t border-border pt-4"><summary className="flex min-h-12 cursor-pointer items-center gap-2 font-semibold"><UserRound className="h-5 w-5" aria-hidden />My profile</summary><form className="mt-4 grid gap-4 sm:grid-cols-2" onSubmit={(e) => { e.preventDefault(); save.mutate(); }}><label className="text-sm">Display name<input className="mt-2 h-12 w-full rounded-md border border-input bg-background px-3 text-base" required minLength={2} maxLength={120} value={name} onChange={(e) => setName(e.target.value)} /></label><label className="text-sm">Phone (optional)<input type="tel" className="mt-2 h-12 w-full rounded-md border border-input bg-background px-3 text-base" maxLength={30} value={phone} onChange={(e) => setPhone(e.target.value)} /></label><div><Button type="submit" className="min-h-12" disabled={save.isPending}>{save.isPending ? 'Saving…' : 'Save profile'}</Button></div></form></details>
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