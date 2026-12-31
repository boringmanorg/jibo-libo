import { createFileRoute } from "@tanstack/react-router";
import { collectionSchema } from "@/lib/seo/pageEntitySchema";
import { ExpeditionsIndexV2 as ExpeditionsIndex } from "@/pages/v2/ExpeditionsV2";
import { buildRouteHead } from "@/lib/seo-head";
import { scenePreload } from "@/components/v2/SceneArt";

export const Route = createFileRoute("/(tours)/expeditions/")({
  head: () =>
    buildRouteHead({
      path: "/expeditions",
      ...scenePreload("pass-ride"),
      jsonLd: [collectionSchema({ path: "/expeditions", name: "Motorbike & 4x4 Expeditions in Northeast India | XTSY", description: "Plan motorbike expeditions across Northeast India and 4x4 expeditions in Meghalaya. Compare Guwahati, Tawang, Kohima and Shillong loops, permits and seasons." })],
      title: "Motorbike & 4x4 Expeditions in Northeast India | XTSY",
      description:
        "Plan motorbike expeditions across Northeast India and 4x4 expeditions in Meghalaya. Compare Guwahati, Tawang, Kohima and Shillong loops, permits and seasons.",
      keywords: "motorbike expedition Northeast India, 4x4 expedition Meghalaya, adventure tours in Northeast India",
    }),
  component: ExpeditionsIndex,
});
