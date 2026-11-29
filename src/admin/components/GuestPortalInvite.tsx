import { useMutation, useQuery } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { Copy, Globe, ShieldOff } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { createPortalInvitation, getPortalInvitation, revokePortalInvitation, setPortalGuestDetails } from '@/guestPortal/portal.functions';

const PORTAL_URL = 'https://xtsy.one/guest-portal';

/** Desk switch: publishing a stay lets the guest open it with booking email or reference + date of birth. */
export function GuestPortalInvite({ enquiryId, invoiceAvailable = false }: { enquiryId: string; invoiceAvailable?: boolean }) {
  const get = useServerFn(getPortalInvitation);
  const create = useServerFn(createPortalInvitation);
  const revoke = useServerFn(revokePortalInvitation);
  const saveDetails = useServerFn(setPortalGuestDetails);
  const [dob, setDob] = useState('');
  const [email, setEmail] = useState('');
  const q = useQuery({ queryKey: ['console', 'portal-invitation', enquiryId], queryFn: () => get({ data: { enquiryId } }) });
  const fail = (e: Error) => toast.error(e.message);
  const enable = useMutation({ mutationFn: () => create({ data: { enquiryId } }), onSuccess: () => { void q.refetch(); toast.success('Guest portal enabled for this stay'); }, onError: fail });
  const remove = useMutation({ mutationFn: () => revoke({ data: { enquiryId } }), onSuccess: () => { void q.refetch(); toast.success('Guest portal turned off'); }, onError: fail });
  const details = useMutation({ mutationFn: () => saveDetails({ data: { enquiryId, dob, ...(email ? { email } : {}) } }), onSuccess: () => { void q.refetch(); toast.success('Guest details saved'); }, onError: fail });
  const link = q.data?.link;
  const booking = q.data?.booking;
  const active = !!link && !link.revoked && Date.parse(link.expiresAt) > Date.now();
  const copy = (text: string, ok: string) => void navigator.clipboard.writeText(text).then(() => toast.success(ok), () => toast.error('Could not copy.'));
  const howTo = booking ? `Open ${PORTAL_URL} and sign in with your booking reference ${booking.reference}${booking.hasEmail ? ' or your booking email' : ''}, plus your date of birth.` : '';
  return <div className="space-y-2 border-t border-xt-line pt-3">
    <div className="flex flex-wrap items-center gap-2">
      {!active && <Button variant="outline" className="min-h-12" disabled={enable.isPending || q.isLoading || !booking?.hasDob} onClick={() => enable.mutate()}><Globe aria-hidden />{enable.isPending ? 'Enabling…' : 'Enable guest portal'}</Button>}
      {active && <span className="inline-flex min-h-12 items-center rounded-full bg-xt-cream px-3 text-sm font-bold text-xt-ink">Guest portal on · until {link?.expiresAt.slice(0, 10)}</span>}
      {active && <Button variant="outline" className="min-h-12" onClick={() => copy(howTo, 'Sign-in instructions copied')}><Copy aria-hidden />Copy sign-in instructions</Button>}
      {active && invoiceAvailable && <Button variant="outline" className="min-h-12" onClick={() => copy(`${PORTAL_URL}?view=invoice`, 'Invoice link copied')}><Copy aria-hidden />Copy invoice link</Button>}
      {active && <Button variant="ghost" className="min-h-12 text-destructive" disabled={remove.isPending} onClick={() => { if (window.confirm('Turn off the guest portal for this stay? The guest will lose access straight away.')) remove.mutate(); }}><ShieldOff aria-hidden />Turn off</Button>}
    </div>
    {booking && !booking.hasDob && <form className="flex flex-wrap items-end gap-2" onSubmit={(ev) => { ev.preventDefault(); details.mutate(); }}>
      <p className="w-full text-sm text-xt-crimson">Add the guest’s date of birth to this booking before enabling the guest portal.</p>
      <label className="text-sm">Date of birth<input type="date" required value={dob} onChange={(ev) => setDob(ev.target.value)} className="mt-1 block h-12 rounded-md border border-xt-line bg-background px-3 text-base" /></label>
      {!booking.hasEmail && <label className="text-sm">Email (optional)<input type="email" value={email} onChange={(ev) => setEmail(ev.target.value)} className="mt-1 block h-12 rounded-md border border-xt-line bg-background px-3 text-base" /></label>}
      <Button type="submit" variant="outline" className="min-h-12" disabled={details.isPending}>{details.isPending ? 'Saving…' : 'Save details'}</Button>
    </form>}
    {active && <p className="text-xs text-xt-mute">{howTo} Nothing is sent automatically — share it with the lead guest yourself.</p>}
    {q.error && <p role="alert" className="text-sm text-destructive">{q.error.message}</p>}
  </div>;
}
