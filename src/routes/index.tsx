import { createFileRoute } from "@tanstack/react-router";
import Index from "@/pages/Index";
import { buildRouteHead } from "@/lib/seo-head";
import { HOSTEL_SCHEMA } from "@/data/siteSchemas";
import { HERO_IMAGE } from "@/data/v2Images";
import { responsive } from "@/components/v2/primitives";
import { HOME_COVER_SIZES, WIDE_PAINTED, paintedPreload } from "@/data/paintedCovers";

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
      // Preload the painted cover (typed AVIF; other browsers use the WebP). Shared links keep the real photo.
      ...paintedPreload("hostel-wide", HOME_COVER_SIZES, WIDE_PAINTED["hostel-wide"][1]),
      image: hero?.src ?? HERO_IMAGE.src,
      jsonLd: [HOSTEL_SCHEMA],
    }),
  component: Index,
});
