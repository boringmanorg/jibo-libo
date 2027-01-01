import { createFileRoute } from "@tanstack/react-router";
import { collectionSchema } from "@/lib/seo/pageEntitySchema";
import { ALBUMS } from "@/data/photoAlbums";
import { buildRouteHead } from "@/lib/seo-head";
import GalleryV2 from "@/pages/v2/GalleryV2";

const TITLE = "XTSY Photo Gallery: Real Rooms, Stays & Places";
const DESCRIPTION =
  "Real photos of XTSY: hostel dorms and rooms in New Shillong, the glass suite, House of XTSY in Sohra, Shnonpedeng riverside camping, TAB Bistro and Meghalaya.";

export const Route = createFileRoute("/(company)/gallery")({
  head: () =>
    buildRouteHead({
      path: "/gallery",
      title: TITLE,
      description: DESCRIPTION,
      keywords: "xtsy photos, hostel in shillong photos, shillong dorm photos, xtsy travellers hostel gallery",
      image: ALBUMS[0].photos[0].src,
      jsonLd: [collectionSchema({ path: "/gallery", name: TITLE, description: DESCRIPTION, items: ALBUMS.filter((a) => /^\/[^?]*$/.test(a.to)).map((a) => ({ name: a.title, path: a.to })) })],
    }),
  component: GalleryV2,
});
