import { createFileRoute } from "@tanstack/react-router";
import CategoryPage from "@/pages/v2/CategoryV2";
import { buildRouteHead } from "@/lib/seo-head";

export const Route = createFileRoute("/(guides)/guides/meghalaya-waterfalls")({
  head: () =>
    buildRouteHead({
      path: "/guides/meghalaya-waterfalls",
      title: "Waterfalls in Meghalaya: Nohkalikai, Seven Sisters & Elephant Falls",
      description:
        "Waterfalls in Meghalaya near Shillong and Cherrapunji: Nohkalikai, Seven Sisters, Elephant Falls, Krang Suri and Wei Sawdong, with how to reach and best season.",
    }),
  component: CategoryPage,
});
