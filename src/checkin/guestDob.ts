/** Browser-safe date-of-birth and phone rules shared by the booking, enquiry and check-in forms and their servers. */
import { z } from 'zod';

const ISO = /^\d{4}-\d{2}-\d{2}$/;

/** Returns a guest-facing problem, or null when the date of birth is a real past date for someone aged 1–110. */
export function dobProblem(value: string, today = new Date()): string | null {
  if (!ISO.test(value)) return 'Enter your date of birth.';
  const d = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== value) return 'Enter a valid date of birth.';
  const t = today.toISOString().slice(0, 10);
  if (value >= t) return 'Date of birth must be in the past.';
  const years = Number(t.slice(0, 4)) - Number(value.slice(0, 4)) - (t.slice(5) < value.slice(5) ? 1 : 0);
  if (years < 1 || years > 110) return 'Check the year of your date of birth.';
  return null;
}

export const dobSchema = z.string().trim().refine((v) => dobProblem(v) === null, { message: 'Enter a valid date of birth.' });

/** Last ten digits of a phone number, so +91 and spacing differences still match. */
export const phoneKey = (phone: string) => phone.replace(/\D/g, '').slice(-10);
