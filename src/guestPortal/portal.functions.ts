import { createServerFn } from '@tanstack/react-start';
import { setResponseHeader, getCookie, setCookie, deleteCookie, getRequestIP } from '@tanstack/react-start/server';
import { z } from 'zod';
import { requirePropertyAdmin } from '@/admin/adminAuth';
import { assertPropertyScope } from '@/admin/consoleScope';
import { propertyForKind } from '@/admin/sales';

const enquiryInput = z.object({ enquiryId: z.string().uuid() });

export const getPortalInvitation = createServerFn({ method: 'GET' }).middleware([requirePropertyAdmin]).inputValidator(enquiryInput).handler(async ({ data, context }) => {
  setResponseHeader('Cache-Control', 'private, no-store');
  const e = await context.supabase.from('be_enquiries').select('id,kind,reference,guest_email,guest_dob').eq('id', data.enquiryId).maybeSingle();
  if (!e.data || !['stay', 'camp'].includes(e.data.kind)) throw new Error('Stay not found.');
  assertPropertyScope(context.isSuperAdmin, propertyForKind(e.data.kind));
  const { getServiceClient } = await import('@/admin/serviceClient.server');
  const db = getServiceClient();
  if (!db) throw new Error('Guest portal is temporarily unavailable.');
  const r = await db.from('be_guest_portal_links').select('expires_at,revoked_at').eq('enquiry_id', data.enquiryId).maybeSingle();
  if (r.error) throw new Error('Could not load the guest portal status.');
  const booking = { reference: e.data.reference, hasEmail: !!e.data.guest_email, hasDob: !!e.data.guest_dob };
  return { booking, link: r.data ? { expiresAt: String(r.data.expires_at), revoked: !!r.data.revoked_at } : null };
});

export const createPortalInvitation = createServerFn({ method: 'POST' }).middleware([requirePropertyAdmin]).inputValidator(enquiryInput).handler(async ({ data, context }) => {
  setResponseHeader('Cache-Control', 'private, no-store');
  const e = await context.supabase.from('be_enquiries').select('id,kind,check_out,status,guest_dob').eq('id', data.enquiryId).maybeSingle();
  if (!e.data || !['stay', 'camp'].includes(e.data.kind)) throw new Error('Stay not found.');
  if (!e.data.guest_dob) throw new Error('Add the guest’s date of birth before enabling the guest portal.');
  assertPropertyScope(context.isSuperAdmin, propertyForKind(e.data.kind));
  const [{ getServiceClient }, { randomBytes }, { portalTokenHash }] = await Promise.all([import('@/admin/serviceClient.server'), import('node:crypto'), import('./portal.server')]);
  const db = getServiceClient();
  if (!db) throw new Error('Guest invitations are temporarily unavailable.');
  const token = randomBytes(32).toString('hex');
  const expiresAt = new Date(Math.max(Date.now(), Date.parse(`${e.data.check_out}T23:59:59+05:30`)) + 30 * 86400_000).toISOString();
  const result = await db.from('be_guest_portal_links').upsert({ enquiry_id: e.data.id, property_id: propertyForKind(e.data.kind), token_hash: portalTokenHash(token), guest_account_id: null, revoked_at: null, expires_at: expiresAt, created_by: context.userId }, { onConflict: 'enquiry_id' });
  if (result.error) throw new Error('Could not create the guest invitation.');
  // The random token is only an unguessable placeholder; guests sign in with email/reference + date of birth.
  return { expiresAt };
});

export const revokePortalInvitation = createServerFn({ method: 'POST' }).middleware([requirePropertyAdmin]).inputValidator(enquiryInput).handler(async ({ data, context }) => {
  const e = await context.supabase.from('be_enquiries').select('id,kind').eq('id', data.enquiryId).maybeSingle();
  if (!e.data) throw new Error('Stay not found.');
  assertPropertyScope(context.isSuperAdmin, propertyForKind(e.data.kind));
  const { getServiceClient } = await import('@/admin/serviceClient.server');
  const db = getServiceClient();
  if (!db) throw new Error('Guest invitations are temporarily unavailable.');
  const r = await db.from('be_guest_portal_links').update({ revoked_at: new Date().toISOString() }).eq('enquiry_id', data.enquiryId);
  if (r.error) throw new Error('Could not revoke access.');
  return { ok: true };
});

/** Desk adds the details a guest needs to open the portal (date of birth, optional email) to one stay. */
export const setPortalGuestDetails = createServerFn({ method: 'POST' }).middleware([requirePropertyAdmin]).inputValidator(z.object({ enquiryId: z.string().uuid(), dob: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), email: z.string().trim().max(254).optional() })).handler(async ({ data, context }) => {
  const { dobProblem } = await import('@/checkin/guestDob');
  const dobError = dobProblem(data.dob, new Date());
  if (dobError) throw new Error(dobError);
  const email = data.email?.toLowerCase() || undefined;
  if (email && !/^[^\s@]{1,64}@[^\s@]+\.[^\s@]{2,}$/.test(email)) throw new Error('Check the email address.');
  const e = await context.supabase.from('be_enquiries').select('id,kind').eq('id', data.enquiryId).maybeSingle();
  if (!e.data || !['stay', 'camp'].includes(e.data.kind)) throw new Error('Stay not found.');
  assertPropertyScope(context.isSuperAdmin, propertyForKind(e.data.kind));
  const r = await context.supabase.from('be_enquiries').update({ guest_dob: data.dob, ...(email ? { guest_email: email } : {}) }).eq('id', data.enquiryId).select('id').maybeSingle();
  if (r.error || !r.data) throw new Error('Could not save the guest details.');
  return { ok: true };
});

const loginInput = z.object({ identifier: z.string().trim().min(3).max(254), dob: z.string().regex(/^\d{4}-\d{2}-\d{2}$/) });

/** Guest sign-in: booking email or booking reference + date of birth. Sets a signed, http-only session cookie. */
export const guestPortalLogin = createServerFn({ method: 'POST' }).inputValidator(loginInput).handler(async ({ data }) => {
  setResponseHeader('Cache-Control', 'private, no-store');
  const [{ getServiceClient }, { portalLogin, PortalLoginError, PORTAL_COOKIE, PORTAL_SESSION_HOURS }] = await Promise.all([import('@/admin/serviceClient.server'), import('./portalLogin.server')]);
  try {
    const token = await portalLogin(getServiceClient(), data, getRequestIP({ xForwardedFor: true }));
    setCookie(PORTAL_COOKIE, token, { httpOnly: true, secure: true, sameSite: 'lax', path: '/', maxAge: PORTAL_SESSION_HOURS * 3600 });
    return { ok: true as const };
  } catch (e) {
    if (e instanceof PortalLoginError) return { ok: false as const, error: e.message };
    console.error('guest portal login failed', e);
    return { ok: false as const, error: 'Guest sign-in is temporarily unavailable.' };
  }
});

export const guestPortalLogout = createServerFn({ method: 'POST' }).handler(async () => {
  const { PORTAL_COOKIE } = await import('./portalLogin.server');
  deleteCookie(PORTAL_COOKIE, { path: '/' });
  return { ok: true };
});

/** Returns null when signed out. Published stays are re-checked on every read, so revoking in the console ends access at once. */
export const getGuestPortal = createServerFn({ method: 'GET' }).handler(async () => {
  setResponseHeader('Cache-Control', 'private, no-store');
  const [{ getServiceClient }, { readPortalBookings }, { readSession, publishedEnquiryIds, PORTAL_COOKIE }] = await Promise.all([import('@/admin/serviceClient.server'), import('./portal.server'), import('./portalLogin.server')]);
  const session = readSession(getCookie(PORTAL_COOKIE));
  if (!session) return null;
  const db = getServiceClient();
  if (!db) throw new Error('Your stays are temporarily unavailable.');
  const ids = await publishedEnquiryIds(db, session);
  if (!ids.length) { deleteCookie(PORTAL_COOKIE, { path: '/' }); return null; }
  const bookings = await readPortalBookings(db, ids);
  return { signedInWith: session.kind === 'email' ? session.value : `Booking ${session.value}`, bookings };
});
