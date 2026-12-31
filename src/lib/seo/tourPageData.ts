/**
 * Tour page head data (title, schema, hero preload), imported dynamically by the /tours/$slug
 * loader so the full tour and package data never sits in the shared JavaScript bundle.
 */
import { paintedPreload } from '@/data/paintedCovers';
import { tourCoverKey } from '@/data/tourCover';
import type { RouteHeadInput } from '@/lib/seo-head';
import { SIKKIM } from '@/data/seoServiceCoverage';
import { fitTitle } from './fitTitle';
import { getAllTours, mergeItinerary } from '@/data/travelData';
import { getSignaturePackageBySlug, signaturePackageToTourPackage } from '@/data/signaturePackages';
import { tourScene } from '@/data/tourScenes';
import { scenePreload } from '@/components/v2/SceneArt';
import { describePage } from './metadataText';
import { tourFaqs } from '@/data/tourFaqs';

const toSlug = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

function resolveTour(slug: string) {
  const found = getAllTours().find((t) => toSlug(t.title) === slug);
  if (found) return mergeItinerary(found);
  const sig = getSignaturePackageBySlug(slug);
  return sig ? signaturePackageToTourPackage(sig) : null;
}

export function tourHead(slug: string): RouteHeadInput {
  const tour = resolveTour(slug);
  const url = `/tours/${slug}`;
  if (!tour) {
    return {
      path: url,
      title: 'Tour not found | XTSY Travel',
      description: 'This tour is no longer available. Browse 30+ Northeast India tour packages by XTSY Travel.',
      noIndex: true,
    };
  }
  const numericPrice = parseInt(String(tour.price).replace(/[^\d]/g, ''), 10) || undefined;
  // Owner, 10 Dec 2026: Sikkim tours stay reachable but are kept out of search engines.
  const sikkim = tour.location === 'Sikkim' || SIKKIM.test(slug);
  const absolute = `https://xtsy.one${url}`;
  const abs = (u: string) => (/^https?:/.test(u) ? u : `https://xtsy.one${u.startsWith('/') ? '' : '/'}${u}`);
  const images = (tour.images?.length ? [tour.image, ...tour.images] : [tour.image]).filter(Boolean).map(abs);
  const tourSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: tour.title,
    description: tour.description,
    image: images,
    url: absolute,
    touristType: tour.category,
    ...(tour.itinerary?.length
      ? {
          itinerary: {
            '@type': 'ItemList',
            numberOfItems: tour.itinerary.length,
            itemListElement: tour.itinerary.map((day, i) => ({ '@type': 'ListItem', position: i + 1, name: day.title })),
          },
        }
      : {}),
    provider: { '@type': 'Organization', name: 'XTSY', url: 'https://xtsy.one' },
    ...(numericPrice
      ? { offers: { '@type': 'Offer', price: numericPrice, priceCurrency: 'INR', availability: 'https://schema.org/InStock', url: absolute } }
      : {}),
  };
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://xtsy.one/' },
      { '@type': 'ListItem', position: 2, name: 'Tours', item: 'https://xtsy.one/tours' },
      { '@type': 'ListItem', position: 3, name: tour.title, item: absolute },
    ],
  };
  const scene = tourScene(tour, slug);
  const painted = tourCoverKey(tour, slug);
  return {
    path: url,
    title: fitTitle([
      ...(numericPrice ? [`${tour.title} — ${tour.duration} from ${tour.price} | XTSY`] : []),
      `${tour.title} — ${tour.duration} | XTSY`,
      `${tour.title} | XTSY Tours`,
      `${tour.title} | XTSY`,
      tour.title,
    ]),
    description: describePage(String(tour.description), `Explore the ${tour.duration} itinerary and send your travel dates to the XTSY desk for a WhatsApp enquiry.`),
    keywords: `${tour.title}, ${tour.location} tour, ${tour.category} tour, ${tour.duration} ${tour.location} package, XTSY Travel`,
    image: tour.image,
    // The illustrated cover, same files and sizes as the page's <SceneArt>, or phones download it twice.
    ...(painted ? paintedPreload(painted, '(max-width: 768px) 100vw, 50vw') : scenePreload(scene)),
    ogType: 'website',
    ...(sikkim ? { noIndex: true, noIndexFollow: true } : {}),
    jsonLd: [tourSchema, breadcrumb, {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: (tour.faqs ?? tourFaqs(tour, getSignaturePackageBySlug(slug)?.pickupDrop)).map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    }],
  };
}
