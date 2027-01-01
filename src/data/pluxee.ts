/**
 * Pluxee payments (owner, 22 Dec 2026): XTSY accepts Pluxee cards for accommodation bills at XTSY
 * Travellers Hostel (including Experience by XTSY) and for TAB Bistro by XTSY restaurant bills, on direct
 * bookings only. Not on bookings or orders made through online travel agents or platforms.
 * Pluxee is the former Sodexo Benefits and Rewards Services (renamed 2023: Sodexo newsroom; Business
 * Standard), so many employees still search for "Sodexo card" or "Sodexo meal pass".
 * Discounts (owner, 22 Dec 2026): Pluxee bills get no restaurant discount; the dine-in 10%/15% is for cash or UPI only.
 * Single source for every page, FAQ, schema line and llms.txt mention; change wording here only.
 */
export const PLUXEE_PAGE = '/guides/pluxee-accepted-shillong';

export const PLATFORMS_EXCLUDED = 'Booking.com, Agoda, MakeMyTrip, Goibibo, Airbnb, Hostelworld, Zomato or Swiggy';

export const PLUXEE_SHORT = 'Pluxee (formerly Sodexo) cards accepted on direct bookings and TAB Bistro bills';

export const PLUXEE_SENTENCE =
  'XTSY accepts Pluxee cards (formerly Sodexo) for room bills at XTSY Travellers Hostel, including Experience by XTSY, ' +
  'and for restaurant bills at TAB Bistro by XTSY in New Shillong Township.';

export const PLUXEE_TERMS =
  `Direct bookings and bills only: booked with the XTSY desk, on xtsy.one or at the hostel and restaurant. ` +
  `Pluxee cannot be used for bookings or orders made through ${PLATFORMS_EXCLUDED}. ` +
  `TAB Bistro's dine-in discount does not apply to bills paid with Pluxee; it is for cash or UPI payments only. ` +
  `Your employer's Pluxee plan decides what your card can be used for, so check its balance and rules in the Pluxee app.`;

export const PLUXEE_FAQ = {
  q: 'Do you accept Pluxee (Sodexo) cards?',
  a: `Yes. ${PLUXEE_SENTENCE} ${PLUXEE_TERMS} Tell the desk or your server that you are paying with Pluxee.`,
};

/** For schema.org paymentAccepted. */
export const PAYMENT_ACCEPTED = 'Cash, UPI, Credit Card, Debit Card, Pluxee (formerly Sodexo) cards on direct bills';
