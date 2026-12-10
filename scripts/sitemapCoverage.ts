import { isIndexableSEOSlug } from '../src/data/seoIndexPolicy';
import { isRemovedGuide } from '../src/data/removedPages';
import type { CoveragePage } from '../src/data/seoServiceCoverage';

/** Historical recovery lists must respect today's indexing policy, not override it. */
export function checkSitemapCoverage(
  recoverySlugs: readonly string[],
  includedSlugs: ReadonlySet<string>,
  pages: readonly CoveragePage[],
) {
  const pagesBySlug = new Map(pages.map((page) => [page.slug, page]));
  const required: string[] = [];
  const excluded: string[] = [];
  for (const slug of new Set(recoverySlugs)) {
    // Dropped/merged guides now 301 elsewhere, so they must not be required.
    if (!isRemovedGuide(slug) && isIndexableSEOSlug(slug, pagesBySlug.get(slug))) required.push(slug);
    else excluded.push(slug);
  }
  return { required, excluded, missing: required.filter((slug) => !includedSlugs.has(slug)) };
}