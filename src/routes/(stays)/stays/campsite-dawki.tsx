import { createFileRoute } from "@tanstack/react-router";
import XTSYAdventureCampsiteDawki from "@/pages/v2/CampsiteV2";
import { CAMP, CAMP_PHOTOS, CAMP_PLANS, CAMP_SEARCH } from "@/data/shnonpedengCamp";
import { buildRouteHead } from "@/lib/seo-head";

export const Route = createFileRoute("/(stays)/stays/campsite-dawki")({
  head: () =>
    buildRouteHead({
      path: CAMP_SEARCH.path,
      title: CAMP_SEARCH.title,
      description: CAMP_SEARCH.description,
      jsonLd: [{
        '@context': 'https://schema.org', '@type': 'WebPage',
        '@id': `https://xtsy.one${CAMP_SEARCH.path}#webpage`,
        url: `https://xtsy.one${CAMP_SEARCH.path}`,
        name: CAMP_SEARCH.title, description: CAMP_SEARCH.description,
        dateModified: '2026-12-21', citation: CAMP_SEARCH.source.url,
        mainEntity: { '@id': `https://xtsy.one${CAMP_SEARCH.path}#camp` },
      }, {
        '@context': 'https://schema.org', '@type': 'Campground',
        '@id': `https://xtsy.one${CAMP_SEARCH.path}#camp`,
        url: `https://xtsy.one${CAMP_SEARCH.path}`, name: CAMP.name,
        description: CAMP_SEARCH.description, telephone: '+918837317070',
        image: CAMP_PHOTOS.map((p) => `https://xtsy.one${p.src}`),
        address: { '@type': 'PostalAddress', addressLocality: CAMP.place, addressRegion: 'Meghalaya', addressCountry: 'IN' },
        priceRange: `₹${CAMP_PLANS.bed.price}–₹${CAMP_PLANS.tent.price}`,
      }],
    }),
  component: XTSYAdventureCampsiteDawki,
});
