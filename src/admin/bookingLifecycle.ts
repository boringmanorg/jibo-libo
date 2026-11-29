/** Shared booking/payment decisions. Amounts are rupees, never gateway paise. */
export type Cancellation = { by: 'guest' | 'property'; reason: string; at: string; paid: number; refundDue: number };
export type PaymentRequest = { url: string; amount: number; expiresOn: string };
export const money = (n: number) => Math.round(n * 100) / 100;
export function bookingLifecycle(status: string, total: number, paid: number, cancellation: Cancellation | null, refunded = 0) {
  const cancelled = status === 'cancelled' || status.startsWith('cancelled_');
  const active = status === 'confirmed' && !cancelled;
  const balance = cancelled ? 0 : Math.max(0, money(total - paid));
  const refundDue = cancelled ? Math.max(0, money((cancellation?.refundDue ?? 0) - refunded)) : 0;
  return { cancelled, balance, refundDue, canRecordPayment: active && balance > 0, canRequestPayment: active && balance > 0,
    paymentStatus: cancelled ? refundDue > 0 ? 'Refund pending' : refunded > 0 ? 'Refund recorded' : paid > 0 ? 'Payment retained' : 'No payment received' : paid <= 0 ? 'Unpaid' : balance > 0 ? 'Part paid' : 'Paid in full' };
}
export function cancellationRefund(by: 'guest' | 'property', paid: number) { return by === 'property' ? money(paid) : 0; }
export function validPaymentRequest(request: PaymentRequest, balance: number, today: string) {
  try {
    const url = new URL(request.url);
    return url.protocol === 'https:' && !url.username && !url.password && (url.hostname === 'payments.zoho.in' || url.hostname.endsWith('.payments.zoho.in')) && request.amount > 0 && money(request.amount) === money(balance) && request.expiresOn >= today;
  } catch { return false; }
}