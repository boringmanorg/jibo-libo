import { z } from 'zod';
import { SHEET_ROOM_NUMBERS } from '@/booking/sheetAvailability';
import type { RosterCell } from './sheetGuestRoster';

const months = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
/** Same Room Management layout as Apps Script; do not read unrelated tabs or infer missing years. */
export function parseRosterValues(input: unknown, redAt?: (row: number, col: number, note: string) => [number, number][] | undefined): RosterCell[] {
  const values = z.array(z.array(z.string())).parse(input);
  const cells: RosterCell[] = [];
  let year = 0, month = 0;
  let dates: { col: number; night: string }[] = [];
  for (const [rowIndex, row] of values.entries()) {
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
    for (const date of dates) {
      const raw = row[date.col] ?? '';
      const note = raw.trim().slice(0, 1000);
      const red = redAt?.(rowIndex, date.col, raw);
      cells.push({ roomNo, night: date.night, note, ...(red ? { red: red.map(([a, b]) => [a - (raw.length - raw.trimStart().length), b - (raw.length - raw.trimStart().length)] as [number, number]).filter(([a, b]) => b > 0 && a < note.length) } : {}) });
    }
  }
  return cells;
}

type Rgb = { red?: number; green?: number; blue?: number };
type Fmt = { foregroundColor?: Rgb; foregroundColorStyle?: { rgbColor?: Rgb } };
type GridCell = { formattedValue?: string; effectiveFormat?: { textFormat?: Fmt }; textFormatRuns?: { startIndex?: number; format?: Fmt }[] };
const colourOf = (f?: Fmt) => f?.foregroundColorStyle?.rgbColor ?? f?.foregroundColor;
export const isRedText = (c?: Rgb) => !!c && (c.red ?? 0) >= 0.45 && (c.red ?? 0) - Math.max(c.green ?? 0, c.blue ?? 0) >= 0.35;

/** Red character ranges of one cell from spreadsheets.get grid data (whole-cell colour plus per-run colours). */
export function redRanges(cell: GridCell | undefined): [number, number][] {
  const text = cell?.formattedValue ?? '';
  if (!text) return [];
  const base = colourOf(cell?.effectiveFormat?.textFormat);
  const runs = cell?.textFormatRuns ?? [];
  if (!runs.length) return isRedText(base) ? [[0, text.length]] : [];
  const out: [number, number][] = [];
  if ((runs[0]?.startIndex ?? 0) > 0 && isRedText(base)) out.push([0, runs[0]?.startIndex ?? 0]);
  runs.forEach((r, i) => {
    const start = r.startIndex ?? 0;
    const end = runs[i + 1]?.startIndex ?? text.length;
    if (isRedText(colourOf(r.format) ?? base)) out.push([start, end]);
  });
  return out;
}

/** Turn a spreadsheets.get grid (Room Management tab) into roster cells with red/black check-in marks. */
export function parseRosterGrid(input: unknown): RosterCell[] {
  const grid = input as { sheets?: { data?: { rowData?: { values?: GridCell[] }[] }[] }[] };
  const rows = grid?.sheets?.[0]?.data?.[0]?.rowData ?? [];
  const values = rows.map((r) => (r.values ?? []).map((c) => c.formattedValue ?? ''));
  return parseRosterValues(values, (row, col) => redRanges(rows[row]?.values?.[col]));
}

/** Apps Script sends only words: keep the last read colour while a cell's note is unchanged. */
export function keepRosterColours(next: RosterCell[], previous: unknown): RosterCell[] {
  if (!Array.isArray(previous)) return next;
  const old = new Map<string, RosterCell>();
  for (const c of previous as RosterCell[]) if (c && Array.isArray(c.red)) old.set(`${c.roomNo}|${c.night}`, c);
  return next.map((c) => { const o = old.get(`${c.roomNo}|${c.night}`); return !c.red && o && o.note === c.note ? { ...c, red: o.red } : c; });
}
