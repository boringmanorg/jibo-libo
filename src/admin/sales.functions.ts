/** Sales: payments recorded against confirmed enquiries, and invoices issued from them. Property admins and super admin only. */
import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { requirePropertyAdmin } from './adminAuth';
import { assertPropertyScope, canManageProperty } from './consoleScope';
import { type SalesPayment, folioTotals, gstBreakdown, invoiceBlocker, paymentProblem, propertyForKind, type FolioLine } from './sales';

import type { Database, Json } from '@/integrations/supabase/types';
import type { Cancellation, PaymentRequest } from './bookingLifecycle';
type Ctx = { supabase: import('@supabase/supabase-js').SupabaseClient<Database>; userId: string; isSuperAdmin: boolean };
const uuid = z.string().uuid();
const todayIndia = () => new Date(Date.now() + 5.5 * 3600_000).toISOString().slice(0, 10);

async function enquiry(ctx: Ctx, id: string) {
  const { data } = await ctx.supabase.from('be_enquiries').select('id,reference,kind,guest_name,guest_phone,check_in,check_out,guests,summary,estimate_rupees,status,room_selections,cancellation,payment_request').eq('id', id).maybeSingle();
  if (!data) throw new Error('Enquiry not found.');
  const propertyId = propertyForKind(data.kind);
  assertPropertyScope(ctx.isSuperAdmin, propertyId);
  return { ...data, propertyId };
}

export const getSalesFolio = createServerFn({ method: 'GET' })
  .middleware([requirePropertyAdmin])
  .inputValidator(z.object({ enquiryId: uuid }))
  .handler(async ({ data, context }): Promise<{ status: string; cancellation: Cancellation | null; paymentRequest: PaymentRequest | null; refunds: { amount: number; method: string; refundedOn: string; reference: string }[]; payments: { id: string; amount: number; method: string; paidOn: string; note: string }[]; invoice: { id: string; number: string; total: number } | null; gstRegistered: boolean }> => {
    const ctx = context as Ctx;
    const e = await enquiry(ctx, data.enquiryId);
    const [p, inv, biz, refunds] = await Promise.all([
      ctx.supabase.from('be_sales_payments').select('id,amount_rupees,method,paid_on,note,created_at').eq('enquiry_id', e.id).order('paid_on'),
      ctx.supabase.from('be_sales_invoices').select('id,number,total_rupees').eq('enquiry_id', e.id).maybeSingle(),
      ctx.supabase.from('be_property_invoice_profiles').select('gst_registered').eq('property_id', e.propertyId).maybeSingle(),
      ctx.supabase.from('be_sales_refunds').select('amount_rupees,method,refunded_on,reference').eq('enquiry_id', e.id).eq('property_id', e.propertyId).order('created_at').limit(500),
    ]);
    if (p.error || inv.error || biz.error || refunds.error) throw new Error('Could not load the payment ledger. Please retry.');
    return {
      status: e.cancellation ? 'cancelled' : e.status,
      cancellation: e.cancellation as unknown as Cancellation | null,
      paymentRequest: e.payment_request as unknown as PaymentRequest | null,
      refunds: (refunds.data ?? []).map((r) => ({ amount: Number(r.amount_rupees), method: r.method, refundedOn: r.refunded_on, reference: r.reference })),
      payments: (p.data ?? []).map((x) => ({ id: x.id as string, amount: Number(x.amount_rupees), method: x.method as string, paidOn: x.paid_on as string, note: (x.note ?? '') as string })),
      invoice: inv.data ? { id: inv.data.id as string, number: inv.data.number as string, total: Number(inv.data.total_rupees) } : null,
      gstRegistered: !!biz.data?.gst_registered,
    };
  });

export const recordSalesPayment = createServerFn({ method: 'POST' })
  .middleware([requirePropertyAdmin])
  .inputValidator(z.object({ enquiryId: uuid, amount: z.number().positive().max(10_000_000), method: z.enum(['cash', 'upi', 'card', 'bank_transfer', 'other']), paidOn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), note: z.string().max(300).optional() }))
  .handler(async ({ data, context }) => {
    const ctx = context as Ctx;
    const e = await enquiry(ctx, data.enquiryId);
    if (e.status !== 'confirmed' || e.cancellation) throw new Error('Only active confirmed bookings can receive payments.');
    if (data.paidOn > todayIndia()) throw new Error('The payment date cannot be in the future.');
    const [inv, prior] = await Promise.all([
      ctx.supabase.from('be_sales_invoices').select('total_rupees').eq('enquiry_id', e.id).maybeSingle(),
      ctx.supabase.from('be_sales_payments').select('amount_rupees').eq('enquiry_id', e.id),
    ]);
    const paid = ((prior.data ?? []) as { amount_rupees: number }[]).reduce((a, p) => a + Number(p.amount_rupees), 0);
    const problem = paymentProblem(data.amount, inv.data ? Number(inv.data.total_rupees) : null, paid);
    if (problem) throw new Error(problem);
    const { error } = await ctx.supabase.from('be_sales_payments').insert({ enquiry_id: e.id, property_id: e.propertyId, amount_rupees: Math.round(data.amount * 100) / 100, method: data.method, paid_on: data.paidOn, note: data.note?.trim() || null, recorded_by: ctx.userId });
    if (error) throw new Error('Could not save the payment.');
    return { ok: true };
  });

export const deleteSalesPayment = createServerFn({ method: 'POST' })
  .middleware([requirePropertyAdmin])
  .inputValidator(z.object({ id: uuid, enquiryId: uuid }))
  .handler(async ({ data, context }) => {
    const ctx = context as Ctx;
    const e = await enquiry(ctx, data.enquiryId);
    if (e.cancellation) throw new Error('Cancelled bookings retain their payment history.');
    const inv = await ctx.supabase.from('be_sales_invoices').select('id').eq('enquiry_id', e.id).maybeSingle();
    if (inv.data) throw new Error('This booking is already invoiced; payments can no longer be removed.');
    const { error } = await ctx.supabase.from('be_sales_payments').delete().eq('id', data.id).eq('enquiry_id', e.id);
    if (error) throw new Error('Could not remove the payment.');
    return { ok: true };
  });

export const issueSalesInvoice = createServerFn({ method: 'POST' })
  .middleware([requirePropertyAdmin])
  .inputValidator(z.object({ enquiryId: uuid, lines: z.array(z.object({ description: z.string().max(200), amount: z.number().max(10_000_000), gstRate: z.union([z.literal(0), z.literal(5), z.literal(12), z.literal(18)]).optional() })).min(1).max(12) }))
  .handler(async ({ data, context }) => {
    const ctx = context as Ctx;
    const e = await enquiry(ctx, data.enquiryId);
    const [biz, pays, existing, ci] = await Promise.all([
      ctx.supabase.from('be_property_invoice_profiles').select('legal_name,gst_registered,gstin,business_address,state_code,sac_code').eq('property_id', e.propertyId).maybeSingle(),
      ctx.supabase.from('be_sales_payments').select('amount_rupees,method,paid_on,note').eq('enquiry_id', e.id).order('paid_on'),
      ctx.supabase.from('be_sales_invoices').select('id').eq('enquiry_id', e.id).maybeSingle(),
      ctx.supabase.from('be_self_check_ins').select('guest_name,phone,email,city,state,country,total_guests,purpose,check_in_date,check_in_time,check_out_date,check_out_time,allocated_units').eq('property_id', e.propertyId).eq('booking_reference', e.reference).order('created_at', { ascending: false }).limit(1),
    ]);
    if (!biz.data || String(biz.data.legal_name ?? '').trim().length < 3) throw new Error('Save this property’s legal name and address first.');
    const registered = !!biz.data.gst_registered;
    if (registered && !/^[0-9]{2}[A-Z0-9]{13}$/.test(String(biz.data.gstin ?? '').trim().toUpperCase())) throw new Error('Save this property’s GSTIN first.');
    const lines: FolioLine[] = data.lines.map((l) => ({ description: l.description.trim(), amount: Math.round(l.amount * 100) / 100, ...(registered ? { gstRate: l.gstRate } : {}) }));
    const payments = (pays.data ?? []).map((p) => ({ amount: Number(p.amount_rupees), method: p.method as SalesPayment['method'], paidOn: p.paid_on, note: p.note ?? '' }));
    const blocker = invoiceBlocker({ status: e.status, kind: e.kind, payments: payments.length, gstRegistered: !!biz.data.gst_registered, hasInvoice: !!existing.data, lines });
    if (blocker) throw new Error(blocker);
    const { z } = await import('zod');
    const { findRoomType } = await import('@/booking/catalogue');
    const { ENGINE_ROOM_ID } = await import('@/data/publicRates');
    const selected = z.array(z.object({ roomTypeId: z.string(), units: z.number().int().positive(), guests: z.number().int().positive() })).parse(e.room_selections);
    const roomSelections = selected.map((r) => {
      const room = findRoomType(r.roomTypeId);
      if (!room || r.units > room.units || r.guests > r.units * room.maxGuestsPerUnit) throw new Error('Check the booked room types and guest counts.');
      return { ...r, capacity: room.units, consoleUnitId: Object.entries(ENGINE_ROOM_ID).find(([, id]) => id === room.id)?.[0] ?? room.id };
    });
    if (e.kind === 'stay' && !roomSelections.length) throw new Error('Choose the booked room types before issuing this invoice.');
    const { getServiceClient } = await import('./serviceClient.server');
    const { financialYear, invoiceNumber } = await import('@/booking/invoiceNumber');
    const fy = financialYear(todayIndia());
    const kind = registered ? 'tax_invoice' as const : 'business_invoice' as const;
    const service = getServiceClient();
    if (!service) throw new Error('Invoice numbering is not available on this server.');
    const seq = await service.rpc('be_next_invoice_seq', { p_fy: fy, p_kind: kind });
    if (seq.error || typeof seq.data !== 'number') throw new Error('Could not get the next invoice number.');
    const number = invoiceNumber(kind, fy, seq.data);
    const c = (ci.data ?? [])[0] ?? null;
    const folio = {
      reference: e.reference, guestName: c?.guest_name || e.guest_name, phone: c?.phone || e.guest_phone, email: c?.email ?? '',
      address: c ? [c.city, c.state, c.country].filter(Boolean).join(', ') : '', guests: c?.total_guests ?? e.guests, purpose: c?.purpose ?? '',
      checkIn: e.check_in, checkOut: e.check_out, arrival: c ? `${c.check_in_date} ${String(c.check_in_time ?? '').slice(0, 5)}` : '',
      departure: c?.check_out_date ? `${c.check_out_date} ${String(c.check_out_time ?? '').slice(0, 5)}` : '', rooms: (c?.allocated_units ?? []) as string[],
      lines, payments, roomSelections, ...folioTotals(lines, payments), ...(registered ? { gst: gstBreakdown(lines) } : {}),
    };
    const business = { legalName: biz.data.legal_name, gstRegistered: registered, gstin: registered ? String(biz.data.gstin).trim().toUpperCase() : '', address: biz.data.business_address ?? '', stateCode: biz.data.state_code ?? '17', sacCode: biz.data.sac_code ?? '996311' };
    const ins = await ctx.supabase.from('be_sales_invoices').insert({ enquiry_id: e.id, property_id: e.propertyId, kind, fy, seq: seq.data, number, folio: folio as unknown as NonNullable<Json>, business_snapshot: business as unknown as NonNullable<Json>, total_rupees: folio.total, issued_by: ctx.userId }).select('id').single();
    if (ins.error) throw new Error(ins.error.code === '23505' ? 'This booking already has an invoice.' : ins.error.code === 'P0001' ? 'The selected room type is no longer available for every booked night. Check Inventory before invoicing.' : 'Could not save the invoice.');
    return { id: ins.data.id as string, number };
  });

export const listSalesInvoices = createServerFn({ method: 'GET' })
  .middleware([requirePropertyAdmin])
  .inputValidator(z.object({ propertyId: z.enum(['XTSY-SHL-HOSTEL', 'XTSY-SHN-CAMP']).optional() }))
  .handler(async ({ data, context }): Promise<{ id: string; number: string; total: number; issuedAt: string; propertyId: string; guestName: string; reference: string; balance: number }[]> => {
    const ctx = context as Ctx;
    let q = ctx.supabase.from('be_sales_invoices').select('id,number,total_rupees,issued_at,property_id,enquiry_id,folio').order('issued_at', { ascending: false }).limit(200);
    if (data.propertyId) q = q.eq('property_id', data.propertyId);
    const { data: rows, error } = await q;
    if (error) throw new Error('Could not load invoices.');
    const mine = (rows ?? []).filter((r) => canManageProperty(ctx.isSuperAdmin, r.property_id));
    // Balance is worked out from the payments recorded now, not the copy frozen at issue, so balance payments show at once.
    const ids = [...new Set(mine.map((r) => r.enquiry_id as string))];
    const paidBy = new Map<string, number>();
    const cancelledIds = new Set<string>();
    if (ids.length) {
      const [{ data: pays, error: payError }, bookings] = await Promise.all([
        ctx.supabase.from('be_sales_payments').select('enquiry_id,amount_rupees').in('enquiry_id', ids),
        ctx.supabase.from('be_enquiries').select('id,cancellation').in('id', ids),
      ]);
      if (payError || bookings.error) throw new Error('Could not read current invoice balances.');
      for (const e of bookings.data ?? []) if (e.cancellation) cancelledIds.add(e.id);
      for (const p of (pays ?? []) as { enquiry_id: string; amount_rupees: number }[]) paidBy.set(p.enquiry_id, (paidBy.get(p.enquiry_id) ?? 0) + Number(p.amount_rupees));
    }
    return mine.map((r) => { const f = (r.folio ?? {}) as { guestName?: string; reference?: string }; const total = Number(r.total_rupees); return { id: r.id as string, number: r.number as string, total, issuedAt: r.issued_at as string, propertyId: r.property_id as string, guestName: String(f.guestName ?? ''), reference: String(f.reference ?? ''), balance: cancelledIds.has(r.enquiry_id) ? 0 : Math.max(0, Math.round((total - (paidBy.get(r.enquiry_id as string) ?? 0)) * 100) / 100) }; });
  });

export const getSalesInvoice = createServerFn({ method: 'GET' })
  .middleware([requirePropertyAdmin])
  .inputValidator(z.object({ id: uuid }))
  .handler(async ({ data, context }) => {
    const ctx = context as Ctx;
    const { data: r } = await ctx.supabase.from('be_sales_invoices').select('id,number,kind,issued_at,property_id,enquiry_id,folio,business_snapshot,total_rupees').eq('id', data.id).maybeSingle();
    if (!r) throw new Error('Invoice not found.');
    assertPropertyScope(ctx.isSuperAdmin, r.property_id);
    const e = await enquiry(ctx, r.enquiry_id);
    // Payments are read live so balance payments recorded after issue show on every print.
    const { data: pays } = await ctx.supabase.from('be_sales_payments').select('amount_rupees,method,paid_on,note').eq('enquiry_id', r.enquiry_id).order('paid_on');
    const payments = ((pays ?? []) as { amount_rupees: number; method: string; paid_on: string; note: string | null }[]).map((p) => ({ amount: Number(p.amount_rupees), method: p.method, paidOn: p.paid_on, note: p.note ?? '' }));
    const total = Number(r.total_rupees);
    const paid = Math.round(payments.reduce((a, p) => a + p.amount, 0) * 100) / 100;
    return { cancelled: !!e.cancellation, id: r.id as string, enquiryId: r.enquiry_id as string, number: r.number as string, kind: r.kind as string, issuedAt: r.issued_at as string, propertyId: r.property_id as string, folio: { ...(r.folio as unknown as InvoiceDoc), payments, total, paid, balance: e.cancellation ? 0 : Math.round((total - paid) * 100) / 100 }, business: r.business_snapshot as unknown as InvoiceBusiness };
  });

/** Guest Folio list: every guest with a WhatsApp enquiry, grouped by number, limited to the properties this login manages. */
export const listGuestFolios = createServerFn({ method: 'GET' })
  .middleware([requirePropertyAdmin])
  .inputValidator(z.object({ propertyId: z.enum(['XTSY-SHL-HOSTEL', 'XTSY-SHN-CAMP']).optional(), q: z.string().max(60).optional() }))
  .handler(async ({ data, context }) => {
    const ctx = context as Ctx;
    const { stays, names } = await loadStays(ctx, data.propertyId);
    const { summarizeGuest } = await import('./guestFolio');
    const groups = new Map<string, FolioStay[]>();
    for (const s of stays) { const k = names.get(s.enquiryId)!.key; groups.set(k, [...(groups.get(k) ?? []), s]); }
    const term = (data.q ?? '').trim().toLowerCase();
    return [...groups.entries()].map(([key, list]) => {
      const n = names.get(list[0]!.enquiryId)!;
      return summarizeGuest(key, n.name, n.phone, list, { email: n.email, dob: n.dob });
    }).filter((g) => !term || g.name.toLowerCase().includes(term) || (term.includes('@') || term.length > 2) && g.email.toLowerCase().includes(term) || g.phone.replace(/\D/g, '').includes(term.replace(/\D/g, '') || '\u0000'))
      .sort((a, b) => b.lastStay.localeCompare(a.lastStay));
  });

export const getGuestFolio = createServerFn({ method: 'GET' })
  .middleware([requirePropertyAdmin])
  .inputValidator(z.object({ key: z.string().regex(/^\d{10}$/), propertyId: z.enum(['XTSY-SHL-HOSTEL', 'XTSY-SHN-CAMP']).optional() }))
  .handler(async ({ data, context }) => {
    const ctx = context as Ctx;
    const { stays, names } = await loadStays(ctx, data.propertyId, data.key);
    if (!stays.length) throw new Error('Guest not found.');
    const ids = stays.map((s) => s.enquiryId);
    const { data: pays } = await ctx.supabase.from('be_sales_payments').select('id,enquiry_id,amount_rupees,method,paid_on,note').in('enquiry_id', ids).order('paid_on');
    const { summarizeGuest } = await import('./guestFolio');
    const first = stays[0];
    const n = first ? names.get(first.enquiryId) : undefined;
    if (!n) throw new Error('Guest not found.');
    const [checkins, extra] = await Promise.all([
      ctx.supabase.from('be_self_check_ins').select('id,property_id,booking_reference,allocated_units,check_in_date,check_out_date,status,total_guests,enquiry_reference_verified,created_at').in('booking_reference', stays.map((s) => s.reference)).order('created_at', { ascending: false }).limit(2000),
      ctx.supabase.from('be_enquiries').select('id,guest_dob,guest_email,desk_note').in('id', ids),
    ]);
    if (checkins.error || extra.error) throw new Error('Could not load room assignments.');
    const extraBy = new Map((extra.data ?? []).map((e) => [e.id, e]));
    const contact = stays.map((s) => extraBy.get(s.enquiryId)).find((e) => e?.guest_email || e?.guest_dob);
    return {
      summary: { ...summarizeGuest(data.key, n.name, n.phone, stays), email: contact?.guest_email ?? null, dob: contact?.guest_dob ?? null },
      stays: stays.map((s) => {
        const c = checkins.data?.find((r) => r.property_id === s.propertyId && r.booking_reference === s.reference);
        return {
          ...s, rooms: c?.allocated_units ?? [], allocationStatus: c?.status === 'submitted' || c?.status === 'reviewed' || !c ? (c?.allocated_units?.length ? 'allocated' : 'awaiting allocation') : c.status,
          checkIn_: c ? { id: c.id, totalGuests: c.total_guests, verified: c.enquiry_reference_verified, at: c.created_at } : null,
          deskNote: extraBy.get(s.enquiryId)?.desk_note ?? '',
        };
      }).sort((a, b) => b.checkIn.localeCompare(a.checkIn)),
      payments: ((pays ?? []) as { id: string; enquiry_id: string; amount_rupees: number; method: string; paid_on: string; note: string | null }[]).map((p) => ({ id: p.id, enquiryId: p.enquiry_id, amount: Number(p.amount_rupees), method: p.method, paidOn: p.paid_on, note: p.note ?? '' })),
    };
  });

type FolioStay = import('./guestFolio').FolioStay;
async function loadStays(ctx: Ctx, propertyId?: 'XTSY-SHL-HOSTEL' | 'XTSY-SHN-CAMP', key?: string) {
  if (propertyId) assertPropertyScope(ctx.isSuperAdmin, propertyId);
  const { guestKey } = await import('./guestFolio');
  const kinds = propertyId ? [propertyId === 'XTSY-SHN-CAMP' ? 'camp' : 'stay'] : ctx.isSuperAdmin ? ['stay', 'camp'] : ['stay'];
  let q = ctx.supabase.from('be_enquiries').select('id,reference,kind,guest_name,guest_phone,guest_email,guest_dob,check_in,check_out,guests,status,estimate_rupees,cancellation').in('kind', kinds).order('check_in', { ascending: false }).limit(2000);
  if (key) q = q.ilike('guest_phone', `%${key.slice(-4)}%`);
  const { data: rows, error } = await q;
  if (error) throw new Error('Could not load guests.');
  type E = { id: string; reference: string; kind: string; guest_name: string; guest_phone: string; guest_email: string | null; guest_dob: string | null; check_in: string; check_out: string; guests: number; status: string; estimate_rupees: number; cancellation: Json | null };
  const list = ((rows ?? []) as E[]).filter((e) => canManageProperty(ctx.isSuperAdmin, propertyForKind(e.kind)) && (!key || guestKey(e.guest_phone) === key));
  const ids = list.map((e) => e.id);
  const [inv, pay] = ids.length ? await Promise.all([
    ctx.supabase.from('be_sales_invoices').select('id,number,total_rupees,enquiry_id').in('enquiry_id', ids),
    ctx.supabase.from('be_sales_payments').select('enquiry_id,amount_rupees').in('enquiry_id', ids),
  ]) : [{ data: [] }, { data: [] }];
  const invBy = new Map(((inv.data ?? []) as { id: string; number: string; total_rupees: number; enquiry_id: string }[]).map((i) => [i.enquiry_id, { id: i.id, number: i.number, total: Number(i.total_rupees) }]));
  const paidBy = new Map<string, number>();
  for (const p of (pay.data ?? []) as { enquiry_id: string; amount_rupees: number }[]) paidBy.set(p.enquiry_id, (paidBy.get(p.enquiry_id) ?? 0) + Number(p.amount_rupees));
  // Rows are newest first: the most recent email/DOB recorded for a guest number wins.
  const contact = new Map<string, { email: string; dob: string }>();
  for (const e of list) { const k = guestKey(e.guest_phone); const c = contact.get(k) ?? { email: '', dob: '' }; contact.set(k, { email: c.email || e.guest_email || '', dob: c.dob || e.guest_dob || '' }); }
  const names = new Map(list.map((e) => [e.id, { key: guestKey(e.guest_phone), name: e.guest_name, phone: e.guest_phone, ...(contact.get(guestKey(e.guest_phone)) ?? { email: '', dob: '' }) }]));
  const stays: FolioStay[] = list.filter((e) => guestKey(e.guest_phone).length === 10).map((e) => ({
    enquiryId: e.id, reference: e.reference, propertyId: propertyForKind(e.kind), checkIn: e.check_in, checkOut: e.check_out, guests: e.guests,
    status: e.cancellation ? 'cancelled' : e.status, estimate: Number(e.estimate_rupees), invoice: invBy.get(e.id) ?? null, paid: Math.round((paidBy.get(e.id) ?? 0) * 100) / 100,
  }));
  return { stays, names };
}

type InvoiceBusiness = { legalName: string; gstRegistered: boolean; gstin: string; address: string; stateCode: string; sacCode: string };
type InvoiceDoc = { reference: string; guestName: string; phone: string; email: string; address: string; guests: number; purpose: string; checkIn: string; checkOut: string; arrival: string; departure: string; rooms: string[]; lines: FolioLine[]; gst?: ReturnType<typeof gstBreakdown> };

/** Last-minute group change: someone joins or drops out. Updates the head count and leaves a dated note; prices are not recalculated. */
export const changeStayGuests = createServerFn({ method: 'POST' })
  .middleware([requirePropertyAdmin])
  .inputValidator(z.object({ enquiryId: z.string().uuid(), guests: z.number().int().min(1).max(60), reason: z.string().trim().min(3).max(200) }))
  .handler(async ({ data, context }) => {
    const ctx = context as Ctx;
    const { data: e, error } = await ctx.supabase.from('be_enquiries').select('id,kind,guests,cancellation,desk_note').eq('id', data.enquiryId).maybeSingle();
    if (error || !e) throw new Error('Booking not found.');
    assertPropertyScope(ctx.isSuperAdmin, propertyForKind(e.kind));
    if (e.cancellation) throw new Error('This booking is cancelled.');
    if (e.guests === data.guests) return { guests: e.guests };
    const line = `[${new Date().toISOString().slice(0, 10)}] Group ${e.guests} → ${data.guests}: ${data.reason}`;
    const note = [e.desk_note, line].filter(Boolean).join('\n').slice(-4000);
    const up = await ctx.supabase.from('be_enquiries').update({ guests: data.guests, desk_note: note, updated_at: new Date().toISOString() }).eq('id', e.id);
    if (up.error) throw new Error('Could not change the group size.');
    return { guests: data.guests };
  });
