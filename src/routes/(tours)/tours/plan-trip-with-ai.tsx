import { createFileRoute } from "@tanstack/react-router";
import PlanTripV2 from "@/pages/v2/PlanTripV2";
import { planTripSchema } from "@/pages/v2/planTripData";
import { buildRouteHead } from "@/lib/seo-head";

export const Route = createFileRoute("/(tours)/tours/plan-trip-with-ai")({
  head: () =>
    buildRouteHead({
      path: "/tours/plan-trip-with-ai",
      jsonLd: planTripSchema(),
      title: "Plan a Meghalaya & Northeast India Trip | XTSY",
      description:
        "Plan a trip to Shillong, Meghalaya and Northeast India with the XTSY desk: day-by-day plans with real drive times and XTSY Travellers Hostel in New Shillong as your base.",
      keywords: "meghalaya trip planner, shillong itinerary, northeast india itinerary",
    }),
  component: PlanTripV2,
});
