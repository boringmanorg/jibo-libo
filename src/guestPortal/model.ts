/** Browser-safe portal projection. Never expose contact details, staff notes or identity files. */
export type PortalPayment = { amount: number; method: string; paidOn: string };
export type PortalBooking = {
  reference: string; guestName: string; propertyName: string; status: string;
  checkIn: string; checkOut: string; guests: number; rooms: string[];
  roomTypes: string[]; invoiceNumber: string | null; total: number;
  isEstimate: boolean; payments: PortalPayment[];
  cancellation: import('@/admin/bookingLifecycle').Cancellation | null;
  paymentRequest: import('@/admin/bookingLifecycle').PaymentRequest | null;
  refunds: { amount: number; method: string; refundedOn: string }[];
  invoice: import('./invoice').GuestInvoice | null;
};
export const PORTAL_TOKEN_PATTERN = /^[a-f0-9]{64}$/;
export function portalPaymentSummary(total: number, payments: PortalPayment[], isEstimate: boolean) {
  const paid = Math.round(payments.reduce((sum, p) => sum + p.amount, 0) * 100) / 100;
  const balance = Math.max(0, Math.round((total - paid) * 100) / 100);
  return { paid, balance, status: isEstimate ? (paid > 0 ? 'Payment recorded' : 'No payment recorded') : balance === 0 ? 'Paid in full' : paid > 0 ? 'Part paid' : 'Payment due' };
}
export function portalLinkActive(link: { revoked_at: string | null; expires_at: string }, now: number) {
  return !link.revoked_at && Date.parse(link.expires_at) > now;
}