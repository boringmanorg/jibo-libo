import { avifSrcSet, avifUrl } from "@/data/cdnImages";
import { SEO_CONTENT_UPDATED } from "@/lib/seo/contentUpdated";
import { ctrHeadlineFor } from "@/data/ctrHeadlines";
/**
 * TanStack-native head() builder.
 *
 * Per-route title/description/og:* live in each route's `head()` so SSR emits
 * unique tags (react-helmet-async only runs after hydration, which made every
 * server-rendered page inherit the root title).
 */

const SITE_URL = "https://xtsy.one";

export const DEFAULT_OG_IMAGE =
  "https://storage.googleapis.com/gpt-engineer-file-uploads/1WJsBBRRZpg9MH8fICqqeJ2sC6q1/social-images/social-1765259372136-with_padding.png";

/** The hostel's front, for pages with no photo of their own. */
const FALLBACK_OG_IMAGE = `${SITE_URL}/img/o/xtsy-hostel-front-1280.webp`;

export interface RouteHeadInput {
  /** Path beginning with "/" — used for canonical + og:url. */
  path: string;
  title: string;
  description: string;
  keywords?: string;
  image?: string;
  ogType?: "website" | "article" | "product";
  noIndex?: boolean;
  /** With noIndex: keep following links ("noindex, follow") so link equity still flows. */
  noIndexFollow?: boolean;
  /**
   * Above-the-fold hero image URL. Emitted as <link rel="preload" as="image">
   * so mobile browsers start the LCP fetch during HTML parse.
   */
  preloadImage?: string;
  /** Optional responsive srcset/sizes for the preloaded hero image. */
  preloadImageSrcSet?: string;
  preloadImageSizes?: string;
  /** Optional phone-specific hero (e.g. a portrait crop): preloaded below 768px, the main one above. */
  preloadMobile?: { href: string; srcSet: string; sizes?: string; type?: string; /** Widest screen that uses it, in px (default 767). */ maxWidth?: number };
  /** JSON-LD objects rendered as <script type="application/ld+json"> */
  jsonLd?: Array<Record<string, unknown>>;
}


export function canonicalFor(path: string): string {
  if (!path || path === "/") return `${SITE_URL}/`;
  const clean = ("/" + path.replace(/^\/+/, "")).split("?")[0].split("#")[0];
  return `${SITE_URL}${clean.replace(/\/+$/, "")}`;
}

/** Our optimised photos have AVIF twins; preload those (typed, so non-AVIF browsers skip it). */
function avifPreload(href?: string, srcSet?: string) {
  const set = avifSrcSet(srcSet);
  const url = avifUrl(href);
  return set && url ? { href: url, srcSet: set } : null;
}

export function buildRouteHead(routeInput: RouteHeadInput) {
  // Click-focused search headlines (src/data/ctrHeadlines.ts) win over the page's own title and description.
  const headline = routeInput.noIndex ? undefined : ctrHeadlineFor(routeInput.path);
  const input: RouteHeadInput = headline ? { ...routeInput, title: headline.title, description: headline.description } : routeInput;
  const av = !input.preloadImage ? null
    : input.preloadImage.endsWith(".avif") && input.preloadImageSrcSet ? { href: input.preloadImage, srcSet: input.preloadImageSrcSet }
    : avifPreload(input.preloadImage, input.preloadImageSrcSet);
  const url = canonicalFor(input.path);
  // Every page gets a social preview image (SEO audit, 4 Dec 2026): its own image, else its hero,
  // else the hostel. Relative paths become absolute, as og:image needs. Never an AVIF: link previews can't show it.
  const abs = (src?: string) => (!src ? undefined : src.startsWith('https://') ? src : src.startsWith('/') ? `${SITE_URL}${src}` : undefined);
  const image = abs(input.image) ?? (input.preloadImage?.endsWith('.avif') ? undefined : abs(input.preloadImage)) ?? FALLBACK_OG_IMAGE;

  // Freshness and authorship for answer engines (SEO/AEO audit, 11 Dec 2026): a page whose own
  // schema carries no dateModified gets one WebPage node with dates, author and publisher.
  const jsonLd = [...(input.jsonLd ?? [])];
  if (!input.noIndex && !JSON.stringify(jsonLd).includes('"dateModified"')) {
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: input.title,
      description: input.description,
      inLanguage: "en-IN",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      publisher: { "@id": `${SITE_URL}/#organization` },
      author: { "@type": "Organization", name: "XTSY Travel", url: SITE_URL },
      datePublished: "2025-01-01",
      dateModified: SEO_CONTENT_UPDATED,
    });
  }

  return {
    meta: [
      { title: input.title },
      { name: "description", content: input.description },
      ...(input.keywords ? [{ name: "keywords", content: input.keywords }] : []),
      {
        name: "robots",
        content: input.noIndex
          ? input.noIndexFollow ? "noindex, follow" : "noindex, nofollow"
          : "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
      },
      { property: "og:type", content: input.ogType || "website" },
      { property: "og:title", content: input.title },
      { property: "og:description", content: input.description },
      { property: "og:url", content: url },
      ...(image ? [{ property: "og:image", content: image }] : []),
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: input.title },
      { name: "twitter:description", content: input.description },
      ...(image ? [{ name: "twitter:image", content: image }] : []),
    ],
    links: [
      { rel: "canonical", href: url },
      ...(input.preloadImage
        ? [
            {
              rel: "preload",
              as: "image",
              href: av ? av.href : input.preloadImage,
              ...(av ? { type: "image/avif" } : {}),
              ...(input.preloadImageSrcSet
                ? {
                    imageSrcSet: av ? av.srcSet : input.preloadImageSrcSet,
                    imageSizes: input.preloadImageSizes || "100vw",
                  }
                : {}),
              fetchPriority: "high" as const,
              ...(input.preloadMobile ? { media: `(min-width: ${(input.preloadMobile.maxWidth ?? 767) + 1}px)` } : {}),
            },
            ...(input.preloadMobile
              ? [
                  {
                    rel: "preload",
                    as: "image",
                    href: input.preloadMobile.href,
                    imageSrcSet: input.preloadMobile.srcSet,
                    imageSizes: input.preloadMobile.sizes || "100vw",
                    ...(input.preloadMobile.type ? { type: input.preloadMobile.type } : {}),
                    fetchPriority: "high" as const,
                    media: `(max-width: ${input.preloadMobile.maxWidth ?? 767}px)`,
                  },
                ]
              : []),
          ]
        : []),
    ],

    ...(jsonLd.length
      ? {
          scripts: jsonLd.map((schema) => ({
            type: "application/ld+json",
            children: JSON.stringify(schema),
          })),
        }
      : {}),
  };
}

