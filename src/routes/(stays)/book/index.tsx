import { createFileRoute, redirect } from "@tanstack/react-router";
import { buildZimmerstackBookingUrl } from "@/booking/zimmerstackBooking";

/**
 * Bookings moved to ZimmerStack (owner, 3 Dec 2026): it runs the booking engine, enquiries, PMS
 * and channel manager. This address stays so old links, ads and search results still work. The
 * server sends the same redirect before anything renders (src/booking/zimmerstackBooking.ts);
 * this covers in-app navigation. Shnonpedeng camping is booked on WhatsApp from its own page.
 */
type BookSearch = { location?: string; checkIn?: string; checkOut?: string; adults?: number; children?: number };
const text = (v: unknown): string | undefined => (typeof v === "string" ? v : undefined);
const whole = (v: unknown): number | undefined => {
  if (v === undefined) return undefined;
  const n = Number(v);
  return Number.isInteger(n) ? n : undefined;
};

export const Route = createFileRoute("/(stays)/book/")({
  // Hand-written (same rules as before: text stays text, guest counts must be whole numbers, anything
  // else is ignored) so the validation library is not loaded on every page just for this address.
  validateSearch: (search: Record<string, unknown>): BookSearch => {
    const out: BookSearch = {};
    const location = text(search["location"]);
    const checkIn = text(search["checkIn"]);
    const checkOut = text(search["checkOut"]);
    const adults = whole(search["adults"]);
    const children = whole(search["children"]);
    if (location !== undefined) out.location = location;
    if (checkIn !== undefined) out.checkIn = checkIn;
    if (checkOut !== undefined) out.checkOut = checkOut;
    if (adults !== undefined) out.adults = adults;
    if (children !== undefined) out.children = children;
    return out;
  },
  beforeLoad: ({ search }) => {
    if (search.location === "shnonpedeng" || search.location === "dawki") {
      throw redirect({ to: "/stays/campsite-dawki", statusCode: 301 });
    }
    throw redirect({ href: buildZimmerstackBookingUrl(search), statusCode: 302 });
  },
});
