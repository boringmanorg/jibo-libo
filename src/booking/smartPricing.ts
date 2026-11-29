/**
 * Automatic nightly pricing within owner-set limits. Browser-safe and pure (smartPricing.test.ts).
 * Off for every room type until the super admin switches it on in the console. When on, the price
 * for a night follows how full that room type is, and never leaves the owner's lowest/highest.
 *
 *   ≥ 90% taken → base +25%      ≥ 75% → +15%      ≥ 50% → +5%
 *   under 30% taken and 2 days or less away → base −10%
 *   otherwise → base
 * Then × search demand (src/booking/demandIntent.ts): the seasonal forecast for that night's week
 * of the year from a year of Google search appearances, × current search momentum for nights within
 * 21 days. Refreshed only when the super admin presses "Refresh search demand". Always clamped.
 */
import type { IsoDate } from './dates';
import { daysBetween } from './dates';
import { weekOfYear } from './demandIntent';

export interface SmartRule { roomTypeId: string; enabled: boolean; minRupees: number; maxRupees: number; demandMultiplier?: number;
  /** Manual nightly prices in rupees by night, set from Inventory. Used only while smart pricing is off for the room type. */
  overrides?: Record<string, number>;
  /** Seasonal search forecast: price factor per week of the year (from Google search appearances). */
  seasonWeeks?: Record<string, number> }

/** Nights this close use the current search momentum on top of the seasonal forecast. */
export const MOMENTUM_DAYS = 21;

/** Search-demand factor for one night: seasonal forecast × current momentum when close. */
export function nightDemand(rule: SmartRule | undefined, night: IsoDate, today: IsoDate): { season: number; momentum: number; factor: number } {
  const s = Number(rule?.seasonWeeks?.[weekOfYear(night)]);
  const season = s >= 0.9 && s <= 1.15 ? s : 1;
  const m = rule?.demandMultiplier;
  const momentum = m && m >= 0.9 && m <= 1.15 && daysBetween(today, night) <= MOMENTUM_DAYS ? m : 1;
  const factor = Math.min(1.2, Math.max(0.88, Math.round(season * momentum * 1000) / 1000));
  return { season, momentum, factor };
}

/** True when a rule carries something that changes a price: smart pricing on, or a manual night price. */
export const rulePrices = (r: SmartRule) => r.enabled || !!(r.overrides && Object.keys(r.overrides).length);

export function smartMultiplier(occupancy: number, daysOut: number): number {
  if (occupancy >= 0.9) return 1.25;
  if (occupancy >= 0.75) return 1.15;
  if (occupancy >= 0.5) return 1.05;
  if (occupancy < 0.3 && daysOut <= 2) return 0.9;
  return 1;
}

/** Nightly rate in paise. Base rate when there is no rule or it is off. */
export function smartRate(basePaise: number, rule: SmartRule | undefined, free: number, units: number, night: IsoDate, today: IsoDate): number {
  if (rule && !rule.enabled) { const o = rule.overrides?.[night]; return o && o > 0 ? Math.round(o) * 100 : basePaise; }
  if (!rule?.enabled || units <= 0) return basePaise;
  const occupancy = Math.min(1, Math.max(0, (units - Math.max(0, free)) / units));
  const demand = nightDemand(rule, night, today).factor;
  const rupees = Math.round((basePaise / 100) * smartMultiplier(occupancy, daysBetween(today, night)) * demand);
  return Math.min(rule.maxRupees, Math.max(rule.minRupees, rupees)) * 100;
}

export function ruleFromRow(row: Record<string, unknown>): SmartRule | null {
  if (typeof row.room_type_id !== 'string') return null;
  const min = Number(row.min_rupees), max = Number(row.max_rupees);
  if (!(min > 0) || !(max >= min)) return null;
  return { roomTypeId: row.room_type_id, enabled: row.enabled === true, minRupees: min, maxRupees: max };
}
