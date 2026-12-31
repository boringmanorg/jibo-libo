/**
 * Guide page data (/$slug and /guides), loaded on demand by the route loaders.
 *
 * The guide text (~480 pages), tour itineraries and package data used to be imported by the
 * route files' head(), which TanStack does not code-split — so ~1 MB of text shipped in the main
 * JavaScript bundle to every visitor on every page. The route loaders import these modules
 * dynamically: on the first (server-rendered) load they run on the server only and the result is
 * embedded in the HTML; on in-app navigation the browser fetches this chunk on demand.
 */
import { coverKey, paintedPreload } from '@/data/paintedCovers';
import { GUIDE_COVER_SIZES, scenePreload, type SceneName } from '@/components/v2/SceneArt';
import { guideScene } from '@/data/guideScenes';
import type { RouteHeadInput } from '@/lib/seo-head';
import { programmaticModel, schemaFor, isThinSEOPage, guideDirectory, CATEGORY_LABELS, townOf, goesBeyondShillong, SEO_CONTENT_UPDATED } from './programmaticSeo';
import { getRelatedPages, getPagesByCategory } from '@/data/seoPages';
import { RECOVERY_REDIRECTS } from '@/data/seoAffectedSlugs';
import { CANONICAL_TWIN, isIndexableSEOSlug } from '@/data/seoIndexPolicy';
import { excludedFoodListing, serviceCoverageReason } from '@/data/seoServiceCoverage';
import { getWheelLinks } from '@/data/seoLinkingWheel';
import { rankedQuestionsFor } from '@/data/rankedPageQuestions';
import { regionHubFor } from '@/data/destinationGeography';
import { withGuideDepth } from '@/data/guideDepth';
import { placesOf } from './programmaticSeo';
import { CLUSTERS } from '@/lib/travel/places';
import { travel, pointOfHub, pointOfPlace, type Point } from '@/lib/travel/routing';
import { heroPhotoFits } from '@/data/heroPhotoFit';
import { placePhotoFor } from '@/data/placePhotos';
import { GUWAHATI_TEZPUR } from '@/data/guwahatiTezpurReference';
import { HUB_SLUG, hubForNow, isDiscoverySlug } from '@/data/indiaDiscovery';
import { isGlobalDiscoverySlug } from '@/data/globalDiscovery';
import { isMedicalTravelSlug } from '@/data/medicalTravel';

export interface GuideTransit {
  placeId: string;
  place: string;
  visitHours: number;
  dayTrip: boolean;
  season: string | null;
  state: string;
  rows: { from: string; km: number; hours: number; flight: boolean }[];
}

const TRANSIT_ORIGINS: Point[] = [pointOfHub('xtsy'), pointOfHub('shillong'), pointOfHub('gau')];

/** Planning-estimate transit table for the guide's main place (same estimates as the trip assistant). */
function transitFor(page: Parameters<typeof placesOf>[0]): GuideTransit | null {
  // This is an intercity route, not a visit to the first place-name match (Guwahati).
  if (page.slug === GUWAHATI_TEZPUR.slug) return null;
  const p = placesOf(page)[0];
  if (!p) return null;
  const c = CLUSTERS[p.cluster];
  const to = pointOfPlace(p);
  return {
    placeId: p.id, place: p.name, visitHours: p.visit, dayTrip: c.dayTripFromXtsy, season: c.season ?? null, state: c.state,
    rows: TRANSIT_ORIGINS.map((o) => { const l = travel(o, to); return { from: o.label, km: l.km, hours: l.hours, flight: l.flight }; }),
  };
}

// ---------- Guide pages (/$slug) ----------

export type ProgrammaticPayload =
  | { status: 'missing' | 'thin' }
  | { status: 'redirect'; to: string }
  | {
      status: 'ok';
      head: RouteHeadInput;
      model: NonNullable<ReturnType<typeof programmaticModel>>;
      /** False when the page's fallback photo shows another place or subject: no photo is shown. */
      showHero: boolean;
      /** The page's illustrated cover (src/data/guideScenes.ts). */
      cover: SceneName;
      /** The painting shown on the cover, or null for the drawn scene (src/data/paintedCovers.ts). */
      painted: string | null;
      /** An all-India discovery page (src/data/indiaDiscovery.ts). */
      discovery: boolean;
      label: string;
      town: string | null;
      beyond: boolean;
      updated: string;
      related: { slug: string; h1: string }[];
      sameCat: { slug: string; h1: string }[];
      wheel: { slug: string; label: string }[];
      transit: GuideTransit | null;
    };

export function programmaticPayload(slug: string): ProgrammaticPayload {
  if (excludedFoodListing(slug)) return { status: 'redirect', to: '/tab-bistro' };
  // Honeymoon and group-tour offers outside Meghalaya are not sold: retire them to the state guide.
  const scope = serviceCoverageReason({ slug, category: /group-tour|school-tour|college-tour/.test(slug) ? 'group-tours' : undefined });
  if (scope === 'Honeymoons are Meghalaya-only' || scope === 'Group tours are Meghalaya-only') return { status: 'redirect', to: regionHubFor(slug) };
  const model = programmaticModel(slug);
  if (!model) {
    const to = RECOVERY_REDIRECTS[slug];
    return to ? { status: 'redirect', to } : { status: 'missing' };
  }
  if (isThinSEOPage(model.page)) return { status: 'thin' };
  const { page } = model;
  // The top photo shows what the heading names (owner, 4 Dec 2026). The owner's own photos (hostel,
  // suite, TAB Bistro, Shnonpedeng camp) stay where they fit; otherwise the reviewed photo of the
  // place or activity in the heading is used; a stand-in that shows something else is left off.
  let hero = model.hero;
  const own = /\/img\/o\/(xtsy-|shnonpedeng-)/.test(hero.src);
  let showHero = heroPhotoFits(`/guides/${page.slug}`, hero.src);
  // Nepal and Bhutan guides never show a Northeast stand-in photo (10 Dec 2026).
  if (page.category === 'international') showHero = false;
  if (!(own && showHero) && page.category !== 'rentals') {
    const place = placePhotoFor(page.h1);
    if (place && heroPhotoFits(`/guides/${page.slug}`, place.src)) {
      hero = { src: place.src, srcSet: place.srcSet, w: place.w, h: place.h, alt: place.alt };
      model.hero = hero;
      showHero = true;
    }
  }
  // Patient pages show no scenery or hostel stand-in for the hospital (23 Dec 2026).
  if (isMedicalTravelSlug(page.slug)) showHero = false;
  // All-India discovery pages (12 Dec 2026): no Meghalaya stand-in photo, the "right now" hub as the
  // breadcrumb parent, and the hub's current month first (IST, at request time).
  // Global discovery pages (22 Dec 2026) get the same treatment: India-wide, so no Meghalaya stand-in photo.
  const discovery = isDiscoverySlug(page.slug) || isGlobalDiscoverySlug(page.slug);
  if (discovery) {
    if (page.slug !== 'weekend-getaways-from-guwahati') showHero = false;
    model.hub = page.slug === HUB_SLUG ? '/guides' : `/guides/${HUB_SLUG}`;
    model.page = hubForNow(model.page, new Date());
  }
  const questions = rankedQuestionsFor(`/guides/${slug}`);
  if (questions) model.page = { ...page, faqs: questions.map(({ q, a }) => ({ question: q, answer: a })) };
  // Deeper sections/FAQs for the top guides, merged before the JSON-LD so both stay identical.
  model.page = withGuideDepth(model.page);
  const cover = guideScene(page.slug);
  const painted = coverKey(`/guides/${page.slug}`, showHero ? hero.src : null);
  const head: RouteHeadInput = {
    path: `/guides/${CANONICAL_TWIN[page.slug] ?? page.slug}`,
    title: page.title,
    description: page.metaDescription,
    keywords: page.keywords?.join(', '),
    // Near-duplicate "hostel in <other town> tonight" pages: visible, but not indexed.
    noIndex: model.noindex,
    noIndexFollow: model.noindex,
    image: showHero ? (hero.src.startsWith('https://') ? hero.src : `https://xtsy.one${hero.src}`) : undefined,
    ogType: page.schemaType === 'Article' || page.schemaType === 'TravelGuide' ? 'article' : 'website',
    ...(painted ? paintedPreload(painted, GUIDE_COVER_SIZES) : scenePreload(cover, GUIDE_COVER_SIZES)),
    // All structured data is server-rendered so AI crawlers that don't run JS still see it.
    jsonLd: schemaFor(model.page),
  };
  return {
    status: 'ok',
    head,
    cover,
    painted,
    model,
    showHero,
    discovery,
    label: discovery ? (page.slug === HUB_SLUG ? 'Guides' : 'Where to travel in India') : CATEGORY_LABELS[page.category] ?? 'Guides',
    town: townOf(page),
    beyond: goesBeyondShillong(page),
    updated: SEO_CONTENT_UPDATED,
    related: getRelatedPages(page.slug).filter((p) => isIndexableSEOSlug(p.slug, p)).map((p) => ({ slug: p.slug, h1: p.h1 })),
    // The 9 pages that follow this one in its category, wrapping round: every guide gets links from
    // its 9 neighbours instead of the same first 9 pages getting all of them (GSC, 10 Dec 2026:
    // many guides were linked only from /guides and sat in "Discovered - not indexed").
    sameCat: ringAfter(getPagesByCategory(page.category).filter((p) => isIndexableSEOSlug(p.slug, p)), page.slug, 9).map((p) => ({ slug: p.slug, h1: p.h1 })),
    transit: transitFor(page),
    wheel: getWheelLinks(page.slug).filter((l) => !serviceCoverageReason({ slug: l.slug })).map((l) => ({ slug: l.slug, label: l.label })),
  };
}

/** The n items after `slug` in `list`, wrapping round (excludes the page itself). */
export function ringAfter<T extends { slug: string }>(list: T[], slug: string, n: number): T[] {
  const i = list.findIndex((p) => p.slug === slug);
  const rest = i < 0 ? list : [...list.slice(i + 1), ...list.slice(0, i)];
  return rest.filter((p) => p.slug !== slug).slice(0, n);
}

// ---------- A–Z directory (/guides) ----------

export function guidesPayload() {
  return { groups: guideDirectory() };
}

