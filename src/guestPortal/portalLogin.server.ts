/**
 * Guest portal sign-in without Google: booking email OR booking reference, plus the date of birth on that booking.
 * Only stays the desk has published (an active, unrevoked portal link) can be opened. Server only, service role.
 * Failed tries are throttled per visitor and per identifier (be_guest_lookups); every mismatch gets one answer.
 */
import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import { dobProblem } from '@/checkin/guestDob';

type Db = any;
export const PORTAL_COOKIE = 'xtsy_guest_portal';
export const PORTAL_SESSION_HOURS = 12;
export const LOGIN_FAILS_PER_VISITOR_HOUR = 6;
export const LOGIN_FAILS_PER_IDENTITY_HOUR = 5;
export const LOGIN_NOT_FOUND = 'We couldn’t open a booking with those details. Check your booking email or reference and date of birth, or ask the desk to enable your guest portal.';
export const LOGIN_LOCKED = 'Too many tries. Please wait an hour and try again.';
export class PortalLoginError extends Error {}

export type PortalIdentity = { kind: 'email' | 'ref'; value: string; dob: string };
export type PortalSession = PortalIdentity & { exp: number };

const sha = (v: string) => createHash('sha256').update(v).digest('hex');
function secret() {
  const s = process.env['GUEST_PORTAL_SESSION_SECRET'];
  if (!s || s.length < 32) throw new PortalLoginError('Guest sign-in is temporarily unavailable.');
  return s;
}

/** Normalises what the guest typed: an email (has @) or a booking reference like XTSY-AB12C. */
export function parseIdentifier(raw: string, dob: string): PortalIdentity | null {
  const v = raw.trim();
  if (v.includes('@')) {
    const email = v.toLowerCase();
    return /^[^\s@]{1,64}@[^\s@]+\.[^\s@]{2,}$/.test(email) && email.length <= 254 ? { kind: 'email', value: email, dob } : null;
  }
  const ref = v.toUpperCase().replace(/\s+/g, '');
  return /^[A-Z0-9][A-Z0-9-]{3,39}$/.test(ref) ? { kind: 'ref', value: ref, dob } : null;
}

export function signSession(id: PortalIdentity, now = Date.now(), key = secret()): string {
  const body = Buffer.from(JSON.stringify({ ...id, exp: now + PORTAL_SESSION_HOURS * 3600_000 })).toString('base64url');
  return `${body}.${createHmac('sha256', key).update(body).digest('base64url')}`;
}

export function readSession(token: string | undefined, now = Date.now(), key = secret()): PortalSession | null {
  if (!token || token.length > 2000) return null;
  const [body, sig] = token.split('.');
  if (!body || !sig) return null;
  const want = Buffer.from(createHmac('sha256', key).update(body).digest('base64url'));
  const got = Buffer.from(sig);
  if (want.length !== got.length || !timingSafeEqual(want, got)) return null;
  try {
    const s = JSON.parse(Buffer.from(body, 'base64url').toString()) as PortalSession;
    if ((s.kind !== 'email' && s.kind !== 'ref') || typeof s.value !== 'string' || typeof s.dob !== 'string' || typeof s.exp !== 'number' || s.exp <= now) return null;
    return s;
  } catch { return null; }
}

/** Stays matching the identity + date of birth that the desk has published (active portal link). Re-checked on every view. */
export async function publishedEnquiryIds(db: Db, id: PortalIdentity, now = new Date()): Promise<string[]> {
  let q = db.from('be_enquiries').select('id').eq('guest_dob', id.dob).in('kind', ['stay', 'camp']).limit(50);
  q = id.kind === 'email' ? q.ilike('guest_email', id.value.replace(/[%_\\]/g, '\\$&')) : q.eq('reference', id.value);
  const enq = await q;
  if (enq.error) throw new PortalLoginError('Guest sign-in is temporarily unavailable.');
  const ids = (enq.data ?? []).map((e: { id: string }) => e.id);
  if (!ids.length) return [];
  const links = await db.from('be_guest_portal_links').select('enquiry_id').in('enquiry_id', ids).is('revoked_at', null).gt('expires_at', now.toISOString());
  if (links.error) throw new PortalLoginError('Guest sign-in is temporarily unavailable.');
  return (links.data ?? []).map((l: { enquiry_id: string }) => l.enquiry_id);
}

export async function portalLogin(db: Db, input: { identifier: string; dob: string }, ip: string | undefined, now = new Date()): Promise<string> {
  if (!db) throw new PortalLoginError('Guest sign-in is temporarily unavailable.');
  const id = parseIdentifier(input.identifier, input.dob);
  if (!id || dobProblem(input.dob, now)) throw new PortalLoginError(LOGIN_NOT_FOUND);
  const key = secret();
  const visitor = sha(`${ip ?? 'unknown'}|${now.toISOString().slice(0, 10)}|${key}`).slice(0, 32);
  const tag = `GP-${sha(`${id.kind}|${id.value}|${key}`).slice(0, 16)}`;
  const since = new Date(now.getTime() - 3600_000).toISOString();
  const [byVisitor, byId] = await Promise.all([
    db.from('be_guest_lookups').select('id', { count: 'exact', head: true }).eq('visitor_hash', visitor).eq('ok', false).gte('created_at', since),
    db.from('be_guest_lookups').select('id', { count: 'exact', head: true }).eq('reference', tag).eq('ok', false).gte('created_at', since),
  ]);
  if (byVisitor.error || byId.error) throw new PortalLoginError('Guest sign-in is temporarily unavailable.');
  if ((byVisitor.count ?? 0) >= LOGIN_FAILS_PER_VISITOR_HOUR || (byId.count ?? 0) >= LOGIN_FAILS_PER_IDENTITY_HOUR) throw new PortalLoginError(LOGIN_LOCKED);
  const ids = await publishedEnquiryIds(db, id, now);
  await db.from('be_guest_lookups').insert({ visitor_hash: visitor, reference: tag, ok: ids.length > 0 });
  if (!ids.length) throw new PortalLoginError(LOGIN_NOT_FOUND);
  return signSession(id, now.getTime(), key);
}
