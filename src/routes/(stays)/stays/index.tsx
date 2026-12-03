import { createFileRoute } from "@tanstack/react-router";
import { collectionSchema } from "@/lib/seo/pageEntitySchema";
import StaysV2 from "@/pages/v2/StaysV2";
import { buildRouteHead } from "@/lib/seo-head";

const title = "XTSY Stays: Flagship Hostel in Shillong, Riverside Camping & Partner Stays";
const description =
  "XTSY Travellers Hostel, our flagship travellers hostel in New Shillong Township; Shnonpedeng Riverside Camping by XTSY on the Umngot; and partner stays coming to Cherrapunji and beyond.";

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
