/**
 * Which programmatic SEO pages Google should index.
 *
 * "Hostel/homestay/glamping in <town> today / tonight / tomorrow / this weekend /
 * last minute / now" pages for towns where XTSY has no property are near-duplicate
 * doorway pages (Google spam policy: doorway abuse / scaled content). They stay
 * reachable for visitors (URLs unchanged) but are served `noindex, follow` and
 * left out of sitemaps, so their link equity flows to the main town guide.
 * Shillong variants stay indexable: XTSY really has live beds there.
 */
import { serviceCoverageReason, type CoveragePage } from './seoServiceCoverage';

const TIME_VARIANT = /-(today|tonight|this-weekend|tomorrow|last-minute|now)$/;
const STAY_PREFIX = /^(hostel|homestay|glamping|hotel)s?-in-/;

/**
 * Template trip pages taken out of Google (owner, 22 Dec 2026): family-tour, team-outing, company-offsite,
 * romantic-getaway and long-stay variants were "discovered/crawled - not indexed" in Search Console and
 * described services XTSY does not run (no group tours; stays only at the hostel, Sohra and Shnonpedeng). URLs keep working.
 */
const RETIRED_TEMPLATE = /^(family-tour|team-outing|company-offsite|romantic-getaway|digital-nomad-stay|long-stay|monthly-stay|remote-work-stay)-/;
const RETIRED_TEMPLATE_SLUGS = new Set(['workation-meghalaya', 'corporate-retreat-meghalaya']);

/** Already indexed by Google on 22 Dec 2026, so they stay. */
const KEEP_INDEXED = new Set(['long-stay-hostel-shillong']);

export function isRetiredTemplateSlug(slug: string): boolean {
  return !KEEP_INDEXED.has(slug) && (RETIRED_TEMPLATE.test(slug) || RETIRED_TEMPLATE_SLUGS.has(slug));
}

export function isConsolidatedSEOSlug(slug: string): boolean {
  return (STAY_PREFIX.test(slug) && TIME_VARIANT.test(slug) && !slug.includes('shillong')) || isRetiredTemplateSlug(slug);
}

/** Near-identical twin pages: reachable, but canonical to (and replaced in sitemaps by) the named slug. */
export const CANONICAL_TWIN: Readonly<Record<string, string>> = {
  'hostel-in-shillong-today': 'hostels-in-shillong-today',
};

export function isIndexableSEOSlug(slug: string, page?: CoveragePage): boolean {
  return !isConsolidatedSEOSlug(slug) && !CANONICAL_TWIN[slug] && !serviceCoverageReason(page ?? { slug });
}
