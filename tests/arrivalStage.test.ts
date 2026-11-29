import { describe, expect, it } from 'vitest';
import { arrivalStage } from '@/admin/arrivalStage';

const base = { status: 'confirmed', checkIn: '2026-12-01', checkOut: '2026-12-03', paid: 0, rooms: [] as string[], allocationStatus: 'awaiting allocation', checkInReceived: false };
describe('arrival stage', () => {
  it('unpaid confirmed stay awaits the advance', () => expect(arrivalStage(base, '2026-11-29').id).toBe('awaiting_advance'));
  it('paid stay waits for self check-in', () => expect(arrivalStage({ ...base, paid: 500 }, '2026-11-29').id).toBe('awaiting_check_in'));
  it('received documents ask for a room', () => expect(arrivalStage({ ...base, paid: 500, checkInReceived: true }, '2026-12-01').id).toBe('allocate_room'));
  it('checked-in guest is in house, departing on check-out day', () => {
    expect(arrivalStage({ ...base, allocationStatus: 'checked_in', rooms: ['3-2'] }, '2026-12-02').id).toBe('in_house');
    expect(arrivalStage({ ...base, allocationStatus: 'checked_in', rooms: ['3-2'] }, '2026-12-03').id).toBe('departing');
  });
  it('cancelled wins over everything', () => expect(arrivalStage({ ...base, status: 'cancelled', paid: 500 }, '2026-11-29').id).toBe('cancelled'));
});
