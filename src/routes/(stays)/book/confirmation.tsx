import { createFileRoute, redirect } from "@tanstack/react-router";
import { BOOKING_URL } from "@/data/booking";

/**
 * Bookings moved to ZimmerStack (owner, 3 Dec 2026): it runs the booking engine, enquiries, PMS
 * and channel manager. This address stays so old links, ads and search results still work.
 */
export const Route = createFileRoute("/(stays)/book/confirmation")({
  beforeLoad: () => {
    throw redirect({ href: BOOKING_URL, statusCode: 302 });
  },
});
