import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { sheetGuestStays, rosterForDay, noteGuests, type RosterCell } from '@/admin/sheetGuestRoster';
import { guestMovements } from '@/admin/guestMovements';
import { parseRosterValues } from '@/admin/sheetRosterValues';

const cells: RosterCell[] = [
  { roomNo: '2', night: '2026-11-28', note: '' },
  { roomNo: '2', night: '2026-11-29', note: 'Rahul Das 1B XTSY' },
  { roomNo: '2', night: '2026-11-30', note: 'Rahul Das 1B XTSY + Priyanka Sharma 2B MMT' },
  { roomNo: '2', night: '2026-12-01', note: 'Priyanka Sharma 2B MMT' },
  { roomNo: '2', night: '2026-12-02', note: '' },
];
describe('private Sheet room guest roster', () => {
  it('check-out follows the last occupied night across a month boundary', () => {
    expect(sheetGuestStays(cells).find((s) => s.name === 'Rahul Das')).toMatchObject({ checkIn: '2026-11-29', checkOut: '2026-12-01', units: ['Room 2'] });
  });
  it('30 November separates arrivals from stayovers', () => {
    const g = guestMovements(rosterForDay(cells, '2026-11-30'), '2026-11-30');
    expect(g.arrivals.map((s) => s.name)).toEqual(['Priyanka Sharma']);
    expect(g.inHouse.map((s) => s.name)).toEqual(['Rahul Das']);
    expect(g.departures).toHaveLength(0);
  });
  it('1 December shows Rahul checking out and Priyanka staying over', () => {
    const g = guestMovements(rosterForDay(cells, '2026-12-01'), '2026-12-01');
    expect(g.departures.map((s) => s.name)).toEqual(['Rahul Das']);
    expect(g.inHouse.map((s) => s.name)).toEqual(['Priyanka Sharma']);
  });
  it('does not claim arrival or departure at an incomplete snapshot boundary', () => {
    const s = sheetGuestStays(cells.slice(1, 3)).find((r) => r.name === 'Rahul Das');
    expect(s).toMatchObject({ arrivalKnown: false, departureKnown: false });
    expect(guestMovements(s ? [s] : [], '2026-11-29').arrivals).toHaveLength(0);
  });
  it('skips cancellations and does not invent phone numbers or bed assignments', () => {
    expect(noteGuests('Rahul 1B XTSY (cancelled) + Priyanka 2B MMT')).toHaveLength(1);
    expect(sheetGuestStays(cells).every((s) => s.phone === '' && s.units.every((u) => /^Room \d+$/.test(u)))).toBe(true);
  });
  it('keeps different rooms separate even for identical names', () => {
    expect(sheetGuestStays([...cells, ...cells.map((c) => ({ ...c, roomNo: '3' }))])).toHaveLength(4);
  });
  it('imports note cells separately from free counts, including empty boundary dates', () => {
    const gs = readFileSync('scripts/google-sheet/availability-sync.gs', 'utf8');
    const parse = new Function(`${gs}; return parseGuestRoster;`)() as (v: string[][]) => RosterCell[];
    expect(parse([['November 2026'], ['XTSY Travellers Hostel', 'Room Number', '', 'Current AVL', '11/30'], ['6 bed standard', '2', '', '7', 'Rahul 1B XTSY']])).toEqual([{ roomNo: '2', night: '2026-11-30', note: 'Rahul 1B XTSY' }]);
  });
  it('manual read excludes unknown rooms and incomplete years', () => {
    const rows = [['November 2026'], ['XTSY Travellers Hostel', 'Room Number', '', 'Current AVL', '11/30'], ['6 bed standard', '2', '', '7', 'Rahul 1B XTSY'], ['Unknown', '99', '', '9', 'Do not import'], ['July 26'], ['XTSY Travellers Hostel', 'Room Number', '', 'Current AVL', '07/30'], ['Dorm', '2', '', '7', 'Old note']];
    expect(parseRosterValues(rows)).toEqual([{ roomNo: '2', night: '2026-11-30', note: 'Rahul 1B XTSY' }]);
  });
});
import { noteGuests as leadNoteGuests } from '@/admin/sheetGuestRoster';
import { test as leadTest, expect as leadExpect } from 'vitest';
leadTest('count written before the name ("1B Rama Krishna", "4B Chirag Oberoi")', () => {
  leadExpect(leadNoteGuests('1B Rama Krishna')[0]).toMatchObject({ name: 'Rama Krishna', guests: 1 });
  leadExpect(leadNoteGuests('4B Chirag Oberoi')[0]).toMatchObject({ name: 'Chirag Oberoi', guests: 4 });
});

import { redRanges, keepRosterColours } from '@/admin/sheetRosterValues';
describe('red = in-house, black = awaiting check-in', () => {
  it('reads per-guest colour in a split cell', () => {
    const note = 'Fardeen Khan 1B + 1B Revanth';
    const red = redRanges({ formattedValue: note, effectiveFormat: { textFormat: { foregroundColor: {} } }, textFormatRuns: [{ startIndex: 0, format: { foregroundColorStyle: { rgbColor: { red: 1 } } } }, { startIndex: 15, format: { foregroundColorStyle: { rgbColor: {} } } }] });
    expect(noteGuests(note, red).map((g) => [g.name, g.inHouse])).toEqual([['Fardeen Khan', true], ['Revanth', false]]);
  });
  it('whole red cell marks the stay in-house; no colour read means no tag', () => {
    const red = redRanges({ formattedValue: 'NIFT 2B', effectiveFormat: { textFormat: { foregroundColorStyle: { rgbColor: { red: 0.8, green: 0.1, blue: 0.1 } } } } });
    expect(sheetGuestStays([{ roomNo: '2', night: '2026-11-30', note: 'NIFT 2B', red }])[0]?.checkInMark).toBe('in_house');
    expect(sheetGuestStays([{ roomNo: '2', night: '2026-11-30', note: 'NIFT 2B', red: [] }])[0]?.checkInMark).toBe('awaiting');
    expect(sheetGuestStays([{ roomNo: '2', night: '2026-11-30', note: 'NIFT 2B' }])[0]?.checkInMark).toBeUndefined();
  });
  it('a word-only Sheet update keeps colours for unchanged notes only', () => {
    const prev = [{ roomNo: '2', night: '2026-11-30', note: 'NIFT 2B', red: [[0, 7]] as [number, number][] }];
    expect(keepRosterColours([{ roomNo: '2', night: '2026-11-30', note: 'NIFT 2B' }], prev)[0]?.red).toEqual([[0, 7]]);
    expect(keepRosterColours([{ roomNo: '2', night: '2026-11-30', note: 'NIFT 3B' }], prev)[0]?.red).toBeUndefined();
  });
});
