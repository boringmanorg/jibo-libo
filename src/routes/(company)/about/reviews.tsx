import { createFileRoute } from "@tanstack/react-router";
import ReviewsV2 from "@/pages/v2/ReviewsV2";
import { buildRouteHead } from "@/lib/seo-head";
import { GOOGLE_RATING } from "@/data/brandFacts";
import { REVIEWS_FAQS } from "@/data/reviewsFaqs";

export const Route = createFileRoute("/(company)/about/reviews")({
  head: () =>
    buildRouteHead({
      path: "/about/reviews",
      title: `XTSY Travellers Hostel Reviews: ${GOOGLE_RATING.value}★ from ${GOOGLE_RATING.count}`,
      description: `What guests say about XTSY Travellers Hostel, Shillong: ${GOOGLE_RATING.value}★ from ${GOOGLE_RATING.count} Google reviews, the latest in full, good and bad, plus scores on other sites.`,
      keywords: "XTSY Travellers Hostel reviews, XTSY hostel Shillong review, XTSY rating",
      jsonLd: [
        { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://xtsy.one/" },
          { "@type": "ListItem", position: 2, name: "About", item: "https://xtsy.one/about" },
          { "@type": "ListItem", position: 3, name: "Guest reviews", item: "https://xtsy.one/about/reviews" },
        ] },
        { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: REVIEWS_FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
      ],
    }),
  component: ReviewsV2,
});
