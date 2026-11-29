import { describe, expect, it } from 'vitest';
import { bookingSignals } from '@/admin/bookingSignals';
import type { CalendarRow } from '@/admin/inventoryCalendar';

const row = (free: number[], start = 10): CalendarRow => ({
  id: 'r', name: 'Room', short: 'Room', unit: 'bed', total: start, consoleUnitId: 'r', propertyId: 'XTSY-SHL-HOSTEL', source: 'sheet',
  cells: free.map((f, i) => ({ night: `2026-12-0${i + 1}`, start, closed: 0, ota: 0, free: f, sheetMissing: false })),
} as CalendarRow);

describe('bookingSignals', () => {
  it('flags nights with nothing free as sold out', () => {
    expect(bookingSignals([row([5, 0, 5, 5])]).find((s) => s.kind === 'sold_out')?.nights).toEqual(['2026-12-02']);
  });
  it('flags 80% taken but not full as selling fast', () => {
    const s = bookingSignals([row([5, 5, 2, 1, 3])]).find((x) => x.kind === 'selling_fast');
    expect(s?.nights).toEqual(['2026-12-03', '2026-12-04']);
  });
  it('flags under 30% taken only within the next 3 nights', () => {
    const s = bookingSignals([row([9, 5, 8, 10])]).find((x) => x.kind === 'soft_soon');
    expect(s?.nights).toEqual(['2026-12-01', '2026-12-03']);
  });
  it('ignores nights missing from the sheet', () => {
    const r = row([0, 0]); r.cells[0]!.sheetMissing = true;
    expect(bookingSignals([r]).find((s) => s.kind === 'sold_out')?.nights).toEqual(['2026-12-02']);
  });
});
