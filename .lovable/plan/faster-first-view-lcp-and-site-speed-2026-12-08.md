# Faster first view (LCP) and site speed

## What real visitors experience now

Measured from visitors to xtsy.one, 1–8 Dec 2026 (75th percentile, Google's "good" limit in brackets):

| Measure | Whole site | Homepage | Readings (site) |
|---|---|---|---|
| Server answers (TTFB) | 2.0 s (0.8 s) | 1.7 s | 1,213 |
| First content appears (FCP) | 3.7 s (1.8 s) | 3.3 s | 1,128 |
| Main content appears (LCP) | 3.7 s (2.5 s) | 3.8 s | 286 |
| Response to taps (INP) | 152 ms (200 ms) | 148 ms | 151 |
| Layout shift (CLS) | 0 (0.1) | 0 | 233 |

Taps and layout stability are already good and are left alone. LCP is almost the same as FCP, so the hero photo is not arriving late: the delay is everything before the first paint. Only the homepage has enough LCP readings (118) to judge on its own; other pages are judged on FCP and TTFB.

## Causes confirmed on the live site

1. Every page sends the whole site stylesheet (164 KB) inside the page before any content. The page head is 182 KB of a 256–312 KB page (43–55 KB compressed), which costs a phone several extra network round trips before anything can show.
2. The shared store for ready-made pages is not working on the live host (it reports "Cache API is not yet supported"). Only 10 pages are built in advance; every other page is rebuilt whenever a fresh server instance handles it. Measured: 0.7–1.2 s rebuilt against 0.13 s ready-made.
3. Every page loads a 223 KB (compressed) startup script plus about 38 further script files requested up front, including the full destination catalogue (23 KB), which compete with the hero photo on a phone connection.
4. The logo is requested ahead of the hero photo in the page head.

## Steps

1. **Send only the styles each page needs first.** Put just the style rules used by that page in the page itself; the full stylesheet keeps loading afterwards exactly as today, so menus, popups and later screens look the same. Aim: page under about 20 KB compressed.
2. **Build more pages in advance.** Add the most visited pages that are identical for every visitor to the explicit ready-made list: /stays, /tab-bistro, the tour and rental pages, and the top guides (about 30–40 pages, picked from visit data). Booking, console, sign-in and guest pages are never included. Stop the failing shared-store attempt so it no longer adds work per request.
3. **Slim the startup script.** Produce a size report of the startup script, then move what the first screen does not need (toasts, tooltips, debug panel, the switched-off sheet hook, the destination catalogue on pages that do not show it) to load after the first paint.
4. **Fix request order.** Hero photo first, logo after; request up front only the script files the first screen uses.
5. **Check before and after.** Run the existing tests and build, open the homepage, a guide, /stays, /tab-bistro and a tour page on phone and laptop widths, and confirm the consent choice, Google Tag Manager start-up and the validated conversion events behave as before. After you publish, re-read the visitor measurements a week later and report the same table.

## What will not change

- Consent, analytics, validation and conversion logic: load order of the consent bootstrap and Tag Manager stays as it is.
- Page addresses, prices, wording, photos and schema.
- No scheduled or background work, and no backend connection.

## Expected result

Steps 1–4 remove work that sits between the server's answer and the first paint, and the rebuild wait on non-prepared pages. A realistic aim is LCP at or under 2.5–3.0 s and FCP near 2.5 s at the 75th percentile. Part of the 1.7 s server-answer time on the already ready-made homepage is the visitor's own mobile connection, which the site cannot change, so the "good" FCP limit of 1.8 s may not be reachable for every visitor.

## Technical details

- Step 1: `src/lib/inlineStylesheet.server.ts` — parse the built stylesheet once per instance into rules; per response keep `@layer`/`@theme`/`:root`/`@font-face`/keyframes actually referenced, and class rules whose class tokens occur in the rendered HTML; result stored with the page in `pageCache`. The parked `data-href` full stylesheet stays. Unit test: every class in a rendered page has its rule inline; reduced-motion and hero rules always kept.
- Step 2: `vite.config.ts` `tanstackStart.pages` explicit list only (`crawlLinks` and auto-discovery stay off; router keeps `trailingSlash: "preserve"`). `src/lib/pageCache.ts`: skip `caches.default` once it has thrown the unsupported error; memory cache unchanged.
- Step 3: `ANALYZE_BUNDLE=1` build for the report; candidates in `src/routes/__root.tsx` (`Toaster`, `Sonner`, `TooltipProvider`, `PerformanceMonitor`, `OptionalConsentDebugPanel`, `useSheetDoorbell`, `BookingPolicyGate`, `FloatingWhatsApp`) and shared chunks pulling `meghalayaDestinations`, `routing`, `signaturePackages`. `ConsentModal`, `CONSENT_BOOTSTRAP_SCRIPT` and `GTM_CONSENT_LOADER_SCRIPT` are not moved. Browser-only lazy imports go through `createClientOnlyFn` per the project rule.
- Step 4: head order in `__root.tsx` / `routeHeroPreload`; drop the logo `preload` (it is a small in-flow image) unless the check shows it is the LCP element on some page.
- Step 5: Playwright at 390 px and 1280 px; compare transferred HTML bytes and request waterfall before/after; AGENTS.md rules updated for the inline-styles and prerender-list decisions.
