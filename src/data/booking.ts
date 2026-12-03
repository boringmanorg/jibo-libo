/**
 * Where every stay "Book now", "Check availability" and stay enquiry goes (owner, 3 Dec 2026).
 *
 * ZimmerStack runs XTSY Travellers Hostel's booking engine, enquiries, PMS and channel manager for
 * every OTA, so the website no longer has a booking flow of its own: it links to the ZimmerStack
 * property page, which opens in the same tab. /book and /book/* redirect here too, for old links.
 * Shnonpedeng camping and Voyage by XTSY tours still go to WhatsApp.
 */
export const BOOKING_URL = 'https://xtsy-travellers-hostel.zimmerstack.site/';

/** The payment terms are BOOKING_POLICY_TEXT.payment in hostelPolicies.ts; BookingPolicyGate shows them before a guest leaves for ZimmerStack. */
