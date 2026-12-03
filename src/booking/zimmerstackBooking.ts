/**
 * Public Zimmerstack-hosted booking destination.
 *
 * XTSY keeps /book as the single guest-facing entry point. The server redirects
 * hostel bookings to this verified Zimmerstack hostname; the custom booking
 * subdomain is deliberately not part of the SSL dependency chain.
 */
export const ZIMMERSTACK_BOOKING_URL =
  "https://xtsy-travellers-hostel.zimmerstack.site/book";

export interface ZimmerstackBookingSearch {
  checkIn?: string;
  checkOut?: string;
  adults?: number;
  children?: number;
}

const ISO_DATE = /^\\d{4}-\\d{2}-\\d{2}$/;

function validIsoDate(value: string | null): string | undefined {
  if (!value || !ISO_DATE.test(value)) return undefined;
  const date = new Date(`${value}T00:00:00.000Z`);
  return Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value
    ? undefined
    : value;
}

function boundedInteger(
  params: URLSearchParams,
  key: string,
  fallback: number,
  min: number,
  max: number,
): number {
  const raw = params.get(key);
  if (raw === null || !/^\\d+$/.test(raw)) return fallback;
  const value = Number(raw);
  if (!Number.isSafeInteger(value)) return fallback;
  return Math.min(max, Math.max(min, value));
}

export function buildZimmerstackBookingUrl(
  search: ZimmerstackBookingSearch = {},
): string {
  const url = new URL(ZIMMERSTACK_BOOKING_URL);

  if (search.checkIn && validIsoDate(search.checkIn)) {
    url.searchParams.set("checkIn", search.checkIn);
  }
  if (search.checkOut && validIsoDate(search.checkOut)) {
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

/**
 * Enforce the hosted booking destination at the HTTP boundary, before React
 * renders the legacy in-site booking engine. Partner campsite enquiries remain
 * on XTSY and are intentionally excluded.
 */
export function zimmerstackBookingRedirect(request: Request): Response | null {
  let url: URL;
  try {
    url = new URL(request.url);
  } catch {
    return null;
  }

  if (!/^\\/book\\/?$/.test(url.pathname)) return null;

  const location = url.searchParams.get("location")?.toLowerCase();
  if (location === "shnonpedeng" || location === "dawki") return null;

  const destination = new URL(
    buildZimmerstackBookingUrl({
      checkIn: validIsoDate(url.searchParams.get("checkIn")),
      checkOut: validIsoDate(url.searchParams.get("checkOut")),
      adults: boundedInteger(url.searchParams, "adults", 2, 1, 20),
      children: boundedInteger(url.searchParams, "children", 0, 0, 10),
    }),
  );

  return new Response(null, {
    status: 302,
    headers: {
      location: destination.toString(),
      "cache-control": "no-store, max-age=0",
      "x-redirect-source": "zimmerstack-hosted-booking",
    },
  });
}
