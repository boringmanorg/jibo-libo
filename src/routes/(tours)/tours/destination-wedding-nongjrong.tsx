import { createFileRoute } from "@tanstack/react-router";
import WeddingPlacePage from "@/pages/v2/WeddingPlacePage";
import { buildRouteHead } from "@/lib/seo-head";
import { responsiveImage } from "@/data/cdnImages";
import { weddingPlace } from "@/data/weddings";

const place = weddingPlace("nongjrong");
const hero = responsiveImage(place.hero.src);

export const Route = createFileRoute("/(tours)/tours/destination-wedding-nongjrong")({
  head: () =>
    buildRouteHead({
      path: "/tours/destination-wedding-nongjrong",
      title: place.title,
      description: place.description,
      ...(hero ? { preloadImage: hero.src, preloadImageSrcSet: hero.srcSet, preloadImageSizes: "100vw" } : {}),
    }),
  component: () => <WeddingPlacePage slug="nongjrong" />,
});
