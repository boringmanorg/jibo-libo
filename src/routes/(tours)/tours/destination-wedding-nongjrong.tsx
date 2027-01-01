import { createFileRoute } from "@tanstack/react-router";
import WeddingPlacePage from "@/pages/v2/WeddingPlacePage";
import { buildRouteHead } from "@/lib/seo-head";
import { coverPreload } from "@/data/photoLibrary";
import { weddingPlace } from "@/data/weddings";

const place = weddingPlace("nongjrong");

export const Route = createFileRoute("/(tours)/tours/destination-wedding-nongjrong")({
  head: () =>
    buildRouteHead({
      path: "/tours/destination-wedding-nongjrong",
      title: place.title,
      description: place.description,
      ...coverPreload("dest-nongjrong-sunrise-viewpoint", "100vw"),
    }),
  component: () => <WeddingPlacePage slug="nongjrong" />,
});
