/**
 * TAB Bistro by XTSY — opening hours (single source of truth), as printed on the menu that
 * starts on 1 January 2027.
 *
 * The kitchen runs two service windows every day:
 *   - Breakfast: 8:45 – 11:30 AM (last order 11:15 AM)
 *   - Evening and dinner: 4:30 – 11 PM (last order 10:30 PM)
 * Lunch is by pre-order only. On the menu, "all day" means both windows.
 * Reuse these constants everywhere hours are shown so the copy never drifts.
 */

export const BISTRO_BREAKFAST = { opens: '08:45', closes: '11:30', label: '8:45 – 11:30 AM' } as const;
export const BISTRO_EVENING = { opens: '16:30', closes: '23:00', label: '4:30 – 11 PM' } as const;

/** Last orders: 15 minutes before breakfast ends, 30 minutes before the evening ends. */
export const BISTRO_BREAKFAST_LAST_ORDER = { time: '11:15', label: '11:15 AM' } as const;
export const BISTRO_LAST_ORDER = { time: '22:30', label: '10:30 PM' } as const;

export const BISTRO_LUNCH_DETAILS = 'Closed for lunch service; lunch preorders are accepted subject to confirmation.';

/** Short display string for chips, cards and footers. */
export const BISTRO_HOURS_SHORT = `Breakfast ${BISTRO_BREAKFAST.label} · Dinner ${BISTRO_EVENING.label}`;

/** Sentence form for descriptions and FAQs. */
export const BISTRO_HOURS_SENTENCE =
  `Open daily for breakfast ${BISTRO_BREAKFAST.label} (last order ${BISTRO_BREAKFAST_LAST_ORDER.label}) and dinner ${BISTRO_EVENING.label} ` +
  `(last order ${BISTRO_LAST_ORDER.label}). ${BISTRO_LUNCH_DETAILS}`;

/** Compact form for meta descriptions. */
export const BISTRO_HOURS_META = 'Breakfast 8:45–11:30 AM & dinner 4:30–11 PM daily (last order 10:30 PM); lunch by preorder.';

/**
 * Bookable table slots (24h values), 30-minute steps.
 * Last breakfast seating 11:15 AM and last dinner seating 10:30 PM: the kitchen's last orders.
 */
export const BISTRO_SLOT_RANGES: { from: number; to: number }[] = [
  { from: 8 * 60 + 45, to: 11 * 60 + 15 },
  { from: 16 * 60 + 30, to: 22 * 60 + 30 },
];

export type BistroRequestKind = 'table' | 'lunch-preorder';

/** Lunch times are guest requests, not an additional restaurant service window. */
export function isValidBistroRequestTime(kind: BistroRequestKind, time: string, offeredTableTimes: string[]): boolean {
  return kind === 'lunch-preorder'
    ? /^([01]\d|2[0-3]):[0-5]\d$/.test(time)
    : offeredTableTimes.includes(time);
}
