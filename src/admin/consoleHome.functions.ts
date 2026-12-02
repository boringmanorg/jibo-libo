/**
 * Server functions for the redesigned console: Today, Inventory calendar and Inbox.
 * Admin-only (requirePropertyAdmin). Reads use the signed-in admin's client, so RLS applies.
 */
import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { requirePropertyAdmin } from './adminAuth';
import { HOSTEL_ID } from './consoleScope';
import { buildCalendar, totals } from './inventoryCalendar';
import { activitySentence } from './activityText';
import { closureFromRow, type ClosureRow } from '@/booking/consoleClosures';
import { addDays, todayInIndia, type IsoDate } from '@/booking/dates';
import type { SheetAvailability } from '@/booking/sheetAvailability';
import { otaHolds } from '@/booking/channel/zimmerstackPlan';
import { availabilityFrozen } from '@/booking/availabilityLock.server';

const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
type Ctx = { supabase: any; userId: string; isSuperAdmin: boolean };

async function loadSheet(ctx: Ctx, from: IsoDate, to: IsoDate) {
  const out: SheetAvailability = {};
  let active = false;
  // The snapshot guests see right now: the newest published minute that has started.
  const cur = await ctx.supabase.from('be_sheet_availability').select('version,synced_at').lte('version', Math.floor(Date.now() / 60_000)).order('version', { ascending: false }).limit(1);
  const version: number | undefined = cur.data?.[0]?.version;
  const syncedAt: string | null = cur.data?.[0]?.synced_at ?? null;
  if (!cur.error && version !== undefined) active = true;
  for (let page = 0; active && page < 10; page++) {
    const r = await ctx.supabase.from('be_sheet_availability').select('room_type_id,night,free').eq('version', version).gte('night', from).lt('night', to).order('night').range(page * 1000, page * 1000 + 999);
    if (r.error) break;
    for (const row of r.data ?? []) (out[row.room_type_id] ??= {})[String(row.night).slice(0, 10) as IsoDate] = row.free;
    if ((r.data ?? []).length < 1000) break;
  }
  // Sheet synced but nothing in this window: keep it "active" so the calendar shows those nights as not bookable.
  if (active && Object.keys(out).length === 0) out['__synced__'] = {};
  return { sheet: out, syncedAt };
}

/** Rooms OTA bookings (ZimmerStack) hold, as block rows, until the owner edits those nights in the sheet. */
async function loadOtaHolds(ctx: Ctx, sheet: SheetAvailability): Promise<ClosureRow[]> {
  const today = todayInIndia(new Date());
  const r = await ctx.supabase.from('be_ota_bookings').select('status,check_in,check_out,rooms,sheet_at_arrival,received_at').gte('check_out', today);
  if (r.error) return [];
  const rows = (r.data ?? []).map((x: any) => ({ ...x, check_in: String(x.check_in).slice(0, 10), check_out: String(x.check_out).slice(0, 10) }));
  return otaHolds(rows, sheet, today);
}

async function loadClosures(ctx: Ctx, from: IsoDate, to: IsoDate): Promise<ClosureRow[]> {
  const r = await ctx.supabase.from('console_inventory_overrides').select('*').gte('end_date', from).lte('start_date', to).order('created_at');
  return (r.data ?? []).map(closureFromRow).filter((x: ClosureRow | null): x is ClosureRow => x !== null);
}

export const getInventoryCalendar = createServerFn({ method: 'POST' })
  .middleware([requirePropertyAdmin])
  .inputValidator(z.object({ start: date, days: z.number().int().min(1).max(62) }))
  .handler(async ({ data, context }) => {
    const ctx = context as Ctx;
    const start = data.start as IsoDate;
    const end = addDays(start, data.days);
    const [{ sheet, syncedAt }, closures, frozen] = await Promise.all([loadSheet(ctx, start, end), loadClosures(ctx, start, addDays(end, -1)), availabilityFrozen(ctx.supabase)]);
    const ota = await loadOtaHolds(ctx, sheet);
    return { start, days: data.days, today: todayInIndia(new Date()), sheetSyncedAt: syncedAt, availabilityFrozen: frozen, rows: buildCalendar(start, data.days, sheet, closures, undefined, ota).filter((r) => ctx.isSuperAdmin || r.propertyId === HOSTEL_ID) };
  });

export const getTodaySummary = createServerFn({ method: 'GET' })
  .middleware([requirePropertyAdmin])
  .handler(async ({ context }) => {
    const ctx = context as Ctx;
    const today = todayInIndia(new Date());
    const end = addDays(today, 14);
    const [{ sheet, syncedAt }, closures, enq, campEnq, newCount, log] = await Promise.all([
      loadSheet(ctx, today, end),
      loadClosures(ctx, today, end),
      ctx.supabase.from('be_enquiries').select('id,reference,kind,guest_name,check_in,check_out,guests,estimate_rupees,summary,status,created_at').eq('kind', 'stay').order('created_at', { ascending: false }).limit(6),
      ctx.isSuperAdmin ? ctx.supabase.from('be_enquiries').select('id,reference,kind,guest_name,check_in,check_out,guests,estimate_rupees,summary,status,created_at').eq('kind', 'camp').order('created_at', { ascending: false }).limit(6) : Promise.resolve({ data: [], error: null }),
      ctx.supabase.from('be_enquiries').select('id', { count: 'exact', head: true }).eq('status', 'new'),
      ctx.supabase.from('console_audit_log').select('id,action,details,created_at').order('created_at', { ascending: false }).limit(12),
    ]);
    const rows = buildCalendar(today, 14, sheet, closures, undefined, await loadOtaHolds(ctx, sheet)).filter((r) => ctx.isSuperAdmin || r.propertyId === HOSTEL_ID);
    return {
      today,
      sheetSyncedAt: syncedAt,
      rows,
      tonight: totals(rows, 0),
      week: Array.from({ length: 14 }, (_, i) => ({ night: addDays(today, i), ...totals(rows, i) })),
      activeBlocks: closures.filter((c) => c.state === 'blocked').length,
      inboxReady: !enq.error && !campEnq.error,
      newEnquiries: newCount.count ?? 0,
      latestEnquiries: [...(enq.data ?? []), ...(campEnq.data ?? [])],
      activity: (log.data ?? []).map((a: any) => ({ id: a.id, at: a.created_at, text: activitySentence(a.action, a.details) })),
    };
  });

const STATUS = z.enum(['new', 'contacted', 'confirmed', 'lost']);

export const listInbox = createServerFn({ method: 'POST' })
  .middleware([requirePropertyAdmin])
  .inputValidator(z.object({ status: z.enum(['new', 'contacted', 'confirmed', 'lost', 'cancelled']).optional(), search: z.string().trim().max(60).optional(), propertyId: z.enum(['XTSY-SHL-HOSTEL', 'XTSY-SHN-CAMP']).optional() }))
  .handler(async ({ data, context }) => {
    const ctx = context as Ctx;
    let q = ctx.supabase.from('be_enquiries').select('*').order('created_at', { ascending: false }).limit(200);
    if (data.propertyId) q = q.eq('kind', data.propertyId === 'XTSY-SHN-CAMP' ? 'camp' : 'stay');
    if (data.status === 'cancelled') q = q.not('cancellation', 'is', null);
    else if (data.status) q = q.eq('status', data.status).is('cancellation', null);
    if (data.search) {
      const s = data.search.replace(/[%,()]/g, ' ');
      q = q.or(`guest_name.ilike.%${s}%,guest_phone.ilike.%${s}%,reference.ilike.%${s}%`);
    }
    const [enq, counts, paid] = await Promise.all([
      q,
      data.propertyId ? ctx.supabase.from('be_enquiries').select('status,cancellation').eq('kind', data.propertyId === 'XTSY-SHN-CAMP' ? 'camp' : 'stay') : ctx.supabase.from('be_enquiries').select('status,cancellation'),
      ctx.supabase.from('be_bookings').select('id,reference,guest_name,check_in,check_out,status,total_paise,created_at').order('created_at', { ascending: false }).limit(50),
    ]);
    const tally = { new: 0, contacted: 0, confirmed: 0, lost: 0, cancelled: 0 } as Record<string, number>;
    for (const r of counts.data ?? []) { const status = r.cancellation ? 'cancelled' : r.status; tally[status] = (tally[status] ?? 0) + 1; }
    return { ready: !enq.error, enquiries: enq.data ?? [], counts: tally, onlineBookings: paid.error || data.propertyId === 'XTSY-SHN-CAMP' ? [] : paid.data ?? [] };
  });

export const updateEnquiry = createServerFn({ method: 'POST' })
  .middleware([requirePropertyAdmin])
  .inputValidator(z.object({ id: z.string().uuid(), status: STATUS.optional(), note: z.string().max(1000).optional() }))
  .handler(async ({ data, context }) => {
    const ctx = context as Ctx;
    const patch: Record<string, unknown> = { updated_at: new Date().toISOString() };
    if (data.status) patch.status = data.status;
    if (data.note !== undefined) patch.desk_note = data.note;
    const { error } = await ctx.supabase.from('be_enquiries').update(patch).eq('id', data.id);
    if (error) throw new Error('Could not update the enquiry');
    return { ok: true };
  });
