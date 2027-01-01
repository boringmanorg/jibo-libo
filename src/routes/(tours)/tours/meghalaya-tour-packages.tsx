import { createFileRoute } from "@tanstack/react-router";
import { collectionSchema } from "@/lib/seo/pageEntitySchema";
import MeghalayaTourPackages from "@/pages/destinations/MeghalayaTourPackages";
import { buildRouteHead } from "@/lib/seo-head";

export const Route = createFileRoute("/(tours)/tours/meghalaya-tour-packages")({
  head: () =>
    buildRouteHead({
      path: "/tours/meghalaya-tour-packages",
      jsonLd: [collectionSchema({ path: "/tours/meghalaya-tour-packages", name: "Meghalaya Tour Packages from Guwahati: Private Trips | XTSY", description: "Private Meghalaya tour packages from Guwahati, 3 to 7 days on your own dates: Shillong, Cherrapunji, Dawki and Mawlynnong with car, driver and stays." })],
      title: "Meghalaya Tour Packages from Guwahati: Private Trips | XTSY",
      description:
        "Private Meghalaya tour packages from Guwahati, 3 to 7 days on your own dates: Shillong, Cherrapunji, Dawki and Mawlynnong with car, driver and stays.",
      keywords:
        "Meghalaya tour package, Meghalaya adventure tour, adventure tours in Northeast India, Shillong tour, Cherrapunji tour, Jowai tour, Guwahati to Shillong tour",
    }),
  component: MeghalayaTourPackages,
});
