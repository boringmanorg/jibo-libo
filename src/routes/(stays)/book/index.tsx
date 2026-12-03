import { createFileRoute, redirect } from "@tanstack/react-router";
import { z } from "zod";
import { buildZimmerstackBookingUrl } from "@/booking/zimmerstackBooking";

/**
 * Bookings moved to ZimmerStack (owner, 3 Dec 2026): it runs the booking engine, enquiries, PMS
 * and channel manager. This address stays so old links, ads and search results still work. The
 * server sends the same redirect before anything renders (src/booking/zimmerstackBooking.ts);
 * this covers in-app navigation. Shnonpedeng camping is booked on WhatsApp from its own page.
 */
export const Route = createFileRoute("/(stays)/book/")({
  validateSearch: z.object({
    location: z.string().optional().catch(undefined),
    checkIn: z.string().optional().catch(undefined),
    checkOut: z.string().optional().catch(undefined),
    adults: z.coerce.number().int().optional().catch(undefined),
    children: z.coerce.number().int().optional().catch(undefined),
  }),
  beforeLoad: ({ search }) => {
    if (search.location === "shnonpedeng" || search.location === "dawki") {
      throw redirect({ to: "/stays/campsite-dawki", statusCode: 301 });
    }
    throw redirect({ href: buildZimmerstackBookingUrl(search), statusCode: 302 });
  },
});
