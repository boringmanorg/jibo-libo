/** Published hostel terms shared by guest information pages. Owner-approved 19 Nov 2026. */
export const HOSTEL_POLICIES = {
  checkIn: '12 PM',
  checkOut: '11 AM',
  quietHours: '10 PM – 7 AM',
  /** Guests must be 18 or older (owner, 3 Dec 2026; matches the ZimmerStack house policy sent to every OTA). */
  adultsOnly: true,
  /** A date change must be requested at least this many days before check-in. */
  modificationCutoffDays: 14,
  modificationsAllowed: 1,
  /** Pay at the hotel; the property may take this much as a non-refundable advance (owner, 3 Dec 2026). */
  advanceRange: '25–35%',
  /** Used only by the retired website booking engine and the console, both being removed. */
  advancePercent: 25,
  balancePercent: 75,
} as const;

/** One wording for the booking policy everywhere a guest reads it. */
export const BOOKING_POLICY_TEXT = {
  cancellation: 'No refund on cancellation, for any reason. No-shows count as cancellations.',
  dateChange: `One date change per booking, requested at least ${HOSTEL_POLICIES.modificationCutoffDays} days before check-in, subject to availability and any rate difference. No changes within ${HOSTEL_POLICIES.modificationCutoffDays} days of check-in.`,
  payment: `Pay at the hotel. The property may take a ${HOSTEL_POLICIES.advanceRange} non-refundable advance payment to confirm your booking.`,
  /** For tables and short lists. */
  short: `Non-refundable; one date change up to ${HOSTEL_POLICIES.modificationCutoffDays} days before check-in`,
} as const;

/** The full answer to "can I cancel or change my booking?". */
export const BOOKING_POLICY_ANSWER = `${BOOKING_POLICY_TEXT.cancellation} ${BOOKING_POLICY_TEXT.dateChange} ${BOOKING_POLICY_TEXT.payment}`;
