import { createFileRoute, redirect } from "@tanstack/react-router";

/**
 * Shnonpedeng camping is booked on WhatsApp from its own page (owner, 3 Dec 2026). This address
 * stays so old links still work.
 */
export const Route = createFileRoute("/(stays)/book/campsite")({
  beforeLoad: () => {
    throw redirect({ to: "/stays/campsite-dawki", statusCode: 301 });
  },
});
