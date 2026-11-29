import { createMiddleware, createClientOnlyFn } from '@tanstack/react-start';
import { getRequest, setResponseHeader } from '@tanstack/react-start/server';
import { createClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';

export const guestSignIn = createClientOnlyFn(async (provider: 'google' | 'lovable') => {
  const [{ createLovableAuth }, { getGuestClient }] = await Promise.all([import('@lovable.dev/cloud-auth-js'), import('./client')]);
  const result = await createLovableAuth().signInWithOAuth(provider, { redirect_uri: `${window.location.origin}/guest-portal` });
  if (result.error) throw result.error;
  if (result.redirected) return;
  const { error } = await getGuestClient().auth.setSession(result.tokens);
  if (error) throw new Error('Could not complete sign-in. Please try again.');
});

export const requireGuest = createMiddleware({ type: 'function' })
  .client(async ({ next }) => {
    const { getGuestClient } = await import('./client');
    const { data } = await getGuestClient().auth.getSession();
    const token = data.session?.access_token;
    return next({ headers: token ? { Authorization: `Bearer ${token}` } : {} });
  })
  .server(async ({ next }) => {
    setResponseHeader('Cache-Control', 'private, no-store');
    const url = process.env['SUPABASE_URL'];
    const key = process.env['SUPABASE_PUBLISHABLE_KEY'];
    const bearer = getRequest().headers.get('authorization');
    if (!url || !key || !bearer?.startsWith('Bearer ')) throw new Error('Please sign in to view your stay.');
    const token = bearer.slice(7);
    const db = createClient<Database>(url, key, { auth: { persistSession: false, autoRefreshToken: false }, global: { headers: { Authorization: bearer } } });
    const { data, error } = await db.auth.getUser(token);
    if (error || !data.user || !data.user.email_confirmed_at) throw new Error('Please sign in to view your stay.');
    return next({ context: { guestDb: db, guestUserId: data.user.id } });
  });