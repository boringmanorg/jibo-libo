/** Published hostel terms shared by guest information pages. Owner-approved 19 Nov 2026. */
export const HOSTEL_POLICIES = {
  checkIn: '12 PM',
  checkOut: '11 AM',
  quietHours: '10 PM – 7 AM',
  /** Owner, 28 Dec 2026: the gate and reception close at 11:30 PM and open at 9 AM. */
  gateOpens: '9 AM',
  gateCloses: '11:30 PM',
  /**
   * Owner, 21 Dec 2026 (replacing "adults only, every guest 18+" of 3 Dec): the main guest must be 18 or
   * older; children may stay in private rooms only, never in dorms, with no extra charge under 5.
   */
  mainGuestMinAge: 18,
  childrenFreeUnder: 5,
  /** A date change must be requested at least this many days before check-in. */
  modificationCutoffDays: 14,
  modificationsAllowed: 1,
  /**
   * Pay at the hotel (owner, 3 Dec 2026, replacing the earlier advance range): the booking amount is
   * non-refundable; up to this total the property may collect the full amount, above it an advance.
   */
  fullPaymentUpTo: 2000,
  /** Non-refundable advance the property may collect on bookings above fullPaymentUpTo. */
  advanceAbove: '30%',
  /** Used only by the retired website booking engine and the console, both being removed. */
  advancePercent: 25,
  balancePercent: 75,
} as const;

/** Arrival, gate and extension rules (owner, 28 Dec 2026), worded once for every page. */
export const STAY_TIMES_TEXT = {
  gate: `The gate and reception close at ${HOSTEL_POLICIES.gateCloses} and open at ${HOSTEL_POLICIES.gateOpens}.`,
  arrival: `Please arrive before ${HOSTEL_POLICIES.gateCloses}. There is no check-in overnight; the gate opens again at ${HOSTEL_POLICIES.gateOpens}.`,
  extension: 'There is no late check-out and no hourly extension. To stay on, book another full night at the nightly rate, if your room or bed is free.',
  /** Owner, 29 Dec 2026: guests can open the gate from inside. */
  leaving: `Leaving before ${HOSTEL_POLICIES.gateOpens}? You can open the gate from inside. Please tell reception beforehand.`,
  /** Owner, 29 Dec 2026. */
  security: `In-house security is on site at night, and the gate is locked at ${HOSTEL_POLICIES.gateCloses}.`,
  nightly: 'Bookings are per night. There are no hourly bookings.',
} as const;

/** House rules on age, children and smoking (owner, 21 Dec 2026), worded once for every page. */
export const HOUSE_RULES_TEXT = {
  age: `The main guest must be ${HOSTEL_POLICIES.mainGuestMinAge} or older.`,
  children: `Children are welcome in private rooms only, not in dorms. No extra charge for children under ${HOSTEL_POLICIES.childrenFreeUnder}.`,
  dorms: `Dorms are for guests aged ${HOSTEL_POLICIES.mainGuestMinAge} and over.`,
  smoking: 'Smoking is allowed in private rooms. No smoking in the dorms.',
  // Owner, 25 Dec 2026.
  alcohol: 'In-house guests may bring their own alcohol and drink it in private rooms. It is not allowed in the dorms. TAB Bistro does not serve alcohol.',
  visitors: 'Outside visitors are allowed.',
  localGuests: 'Local residents can stay for work or medical reasons, with an original government photo ID.',
} as const;

/** What the Shillong hostel has (owner, 25 Dec 2026), worded once for every page. */
export const FACILITIES_TEXT = {
  parking: 'Yes, parking is available and free.',
  power: 'Power backup covers the restaurant area only, not the rooms or dorms.',
  tv: 'There is a TV in the restaurant and in Experience by XTSY. The other rooms and the dorms do not have one.',
  balcony: 'The dorms and Experience by XTSY have a balcony. The King Room and the Triple Room with Mountain View do not.',
  extraBed: 'No, extra beds are not available. The King Room is for up to 2 guests and the Triple Room for up to 3.',
  nearby: 'ATMs, medical shops and hospitals are about 5 minutes away by car, or 15 minutes on foot.',
} as const;

/** "₹2,000" */
export const FULL_PAYMENT_LIMIT = `₹${HOSTEL_POLICIES.fullPaymentUpTo.toLocaleString('en-IN')}`;

/** The three points shown before a guest leaves for the ZimmerStack booking page (owner, 3 Dec 2026). */
export const PAY_AT_HOTEL_POINTS = [
  'The booking amount is non-refundable.',
  `For bookings of ${FULL_PAYMENT_LIMIT} or less in total, the hotel or hostel may collect the full amount.`,
  `For bookings above ${FULL_PAYMENT_LIMIT}, the hotel or hostel may collect a ${HOSTEL_POLICIES.advanceAbove} non-refundable advance to confirm the booking.`,
] as const;

/** One wording for the booking policy everywhere a guest reads it. */
export const BOOKING_POLICY_TEXT = {
  cancellation: 'No refund on cancellation, for any reason. No-shows count as cancellations.',
  dateChange: `One date change per booking, requested at least ${HOSTEL_POLICIES.modificationCutoffDays} days before check-in, subject to availability and any rate difference. No changes within ${HOSTEL_POLICIES.modificationCutoffDays} days of check-in.`,
  payment: `Pay at the hotel. The booking amount is non-refundable. For bookings of ${FULL_PAYMENT_LIMIT} or less in total, the property may collect the full amount; above ${FULL_PAYMENT_LIMIT}, it may collect a ${HOSTEL_POLICIES.advanceAbove} non-refundable advance to confirm the booking.`,
  /** For tables and short lists. */
  short: `Non-refundable; one date change up to ${HOSTEL_POLICIES.modificationCutoffDays} days before check-in`,
} as const;

/** The full answer to "can I cancel or change my booking?". */
export const BOOKING_POLICY_ANSWER = `${BOOKING_POLICY_TEXT.cancellation} ${BOOKING_POLICY_TEXT.dateChange} ${BOOKING_POLICY_TEXT.payment}`;

/** Where guests can stay with XTSY (owner, 1 Jan 2027): the hostel is a direct franchise; Sohra and Shnonpedeng are trusted accommodation partners of Voyage by XTSY. */
export const XTSY_STAYS_TEXT = {
  list: 'You can stay with XTSY in three places in Meghalaya: XTSY Travellers Hostel (with Experience by XTSY) in New Shillong Township, a direct XTSY franchise, and two trusted accommodation partners of Voyage by XTSY: House of XTSY, Sohra in Cherrapunji and Shnonpedeng Riverside Camping by the Umngot.',
  elsewhere: 'Everywhere else, the XTSY desk helps you find hotels through its accommodation network across Northeast India, and multi-day XTSY tours include hotels.',
  booking: 'The hostel has online booking; for Sohra and the camp, message the XTSY desk on WhatsApp.',
} as const;
export const XTSY_STAYS_ANSWER = `${XTSY_STAYS_TEXT.list} ${XTSY_STAYS_TEXT.elsewhere}`;

/** How a hostel bed or room is booked today: on the ZimmerStack booking page, opened from every "Book now". */
export const HOW_TO_BOOK_TEXT = 'Tap Book now on xtsy.one to see live availability and the full price for your dates, and book there. For questions, groups or long stays, message the XTSY desk on WhatsApp at +91 88373 17070. A WhatsApp chat alone is not a confirmed booking.';
