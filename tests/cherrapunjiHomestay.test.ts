import { describe, expect, it } from 'vitest';
import { CHERRAPUNJI_HOMESTAY as stay } from '../src/data/cherrapunjiHomestay';

describe('owner-approved Cherrapunji booking terms', () => {
  it('offers stay only for two guests at ₹2,600 per night', () => {
    expect(stay.guests).toBe(2);
    expect(stay.plans.find((p) => p.name === 'Stay only')?.price).toBe(2600);
  });
  it('offers breakfast for two guests at ₹2,900 per night', () => {
    expect(stay.plans.find((p) => p.name === 'With breakfast')?.price).toBe(2900);
  });
  it('requires 50% advance payment', () => {
    expect(stay.advancePercent).toBe(50);
  });
});
