/** Console settings for the booking engine: what the admin edits, and what is refused or flagged. */
import { z } from 'zod';
import { DEFAULT_FEE_TABLE, PAYMENT_METHODS, validateFeeTable, type FeeTable, type PaymentMethod } from './payments/fees';

const feeRule = z.object({ bps: z.number() });

export const settingsInput = z.object({
  activeGateway: z.enum(['zoho', 'razorpay']),
  holdMinutes: z.number().int().min(5).max(15),
  feeTable: z.object(Object.fromEntries(PAYMENT_METHODS.map((m) => [m.id, feeRule])) as Record<PaymentMethod, typeof feeRule>),
});
export type SettingsInput = z.infer<typeof settingsInput>;

export interface BookingSettings extends SettingsInput { engineSwitchedOn: boolean; policyVersion: string }

/** Settings from the saved row, with defaults for anything not saved yet. */
export function settingsFromRow(row: Record<string, any> | null): BookingSettings {
  return {
    engineSwitchedOn: Boolean(row?.engine_switched_on),
    activeGateway: row?.active_gateway === 'razorpay' ? 'razorpay' : 'zoho',
    holdMinutes: Number(row?.hold_minutes ?? 15),
    feeTable: { ...DEFAULT_FEE_TABLE, ...((row?.fee_table ?? {}) as Partial<FeeTable>) },
    policyVersion: String(row?.policy_version ?? '2026-11-19'),
  };
}

/** Problems block saving; warnings are shown but allowed. */
export function reviewSettings(input: SettingsInput): { problems: string[]; warnings: string[] } {
  const problems: string[] = [];
  const parsed = settingsInput.safeParse(input);
  if (!parsed.success) problems.push(...parsed.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`));
  problems.push(...validateFeeTable(input.feeTable as FeeTable));
  if (input.activeGateway === 'razorpay') problems.push('Razorpay is not connected yet; keep Zoho Payments active.');
  return { problems, warnings: [] };
}
