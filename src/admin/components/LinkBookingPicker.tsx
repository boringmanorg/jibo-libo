import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { toast } from 'sonner';
import { Link2, Search } from 'lucide-react';
import { checkInBookingCandidates, linkCheckInBooking } from '@/admin/console.functions';

/** Shown on a self check-in that arrived without a booking reference; staff pick the confirmed booking it belongs to. */
export function LinkBookingPicker({ id }: { id: string }) {
  const qc = useQueryClient();
  const find = useServerFn(checkInBookingCandidates);
  const link = useServerFn(linkCheckInBooking);
  const [open, setOpen] = useState(false);
  const [term, setTerm] = useState('');
  const [q, setQ] = useState('');
  const list = useQuery({ queryKey: ['staff', 'link-candidates', id, q], queryFn: () => find({ data: { id, q: q || undefined } }), enabled: open });
  const save = useMutation({
    mutationFn: (reference: string) => link({ data: { id, reference } }),
    onSuccess: (r) => { toast.success(`Linked to ${r.reference}`); setOpen(false); void qc.invalidateQueries({ queryKey: ['staff'] }); void qc.invalidateQueries({ queryKey: ['console'] }); },
    onError: (e) => toast.error((e as Error).message),
  });

  if (!open) return <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-dashed border-xt-line bg-xt-cream/50 p-3">
    <p className="text-sm text-xt-mute"><strong className="text-xt-ink">Not linked to a booking.</strong> Payments, invoice and room won't show on the folio until it is.</p>
    <button type="button" onClick={() => setOpen(true)} className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-xt-ink px-4 text-sm font-bold text-xt-sand"><Link2 className="h-4 w-4" aria-hidden />Link to booking</button>
  </div>;

  return <div className="mt-4 rounded-2xl border border-xt-line bg-xt-cream/50 p-4">
    <div className="flex items-center justify-between gap-2"><p className="flex items-center gap-2 text-sm font-bold text-xt-ink"><Link2 className="h-4 w-4" aria-hidden />Link to booking</p><button type="button" onClick={() => setOpen(false)} className="min-h-[48px] px-3 text-sm font-semibold text-xt-mute">Close</button></div>
    <form className="mt-2 flex gap-2" onSubmit={(e) => { e.preventDefault(); setQ(term.trim()); }}>
      <div className="relative min-w-0 flex-1"><Search className="absolute left-3 top-3.5 h-5 w-5 text-xt-mute" aria-hidden /><input aria-label="Search bookings" value={term} onChange={(e) => setTerm(e.target.value)} placeholder="Name, phone or reference" className="min-h-[48px] w-full rounded-xl border border-xt-line bg-white pl-10 pr-3 text-base" /></div>
      <button type="submit" className="min-h-[48px] shrink-0 rounded-full border border-xt-line bg-white px-4 text-sm font-bold text-xt-ink">Search</button>
    </form>
    <p className="mt-2 text-xs text-xt-mute">{q ? `Confirmed bookings matching “${q}”` : 'Confirmed bookings arriving within 7 days of this check-in. Same phone number first.'}</p>
    {list.isLoading && <p className="mt-3 text-sm text-xt-mute">Loading bookings…</p>}
    {list.error && <p className="mt-3 text-sm text-xt-crimson-dark">{(list.error as Error).message}</p>}
    {list.data && list.data.length === 0 && <p className="mt-3 text-sm text-xt-mute">No unlinked confirmed bookings found. Try searching by name or phone.</p>}
    <ul className="mt-3 space-y-2">{list.data?.map((b) => <li key={b.reference} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-xl border border-xt-line bg-white p-3">
      <div className="min-w-0"><p className="truncate font-bold text-xt-ink">{b.guestName} <span className="font-semibold text-xt-mute">· {b.reference}</span></p>
        <p className="text-sm text-xt-mute">{b.checkIn} → {b.checkOut} · {b.guests} guest{b.guests === 1 ? '' : 's'}{b.phoneTail ? ` · phone …${b.phoneTail}` : ''}{b.phoneMatch && <span className="ml-2 rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-800">Same phone</span>}</p></div>
      <button type="button" disabled={save.isPending} onClick={() => save.mutate(b.reference)} className="min-h-[48px] shrink-0 rounded-full bg-xt-ink px-4 text-sm font-bold text-xt-sand disabled:opacity-50">Link</button>
    </li>)}</ul>
  </div>;
}
