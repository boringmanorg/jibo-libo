import { describe, expect, it } from 'vitest';
import { nightDemand, smartRate } from '@/booking/smartPricing';
import { seasonalDemand, weekOfYear } from '@/booking/demandIntent';
import { staticSearch } from '@/booking/staticSearch';

const rule = { roomTypeId: 'x', enabled: true, minRupees: 350, maxRupees: 600 };
const today = '2026-12-01', far = '2026-12-20';

describe('smart pricing', () => {
  it('keeps the base price when switched off', () => { expect(smartRate(40000, { ...rule, enabled: false }, 0, 8, far, today)).toBe(40000); });
  it('keeps the base price with no rule', () => { expect(smartRate(40000, undefined, 0, 8, far, today)).toBe(40000); });
  it('raises 25% when 90% or more is taken', () => { expect(smartRate(40000, rule, 0, 10, far, today)).toBe(50000); });
  it('raises 15% at 75% taken', () => { expect(smartRate(40000, rule, 2, 8, far, today)).toBe(46000); });
  it('drops 10% for an empty night two days out', () => { expect(smartRate(40000, rule, 8, 8, '2026-12-03', today)).toBe(36000); });
  it('never goes above the owner maximum', () => { expect(smartRate(60000, rule, 0, 8, far, today)).toBe(60000); });
  it('adds search demand on top, still inside the owner limits', () => { expect(smartRate(40000, { ...rule, demandMultiplier: 1.1 }, 8, 8, far, today)).toBe(44000); expect(smartRate(50000, { ...rule, demandMultiplier: 1.1 }, 0, 10, far, today)).toBe(60000); });
  it('never goes below the owner minimum', () => { expect(smartRate(38000, rule, 8, 8, today, today)).toBe(35000); });
  it('uses the owner-selected boundaries rather than a fixed +5% price', () => {
    const custom = { ...rule, minRupees: 430, maxRupees: 470, demandMultiplier: 1.1 };
    expect(smartRate(40000, custom, 0, 8, far, today)).toBe(47000);
    expect(smartRate(40000, custom, 8, 8, today, today)).toBe(43000);
  });
  it('applies a +5% Google demand reading to the guest room list', () => {
    const result = staticSearch('2026-12-20', '2026-12-21', {}, [], {}, new Date('2026-12-01T06:00:00Z'), [
      { roomTypeId: 'bed-in-8-bed-mixed-dormitory', enabled: true, minRupees: 400, maxRupees: 500, demandMultiplier: 1.05 },
    ]);
    expect(result.rooms.find((r) => r.id === 'bed-in-8-bed-mixed-dormitory')?.fromRate).toBe(42000);
  });
});

describe('seasonal search forecast', () => {
  it('prices a night by the same week last year, ignoring clicks', () => {
    const rows = [] as { query: string; date: string; impressions: number; clicks: number }[];
    for (let i = 0; i < 364; i++) {
      const date = new Date(Date.UTC(2025, 11, 2) + i * 86_400_000).toISOString().slice(0, 10);
      const busy = weekOfYear(date) >= 50 || weekOfYear(date) <= 1; // Christmas–New Year
      rows.push({ query: 'hostel in shillong', date, impressions: busy ? 40 : 10, clicks: 0 });
    }
    const season = seasonalDemand(rows, 'XTSY-SHL-HOSTEL', '2026-11-30');
    const r = { ...rule, seasonWeeks: season.weeks };
    expect(nightDemand(r, '2026-12-28', today).season).toBeGreaterThan(1);
    expect(smartRate(40000, r, 8, 8, '2026-12-28', today)).toBeGreaterThan(40000);
    expect(smartRate(40000, r, 8, 8, '2027-03-10', today)).toBeLessThanOrEqual(40000);
  });
  it('stays neutral with too little search history', () => {
    expect(seasonalDemand([{ query: 'shillong hostel', date: '2026-11-01', impressions: 50, clicks: 50 }], 'XTSY-SHL-HOSTEL', '2026-11-30').weeks).toEqual({});
  });
  it('applies current momentum only to nights within three weeks', () => {
    const r = { ...rule, demandMultiplier: 1.1 };
    expect(nightDemand(r, '2026-12-10', today).momentum).toBe(1.1);
    expect(nightDemand(r, '2027-01-30', today).momentum).toBe(1);
  });
});
