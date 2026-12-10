import type { SupabaseClient } from '@supabase/supabase-js';

/**
 * The site runs without a database (owner, 8 Dec 2026): no notification client is created,
 * so the browser never opens a connection to the backend. Returns null.
 */
export async function createSheetDoorbellClient(): Promise<Pick<SupabaseClient, 'channel' | 'removeChannel'> | null> {
  return null;
}

export function subscribeSheetDoorbell(client: Pick<SupabaseClient, 'channel' | 'removeChannel'>, onRing: () => void) {
  let closed = false;
  const ring = () => { if (!closed) onRing(); };
  const channel = client.channel('sheet-availability')
    .on('broadcast', { event: 'synced' }, ring)
    // Catch up after initial connection or reconnect: an edit may have landed while disconnected.
    .subscribe((status) => { if (status === 'SUBSCRIBED') ring(); });
  return () => { closed = true; void client.removeChannel(channel); };
}