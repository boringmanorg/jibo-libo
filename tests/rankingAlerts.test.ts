import { describe, expect, it } from 'vitest';
import { hasSustainedMondayDecline, type RankSnapshot } from '../supabase/functions/weekly-rank-tracker/rankingAlerts';

const current: RankSnapshot = { captured_at: '2026-11-30T06:00:00Z', position: 14 };
const history: RankSnapshot[] = [
  { captured_at: '2026-11-23T06:00:00Z', position: 11 },
  { captured_at: '2026-11-16T06:00:00Z', position: 8 },
  { captured_at: '2026-11-09T06:00:00Z', position: 6 },
];

describe('existing ranking alert sustained decline policy', () => {
  it('flags a keyword falling in 3 consecutive Monday checks', () => {
    expect(hasSustainedMondayDecline(current, history)).toBe(true);
  });
  it('does not flag only 2 consecutive Monday declines', () => {
    expect(hasSustainedMondayDecline(current, history.slice(0, 2))).toBe(false);
  });
  it('breaks the streak on an improvement or unchanged ranking', () => {
    for (const position of [8, 7]) {
      expect(hasSustainedMondayDecline(current, history.map(row => row.captured_at.startsWith('2026-11-23') ? { ...row, position } : row))).toBe(false);
    }
  });
  it('breaks the streak on a missed Monday or unknown rank', () => {
    expect(hasSustainedMondayDecline(current, history.filter(row => !row.captured_at.startsWith('2026-11-16')))).toBe(false);
    expect(hasSustainedMondayDecline(current, history.map(row => ({ ...row, position: null })))).toBe(false);
    expect(hasSustainedMondayDecline({ ...current, position: null }, history)).toBe(false);
  });
  it('ignores non-Monday runs and never counts multiple runs on one Monday as multiple weeks', () => {
    expect(hasSustainedMondayDecline({ ...current, captured_at: '2026-12-01T06:00:00Z' }, history)).toBe(false);
    expect(hasSustainedMondayDecline(current, [
      ...history,
      { captured_at: '2026-11-24T06:00:00Z', position: 1 },
      { captured_at: '2026-11-30T05:00:00Z', position: 1 },
    ])).toBe(true);
    expect(hasSustainedMondayDecline(current, [
      ...history,
      { captured_at: '2026-11-23T07:00:00Z', position: 7 },
    ])).toBe(false);
  });
});