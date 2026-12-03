/**
 * Server only: reads the owner's fixed Room Management sheet through the Lovable connector gateway.
 * Kept out of sheetRoster.functions.ts so the key names never reach the browser bundle or its
 * source maps (CI checks .output/public for them).
 */
import { parseRosterGrid } from './sheetRosterValues';
import { assertAvailabilityWritable } from '@/booking/availabilityLock.server';

export async function refreshGuestRoster(context: { supabase: any }) {
  await assertAvailabilityWritable(context.supabase as never);
  const key = process.env['GOOGLE_SHEETS_API_KEY'];
  const gatewayKey = process.env['LOVABLE_API_KEY'];
  if (!key || !gatewayKey) throw new Error('Connect Google Sheets before refreshing guest notes.');
  const links = await context.supabase.from('be_sheet_links').select('id').eq('status', 'active').order('last_sync_at', { ascending: false }).limit(1);
  const link = links.data?.[0];
  if (links.error || !link) throw new Error('An approved Room Management Sheet connection is required.');
  const response = await fetch("https://connector-gateway.lovable.dev/google_sheets/v4/spreadsheets/1V5r7oR4eJZIseLXfhkDVTRyV5cqZAYR5kubDWHPoYcs?ranges='Room Management'!A1:BQ1019&fields=sheets.data.rowData.values(formattedValue,effectiveFormat.textFormat.foregroundColorStyle,effectiveFormat.textFormat.foregroundColor,textFormatRuns)", {
    headers: { Authorization: `Bearer ${gatewayKey}`, 'X-Connection-Api-Key': key },
  });
  if (!response.ok) {
    const body = await response.text();
    console.error(`Sheet guest read failed [${response.status}]: ${body}`);
    throw new Error(`Google Sheets could not be read (${response.status}). Existing guest notes were kept.`);
  }
  const roster = parseRosterGrid(await response.json());
  if (!roster.length) throw new Error('No dated room rows found. Existing guest notes were kept.');
  const { error } = await context.supabase.from('be_sheet_links').update({ guest_roster: roster, guest_roster_synced_at: new Date().toISOString() }).eq('id', link.id);
  if (error) throw new Error('Guest notes could not be saved.');
  return { rooms: new Set(roster.map((c) => c.roomNo)).size, notes: roster.filter((c) => c.note).length, inHouseNotes: roster.filter((c) => c.red?.length).length };
  }
