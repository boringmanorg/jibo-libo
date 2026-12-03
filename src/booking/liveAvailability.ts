/**
 * Whether /book shows live availability (counts, "Only 2 left", "Full", "Sold out") and refuses
 * enquiries for nights the Google Sheet marks as full.
 *
 * Owner, 3 Dec 2026: off for now. Saved availability is frozen until the new booking system
 * (ZimmerStack + Hostel POS) is ready, so /book is enquiry only: every room can be picked, prices
 * are shown as before, and the desk confirms availability on WhatsApp. Set to true to bring the
 * live calendar back; nothing else needs to change.
 */
export const LIVE_AVAILABILITY_ON_BOOK = false;
