import { describe, expect, it } from 'vitest';
import { availabilityFrozen, assertAvailabilityWritable } from '@/booking/availabilityLock.server';

function client(frozen: boolean | null, error: unknown = null) {
  return { from: () => ({ select: () => ({ eq: () => ({ maybeSingle: async () => ({
    data: frozen === null ? null : { availability_frozen: frozen }, error,
  }) }) }) }) };
}

describe('owner-requested saved availability freeze', () => {
  it('refuses inventory writes while saved availability is frozen', async () => {
    expect(await availabilityFrozen(client(true))).toBe(true);
    await expect(assertAvailabilityWritable(client(true))).rejects.toThrow('Saved availability is frozen');
  });
  it('allows writes only when the durable flag is explicitly off', async () => {
    expect(await availabilityFrozen(client(false))).toBe(false);
    await expect(assertAvailabilityWritable(client(false))).resolves.toBeUndefined();
  });
  it('refuses writes if the lock cannot be read', async () => {
    await expect(assertAvailabilityWritable(client(null))).rejects.toThrow('No changes were made');
    await expect(assertAvailabilityWritable(client(false, new Error('offline')))).rejects.toThrow('No changes were made');
  });
});