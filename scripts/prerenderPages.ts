/**
 * The pages built once at publish (vite.config.ts), so visitors and crawlers never wait for a render.
 *
 * Live measurement, 25 Dec 2026: pre-built pages answered in about 0.05 s; pages rendered per visit
 * took 0.6–1.0 s even on repeat, because the page cache lives in each server instance's memory.
 * The list is every page in the sitemaps, so new pages join on their own. A page that cannot be
 * built is skipped and simply rendered per visit as before; it never fails the publish.
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

/** Pages whose words change with the calendar: they must be rendered on the day they are read. */
export const DATED_PAGES: ReadonlySet<string> = new Set([
  '/guides/hostels-in-shillong-today',
  '/guides/hotels-in-shillong-available-now',
  '/guides/shillong-last-minute-stays',
  '/guides/shillong-stay-tonight',
  '/guides/where-to-travel-in-india-right-now',
]);

/** Never pre-built: live, personal or forwarding addresses, and files. */
const NEVER = /^\/(?:book|booking|admin|api|auth|login|signup|profile|user|account|franchise|checkout|payment|search|install)(?:[/-]|$)|\.[a-z0-9]{2,5}$/i;

export function prerenderPaths(publicDir = 'public'): string[] {
  const paths = new Set<string>(['/']);
  if (existsSync(publicDir)) {
    for (const file of readdirSync(publicDir)) {
      if (!/^sitemap-.+\.xml$/.test(file) || file === 'sitemap-images.xml') continue;
      const xml = readFileSync(join(publicDir, file), 'utf8');
      for (const m of xml.matchAll(/<loc>\s*https:\/\/xtsy\.one([^<\s]*)\s*<\/loc>/g)) {
        const path = (m[1] ?? '').replace(/\/+$/, '') || '/';
        if (/[?#&%]/.test(path) || NEVER.test(path) || DATED_PAGES.has(path)) continue;
        paths.add(path);
      }
    }
  }
  return [...paths].sort();
}
