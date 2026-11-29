import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { requirePropertyAdmin } from './adminAuth';
import { assertPropertyScope } from './consoleScope';
import { propertyForKind } from './sales';
import { validPaymentRequest } from './bookingLifecycle';

const id = z.string().uuid();
const day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
export const cancelSalesBooking = createServerFn({ method: 'POST' }).middleware([requirePropertyAdmin])
  .inputValidator(z.object({ enquiryId: id, by: z.enum(['guest', 'property']), reason: z.string().trim().min(5).max(500) }))
  .handler(async ({ data, context }) => {
    const e = await context.supabase.from('be_enquiries').select('kind').eq('id', data.enquiryId).maybeSingle();
    if (!e.data) throw new Error('Booking not found.');
    assertPropertyScope(context.isSuperAdmin, propertyForKind(e.data.kind));
    const r = await context.supabase.rpc('be_cancel_sales_booking', { p_id: data.enquiryId, p_by: data.by, p_reason: data.reason });
    if (r.error) throw new Error(r.error.message);
    return { ok: true };
  });

export const recordSalesRefund = createServerFn({ method: 'POST' }).middleware([requirePropertyAdmin])
  .inputValidator(z.object({ enquiryId: id, amount: z.number().positive().max(10_000_000), method: z.enum(['cash', 'upi', 'card', 'bank_transfer', 'other']), refundedOn: day, reference: z.string().trim().min(3).max(300) }))
  .handler(async ({ data, context }) => {
    const e = await context.supabase.from('be_enquiries').select('kind,cancellation').eq('id', data.enquiryId).maybeSingle();
    if (!e.data?.cancellation) throw new Error('No refundable cancellation found.');
    const propertyId = propertyForKind(e.data.kind);
    assertPropertyScope(context.isSuperAdmin, propertyId);
    const r = await context.supabase.from('be_sales_refunds').insert({ enquiry_id: data.enquiryId, property_id: propertyId, amount_rupees: Math.round(data.amount * 100) / 100, method: data.method, refunded_on: data.refundedOn, reference: data.reference, recorded_by: context.userId });
    if (r.error) throw new Error(r.error.message);
    return { ok: true };
  });

/** Staff paste a link already created by hand; this never calls or enables a gateway. */
export const saveSalesPaymentRequest = createServerFn({ method: 'POST' }).middleware([requirePropertyAdmin])
  .inputValidator(z.object({ enquiryId: id, request: z.object({ url: z.string().url().max(2048), amount: z.number().positive(), expiresOn: day }).nullable() }))
  .handler(async ({ data, context }) => {
    const e = await context.supabase.from('be_enquiries').select('kind,status,cancellation,estimate_rupees').eq('id', data.enquiryId).maybeSingle();
    if (!e.data || e.data.status !== 'confirmed' || e.data.cancellation) throw new Error('Payment requests are only for active confirmed bookings.');
    assertPropertyScope(context.isSuperAdmin, propertyForKind(e.data.kind));
    const [inv, pay] = await Promise.all([
      context.supabase.from('be_sales_invoices').select('total_rupees').eq('enquiry_id', data.enquiryId).maybeSingle(),
      context.supabase.from('be_sales_payments').select('amount_rupees').eq('enquiry_id', data.enquiryId).limit(2000),
    ]);
    if (inv.error || pay.error) throw new Error('Could not check the balance.');
    const balance = Number(inv.data?.total_rupees ?? e.data.estimate_rupees) - (pay.data ?? []).reduce((a, p) => a + Number(p.amount_rupees), 0);
    const today = new Date(Date.now() + 5.5 * 3600_000).toISOString().slice(0, 10);
    if (data.request && !validPaymentRequest(data.request, balance, today)) throw new Error('Use an unexpired HTTPS Zoho payment link for exactly the current balance.');
    const r = await context.supabase.from('be_enquiries').update({ payment_request: data.request, updated_at: new Date().toISOString() }).eq('id', data.enquiryId).eq('status', 'confirmed').is('cancellation', null).select('id').maybeSingle();
    if (r.error || !r.data) throw new Error('Booking changed; refresh before saving the payment request.');
    return { ok: true };
  });