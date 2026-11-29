import { createServerFn } from '@tanstack/react-start';
import { setResponseHeader } from '@tanstack/react-start/server';
import { z } from 'zod';
import { requirePropertyAdmin } from '@/admin/adminAuth';
import { assertPropertyScope } from '@/admin/consoleScope';
import { propertyForKind } from '@/admin/sales';
import { requireGuest } from './auth';

const enquiryInput = z.object({ enquiryId: z.string().uuid() });

export const getPortalInvitation = createServerFn({ method: 'GET' }).middleware([requirePropertyAdmin]).inputValidator(enquiryInput).handler(async ({ data, context }) => {
  setResponseHeader('Cache-Control', 'private, no-store');
  const e = await context.supabase.from('be_enquiries').select('id,kind').eq('id', data.enquiryId).maybeSingle();
  if (!e.data || !['stay', 'camp'].includes(e.data.kind)) throw new Error('Stay not found.');
  assertPropertyScope(context.isSuperAdmin, propertyForKind(e.data.kind));
  const { getServiceClient } = await import('@/admin/serviceClient.server');
  const db = getServiceClient();
  if (!db) throw new Error('Guest invitations are temporarily unavailable.');
  const r = await db.from('be_guest_portal_links').select('expires_at,revoked_at,guest_account_id').eq('enquiry_id', data.enquiryId).maybeSingle();
  if (r.error) throw new Error('Could not load the invitation.');
  return r.data ? { expiresAt: String(r.data.expires_at), revoked: !!r.data.revoked_at, claimed: !!r.data.guest_account_id } : null;
});

export const createPortalInvitation = createServerFn({ method: 'POST' }).middleware([requirePropertyAdmin]).inputValidator(enquiryInput).handler(async ({ data, context }) => {
  setResponseHeader('Cache-Control', 'private, no-store');
  const e = await context.supabase.from('be_enquiries').select('id,kind,check_out,status').eq('id', data.enquiryId).maybeSingle();
  if (!e.data || !['stay', 'camp'].includes(e.data.kind)) throw new Error('Stay not found.');
  assertPropertyScope(context.isSuperAdmin, propertyForKind(e.data.kind));
  const [{ getServiceClient }, { randomBytes }, { portalTokenHash }] = await Promise.all([import('@/admin/serviceClient.server'), import('node:crypto'), import('./portal.server')]);
  const db = getServiceClient();
  if (!db) throw new Error('Guest invitations are temporarily unavailable.');
  const token = randomBytes(32).toString('hex');
  const expiresAt = new Date(Math.max(Date.now(), Date.parse(`${e.data.check_out}T23:59:59+05:30`)) + 30 * 86400_000).toISOString();
  const result = await db.from('be_guest_portal_links').upsert({ enquiry_id: e.data.id, property_id: propertyForKind(e.data.kind), token_hash: portalTokenHash(token), guest_account_id: null, revoked_at: null, expires_at: expiresAt, created_by: context.userId }, { onConflict: 'enquiry_id' });
  if (result.error) throw new Error('Could not create the guest invitation.');
  return { token, expiresAt };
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

export const acceptPortalInvitation = createServerFn({ method: 'POST' }).middleware([requireGuest]).inputValidator(z.object({ token: z.string().regex(/^[a-f0-9]{64}$/) })).handler(async ({ data, context }) => {
  const [{ getServiceClient }, { claimPortalInvitation }] = await Promise.all([import('@/admin/serviceClient.server'), import('./portal.server')]);
  const db = getServiceClient();
  if (!db) throw new Error('Guest invitations are temporarily unavailable.');
  await claimPortalInvitation(db, context.guestUserId, data.token);
  return { ok: true };
});

export const getGuestPortal = createServerFn({ method: 'GET' }).middleware([requireGuest]).handler(async ({ context }) => {
  const profile = await context.guestDb.from('profiles').select('full_name,phone').eq('id', context.guestUserId).maybeSingle();
  if (profile.error) throw new Error('Your profile is temporarily unavailable.');
  const [{ getServiceClient }, { readPortalBookings }] = await Promise.all([import('@/admin/serviceClient.server'), import('./portal.server')]);
  const db = getServiceClient();
  if (!db) throw new Error('Your stays are temporarily unavailable.');
  return { profile: { name: profile.data?.full_name ?? '', phone: profile.data?.phone ?? '' }, bookings: await readPortalBookings(db, context.guestUserId) };
});

export const updateGuestProfile = createServerFn({ method: 'POST' }).middleware([requireGuest]).inputValidator(z.object({ name: z.string().trim().min(2).max(120), phone: z.string().trim().max(30) })).handler(async ({ data, context }) => {
  const r = await context.guestDb.from('profiles').update({ full_name: data.name, phone: data.phone || null }).eq('id', context.guestUserId).select('id').maybeSingle();
  if (r.error || !r.data) throw new Error('Could not save your profile.');
  return { ok: true };
});