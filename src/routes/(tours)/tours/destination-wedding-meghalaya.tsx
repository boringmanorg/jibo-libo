import { createFileRoute } from "@tanstack/react-router";
import WeddingsMeghalaya from "@/pages/v2/WeddingsMeghalaya";
import { buildRouteHead } from "@/lib/seo-head";
import { scenePreload } from "@/components/v2/SceneArt";


export const Route = createFileRoute("/(tours)/tours/destination-wedding-meghalaya")({
  head: () =>
    buildRouteHead({
      path: "/tours/destination-wedding-meghalaya",
      title: "Destination Wedding in Meghalaya: Places and Cost | XTSY",
      description: "Get married in Meghalaya: sunrise vows at Nongjrong, a riverside wedding at Dawki or pine hills in New Shillong. Costs, best months and stays, from ₹6 lakh.",
      ...scenePreload("wedding", "100vw"),
    }),
  component: WeddingsMeghalaya,
});
