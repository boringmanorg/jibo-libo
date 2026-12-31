import { createFileRoute } from "@tanstack/react-router";
import WeddingPlacePage from "@/pages/v2/WeddingPlacePage";
import { buildRouteHead } from "@/lib/seo-head";
import { scenePreload } from "@/components/v2/SceneArt";
import { weddingPlace } from "@/data/weddings";

const place = weddingPlace("nongjrong");

export const Route = createFileRoute("/(tours)/tours/destination-wedding-nongjrong")({
  head: () =>
    buildRouteHead({
      path: "/tours/destination-wedding-nongjrong",
      title: place.title,
      description: place.description,
      ...scenePreload("wedding", "100vw"),
    }),
  component: () => <WeddingPlacePage slug="nongjrong" />,
});
