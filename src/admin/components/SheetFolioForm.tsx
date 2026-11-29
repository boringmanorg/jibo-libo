import { Link } from '@tanstack/react-router';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { createFolioFromSheet } from '../sheetFolio.functions';
import type { MovementGuest } from '../guestMovements';

const input = 'mt-1 h-12 w-full rounded-xl border border-xt-line px-3 text-base';

/** Staff complete a Sheet guest's details to open a guest folio (and from there, portal access). */
export function SheetFolioForm({ guest, today }: { guest: MovementGuest; today: string }) {
  const create = useServerFn(createFolioFromSheet);
  const qc = useQueryClient();
  const [phone, setPhone] = useState(''); const [email, setEmail] = useState(''); const [dob, setDob] = useState('');
  const [guests, setGuests] = useState(String(guest.guests || 1));
  const m = useMutation({
    mutationFn: () => create({ data: { sheetStayId: guest.id, phone, email, dob, guests: Number(guests) || 1 } }),
    onSuccess: () => { void qc.invalidateQueries({ queryKey: ['console'] }); },
  });
  if (guest.checkOut < today) return <p className="text-sm text-xt-mute">Past stay — guest folios are created only for stays from today onwards.</p>;
  if (m.data) return <div className="rounded-2xl bg-xt-cream p-4 text-sm">
    <p className="font-bold text-xt-ink">{m.data.created ? 'Guest folio created' : 'This stay already has a guest folio'} · {m.data.reference}</p>
    <Button asChild className="mt-2 min-h-12"><Link to="/admin/guest-folio/$key" params={{ key: m.data.key }} search={{ property: 'XTSY-SHL-HOSTEL' }}>Open guest folio</Link></Button>
  </div>;
  return <form className="space-y-3 rounded-2xl border border-xt-line p-4" onSubmit={(e) => { e.preventDefault(); m.mutate(); }}>
    <p className="font-extrabold text-xt-ink">Complete guest details</p>
    <p className="text-xs text-xt-mute">Creates a guest folio for this Sheet stay. No extra room is blocked — the Sheet already counts it.</p>
    <div className="grid gap-3 sm:grid-cols-2">
      <label className="text-xs font-semibold">Mobile (WhatsApp)<input required inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className={input} /></label>
      <label className="text-xs font-semibold">Guests<input type="number" min={1} max={40} value={guests} onChange={(e) => setGuests(e.target.value)} className={input} /></label>
      <label className="text-xs font-semibold">Email (optional)<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={input} /></label>
      <label className="text-xs font-semibold">Date of birth (optional)<input type="date" max={today} value={dob} onChange={(e) => setDob(e.target.value)} className={input} /></label>
    </div>
    {m.error && <p role="alert" className="text-sm text-destructive">{(m.error as Error).message}</p>}
    <Button type="submit" disabled={m.isPending} className="min-h-12">{m.isPending ? 'Creating…' : 'Create guest folio'}</Button>
  </form>;
}
