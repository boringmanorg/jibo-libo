# Full-site performance — audit-2026-12-25 (2026-12-24T22:06 UTC)

Pages: 488. Lab profile: mid-range phone, Slow 4G, 4x CPU, cold cache (warm = repeat visit).

| Measure | Value |
|---|---|
| Lab LCP median / p75 / p95 | 1.94 s / 2.40 s / 3.28 s |
| Pages with good LCP (≤ 2.5 s) | 82% (poor > 4 s: 1%) |
| FCP median / TTFB median | 0.50 s / 172 ms |
| Pages with CLS > 0.1 | 10 |
| Data per first visit / repeat visit (median) | 584 KB / 579 KB |
| JavaScript (median) | 405 KB in 61 files |
| PageSpeed score median (p25) | 100 (99); 98% of pages ≥ 90 |
| PageSpeed LCP / FCP / TBT median | 1.20 s / 0.95 s / 1 ms |
| Static files without long caching | 278 |

## By template

| Template | Pages | Lab LCP med / p75 | Good LCP | PSI score med (min) | PSI LCP med | KB first / repeat |
|---|---|---|---|---|---|---|
| sitemap-destinations | 83 | 2.34 s / 2.82 s | 63% | 99 (81) | 2.11 s | 660 / 632 |
| sitemap-dining | 7 | 1.77 s / 1.80 s | 100% | 100 (100) | 1.05 s | 561 / 556 |
| sitemap-guides | 170 | 0.60 s / 2.18 s | 85% | 100 (92) | 1.10 s | 582 / 577 |
| sitemap-hostel | 37 | 2.03 s / 2.30 s | 97% | 100 (98) | 1.05 s | 578 / 575 |
| sitemap-misc | 8 | 1.73 s / 2.32 s | 100% | 100 (95) | 1.74 s | 589 / 583 |
| sitemap-programmatic | 22 | 1.02 s / 1.79 s | 95% | 100 (100) | 1.05 s | 570 / 564 |
| sitemap-static | 58 | 1.94 s / 2.31 s | 88% | 100 (82) | 1.12 s | 579 / 576 |
| sitemap-tour-packages | 51 | 2.37 s / 2.54 s | 71% | 97 (92) | 2.63 s | 699 / 698 |
| sitemap-tours | 52 | 1.97 s / 2.30 s | 83% | 100 (98) | 1.20 s | 584 / 577 |

## Most common PageSpeed opportunities

- Reduce unused JavaScript — 480 pages, ~4 ms LCP saving each
- Use efficient cache lifetimes — 430 pages, ~173 ms LCP saving each
- Improve image delivery — 148 pages, ~125 ms LCP saving each
- Image elements do not have explicit `width` and `height` — 44 pages, ~0 ms LCP saving each
- Reduce initial server response time — 10 pages, ~675 ms LCP saving each
- Document request latency — 10 pages, ~675 ms LCP saving each
- Minimize main-thread work — 2 pages, ~0 ms LCP saving each
- Avoid enormous network payloads — 1 pages, ~0 ms LCP saving each

## Slowest pages (lab LCP)

- /guides/things-to-do-in-meghalaya — 6.33 s (IMG /img/pl/vx-nohkalikai-1280.webp)
- /guides/meghalaya-photo-gallery — 5.61 s (IMG /img/pl/dest-shillong-peak-1280.webp)
- /tours/meghalaya-adventure-tour — 4.64 s (IMG /img/pl/vx-root-bridge-1280.webp)
- /destinations/meghalaya/shillong/david-scott-trail — 4.48 s (IMG /img/pl/dest-david-scott-trail-828.avif)
- /destinations/meghalaya/cherrapunji — 4.19 s (IMG /img/pl/vx-nohkalikai-828.avif)
- /tours/meghalaya-adventure-couple-circuit — 4.02 s (IMG /img/pl/vx-root-bridge-828.avif)
- /tours/4x4-expedition-meghalaya — 3.68 s (IMG /img/pl/vx-dawki-1280.webp)
- /guides/meghalaya-caves — 3.67 s (IMG /img/pl/vx-mawsmai-828.avif)
- /guides/paro-tigers-nest-trek — 3.66 s (IMG /img/pl/nb-tigers-nest-828.avif)
- /destinations/meghalaya/mawsynram/krem-puri — 3.64 s (P We use necessary cookies to run the site. With you)
- /guides/3-day-tripura-itinerary — 3.63 s (IMG /img/pl/town-unakoti-828.avif)
- /destinations/nagaland/dimapur — 3.61 s (IMG /img/pl/town-dimapur-828.avif)
- /destinations/meghalaya/shillong/bishop-falls — 3.59 s (P We use necessary cookies to run the site. With you)
- /destinations/meghalaya/shillong/sweet-falls — 3.56 s (P We use necessary cookies to run the site. With you)
- /destinations/meghalaya/jowai/tyrshi-falls — 3.54 s (P We use necessary cookies to run the site. With you)

## Lowest PageSpeed scores

- /destinations/meghalaya/mawsynram/krem-puri — 81 (LCP 5.26 s)
- /destinations/meghalaya/jowai/tyrshi-falls — 81 (LCP 5.18 s)
- /destinations/meghalaya/shillong/bishop-falls — 82 (LCP 4.80 s)
- /destinations/meghalaya/shillong/sweet-falls — 82 (LCP 4.97 s)
- /guides/meghalaya-photo-gallery — 82 (LCP 4.88 s)
- /tours/meghalaya-adventure-tour — 88 (LCP 3.91 s)
- /destinations/meghalaya/mawlynnong/mawlynnong-village — 89 (LCP 3.75 s)
- /destinations/meghalaya/cherrapunji/krem-mawmluh — 89 (LCP 3.75 s)
- /destinations/meghalaya/cherrapunji/garden-of-caves — 90 (LCP 3.68 s)
- /destinations/nagaland/kohima — 91 (LCP 3.45 s)
- /guides/guwahati-to-bomdila — 92 (LCP 3.40 s)
- /tours/wari-chora-hidden-gem-of-meghalaya — 92 (LCP 3.39 s)
- /destinations/meghalaya/shillong/david-scott-trail — 92 (LCP 3.39 s)
- /destinations/mizoram/phawngpui — 93 (LCP 1.35 s)
- /guides/3-day-tripura-itinerary — 93 (LCP 3.25 s)

## Console errors
