import { describe, expect, it } from 'vitest';
import { portalLinkActive, portalPaymentSummary } from '@/guestPortal/model';
import { claimPortalInvitation, portalTokenHash, readPortalBookings } from '@/guestPortal/portal.server';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';

type Row = Record<string, unknown>;
function fakeDb(tables: Record<string, Row[]>) {
  return { from(table: string) {
    let rows = tables[table] ?? [];
    let patch: Row | undefined;
    const q = {
      select: () => q, order: () => q, limit: () => q,
      eq: (key: string, value: unknown) => { rows = rows.filter((r) => r[key] === value); return q; },
      is: (key: string, value: unknown) => { rows = rows.filter((r) => r[key] === value); return q; },
      gt: (key: string, value: string) => { rows = rows.filter((r) => String(r[key]) > value); return q; },
      in: (key: string, values: unknown[]) => { rows = rows.filter((r) => values.includes(r[key])); return q; },
      update: (value: Row) => { patch = value; return q; },
      maybeSingle: async () => { if (patch) rows.forEach((r) => Object.assign(r, patch)); return { data: rows[0] ?? null, error: null }; },
      then: (resolve: (r: { data: Row[]; error: null }) => unknown) => Promise.resolve({ data: rows, error: null }).then(resolve),
    };
    return q;
  } } as unknown as SupabaseClient<Database>;
}
const active = { revoked_at: null, expires_at: '2099-12-01T00:00:00Z' };
const token = 'a'.repeat(64);
describe('private guest portal', () => {
  it('a booking invitation belongs to exactly one signed-in guest', async () => {
    const row = { ...active, enquiry_id: 'one', guest_account_id: null, token_hash: portalTokenHash(token) };
    const db = fakeDb({ be_guest_portal_links: [row] });
    await claimPortalInvitation(db, 'guest-one', token);
    expect(row.guest_account_id).toBe('guest-one');
    await expect(claimPortalInvitation(db, 'guest-two', token)).rejects.toThrow('unavailable');
  });
  it('revoked and expired invitations cannot connect a booking', async () => {
    const db = fakeDb({ be_guest_portal_links: [{ ...active, revoked_at: '2026-11-29', token_hash: portalTokenHash(token) }] });
    await expect(claimPortalInvitation(db, 'guest-one', token)).rejects.toThrow('unavailable');
    expect(portalLinkActive({ revoked_at: null, expires_at: '2026-11-28T00:00:00Z' }, Date.parse('2026-11-29T00:00:00Z'))).toBe(false);
  });
  it('returns only the guest’s own booking, property-matched room and payments', async () => {
    const db = fakeDb({
      be_guest_portal_links: [{ ...active, enquiry_id: 'one', property_id: 'XTSY-SHL-HOSTEL', guest_account_id: 'guest-one' }, { ...active, enquiry_id: 'two', property_id: 'XTSY-SHL-HOSTEL', guest_account_id: 'guest-two' }],
      be_enquiries: [{ id: 'one', reference: 'XTSY-ONE', kind: 'stay', guest_name: 'Own guest', check_in: '2026-11-30', check_out: '2026-12-02', guests: 1, status: 'confirmed', estimate_rupees: 1200, room_selections: [], guest_phone: 'PRIVATE', desk_note: 'PRIVATE' }, { id: 'two', reference: 'XTSY-TWO', kind: 'stay', guest_name: 'Other guest' }],
      be_sales_invoices: [{ enquiry_id: 'one', property_id: 'XTSY-SHL-HOSTEL', number: 'INV-ONE', total_rupees: 1200 }],
      be_sales_payments: [{ enquiry_id: 'one', property_id: 'XTSY-SHL-HOSTEL', amount_rupees: 500, method: 'upi', paid_on: '2026-11-29', note: 'PRIVATE' }, { enquiry_id: 'two', property_id: 'XTSY-SHL-HOSTEL', amount_rupees: 9999 }],
      be_self_check_ins: [{ booking_reference: 'XTSY-ONE', property_id: 'XTSY-SHN-CAMP', allocated_units: ['Wrong property'] }, { booking_reference: 'XTSY-ONE', property_id: 'XTSY-SHL-HOSTEL', allocated_units: ['Room 3 · Bed 2'], id_front_path: 'PRIVATE' }],
    });
    const rows = await readPortalBookings(db, 'guest-one');
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({ reference: 'XTSY-ONE', rooms: ['Room 3 · Bed 2'], checkIn: '2026-11-30', checkOut: '2026-12-02', payments: [{ amount: 500, method: 'upi', paidOn: '2026-11-29' }] });
    expect(JSON.stringify(rows)).not.toContain('PRIVATE');
    expect(JSON.stringify(rows)).not.toContain('Other guest');
  });
  it('payment status reads all recorded payments, not the invoice snapshot', () => {
    expect(portalPaymentSummary(1200, [{ amount: 500, method: 'upi', paidOn: '2026-11-29' }], false)).toEqual({ paid: 500, balance: 700, status: 'Part paid' });
    expect(portalPaymentSummary(1200, [{ amount: 500, method: 'upi', paidOn: '2026-11-29' }, { amount: 700, method: 'cash', paidOn: '2026-11-30' }], false)).toEqual({ paid: 1200, balance: 0, status: 'Paid in full' });
    expect(portalPaymentSummary(1200, [{ amount: 1200, method: 'upi', paidOn: '2026-11-29' }], true).status).toBe('Payment recorded');
  });
  it('cancelled bookings omit payment links and staff reasons, but retain live refunds and invoice lines', async () => {
    const db = fakeDb({
      be_guest_portal_links: [{ ...active, enquiry_id: 'one', property_id: 'XTSY-SHL-HOSTEL', guest_account_id: 'guest-one' }],
      be_enquiries: [{ id: 'one', reference: 'XTSY-ONE', kind: 'stay', guest_name: 'Guest', status: 'lost', cancellation: { by: 'property', reason: 'PRIVATE REASON', paid: 500, refundDue: 500, at: '2026-11-29' }, payment_request: { url: 'https://payments.zoho.in/payment/one', amount: 700, expiresOn: '2099-12-01' }, estimate_rupees: 1200 }],
      be_sales_invoices: [{ enquiry_id: 'one', property_id: 'XTSY-SHL-HOSTEL', number: 'INV-1', total_rupees: 1200, issued_at: '2026-11-29', folio: { lines: [{ description: 'Accommodation', amount: 1200 }], note: 'PRIVATE' }, business_snapshot: { legalName: 'Property', address: 'Shillong', gstRegistered: false, gstin: 'PRIVATE INACTIVE' } }],
      be_sales_payments: [{ enquiry_id: 'one', property_id: 'XTSY-SHL-HOSTEL', amount_rupees: 500, method: 'upi', paid_on: '2026-11-29' }],
      be_sales_refunds: [{ enquiry_id: 'one', property_id: 'XTSY-SHL-HOSTEL', amount_rupees: 200, method: 'upi', refunded_on: '2026-11-29', reference: 'PRIVATE REF' }],
    });
    const rows = await readPortalBookings(db, 'guest-one');
    expect(rows[0]).toMatchObject({ status: 'cancelled', paymentRequest: null, refunds: [{ amount: 200 }], invoice: { number: 'INV-1', lines: [{ description: 'Accommodation', amount: 1200 }], gstin: '' } });
    expect(JSON.stringify(rows)).not.toContain('PRIVATE');
    expect(await readPortalBookings(db, 'other-account')).toEqual([]);
  });
});