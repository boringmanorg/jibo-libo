import type { CalendarRow } from './inventoryCalendar';

/** Booking intelligence read only from live inventory counts (no guesses, no history invented). */
export type SignalKind = 'sold_out' | 'selling_fast' | 'soft_soon';
export interface BookingSignal { kind: SignalKind; roomId: string; roomName: string; nights: string[]; occ: number }
export interface RoomHeat { roomId: string; roomName: string; cells: { night: string; occ: number | null; free: number }[] }

/** Thresholds: full = nothing free; fast ≥ 80% taken; soft = under 30% taken within the next 3 nights. */
export const FAST_AT = 80;
export const SOFT_BELOW = 30;
export const SOFT_WINDOW = 3;

const occOf = (start: number, free: number) => (start > 0 ? Math.round(((start - Math.max(0, free)) / start) * 100) : 0);

export function roomHeat(rows: CalendarRow[]): RoomHeat[] {
  return rows.filter((r) => r.source === 'sheet').map((r) => ({
    roomId: r.id, roomName: r.short || r.name,
    cells: r.cells.map((c) => ({ night: c.night, occ: c.sheetMissing || c.start <= 0 ? null : occOf(c.start, c.free), free: Math.max(0, c.free) })),
  }));
}

export function bookingSignals(rows: CalendarRow[]): BookingSignal[] {
  const out: BookingSignal[] = [];
  for (const r of roomHeat(rows)) {
    const known = r.cells.filter((c) => c.occ !== null) as { night: string; occ: number; free: number }[];
    const full = known.filter((c) => c.free === 0);
    const fast = known.filter((c) => c.free > 0 && c.occ >= FAST_AT);
    const soft = r.cells.slice(0, SOFT_WINDOW).filter((c): c is { night: string; occ: number; free: number } => c.occ !== null && c.occ < SOFT_BELOW);
    if (full.length) out.push({ kind: 'sold_out', roomId: r.roomId, roomName: r.roomName, nights: full.map((c) => c.night), occ: 100 });
    if (fast.length) out.push({ kind: 'selling_fast', roomId: r.roomId, roomName: r.roomName, nights: fast.map((c) => c.night), occ: Math.max(...fast.map((c) => c.occ)) });
    if (soft.length) out.push({ kind: 'soft_soon', roomId: r.roomId, roomName: r.roomName, nights: soft.map((c) => c.night), occ: Math.min(...soft.map((c) => c.occ)) });
  }
  const rank: Record<SignalKind, number> = { sold_out: 0, selling_fast: 1, soft_soon: 2 };
  return out.sort((a, b) => rank[a.kind] - rank[b.kind] || (a.nights[0] ?? '').localeCompare(b.nights[0] ?? ''));
}
