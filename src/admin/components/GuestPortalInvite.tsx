import { useState } from 'react';
import { useMutation, useQuery } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { Copy, ExternalLink, Link2, ShieldOff } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { createPortalInvitation, getPortalInvitation, revokePortalInvitation } from '@/guestPortal/portal.functions';

export function GuestPortalInvite({ enquiryId, invoiceAvailable = false }: { enquiryId: string; invoiceAvailable?: boolean }) {
  const get = useServerFn(getPortalInvitation);
  const create = useServerFn(createPortalInvitation);
  const revoke = useServerFn(revokePortalInvitation);
  const [link, setLink] = useState('');
  const q = useQuery({ queryKey: ['console', 'portal-invitation', enquiryId], queryFn: () => get({ data: { enquiryId } }) });
  const fail = (e: Error) => toast.error(e.message);
  const issue = useMutation({ mutationFn: () => create({ data: { enquiryId } }), onSuccess: (r) => { setLink(`https://xtsy.one/guest-portal#invite=${r.token}`); void q.refetch(); toast.success('Private guest invitation created'); }, onError: fail });
  const remove = useMutation({ mutationFn: () => revoke({ data: { enquiryId } }), onSuccess: () => { setLink(''); void q.refetch(); toast.success('Guest access revoked'); }, onError: fail });
  const active = q.data && !q.data.revoked && Date.parse(q.data.expiresAt) > Date.now();
  return <div className="space-y-2 border-t border-xt-line pt-3">
    <div className="flex flex-wrap items-center gap-2">
      <Button variant="outline" className="min-h-12" disabled={issue.isPending || q.isLoading} onClick={() => { if (active && !window.confirm('Replace this invitation? The previous link and linked account will lose access to this stay.')) return; issue.mutate(); }}><Link2 aria-hidden />{issue.isPending ? 'Creating…' : active ? 'Replace guest invitation' : 'Create guest portal link'}</Button>
      {active && <Button variant="ghost" className="min-h-12 text-destructive" disabled={remove.isPending} onClick={() => { if (window.confirm('Revoke the guest’s portal access for this stay?')) remove.mutate(); }}><ShieldOff aria-hidden />Revoke access</Button>}
      {active && <span className="text-xs text-xt-mute">{q.data?.claimed ? 'Linked to guest account' : 'Awaiting guest sign-in'} · expires {q.data?.expiresAt.slice(0, 10)}</span>}
      {invoiceAvailable && (link || (active && q.data?.claimed)) && <Button variant="outline" className="min-h-12" onClick={() => {
        const invoiceLink = new URL(link || 'https://xtsy.one/guest-portal'); invoiceLink.searchParams.set('view', 'invoice');
        void navigator.clipboard.writeText(invoiceLink.href).then(() => toast.success('Private invoice link copied'), () => toast.error('Could not copy the invoice link'));
      }}><Copy aria-hidden />Copy guest invoice link</Button>}
    </div>
    {q.error && <p role="alert" className="text-sm text-destructive">{q.error.message}</p>}
    {link && <div className="flex flex-wrap items-center gap-2"><input readOnly type="text" aria-label="Private guest portal link" value={link} className="h-12 min-w-0 flex-1 rounded-md border border-xt-line bg-background px-3 text-base" /><Button variant="outline" className="h-12 w-12" aria-label="Copy guest portal link" title="Copy guest portal link" onClick={() => { void navigator.clipboard.writeText(link).then(() => toast.success('Link copied'), () => toast.error('Select the link to copy it.')); }}><Copy aria-hidden /></Button><Button variant="outline" className="h-12 w-12" aria-label="Open guest portal" title="Open guest portal" asChild><a href={`/guest-portal${new URL(link).hash}`} target="_blank" rel="noopener noreferrer"><ExternalLink aria-hidden /></a></Button><p className="w-full text-xs text-xt-mute">Share privately with the lead guest. The first signed-in account claims this stay. Nothing is sent automatically.</p></div>}
  </div>;
}