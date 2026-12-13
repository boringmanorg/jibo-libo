import { createFileRoute } from "@tanstack/react-router";
import { collectionSchema } from "@/lib/seo/pageEntitySchema";
import StaysV2 from "@/pages/v2/StaysV2";
import { buildRouteHead } from "@/lib/seo-head";

const title = "XTSY Stays: Shillong Hostel, Sohra Homestay & Camp";
const description =
  "XTSY Travellers Hostel in New Shillong Township, Shnonpedeng riverside camping and Cherrapunji Homestay in Sohra from ₹2,600 for two. Check homestay and camp availability on WhatsApp.";

export const Route = createFileRoute("/(stays)/stays/")({
  head: () =>
    buildRouteHead({
      path: "/stays",
      jsonLd: [collectionSchema({ path: "/stays", name: title, description })],
      title,
      description,
    }),
  component: StaysV2,
});
