import { createFileRoute } from "@tanstack/react-router";
import WeddingsMeghalaya from "@/pages/v2/WeddingsMeghalaya";
import { buildRouteHead } from "@/lib/seo-head";
import { paintedPreload } from "@/data/paintedCovers";


export const Route = createFileRoute("/(tours)/tours/destination-wedding-meghalaya")({
  head: () =>
    buildRouteHead({
      path: "/tours/destination-wedding-meghalaya",
      title: "Destination Wedding in Meghalaya: Places and Cost | XTSY",
      description: "Get married in Meghalaya: sunrise vows at Nongjrong, a riverside wedding at Dawki or pine hills in New Shillong. Costs, best months and stays, from ₹6 lakh.",
      ...paintedPreload("nongjrong-wide", "100vw", [640, 1280, 1600]),
    }),
  component: WeddingsMeghalaya,
});
