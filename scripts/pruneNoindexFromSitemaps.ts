/**
 * Removes non-indexable URLs from every sitemap in public/: consolidated noindex pages,
 * transactional noindex routes, and registered legacy 301 aliases. Sitemaps should only
 * advertise canonical URLs that resolve directly to an indexable 200 response.
 */
import fs from 'fs';
import path from 'path';
import { isIndexableSEOSlug } from '../src/data/seoIndexPolicy';
import { RECOVERY_REDIRECTS } from '../src/data/seoAffectedSlugs';
import { STATIC_ROUTES } from '../src/utils/seoSlugRegistry';
import { ALL_SEO_PAGES } from '../src/data/seoPages';
import { MOVED_PAGES } from '../src/data/movedPages';

const PUBLIC = path.resolve('public');
const NOINDEX_STATIC_ROUTES = new Set(['book', 'book/select', 'book/campsite', 'gallery', 'install']);
const STATIC_ROUTE_SET = new Set(STATIC_ROUTES.map((route) => route.startsWith('/') ? route.slice(1) : route));
const ACTIVE_GUIDE_SET = new Set(ALL_SEO_PAGES.map((page) => page.slug));
// The guide rule keeps honeymoon pages to Meghalaya; this Kerala tour is allowed (owner, 25 Dec 2026) and indexable.
const KEEP = new Set(['tours/kerala-honeymoon-munnar-thekkady-houseboat']);
let removed = 0;
for (const f of fs.readdirSync(PUBLIC).filter((x) => /^sitemap.*\.xml$/.test(x))) {
  const file = path.join(PUBLIC, f);
  const xml = fs.readFileSync(file, 'utf8');
  const out = xml.replace(/\s*<url>\s*<loc>https:\/\/xtsy\.one\/([^<]*)<\/loc>[\s\S]*?<\/url>/g, (m, slug: string) => {
    const rawSlug = slug.endsWith('/') ? slug.slice(0, -1) : slug;
    if (KEEP.has(rawSlug)) return m;
    // Guide pages live under /guides; indexing rules are keyed by the bare guide slug.
    const cleanSlug = rawSlug.startsWith('guides/') && !STATIC_ROUTE_SET.has(rawSlug) ? rawSlug.slice(7) : rawSlug;
    const isKnownStaticRoute = STATIC_ROUTE_SET.has(cleanSlug);
    // Owner-approved moved pages were indexable at their old address; keep their new address listed.
    const movedFrom = Object.keys(MOVED_PAGES).find((old) => MOVED_PAGES[old] === '/' + cleanSlug)?.slice(1);
    if (movedFrom && isIndexableSEOSlug(movedFrom, ALL_SEO_PAGES.find((page) => page.slug === movedFrom))) return m;
    // Like programmaticPayload, active guide content wins over a stale recovery alias.
    const isRecoveryRedirect = !isKnownStaticRoute && !ACTIVE_GUIDE_SET.has(cleanSlug) && Object.prototype.hasOwnProperty.call(RECOVERY_REDIRECTS, cleanSlug);
    if (!isIndexableSEOSlug(cleanSlug, ALL_SEO_PAGES.find((page) => page.slug === cleanSlug)) || NOINDEX_STATIC_ROUTES.has(cleanSlug) || isRecoveryRedirect || ('/' + cleanSlug) in MOVED_PAGES) {
      removed++;
      return '';
    }
    return m;
  });
  if (out !== xml) fs.writeFileSync(file, out);
}
console.log(`pruned ${removed} noindex/redirect URLs from sitemaps`);
