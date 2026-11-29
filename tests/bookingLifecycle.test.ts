import { describe, expect, it } from 'vitest';
import { bookingLifecycle, cancellationRefund, validPaymentRequest, type Cancellation } from '@/admin/bookingLifecycle';
import { guestInvoiceHtml } from '@/guestPortal/invoice';
import { summarizeGuest, type FolioStay } from '@/admin/guestFolio';
import type { PortalBooking } from '@/guestPortal/model';

const cancellation: Cancellation = { by: 'guest', paid: 500, refundDue: 0, at: '2026-11-29T12:00:00Z', reason: 'Guest changed plans' };
describe('booking lifecycle', () => {
  it('a paid booking needs no further collection', () => {
    expect(bookingLifecycle('confirmed', 1200, 1200, null)).toMatchObject({ paymentStatus: 'Paid in full', balance: 0, canRecordPayment: false, canRequestPayment: false });
  });
  it('a partially paid booking retains the exact 700 balance', () => {
    expect(bookingLifecycle('confirmed', 1200, 500, null)).toMatchObject({ balance: 700, canRecordPayment: true });
  });
  it('an unpaid cancellation never requests further payment', () => {
    expect(bookingLifecycle('cancelled', 1200, 0, { ...cancellation, paid: 0 })).toMatchObject({ balance: 0, canRecordPayment: false, canRequestPayment: false });
  });
  it('guest cancellation after payment retains the 500 received without a refund', () => {
    expect(cancellationRefund('guest', 500)).toBe(0);
    expect(bookingLifecycle('cancelled', 1200, 500, cancellation)).toMatchObject({ paymentStatus: 'Payment retained', balance: 0, refundDue: 0 });
  });
  it('property cancellation tracks 500 owed, less the 200 actually returned', () => {
    expect(cancellationRefund('property', 500)).toBe(500);
    expect(bookingLifecycle('cancelled', 1200, 500, { ...cancellation, by: 'property', refundDue: 500 }, 200)).toMatchObject({ refundDue: 300, paymentStatus: 'Refund pending' });
  });
  it('a completed refund never appears as paid-in-full stay', () => {
    expect(bookingLifecycle('cancelled', 1200, 500, { ...cancellation, by: 'property', refundDue: 500 }, 500)).toMatchObject({ refundDue: 0, paymentStatus: 'Refund recorded' });
  });
  it('payment links are valid only for the current balance and an unexpired Zoho HTTPS address', () => {
    const request = { url: 'https://payments.zoho.in/payment/verified', amount: 700, expiresOn: '2026-12-01' };
    expect(validPaymentRequest(request, 700, '2026-11-29')).toBe(true);
    expect(validPaymentRequest(request, 200, '2026-11-29')).toBe(false);
    expect(validPaymentRequest(request, 700, '2026-12-02')).toBe(false);
    expect(validPaymentRequest({ ...request, url: 'https://payments.zoho.in.evil.example/pay' }, 700, '2026-11-29')).toBe(false);
    expect(validPaymentRequest({ ...request, url: 'javascript:alert(1)' }, 700, '2026-11-29')).toBe(false);
  });
  it('guest totals exclude the uncollected balance of a cancelled booking', () => {
    const stay: FolioStay = { enquiryId: 'one', reference: 'XTSY-ONE', propertyId: 'XTSY-SHL-HOSTEL', checkIn: '2026-12-01', checkOut: '2026-12-02', guests: 1, status: 'cancelled', estimate: 1200, invoice: { id: 'inv', number: 'INV-1', total: 1200 }, paid: 500 };
    expect(summarizeGuest('1234567890', 'Guest', '1234567890', [stay])).toMatchObject({ paid: 500, billed: 1200, balance: 0 });
  });
  it('downloaded invoices escape guest data and preserve the issued amount', () => {
    const booking: PortalBooking = { reference: 'XTSY-ONE', guestName: '<script>alert(1)</script>', propertyName: 'XTSY', status: 'confirmed', checkIn: '2026-12-01', checkOut: '2026-12-02', guests: 1, rooms: [], roomTypes: [], invoiceNumber: 'INV-1', total: 1200, isEstimate: false, payments: [{ amount: 500, method: 'upi', paidOn: '2026-11-29' }], refunds: [], cancellation: null, paymentRequest: null, invoice: { number: 'INV-1', issuedAt: '2026-11-29', legalName: 'Property', address: 'Shillong', gstin: '', lines: [{ description: 'Accommodation', amount: 1200, gstRate: 0 }] } };
    const html = guestInvoiceHtml(booking, 'https://xtsy.one/logo.webp');
    expect(html).not.toContain('<script>');
    expect(html).toContain('₹1,200.00');
    expect(html).toContain('₹700.00');
  });
});