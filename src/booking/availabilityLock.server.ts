/** Durable owner-controlled freeze; failed reads never permit inventory writes. */
export const FROZEN_AVAILABILITY_MESSAGE = 'Saved availability is frozen until the new booking system is ready.';

type LockClient = {
  from: (table: string) => {
    select: (columns: string) => {
      eq: (column: string, value: number) => {
        maybeSingle: () => PromiseLike<{ data: { availability_frozen: boolean } | null; error: unknown }>;
      };
    };
  };
};

export async function availabilityFrozen(db: LockClient): Promise<boolean> {
  const result = await db.from('be_settings').select('availability_frozen').eq('id', 1).maybeSingle();
  if (result.error || !result.data) throw new Error('Could not verify the availability lock. No changes were made.');
  return result.data.availability_frozen;
}

export async function assertAvailabilityWritable(db: LockClient): Promise<void> {
  if (await availabilityFrozen(db)) throw new Error(FROZEN_AVAILABILITY_MESSAGE);
}