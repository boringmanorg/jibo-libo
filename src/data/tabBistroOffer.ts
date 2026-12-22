/**
 * TAB Bistro dine-in offer (owner, 11 Dec 2026): 10% off dine-in for everyone, 15% off dine-in with a
 * student or staff ID from an institution or company nearby. Single source for the banner on every
 * restaurant page, the dine-in FAQ and the restaurant headlines; change the numbers here only.
 *
 * Terms confirmed by the owner (11 Dec 2026): dine-in only, during breakfast and dinner service; not on
 * Zomato or Swiggy orders, takeaway or catering; show the ID when ordering; one discount per bill
 * (the 15% replaces the 10%, it is not added on top).
 * Payment (owner, 22 Dec 2026): the discount applies only when the bill is paid in cash or UPI; bills paid
 * with Pluxee (or any other method) get no restaurant discount.
 */
export const DINE_IN_DISCOUNT = 10;
export const ID_DINE_IN_DISCOUNT = 15;

/** Named by the owner; "and all other institutions/companies nearby" is covered by NEARBY_ID_NOTE. */
export const NEARBY_ID_PLACES = [
  'IIM Shillong', 'NIFT Shillong', 'NEIGRIHMS', 'NEIAH', 'the New Meghalaya Assembly', 'the Secretariat',
] as const;
export const NEARBY_ID_NOTE = 'and other institutions and companies in and around New Shillong Township';

export const OFFER_SHORT = `${DINE_IN_DISCOUNT}% off dine-in · ${ID_DINE_IN_DISCOUNT}% with a nearby student or staff ID`;

export const OFFER_SENTENCE =
  `Eat in at TAB Bistro and get ${DINE_IN_DISCOUNT}% off your bill. Show a valid student or staff ID from ` +
  `${NEARBY_ID_PLACES.slice(0, -1).join(', ')} or ${NEARBY_ID_PLACES[NEARBY_ID_PLACES.length - 1]}, ` +
  `${NEARBY_ID_NOTE}, and it is ${ID_DINE_IN_DISCOUNT}% off instead.`;

export const OFFER_TERMS =
  `Dine-in only, during breakfast and dinner service. Not on Zomato or Swiggy orders, takeaway or catering. ` +
  `Show your ID when you order. One discount per bill: the ${ID_DINE_IN_DISCOUNT}% replaces the ${DINE_IN_DISCOUNT}%. ` +
  `Pay in cash or UPI to get the discount; bills paid with Pluxee or other methods are not discounted.`;
