/**
 * Public Zimmerstack-hosted booking destination.
 *
 * Every stay CTA links straight to the ZimmerStack property page (BOOKING_URL, owner 3 Dec 2026).
 * /book and /book/* stay as redirects for old links: with valid dates they open ZimmerStack's
 * booking page for those dates, otherwise the property page.
 */
import { BOOKING_URL } from "@/data/booking";

export const ZIMMERSTACK_BOOKING_URL =
  "https://xtsy-travellers-hostel.zimmerstack.site/book";

export interface ZimmerstackBookingSearch {
  checkIn?: string;
  checkOut?: string;
  adults?: number;
  children?: number;
}

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

function validIsoDate(value: string | null): string | undefined {
  if (!value || !ISO_DATE.test(value)) return undefined;
  const date = new Date(value + "T00:00:00.000Z");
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
  if (raw === null || !/^\d+$/.test(raw)) return fallback;
  const value = Number(raw);
  if (!Number.isSafeInteger(value)) return fallback;
  return Math.min(max, Math.max(min, value));
}

export function buildZimmerstackBookingUrl(
  search: ZimmerstackBookingSearch = {},
): string {
  const checkIn = search.checkIn ? validIsoDate(search.checkIn) : undefined;
  const checkOut = search.checkOut ? validIsoDate(search.checkOut) : undefined;
  // No usable stay dates: the property page, where the guest picks them (the owner's choice).
  if (!checkIn || !checkOut || checkOut <= checkIn) return BOOKING_URL;
  const url = new URL(ZIMMERSTACK_BOOKING_URL);
  url.searchParams.set("checkIn", checkIn);
  url.searchParams.set("checkOut", checkOut);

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

const CAMP_PAGE = "/stays/campsite-dawki";

/**
 * Enforce the hosted booking destination at the HTTP boundary, before anything renders:
 * /book, /book/select, /book/manage and /book/confirmation go to ZimmerStack; camping
 * (/book/campsite, /book?location=shnonpedeng or dawki) goes to the camp page, booked on WhatsApp.
 */
export function zimmerstackBookingRedirect(request: Request): Response | null {
  let url: URL;
  try {
    url = new URL(request.url);
  } catch {
    return null;
  }
  const path = url.pathname.replace(/\/+$/, "") || "/";
  if (!/^\/book(\/(select|manage|confirmation|campsite))?$/.test(path)) return null;

  const location = url.searchParams.get("location")?.toLowerCase();
  if (path === "/book/campsite" || location === "shnonpedeng" || location === "dawki") {
    return new Response(null, {
      status: 301,
      headers: { location: CAMP_PAGE, "cache-control": "public, max-age=3600", "x-redirect-source": "camp-whatsapp" },
    });
  }

  const destination = buildZimmerstackBookingUrl({
    checkIn: validIsoDate(url.searchParams.get("checkIn")),
    checkOut: validIsoDate(url.searchParams.get("checkOut")),
    adults: boundedInteger(url.searchParams, "adults", 2, 1, 20),
    children: boundedInteger(url.searchParams, "children", 0, 0, 10),
  });

  return new Response(null, {
    status: 302,
    headers: {
      location: destination,
      "cache-control": "no-store, max-age=0",
      "x-redirect-source": "zimmerstack-hosted-booking",
    },
  });
}
