/**
 * First paint without waiting for the stylesheet.
 *
 * On a phone on slow 4G the site's stylesheet (33 KB compressed) competes with ~400 KB of scripts
 * and only finishes ~2.3 s in; until then nothing is painted, so text-first pages showed their
 * first words at ~2.3 s (lab LCP audit, 26 Nov 2026). Server-rendered HTML pages now carry the same
 * stylesheet inline in <head>, so the browser can paint as soon as the HTML arrives, and the linked
 * copy is switched on only after the page has loaded. Both hold the same
 * rules, so nothing looks different; only the order of arrival changes.
 *
 * Server only (imported from src/server.ts): the CSS text never enters the browser's scripts.
 */
import { coverKey, photoFile } from '@/data/photoLibrary';
import { getDestinationImages } from '@/data/meghalayaDestinations';
import appCssText from '../styles.css?inline';
import { routeHero } from '@/data/routeHeroes';
import { TOPIC_PHOTOS, TOPIC_SIZES } from '@/data/topicPhotos';
import { guidesPayload } from '@/lib/seo/guidePageData';
import { avifSrcSet, responsiveImage } from '@/data/cdnImages';
import { IMG, first } from '@/data/v2Images';
import { SOHRA_COVER } from '@/data/cherrapunjiHomestay';
import { pruneCss } from './cssPrune';
import { heroFirst } from './pageCache';
// Source text of the parts that appear only after the page starts up (never in the server HTML):
// their class names are kept in the first-paint styles so they never show unstyled.
import consentSrc from '../components/consent/ConsentModal.tsx?raw';
import whatsappSrc from '../components/FloatingWhatsApp.tsx?raw';
import celebrationSrc from '../components/v2/Celebration.tsx?raw';
import helplineSrc from '../components/helpline/HelplineLauncher.tsx?raw';
import waAnchorSrc from '../components/WaAnchor.tsx?raw';
import buttonSrc from '../components/ui/button.tsx?raw';
import switchSrc from '../components/ui/switch.tsx?raw';

/** Classes kept in every page's first-paint styles: start-up UI plus classes scripts put on the page. */
export const ALWAYS_KEEP: ReadonlySet<string> = new Set(
  [consentSrc, whatsappSrc, celebrationSrc, helplineSrc, waAnchorSrc, buttonSrc, switchSrc, 'hydrated dark public-design initial-load']
    .flatMap((text) => text.split(/[\s"'`{}()]+/))
    .filter((t) => t.length > 1 && t.length < 80),
);

const LINK = /<link rel="stylesheet" href="(\/assets\/styles-[A-Za-z0-9_-]+\.css)"([^>]*)\/?>/;
/** Give up looking after this much HTML (the link sits in <head>, well inside it). */
const MAX_SCAN = 256 * 1024;

/**
 * The linked copy, parked until the page has loaded: its address waits in data-href (browsers fetch
 * even a disabled stylesheet), so its 29 KB never competes with the hero photo and fonts; the
 * inline copy already styles the page. After "load" the address goes back and it is an ordinary,
 * loaded stylesheet for the app (exported for tests).
 */
export function deferredLink(href: string, rest: string): string {
  return `<link rel="stylesheet" data-href="${href}"${rest.replace(/\s*\/$/, '')} data-deferred-css/>`;
}
// The full stylesheet is switched on after "load", or at the visitor's first tap, key press or
// scroll if that comes sooner, so anything they open is styled from the complete sheet.
const ENABLE_AFTER_LOAD = `<script>(function(){var d=0,e=['pointerdown','keydown','touchstart','scroll'];function g(){if(d)return;d=1;document.querySelectorAll('link[data-deferred-css]').forEach(function(l){l.href=l.getAttribute('data-href')})}addEventListener('load',function(){setTimeout(g,0)});e.forEach(function(n){addEventListener(n,g,{once:true,passive:true,capture:true})})})()</script>`;

/** The inline copy of the stylesheet (exported for tests). "</style" can never end it early. */
export function inlineStyle(css = appCssText): string {
  return `<style data-inline-css>${css.replace(/<\/style/gi, '<\\/style')}</style>`;
}

const attr = (v: string) => v.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

/** Same as COVER_SIZES in RouteHeroCard.tsx. */
const COVER_SIZES = '(max-width: 768px) 100vw, 45vw';
const BISTRO_SIZES = '(min-width: 1024px) 45vw, 100vw';
/** Tour and guide addresses with a page of their own, whose cover is <PageCover>. */
const FIXED_COVERS = /^\/tours\/(backpacking-india|3-day-meghalaya-itinerary|5-day-meghalaya-itinerary|budget-trip-to-meghalaya|meghalaya-adventure-tour|motorbike-expedition-northeast-india|4x4-expedition-meghalaya|meghalaya-couple-tour-package|meghalaya-tour-packages|plan-trip-with-ai|shillong-tour-package|xtsy-rentals|destination-wedding-shillong)$|^\/guides\/(best-time-to-visit-meghalaya|hidden-places-in-meghalaya|meghalaya-festivals|places-to-visit-in-meghalaya|meghalaya-waterfalls|meghalaya-caves|meghalaya-villages|meghalaya-viewpoints)$/;

function imagePreload(src: string, sizes: string): string {
  const opt = responsiveImage(src);
  const avif = opt?.avifSrcSet ?? avifSrcSet(opt?.srcSet);
  if (opt && avif) return `<link rel="preload" as="image" type="image/avif" imagesrcset="${attr(avif)}" imagesizes="${attr(sizes)}" fetchpriority="high"/>`;
  return `<link rel="preload" as="image" href="${attr(opt?.src ?? src)}"${opt ? ` imagesrcset="${attr(opt.srcSet)}" imagesizes="${attr(sizes)}"` : ''} fetchpriority="high"/>`;
}

/**
 * A head preload for the largest photo of pages whose photo sits in the body with no preload of
 * its own, so it starts before the inline stylesheet's bytes. Same AVIF set and sizes as the <img>,
 * so the browser fetches it once.
 * - The photo card beside the heading on many guide pages (src/data/routeHeroes.ts, RouteHeroCard).
 * - The first topic card on /guides (the largest thing on a phone's first screen).
 */
export function routeHeroPreload(pathname: string): string {
  const path = pathname.replace(/\/+$/, '') || '/';
  if (path === '/guides') {
    const first = TOPIC_PHOTOS[guidesPayload().groups[0]?.label ?? ''];
    return first ? imagePreload(photoFile(first), TOPIC_SIZES) : '';
  }
  if (path === '/guides/things-to-do-in-meghalaya') return imagePreload(photoFile('vx-laitlum'), '100vw');
  if (path === '/stays/cherrapunji-homestay') return imagePreload(SOHRA_COVER.src, COVER_SIZES);
  if (path === '/tab-bistro') return imagePreload(first(IMG.bistro), BISTRO_SIZES);
  if (path === '/tab-bistro/catering') return imagePreload(IMG.bistro[1] ?? '', BISTRO_SIZES);
  const attraction = /^\/destinations\/meghalaya\/[^/]+\/([^/]+)$/.exec(path)?.[1];
  const own = attraction ? getDestinationImages(attraction, 6).find((i) => !i.src.endsWith('placeholder.svg') && !/regional scene/.test(i.alt))?.src : routeHero(path)?.src;
  // Single tours, expeditions, weddings and most guides put their cover's preload in their own head.
  const cover = /^\/(tours\/|expeditions|guides\/)/.test(path) && !FIXED_COVERS.test(path) ? null : coverKey(path, own);
  if (cover) return imagePreload(photoFile(cover), COVER_SIZES);
  const hero = routeHero(path);
  return hero ? imagePreload(hero.src, COVER_SIZES) : '';
}

/**
 * Rewrites an HTML response's <head>: the stylesheet link stops blocking, and the stylesheet goes
 * inline just before </head>, after the hero-image, font and script preloads, so the browser has
 * already started those when the CSS bytes arrive. Anything else passes through untouched.
 *
 * With `prune`, the whole page is read first and only the rules it uses go inline (src/lib/cssPrune.ts);
 * used for pages the page cache buffers anyway. Without it the full sheet goes inline as the head streams.
 */
export function withInlineStylesheet(response: Response, css = appCssText, extraHead = '', prune = false): Response {
  const type = response.headers.get('content-type') ?? '';
  if (response.status !== 200 || !/^text\/html/i.test(type) || !response.body || !css) return response;
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();
  let buffer = '';
  let done = false;
  const rewrite = (html: string): string => {
    const end = html.search(/<\/head>/i);
    if (end < 0) return html;
    const head = html.slice(0, end);
    const m = LINK.exec(head);
    if (!m) return html;
    const sheet = prune ? pruneCss(css, html, ALWAYS_KEEP) : css;
    const before = head.slice(0, m.index);
    const after = head.slice(m.index + m[0].length);
    const tail = inlineStyle(sheet) + ENABLE_AFTER_LOAD + html.slice(end);
    // Streamed pages: the body is not here yet, so only the order the page came with.
    if (!prune) return before + extraHead + deferredLink(m[1] ?? '', m[2] ?? '') + after + tail;
    const first = heroFirst(before + deferredLink(m[1] ?? '', m[2] ?? '') + after, html, extraHead !== '');
    // After the viewport tag: the photo's size is chosen from the viewport.
    const at = /<meta name="viewport"[^>]*>/i.exec(first.head);
    const cut = at ? at.index + at[0].length : m.index;
    return first.head.slice(0, cut) + extraHead + first.tags + first.head.slice(cut) + tail;
  };
  const body = response.body.pipeThrough(new TransformStream<Uint8Array, Uint8Array>({
    transform(chunk, controller) {
      if (done) { controller.enqueue(chunk); return; }
      buffer += decoder.decode(chunk, { stream: true });
      if (prune) return; // the rules to keep depend on the whole page
      const end = buffer.search(/<\/head>/i);
      if (end < 0 && buffer.length < MAX_SCAN) return; // keep reading until the end of <head>
      done = true;
      controller.enqueue(encoder.encode(rewrite(buffer)));
      buffer = '';
    },
    flush(controller) {
      buffer += decoder.decode();
      if (buffer) controller.enqueue(encoder.encode(done ? buffer : rewrite(buffer)));
    },
  }));
  const headers = new Headers(response.headers);
  headers.delete('content-length');
  return new Response(body, { status: response.status, statusText: response.statusText, headers });
}
