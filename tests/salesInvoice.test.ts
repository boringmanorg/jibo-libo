import { describe, expect, it } from 'vitest';
import * as sales from '@/admin/sales';
import { folioTotals, invoiceBlocker, paymentProblem } from '@/admin/sales';

const ok = { status: 'confirmed', kind: 'stay', payments: 1, hasInvoice: false, lines: [{ description: 'Dorm bed, 2 nights', amount: 1050 }] };
describe('sales invoices', () => {
  it('works out the balance from folio lines and payments', () => {
    expect(folioTotals([{ description: 'a', amount: 1050 }, { description: 'Late check-out', amount: 200 }], [{ amount: 262.5 }])).toEqual({ total: 1250, paid: 262.5, balance: 987.5 });
  });
  it('issues only after the booking is confirmed', () => { expect(invoiceBlocker({ ...ok, status: 'contacted' })).toMatch(/confirmed/); });
  it('issues only after a payment is recorded', () => { expect(invoiceBlocker({ ...ok, payments: 0 })).toMatch(/payment/); });
  it('never issues twice', () => { expect(invoiceBlocker({ ...ok, hasInvoice: true })).toMatch(/already/); });
  it('allows a confirmed, paid booking', () => { expect(invoiceBlocker(ok)).toBeNull(); });
  it('allows any positive payment before an invoice exists', () => { expect(paymentProblem(500, null, 9999)).toBeNull(); });
  it('refuses a balance payment larger than what is still due on the invoice', () => {
    expect(paymentProblem(800, 1250, 500)).toMatch(/750/);
    expect(paymentProblem(750, 1250, 500)).toBeNull();
  });
  it('carries no GST: no rates, no CGST/SGST split (owner, 3 Dec 2026)', () => {
    expect(sales).not.toHaveProperty('gstBreakdown');
    expect(sales).not.toHaveProperty('GST_RATES');
  });
});

import { checkOutProblem } from '@/checkin/checkInModel';
describe('self check-in check-out time', () => {
  const base = { checkInDate: '2026-12-01', checkInTime: '14:00', checkOutDate: '2026-12-03' };
  it('allows 11:30 AM', () => { expect(checkOutProblem({ ...base, checkOutTime: '11:30' })).toBeNull(); });
  it('refuses later than 11:30 AM', () => { expect(checkOutProblem({ ...base, checkOutTime: '11:31' })).toMatch(/11:30/); });
});
