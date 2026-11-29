import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';

let client: SupabaseClient<Database> | undefined;
/** Explicit private-portal exception to the public site's inert backend. Console sessions stay separate. */
export function getGuestClient() {
  if (client) return client;
  const url = import.meta.env.VITE_SUPABASE_URL;
  const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) throw new Error('Guest sign-in is temporarily unavailable.');
  client = createClient<Database>(url, key, { auth: { storageKey: 'xtsy-guest-account', persistSession: true, autoRefreshToken: true } });
  return client;
}