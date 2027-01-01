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
import { coverKey, paintedAvifSet, paintedOriginal, showsOriginal, WIDE_PAINTED } from '@/data/paintedCovers';
import { getDestinationImages } from '@/data/meghalayaDestinations';
import appCssText from '../styles.css?inline';
import { routeHero } from '@/data/routeHeroes';
import { pageScene } from '@/data/tourScenes';
import { sceneAvifSet, type SceneName } from '@/components/v2/SceneArt';
import { TOPIC_SCENES, TOPIC_SIZES } from '@/data/topicScenes';
import { guidesPayload } from '@/lib/seo/guidePageData';
import { avifSrcSet, responsiveImage } from '@/data/cdnImages';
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

const avifPreloadTag = (srcset: string, sizes: string) =>
  `<link rel="preload" as="image" type="image/avif" imagesrcset="${attr(srcset)}" imagesizes="${attr(sizes)}" fetchpriority="high"/>`;
const scenePreloadTag = (name: SceneName, sizes: string) => avifPreloadTag(sceneAvifSet(name), sizes);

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
    const first = guidesPayload().groups[0];
    return first ? scenePreloadTag(TOPIC_SCENES[first.label] ?? 'journey', TOPIC_SIZES) : '';
  }
  if (path === '/guides/things-to-do-in-meghalaya') return avifPreloadTag(paintedAvifSet('laitlum-wide', WIDE_PAINTED['laitlum-wide'][1]), '100vw');
  const scene = pageScene(path);
  if (path === '/stays/cherrapunji-homestay') return imagePreload(SOHRA_COVER.src, '(max-width: 768px) 100vw, 45vw');
  if (scene) {
    const attraction = /^\/destinations\/meghalaya\/[^/]+\/([^/]+)$/.exec(path)?.[1];
    const own = attraction ? getDestinationImages(attraction, 6).find((i) => !i.src.endsWith('placeholder.svg') && !/regional scene/.test(i.alt))?.src : routeHero(path)?.src;
    const painted = coverKey(path, own);
    if (painted && showsOriginal(painted)) return imagePreload(paintedOriginal(painted), '(max-width: 768px) 100vw, 45vw');
    return painted ? avifPreloadTag(paintedAvifSet(painted), '(max-width: 768px) 100vw, 45vw') : scenePreloadTag(scene, '(max-width: 768px) 100vw, 45vw');
  }
  const hero = routeHero(path);
  return hero ? imagePreload(hero.src, '(max-width: 768px) 100vw, 45vw') : '';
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
