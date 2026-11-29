import { z } from 'zod';
import { SHEET_ROOM_NUMBERS } from '@/booking/sheetAvailability';
import type { RosterCell } from './sheetGuestRoster';

const months = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
/** Same Room Management layout as Apps Script; do not read unrelated tabs or infer missing years. */
export function parseRosterValues(input: unknown): RosterCell[] {
  const values = z.array(z.array(z.string())).parse(input);
  const cells: RosterCell[] = [];
  let year = 0, month = 0;
  let dates: { col: number; night: string }[] = [];
  for (const row of values) {
    const a = (row[0] ?? '').trim();
    const label = a.toLowerCase().match(/^([a-z]+)\s+(\d{4})$/);
    if (label && months.includes(label[1] ?? '')) {
      year = Number(label[2]); month = months.indexOf(label[1] ?? '') + 1; dates = []; continue;
    }
    if (months.includes(a.toLowerCase().split(/\s+/)[0] ?? '')) { year = 0; dates = []; continue; }
    if (!year) continue;
    if (/travellers hostel/i.test(a)) {
      if (!dates.length) dates = row.flatMap((v, col) => {
        const date = v.trim().match(/^(\d{1,2})\/(\d{1,2})$/);
        if (!date || Number(date[1]) !== month) return [];
        const night = `${year}-${String(month).padStart(2, '0')}-${String(Number(date[2])).padStart(2, '0')}`;
        const parsed = new Date(`${night}T00:00:00Z`);
        return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === night ? [{ col, night }] : [];
      });
      continue;
    }
    const roomNo = (row[1] ?? '').trim();
    if (!a || !SHEET_ROOM_NUMBERS[roomNo]) continue;
    for (const date of dates) cells.push({ roomNo, night: date.night, note: (row[date.col] ?? '').trim().slice(0, 1000) });
  }
  return cells;
}