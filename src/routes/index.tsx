import { createFileRoute } from "@tanstack/react-router";
import Index from "@/pages/Index";
import { buildRouteHead } from "@/lib/seo-head";
import { HOSTEL_SCHEMA } from "@/data/siteSchemas";
import { HERO_IMAGE } from "@/data/v2Images";
import { responsive } from "@/components/v2/primitives";
import { PHONE_COVER_SIZES, sceneAvifSet } from "@/components/v2/SceneArt";

const hero = responsive(HERO_IMAGE.src);

export const Route = createFileRoute("/")({
  head: () =>
    buildRouteHead({
      path: "/",
      title: "XTSY Travellers Hostel, New Shillong | Dorms & Stays",
      description:
        "XTSY in New Shillong Township: mixed and women-only dorms, King Room with Mountain Views, Experience by XTSY and TAB Bistro. Discover House of XTSY, Sohra and Shnonpedeng camping, with availability on WhatsApp.",
      keywords:
        "best hostel in Shillong, hostel in Shillong, hostels in Shillong, dorm in Shillong, backpacker hostel Meghalaya",
      // Preload the illustrated cover (typed AVIF; other browsers use the WebP). Shared links keep the real photo.
      preloadImage: "/img/art/hostel-front-1280.avif",
      preloadImageSrcSet: sceneAvifSet("hostel-front"),
      preloadImageSizes: "100vw",
      image: hero?.src ?? HERO_IMAGE.src,
      preloadMobile: { href: "/img/art/hostel-front-phone-640.avif", srcSet: sceneAvifSet("hostel-front-phone"), sizes: PHONE_COVER_SIZES, type: "image/avif", maxWidth: 1023 },
      jsonLd: [HOSTEL_SCHEMA],
    }),
  component: Index,
});
