import { createFileRoute } from "@tanstack/react-router";
import WeddingPlacePage from "@/pages/v2/WeddingPlacePage";
import { buildRouteHead } from "@/lib/seo-head";
import { responsiveImage } from "@/data/cdnImages";
import { weddingPlace } from "@/data/weddings";

const place = weddingPlace("dawki");
const hero = responsiveImage(place.hero.src);

export const Route = createFileRoute("/(tours)/tours/destination-wedding-dawki")({
  head: () =>
    buildRouteHead({
      path: "/tours/destination-wedding-dawki",
      title: place.title,
      description: place.description,
      ...(hero ? { preloadImage: hero.src, preloadImageSrcSet: hero.srcSet, preloadImageSizes: "100vw" } : {}),
    }),
  component: () => <WeddingPlacePage slug="dawki" />,
});
