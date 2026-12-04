import { createFileRoute } from "@tanstack/react-router";
import DestinationDetail from "@/pages/v2/DestinationV2";
import { buildRouteHead } from "@/lib/seo-head";
import { getDestinationBySlug } from "@/data/meghalayaDestinations";
import { getStateBySlug, getCityBySlug } from "@/data/neTaxonomy";
import { fitTitle } from "@/lib/seo/fitTitle";
import { describePage, schemaImage } from "@/lib/seo/metadataText";
import { getDestinationImages } from "@/data/meghalayaDestinations";

export const Route = createFileRoute("/(guides)/destinations/$state/$city/$attraction")({
  head: ({ params }) => {
    try {
      const dest = getDestinationBySlug(params.attraction);
      const state = getStateBySlug(params.state);
      const city = getCityBySlug(params.state, params.city);
      const place = dest?.name ?? params.attraction.replace(/-/g, " ");
      const where = [city?.name, state?.name].filter(Boolean).join(", ") || "Meghalaya";
  
      // Search results show ~60 characters: pick the most descriptive title that fits
      // whole, instead of cutting a long one mid-word.
      const cityShort = (city?.name ?? '').replace(/\s*\(.*?\)\s*/g, '').trim();
      const title = fitTitle([
        dest?.seoTitle ?? '',
        // Promise only what the page gives: distance, best time and tips (not timings it lacks).
        `${place}, ${cityShort || 'Meghalaya'}: Distance, Best Time & Tips`,
        `${place}: Distance, Best Time & How to Reach`,
        `${place}, ${cityShort || 'Meghalaya'}: Best Time & How to Reach`,
        `${place}, ${cityShort || 'Meghalaya'} — Travel Guide`,
        `${place}, Meghalaya — Travel Guide`,
        `${place} — Travel Guide`,
      ]);
      const description =
        dest?.seoDescription ??
        dest?.shortDescription ??
        `Visit ${place} near ${where}: best time to go, how to reach, nearby stops and where to stay with XTSY in New Shillong.`;
  
      return buildRouteHead({
        path: `/destinations/${params.state}/${params.city}/${params.attraction}`,
        title,
        description: describePage(description, 'Plan your visit with best-season advice, directions, nearby stops and XTSY stays in New Shillong.'),
        image: dest ? schemaImage(getDestinationImages(dest.slug, 1).find((i) => !/regional scene/.test(i.alt))?.src ?? '') || undefined : undefined,
        ogType: 'article',
        keywords: dest?.seoKeywords,
        noIndex: !dest,
      });
    } catch (err) {
      // Never turn a lookup failure into a bare 500: log it and serve a plain head.
      console.error("[head] destinations/$state/$city/$attraction.tsx", err);
      return buildRouteHead({ path: `/destinations/${params.state}/${params.city}/${params.attraction}`, title: `${params.attraction.replace(/-/g, " ")} — Travel Guide | XTSY`, description: "Travel guide with timings, how to reach and where to stay, by XTSY Travellers Hostel in New Shillong Township." });
    }
  },
  component: DestinationDetail,
});
