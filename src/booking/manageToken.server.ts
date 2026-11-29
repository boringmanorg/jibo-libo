import { createHmac, timingSafeEqual } from 'node:crypto';

/** Short-lived proof that this browser passed the reference + phone check for one booking. */
const TTL_MS = 30 * 60_000;
function key() {
  const s = process.env['GUEST_PORTAL_SESSION_SECRET'];
  if (!s || s.length < 32) throw new Error('Booking changes are temporarily unavailable.');
  return createHmac('sha256', s).update('manage-booking-change').digest();
}
const sig = (body: string) => createHmac('sha256', key()).update(body).digest('base64url');

export function issueChangeToken(reference: string, now = Date.now()): string {
  const body = Buffer.from(JSON.stringify({ r: reference.trim().toUpperCase(), e: now + TTL_MS })).toString('base64url');
  return `${body}.${sig(body)}`;
}

export function verifyChangeToken(token: string, reference: string, now = Date.now()): boolean {
  const [body, s] = token.split('.');
  if (!body || !s) return false;
  const want = Buffer.from(sig(body)), got = Buffer.from(s);
  if (want.length !== got.length || !timingSafeEqual(want, got)) return false;
  try {
    const p = JSON.parse(Buffer.from(body, 'base64url').toString()) as { r?: unknown; e?: unknown };
    return p.r === reference.trim().toUpperCase() && typeof p.e === 'number' && p.e > now;
  } catch { return false; }
}
