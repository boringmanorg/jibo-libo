/** Owner, 25 Dec 2026: applies to every tour with a car and driver, not to self-drive rentals or bike trips. */
export const DRIVING_HOURS = '8 AM to 8 PM';
export const DRIVING_TERMS = `The car and driver are available from ${DRIVING_HOURS}. Driving earlier or later may cost extra.`;
export const DRIVING_EXCLUSION = 'Driving before 8 AM or after 8 PM, which may cost extra';
/** Guests ride themselves on the motorbike trips. */
export const hasDriver = (title: string) => !/\b(motor)?bike\b/i.test(title);
