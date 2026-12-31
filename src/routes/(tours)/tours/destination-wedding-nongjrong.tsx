import { createFileRoute } from "@tanstack/react-router";
import WeddingPlacePage from "@/pages/v2/WeddingPlacePage";
import { buildRouteHead } from "@/lib/seo-head";
import { paintedPreload } from "@/data/paintedCovers";
import { weddingPlace } from "@/data/weddings";

const place = weddingPlace("nongjrong");

export const Route = createFileRoute("/(tours)/tours/destination-wedding-nongjrong")({
  head: () =>
    buildRouteHead({
      path: "/tours/destination-wedding-nongjrong",
      title: place.title,
      description: place.description,
      ...paintedPreload("nongjrong-wide", "100vw", [736, 1280, 1600]),
    }),
  component: () => <WeddingPlacePage slug="nongjrong" />,
});
