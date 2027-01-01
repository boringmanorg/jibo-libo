import { createFileRoute } from "@tanstack/react-router";
import WeddingPlacePage from "@/pages/v2/WeddingPlacePage";
import { buildRouteHead } from "@/lib/seo-head";
import { coverPreload } from "@/data/photoLibrary";
import { weddingPlace } from "@/data/weddings";

const place = weddingPlace("dawki");

export const Route = createFileRoute("/(tours)/tours/destination-wedding-dawki")({
  head: () =>
    buildRouteHead({
      path: "/tours/destination-wedding-dawki",
      title: place.title,
      description: place.description,
      ...coverPreload("vx-dawki", "100vw"),
    }),
  component: () => <WeddingPlacePage slug="dawki" />,
});
