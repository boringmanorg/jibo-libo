import { createFileRoute } from "@tanstack/react-router";
import { articleSchema } from "@/lib/seo/pageEntitySchema";
import WomenSafeV2 from "@/pages/v2/WomenSafeV2";
import { buildRouteHead } from "@/lib/seo-head";

export const Route = createFileRoute("/(stays)/stays/female-travellers")({
  head: () =>
    buildRouteHead({
      path: "/stays/female-travellers",
      jsonLd: [articleSchema({ path: "/stays/female-travellers", headline: "Solo Female Travellers in Shillong: Safe Stay | XTSY", description: "Safety guidance for solo female travellers in Meghalaya, plus female staff on call, a gate locked at night and CCTV-covered common areas at XTSY Shillong." })],
      title: "Solo Female Travellers in Shillong: Safe Stay | XTSY",
      description:
        "Safety guidance for solo female travellers in Meghalaya, plus female staff on call, a gate locked at night and CCTV-covered common areas at XTSY Shillong.",
    }),
  component: WomenSafeV2,
});
