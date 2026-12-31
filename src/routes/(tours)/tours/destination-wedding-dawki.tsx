import { createFileRoute } from "@tanstack/react-router";
import WeddingPlacePage from "@/pages/v2/WeddingPlacePage";
import { buildRouteHead } from "@/lib/seo-head";
import { paintedPreload } from "@/data/paintedCovers";
import { weddingPlace } from "@/data/weddings";

const place = weddingPlace("dawki");

export const Route = createFileRoute("/(tours)/tours/destination-wedding-dawki")({
  head: () =>
    buildRouteHead({
      path: "/tours/destination-wedding-dawki",
      title: place.title,
      description: place.description,
      ...paintedPreload("dawki-wide", "100vw", [640, 1280, 1600]),
    }),
  component: () => <WeddingPlacePage slug="dawki" />,
});
