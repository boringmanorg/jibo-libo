/**
 * The site runs without a database (owner, 8 Dec 2026), so there is no service client.
 * Always returns null: callers already treat null as "feature off" and never throw.
 */
import type { SupabaseClient } from '@supabase/supabase-js';

export function getServiceClient(): SupabaseClient | null {
  return null;
}
