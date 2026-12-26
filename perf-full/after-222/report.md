# Full-site performance — after-222 (2026-12-26T09:05 UTC)

Pages: 501. Lab profile: mid-range phone, Slow 4G, 4x CPU, cold cache (warm = repeat visit).

| Measure | Value |
|---|---|
| Lab LCP median / p75 / p95 | 1.65 s / 2.02 s / 2.43 s |
| Pages with good LCP (≤ 2.5 s) | 97% (poor > 4 s: 0%) |
| FCP median / TTFB median | 0.46 s / 171 ms |
| Pages with CLS > 0.1 | 0 |
| Data per first visit / repeat visit (median) | 564 KB / 53 KB |
| JavaScript (median) | 399 KB in 62 files |
| PageSpeed score median (p25) | 100 (100); 100% of pages ≥ 90 |
| PageSpeed LCP / FCP / TBT median | 1.05 s / 0.95 s / 0 ms |
| Static files without long caching | 194 |

## By template

| Template | Pages | Lab LCP med / p75 | Good LCP | PSI score med (min) | PSI LCP med | KB first / repeat |
|---|---|---|---|---|---|---|
| sitemap-destinations | 83 | 1.69 s / 2.09 s | 99% | 100 (93) | 1.88 s | 582 / 50 |
| sitemap-dining | 7 | 1.65 s / 1.67 s | 100% | 100 (98) | 1.05 s | 556 / 50 |
| sitemap-guides | 170 | 0.57 s / 1.82 s | 99% | 100 (93) | 0.97 s | 558 / 52 |
| sitemap-hostel | 37 | 1.88 s / 2.12 s | 100% | 100 (99) | 1.05 s | 569 / 63 |
| sitemap-misc | 8 | 0.48 s / 1.76 s | 100% | 100 (100) | 1.05 s | 559 / 53 |
| sitemap-programmatic | 22 | 0.47 s / 1.64 s | 100% | 100 (95) | 0.99 s | 557 / 51 |
| sitemap-static | 61 | 1.56 s / 1.92 s | 100% | 100 (94) | 1.05 s | 561 / 57 |
| sitemap-tour-packages | 61 | 2.14 s / 2.46 s | 82% | 99 (90) | 2.03 s | 686 / 52 |
| sitemap-tours | 52 | 1.74 s / 2.06 s | 98% | 100 (96) | 1.11 s | 561 / 55 |

## Most common PageSpeed opportunities

- Reduce unused JavaScript — 486 pages, ~0 ms LCP saving each
- Use efficient cache lifetimes — 437 pages, ~106 ms LCP saving each
- Improve image delivery — 69 pages, ~13 ms LCP saving each
- Image elements do not have explicit `width` and `height` — 6 pages, ~0 ms LCP saving each
- Reduce initial server response time — 4 pages, ~588 ms LCP saving each
- Document request latency — 4 pages, ~588 ms LCP saving each
- Minimize main-thread work — 1 pages, ~0 ms LCP saving each

## Slowest pages (lab LCP)

- /tours/madurai-rameswaram-kanyakumari-temple-trail — 3.19 s (IMG /img/sp/tour-90-828.avif)
- /tours/munnar-vagamon-thekkady-hills — 3.03 s (IMG /img/pl/tour-96-828.avif)
- /tours/phe-phe-moopun-waterfalls-adventure — 2.94 s (IMG /img/sp/tour-7-828.avif)
- /tours/ooty-kodaikanal-munnar-three-hill-stations — 2.86 s (IMG /img/pl/tour-100-828.avif)
- /tours/assam-wildlife-tea-heritage — 2.83 s (IMG /img/px/tour-22-828.avif)
- /tours/meghalaya-adventure-couple-circuit — 2.81 s (IMG /img/pl/vx-root-bridge-828.avif)
- /tours/double-decker-root-bridge-cherrapunji — 2.80 s (IMG /img/px/tour-1-828.avif)
- /tours/romantic-meghalaya-escape — 2.74 s (IMG /img/pl/couple-meghalaya-1-828.avif)
- /guides/things-to-do-in-meghalaya — 2.71 s (IMG /img/pl/vx-nohkalikai-828.avif)
- /destinations/meghalaya/shillong/david-scott-trail — 2.70 s (IMG /img/pl/dest-david-scott-trail-828.avif)
- /tours/wari-chora-hidden-gem-of-meghalaya — 2.64 s (IMG /img/o/xtsy-wari-chora-828.avif)
- /tours/trichy-thanjavur-velankanni — 2.60 s (IMG /img/pl/tour-103-828.avif)
- /guides/2-day-nagaland-itinerary — 2.55 s (IMG /img/pl/vx-kohima-828.avif)
- /guides/bike-trip-kohima — 2.54 s (IMG /img/pl/vx-kohima-828.avif)
- /tours/ooty-coonoor-nilgiri-mountain-railway — 2.53 s (IMG /img/sp/tour-86-828.avif)

## Lowest PageSpeed scores

- /tours/nepal-himalayan-culture-trek-lite — 90 (LCP 3.61 s)
- /guides/2-day-assam-itinerary — 93 (LCP 3.23 s)
- /guides/guwahati-to-bomdila — 93 (LCP 3.23 s)
- /destinations/meghalaya/tura/tura-peak — 93 (LCP 3.23 s)
- /destinations/nagaland/dimapur — 93 (LCP 3.23 s)
- /destinations/tripura/unakoti — 93 (LCP 3.23 s)
- /tours/dravidian-architecture-masterclass — 93 (LCP 3.23 s)
- /tours/4n-5d-shillong-meghalaya-tour — 93 (LCP 3.23 s)
- /destinations/arunachal-pradesh — 94 (LCP 3.09 s)
- /destinations/meghalaya/jowai/phe-phe-falls — 94 (LCP 3.16 s)
- /tours/7n-8d-tawang-tour — 94 (LCP 3.08 s)
- /tours/budget-trip-to-meghalaya — 94 (LCP 3.08 s)
- /tours/krang-suri-waterfall-budget-getaway — 94 (LCP 3.15 s)
- /destinations/meghalaya/shillong/wards-lake — 95 (LCP 2.85 s)
- /destinations/tripura/agartala — 95 (LCP 2.93 s)

## Console errors
