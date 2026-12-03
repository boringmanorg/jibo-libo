/**
 * Public Zimmerstack-hosted booking destination.
 *
 * Keep the property on its default Zimmerstack hostname until the custom booking
 * hostname has passed DNS verification and TLS provisioning.
 */
export const ZIMMERSTACK_BOOKING_URL =
  "https://xtsy-travellers-hostel.zimmerstack.site/book";

export interface ZimmerstackBookingSearch {
  checkIn?: string;
  checkOut?: string;
  adults?: number;
  children?: number;
}

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

export function buildZimmerstackBookingUrl(
  search: ZimmerstackBookingSearch = {},
): string {
  const url = new URL(ZIMMERSTACK_BOOKING_URL);

  if (search.checkIn && ISO_DATE.test(search.checkIn)) {
    url.searchParams.set("checkIn", search.checkIn);
  }
  if (search.checkOut && ISO_DATE.test(search.checkOut)) {
    url.searchParams.set("checkOut", search.checkOut);
  }

  const adults = Number.isInteger(search.adults)
    ? Math.min(20, Math.max(1, search.adults as number))
    : 2;
  const children = Number.isInteger(search.children)
    ? Math.min(10, Math.max(0, search.children as number))
    : 0;

  url.searchParams.set("adults", String(adults));
  url.searchParams.set("children", String(children));

  return url.toString();
}
