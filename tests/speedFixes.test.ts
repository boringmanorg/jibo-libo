import { describe, expect, it } from 'vitest';
import { existsSync, readdirSync, statSync, readFileSync } from 'node:fs';
import { DATED_PAGES, prerenderPaths } from '../scripts/prerenderPages';
import { heroFirst } from '../src/lib/pageCache';
import { legacyRedirectTarget } from '../src/data/legacyRedirects';

describe('pages built at publish', () => {
  const paths = prerenderPaths();
  it('covers the public site, home first', () => {
    expect(paths[0]).toBe('/');
    expect(paths.length).toBeGreaterThan(450);
    for (const p of ['/tours', '/guides/2-day-shillong-itinerary', '/destinations/meghalaya/dawki', '/stays/experience-by-xtsy']) expect(paths).toContain(p);
  });
  it('leaves out live, dated and forwarding addresses', () => {
    expect(paths.filter((p) => /^\/(book|admin|api|franchise|search)(\/|$)/.test(p))).toEqual([]);
    expect(paths.filter((p) => DATED_PAGES.has(p))).toEqual([]);
    expect(paths.filter((p) => legacyRedirectTarget(p))).toEqual([]);
    expect(paths.filter((p) => /[?#%]|\/$/.test(p) && p !== '/')).toEqual([]);
  });
  it('falls back to the home page alone when the sitemaps are missing', () => {
    expect(prerenderPaths('no-such-folder')).toEqual(['/']);
  });
  it('a failed page never fails the publish', () => {
    const cfg = readFileSync('vite.config.ts', 'utf8');
    expect(cfg).toContain('failOnError: false');
    expect(cfg).toContain('maxRedirects: 0');
    expect(cfg).toContain('__XTSY_BUILD_YEAR__');
  });
});

describe('photo before scripts', () => {
  const js = '<link rel="modulepreload" href="/assets/a.js"/>';
  it('moves the page’s own hero preload out of the head order and lowers script preloads', () => {
    const own = '<link rel="preload" as="image" href="/img/pl/a-828.avif" fetchPriority="high"/>';
    const font = '<link rel="preload" as="font" href="/f.woff2"/>';
    const out = heroFirst(`<head>${js}${own}${font}`, '');
    expect(out.tags).toBe(own);
    expect(out.head).toBe(`<head><link rel="modulepreload" href="/assets/a.js" fetchpriority="low"/>${font}`);
  });
  it('makes one from the first high-priority photo when the page has none', () => {
    const head = `<head>${js}`;
    const body = '</head><body><picture><source type="image/avif" srcSet="/img/pl/a-480.avif 480w, /img/pl/a-828.avif 828w" sizes="100vw"/><img src="/img/pl/a-1280.webp" fetchPriority="high"/></picture>';
    expect(heroFirst(head, head + body).tags).toBe('<link rel="preload" as="image" href="/img/pl/a-480.avif" imagesrcset="/img/pl/a-480.avif 480w, /img/pl/a-828.avif 828w" imagesizes="100vw" type="image/avif" fetchpriority="high"/>');
    expect(heroFirst(head, head + body, true).tags).toBe('');
  });
  it('adds nothing to pages without a main photo', () => {
    const head = `<head>${js}`;
    expect(heroFirst(head, `${head}</head><body><img src="/img/pl/a-828.webp" loading="lazy"/>`).tags).toBe('');
  });
});

describe('photo weight', () => {
  it('no phone-size photo (828 px AVIF) is over 110 KB', () => {
    const heavy: string[] = [];
    for (const d of ['o', 'px', 'sp', 'pl']) for (const f of readdirSync(`public/img/${d}`)) {
      if (f.endsWith('-828.avif') && statSync(`public/img/${d}/${f}`).size > 110 * 1024) heavy.push(`${d}/${f}`);
    }
    expect(heavy).toEqual([]);
  });
  it('nothing downloads full-size photos just to check them', () => {
    expect(existsSync('src/hooks/useValidatedImages.ts')).toBe(false);
    for (const f of ['src/components/ui/photo-gallery.tsx', 'src/components/destinations/DestinationGallery.tsx']) expect(readFileSync(f, 'utf8')).not.toContain('new Image()');
  });
});
