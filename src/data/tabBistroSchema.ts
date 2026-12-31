import { menuSections, type Serving } from "./tabBistroMenu";
import { BISTRO_COVER } from "./bistroCover";
import { BISTRO_BREAKFAST, BISTRO_EVENING } from "./tabBistroHours";
import { PAYMENT_ACCEPTED } from './pluxee';

/**
 * Structured-data helpers for TAB Bistro by XTSY.
 * Builds a schema.org Menu (cuisines, dishes, prices) so Google can surface
 * the restaurant's offerings, and centralises restaurant constants.
 */

export const TAB_BISTRO_NAME = "TAB Bistro by XTSY";
export const TAB_BISTRO_URL = "https://xtsy.one/tab-bistro";
export const TAB_BISTRO_IMAGE = new URL(BISTRO_COVER, TAB_BISTRO_URL).href;
export const TAB_BISTRO_PHONE = "+918837317070";
export const TAB_BISTRO_OPENS = BISTRO_BREAKFAST.opens;
export const TAB_BISTRO_CLOSES = BISTRO_EVENING.closes;
export const TAB_BISTRO_INSTAGRAM = "https://www.instagram.com/tabbistro.shillong";
export const TAB_BISTRO_GOOGLE = "https://g.page/tabbistrobyxtsy";
export const TAB_BISTRO_SAME_AS = [TAB_BISTRO_INSTAGRAM, TAB_BISTRO_GOOGLE];

// Only cuisines the kitchen actually serves. Checked against tabBistroMenu.ts:
// there is no Thai, no Khasi/Northeast cooking (a deliberate decision, so as not
// to compete with local eateries), no fish and no prawns. Google publishes this
// list, so an aspirational entry is a false claim.
export const TAB_BISTRO_CUISINES = [
  "North Indian",
  "Tandoor",
  "Indo-Chinese",
  "Biryani",
  "South Indian",
  "Pasta",
  "Sandwiches",
  "Cafe",
  "Breakfast",
];

// "₹340" -> 340
function parsePrice(raw: string): number | null {
  const n = parseInt(raw.replace(/[^0-9]/g, ""), 10);
  return Number.isFinite(n) && n > 0 ? n : null;
}

/** Google's Menu markup reads suitableForDiet; only the items the menu marks veg carry it. */
const VEG_DIET = "https://schema.org/VegetarianDiet";
const SERVED: Record<Serving, string> = {
  morning: `Served at breakfast, ${BISTRO_BREAKFAST.label}.`,
  "all-day": `Served ${BISTRO_BREAKFAST.label} and ${BISTRO_EVENING.label}.`,
  evening: `Served in the evening, ${BISTRO_EVENING.label}.`,
};

/** schema.org Menu built from the live menu data. */
export function buildMenuSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    "@id": `${TAB_BISTRO_URL}#menu`,
    name: `${TAB_BISTRO_NAME} Menu`,
    url: `${TAB_BISTRO_URL}#menu`,
    inLanguage: "en-IN",
    hasMenuSection: menuSections.map((section) => ({
      "@type": "MenuSection",
      name: section.label,
      description: [SERVED[section.serving], section.note].filter(Boolean).join(" "),
      hasMenuSection: section.categories.map((cat) => ({
        "@type": "MenuSection",
        name: cat.title,
        hasMenuItem: cat.items.map((item) => {
          const price = parsePrice(item.price);
          return {
            "@type": "MenuItem",
            name: item.name,
            ...(item.diet === "veg" ? { suitableForDiet: VEG_DIET } : {}),
            ...(price
              ? {
                  offers: {
                    "@type": "Offer",
                    price,
                    priceCurrency: "INR",
                    availability: "https://schema.org/InStock",
                  },
                }
              : {}),
          };
        }),
      })),
    })),
  };
}

/** Full Restaurant schema, enriched with live aggregate rating + reviews. */
export function buildRestaurantSchema(opts: {
  ratingValue?: number;
  reviewCount?: number;
  reviews?: { name: string; rating: number; comment: string; date: string }[];
}) {
  const { ratingValue, reviewCount, reviews = [] } = opts;
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${TAB_BISTRO_URL}#restaurant`,
    name: TAB_BISTRO_NAME,
    image: TAB_BISTRO_IMAGE,
    description:
      "Multi-cuisine forest dining restaurant in Shillong serving breakfast, sandwiches, South Indian, North Indian, biryani, Indo-Chinese, tandoori and pasta. Café, wedding catering, bulk & corporate orders.",
    url: TAB_BISTRO_URL,
    telephone: TAB_BISTRO_PHONE,
    sameAs: TAB_BISTRO_SAME_AS,
    servesCuisine: TAB_BISTRO_CUISINES,
    priceRange: "₹₹",
    acceptsReservations: "True",
    paymentAccepted: PAYMENT_ACCEPTED,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Mawdiangdiang Road, New Shillong Township",
      addressLocality: "Shillong",
      addressRegion: "Meghalaya",
      postalCode: "793018",
      addressCountry: "IN",
    },
    openingHoursSpecification: [BISTRO_BREAKFAST, BISTRO_EVENING].map((w) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: w.opens,
      closes: w.closes,
    })),
    hasMenu: TAB_BISTRO_URL,
    ...(ratingValue && reviewCount
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: ratingValue.toFixed(1),
            reviewCount,
            bestRating: 5,
            worstRating: 1,
          },
        }
      : {}),
    ...(reviews.length
      ? {
          review: reviews.slice(0, 12).map((r) => ({
            "@type": "Review",
            author: { "@type": "Person", name: r.name },
            datePublished: r.date,
            reviewBody: r.comment,
            reviewRating: {
              "@type": "Rating",
              ratingValue: r.rating,
              bestRating: 5,
              worstRating: 1,
            },
          })),
        }
      : {}),
  };
}
