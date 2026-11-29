import { describe, expect, it } from 'vitest';
import { dobProblem, phoneKey } from '@/checkin/guestDob';

const today = new Date('2026-11-29T12:00:00Z');
describe('date of birth', () => {
  it('accepts a real past date', () => expect(dobProblem('1995-04-12', today)).toBeNull());
  it('rejects today and the future', () => { expect(dobProblem('2026-11-29', today)).not.toBeNull(); expect(dobProblem('2027-01-01', today)).not.toBeNull(); });
  it('rejects impossible dates', () => expect(dobProblem('1995-02-30', today)).not.toBeNull());
  it('rejects ages over 110', () => expect(dobProblem('1900-01-01', today)).not.toBeNull());
});
describe('phone matching', () => {
  it('ignores country code and spacing', () => expect(phoneKey('+91 88373 17070')).toBe(phoneKey('8837317070')));
});
