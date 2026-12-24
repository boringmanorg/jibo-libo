/**
 * XTSY's 2nd anniversary and Christmas greeting (owner, 24 Dec 2026). It takes itself down: Christmas
 * wording until the end of 26 December, a thank-you until the end of 31 December, then nothing.
 * All times are India time.
 */
const CHRISTMAS_ENDS = Date.parse('2026-12-27T00:00:00+05:30');
const CELEBRATION_ENDS = Date.parse('2027-01-01T00:00:00+05:30');

export type Greeting = { strip: string; eyebrow: string; title: string; text: string };

export function currentGreeting(now: number = Date.now()): Greeting | null {
  if (now >= CELEBRATION_ENDS) return null;
  if (now >= CHRISTMAS_ENDS) {
    return {
      strip: 'XTSY turns 2! Thank you for travelling with us',
      eyebrow: 'Our 2nd anniversary',
      title: 'XTSY turns 2',
      text: 'Two years of travellers, bonfires and shared tables in New Shillong. Thank you to every guest who stayed, ate and travelled with us.',
    };
  }
  return {
    strip: 'XTSY turns 2! Merry Christmas from all of us',
    eyebrow: 'Our 2nd anniversary',
    title: 'XTSY turns 2. Merry Christmas!',
    text: 'Two years of travellers, bonfires and shared tables in New Shillong. Thank you to every guest who stayed, ate and travelled with us. We wish you and your family a very merry Christmas.',
  };
}
