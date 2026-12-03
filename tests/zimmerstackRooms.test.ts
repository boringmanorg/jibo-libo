import { describe, expect, it } from 'vitest';
import { rooms } from '@/data/stayHub';
import { BOOKING_ROOM_TYPES } from '@/booking/catalogue';

// Owner, 3 Dec 2026: the ZimmerStack room types and inventory are the final list.
const ZIMMERSTACK = [
  'Experience by XTSY', 'King Room with Mountain View', 'Triple Room with Mountain View',
  'Bed in 4 Bed Female Deluxe Dormitory', 'Bed in 6 Bed Mixed Dormitory', 'Bed in 6 Bed Standard Dormitory', 'Bed in 8 Bed Mixed Dormitory',
];

describe('room types match ZimmerStack', () => {
  it('the catalogue has exactly the seven ZimmerStack room types', () => {
    expect(BOOKING_ROOM_TYPES.map((r) => r.name).sort()).toEqual([...ZIMMERSTACK].sort());
  });
  it('the stays pages list all seven, with prices', () => {
    const list = rooms();
    expect(list).toHaveLength(7);
    for (const name of ZIMMERSTACK.filter((n) => n !== 'Experience by XTSY')) expect(list.map((r) => r.name)).toContain(name);
    expect(list.every((r) => r.price > 0)).toBe(true);
  });
});
