/** SEO audit of 4 Dec 2026, fixes 1–4. */
import { describe, expect, it } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { guidePath } from '@/lib/guidePath';
import { resolveLinkTarget } from '@/data/linkTargets';
import { buildRouteHead } from '@/lib/seo-head';
import { NE_STATES } from '@/data/neTaxonomy';
import { CITY_GUIDES } from '@/data/cityGuides';

describe('internal links skip redirects', () => {
  it('sends retired guide slugs straight to their live page', () => {
    expect(guidePath('meghalaya-3-day-itinerary')).toBe('/tours/3-day-meghalaya-itinerary');
    expect(guidePath('backpacker-hostel-shillong')).toBe('/stays/best-hostel-in-shillong');
    expect(resolveLinkTarget('/guides/meghalaya-3-day-itinerary')).toBe('/tours/3-day-meghalaya-itinerary');
    expect(resolveLinkTarget('/guides/backpacker-hostel-shillong#rooms')).toBe('/stays/best-hostel-in-shillong#rooms');
  });

  it('leaves live guide addresses alone', () => {
    expect(guidePath('things-to-do-in-meghalaya')).toBe('/guides/things-to-do-in-meghalaya');
    expect(resolveLinkTarget('/guides/things-to-do-in-meghalaya')).toBe('/guides/things-to-do-in-meghalaya');
  });

  it('has no link to the retired self check-in page', () => {
    expect(readFileSync('src/pages/v2/CampsiteV2.tsx', 'utf8')).not.toContain('/check-in');
  });
});

describe('every page has a social preview image', () => {
  const og = (h: ReturnType<typeof buildRouteHead>) => h.meta.find((m) => 'property' in m && m.property === 'og:image')?.content;

  it('uses the page image, then the hero, then the hostel photo, always absolute', () => {
    expect(og(buildRouteHead({ path: '/a', title: 't', description: 'd', image: 'https://cdn.example/x.jpg' }))).toBe('https://cdn.example/x.jpg');
    expect(og(buildRouteHead({ path: '/a', title: 't', description: 'd', preloadImage: '/img/o/hero.webp' }))).toBe('https://xtsy.one/img/o/hero.webp');
    expect(og(buildRouteHead({ path: '/a', title: 't', description: 'd' }))).toBe('https://xtsy.one/img/o/xtsy-hostel-front-1280.webp');
  });
});

describe('city pages carry planning notes', () => {
  it('covers every city hub', () => {
    for (const s of NE_STATES) for (const c of s.cities) expect(CITY_GUIDES[`${s.slug}/${c.slug}`], `${s.slug}/${c.slug}`).toBeTruthy();
  });

  it('only calls the New Shillong hostel and the Shnonpedeng camp our own stays', () => {
    for (const [k, g] of Object.entries(CITY_GUIDES)) {
      if (/our own stay/.test(g.stay)) expect(g.stay, k).toMatch(/New Shillong Township/);
    }
  });
});

describe('expedition pages have distinct headings', () => {
  it('names the vehicle in the heading', () => {
    expect(readFileSync('src/pages/v2/ExpeditionsV2.tsx', 'utf8')).toMatch(/by \$\{label\.toLowerCase\(\)\}/);
  });
});

describe('check-in times match ZimmerStack', () => {
  it('uses check-in 12:00 and check-out 11:00 everywhere', async () => {
    const { PROPERTY_CHECK_IN, PROPERTY_CHECK_OUT } = await import('@/data/brandFacts');
    expect([PROPERTY_CHECK_IN, PROPERTY_CHECK_OUT]).toEqual(['12:00', '11:00']);
    for (const f of ['src/data/siteSchemas.ts', 'src/lib/seo/programmaticSeo.ts', 'src/pages/v2/experienceData.ts']) {
      const s = readFileSync(f, 'utf8');
      expect(s, f).toMatch(/checkinTime: ["']12:00["']/);
      expect(s, f).toMatch(/checkoutTime: ["']11:00["']/);
    }
  });
});

describe('no page text gives the old check-in or check-out time', () => {
  it('has no 11:00 check-in or 10 AM check-out in guide copy', () => {
    const s = readFileSync('src/data/seoPages.ts', 'utf8');
    expect(s).not.toMatch(/check-in is 11:00|check-out 10:00|check out[^.]{0,30}by 10 ?AM/i);
  });
});

describe('no full-width photo band at the top of pages', () => {
  it('the site header no longer renders a photo band', () => {
    expect(readFileSync('src/components/v2/SiteHeader.tsx', 'utf8')).not.toMatch(/RouteHeroBand/);
  });
});

describe('internet is described as stable business internet', () => {
  it('makes no speed claim (owner, 4 Dec 2026)', () => {
    for (const f of ['src/pages/v2/WorkationV2.tsx', 'src/data/seoPageFactory.ts', 'src/data/seoPages.ts', 'src/data/rooms/xtsy270.ts', 'src/data/roomInventory.ts']) {
      expect(readFileSync(f, 'utf8'), f).not.toMatch(/\d+\+?\s?mbps|high-speed|fast wi-?fi/i);
    }
  });
});

describe('XTSY is not positioned as a budget option', () => {
  it('no budget wording about XTSY stays; tour and itinerary copy may say budget-friendly (owner, 4 Dec 2026)', () => {
    for (const f of ['src/data/stayHub.ts', 'src/data/seoPageFactory.ts', 'src/components/ShillongHostelLinkBlock.tsx', 'src/data/meghalayaDestinations.ts']) {
      expect(readFileSync(f, 'utf8'), f).not.toMatch(/most trusted budget|budget-friendly (bed|hostel)|most affordable backpacker|an affordable, (central|well-located)/i);
    }
  });
});

describe('workation amenities are the confirmed ones', () => {
  it('lists printing, scanning and daily housekeeping but not the unconfirmed extras (owner, 4 Dec 2026)', () => {
    const s = readFileSync('src/pages/v2/WorkationV2.tsx', 'utf8');
    expect(s).toMatch(/Printing and scanning/);
    expect(s).toMatch(/Daily housekeeping/);
    expect(s).not.toMatch(/meeting rooms|ergonomic|networking nights|coffee and tea all day/i);
    expect(readFileSync('src/data/seoPageFactory.ts', 'utf8')).not.toMatch(/ergonomic|weekly housekeeping/i);
  });
});

describe('no other hostels are named on the site', () => {
  // Owner, 5 Dec 2026: Zostel Shillong may be named as a distance landmark in the New Shillong guide, never in a comparison page.
  it('has no Zion, Zostel, Isabella or Stargaze Hostel page, mention or sitemap entry; old addresses redirect (owner, 4 Dec 2026)', async () => {
    for (const f of ['src/data/seoPagesExpansion.ts', 'src/data/seoPagesOverridesBottom50.ts', 'public/sitemap-hostel.xml', 'public/search-pages.json', 'public/seo-slim-map.json', 'scripts/generateSEOInlineScript.ts', 'scripts/generate-sitemaps.ts']) {
      // The hostel-near-zostel-shillong distance page (owner, 5 Dec 2026) is the one allowed mention.
      // Owner, 12 Dec 2026: the one factual comparison page (/guides/hostels-in-shillong-compared) may name Zostel.
      const withoutComparison = readFileSync(f, 'utf8').replace(/\{[^{}]*hostels-in-shillong-compared[^{}]*\}/g, '').replace(/"hostels-in-shillong-compared":\{[^{}]*\}/g, '');
      expect(withoutComparison.replace(/"[^"]*(?:Zostel Shillong|zostel-shillong)[^"]*"/g, '').replace(/hostel-near-zostel-shillong/g, ''), f).not.toMatch(/zion|zostel|isabella|stargaze[ -]hostel/i);
    }
    const { legacyRedirectTarget } = await import('@/data/legacyRedirects');
    for (const slug of ['zion-backpackers-vs-xtsy', 'isabella-hostel-vs-xtsy', 'stargaze-hostel-vs-xtsy']) {
      expect(legacyRedirectTarget(`/guides/${slug}`)).toBe('/stays/best-hostel-in-shillong');
    }
  });
});

describe('pages the owner removed on 4 Dec 2026', () => {
  it('redirect, and appear in no sitemap, page list or related links', async () => {
    const { REMOVED_GUIDES } = await import('@/data/removedPages');
    const { legacyRedirectTarget } = await import('@/data/legacyRedirects');
    const { ALL_SEO_PAGES } = await import('@/data/seoPages');
    const live = new Set(ALL_SEO_PAGES.map((p) => p.slug));
    const sitemaps = ['hostel', 'dining', 'tours', 'programmatic', 'static', 'guides'].map((n) => readFileSync(`public/sitemap-${n}.xml`, 'utf8')).join('');
    for (const [slug, target] of Object.entries(REMOVED_GUIDES)) {
      expect(legacyRedirectTarget(`/guides/${slug}`), slug).toBe(target);
      expect(live.has(slug), slug).toBe(false);
      expect(sitemaps.includes(`/guides/${slug}<`), slug).toBe(false);
    }
    expect(legacyRedirectTarget('/guides/group-tour-tura')).toBe('/tours');
    expect(legacyRedirectTarget('/stays/partner-stays')).toBe('/stays');
    expect(sitemaps).not.toContain('/stays/partner-stays');
    for (const p of ALL_SEO_PAGES) for (const r of p.relatedSlugs) expect(REMOVED_GUIDES[r], `${p.slug} → ${r}`).toBeUndefined();
  });
});

describe('best hostel page carries quotable facts (SEO plan, 5 Dec 2026)', () => {
  it('lists the key facts from shared data and puts the Hostel entity in the page schema', async () => {
    const { hostelFacts, stayHubSchema } = await import('@/data/stayHub');
    const { GOOGLE_RATING, PROPERTY_ADDRESS } = await import('@/data/brandFacts');
    const facts = Object.fromEntries(hostelFacts().map((f) => [f.k, f.v]));
    expect(facts.Address).toBe(PROPERTY_ADDRESS);
    expect(facts['Google rating']).toContain(String(GOOGLE_RATING.count));
    expect(facts['Check-in / check-out']).toBe('12 PM / 11 AM');
    const graph = (stayHubSchema('hostels')[0] as { '@graph': { '@type': string }[] })['@graph'];
    expect(graph.map((n) => n['@type'])).toContain('Hostel');
  });
});

describe('copy-cat pages merged into one strong page (SEO plan step 3, 5 Dec 2026)', () => {
  it('301s each merged page to a live page and keeps it out of sitemaps and page lists', async () => {
    const { MERGED_GUIDES } = await import('@/data/removedPages');
    const { legacyRedirectTarget } = await import('@/data/legacyRedirects');
    const { ALL_SEO_PAGES } = await import('@/data/seoPages');
    const live = new Set(ALL_SEO_PAGES.map((p) => p.slug));
    const sitemaps = ['hostel', 'programmatic', 'guides'].map((n) => readFileSync(`public/sitemap-${n}.xml`, 'utf8')).join('');
    const { removedGuideTarget } = await import('@/data/removedPages');
    for (const [slug, target] of Object.entries(MERGED_GUIDES)) {
      // A target merged again later (11 Dec 2026 restaurant consolidation) is followed in one hop.
      const final = (target.startsWith('/guides/') && removedGuideTarget(target.slice(8))) || target;
      expect(legacyRedirectTarget(`/guides/${slug}`), slug).toBe(final);
      expect(live.has(slug), slug).toBe(false);
      expect(sitemaps.includes(`/guides/${slug}<`), slug).toBe(false);
      if (final.startsWith('/guides/')) expect(live.has(final.slice(8)), `${slug} → ${final}`).toBe(true);
    }
    expect(legacyRedirectTarget('/guides/hostel-in-kohima-tonight')).toBe('/destinations/nagaland/kohima');
  });

  it('keeps the Shillong last-minute pages and the merge targets (owner kept them)', async () => {
    const { legacyRedirectTarget } = await import('@/data/legacyRedirects');
    for (const slug of ['hostel-in-shillong-tonight', 'shillong-last-minute-stays', 'meghalaya-monsoon-travel-guide', 'stay-near-iim-shillong', 'stay-near-nehu', 'restaurant-near-iim-shillong']) {
      expect(legacyRedirectTarget(`/guides/${slug}`), slug).toBeNull();
    }
  });
});

describe('no Guwahati stay pages for now (owner, 5 Dec 2026)', () => {
  it('sends every Guwahati stay page to /stays and the Guwahati town guide names no stay there', async () => {
    const { legacyRedirectTarget } = await import('@/data/legacyRedirects');
    const { ALL_SEO_PAGES } = await import('@/data/seoPages');
    const stayWord = /(hostel|hotel|homestay|guesthouse|glamping|stay|accommodation)/;
    expect(ALL_SEO_PAGES.filter((p) => /guwahati/.test(p.slug) && stayWord.test(p.slug) && !/guwahati-to-/.test(p.slug)).map((p) => p.slug)).toEqual([]);
    for (const slug of ['hostel-near-iit-guwahati', 'best-hostel-in-guwahati', 'guesthouse-in-guwahati-tonight', 'hostel-in-guwahati-today']) {
      expect(legacyRedirectTarget(`/guides/${slug}`), slug).toBe('/stays');
    }
    expect(CITY_GUIDES['assam/guwahati'].stay).not.toMatch(/partner|hotel in Guwahati/i);
  });
});

describe('the only accommodation partners are House of XTSY, Sohra and the Shnonpedeng camp (owner, 1 Jan 2027)', () => {
  const PARTNER_STAY = /partner (stay|hotel|homestay|guesthouse|guest house|lodge|cottage|propert|accommodation|network)|trusted (travel |local )?partners?|vetted (accommodation )?partner|via XTSY Partners|booked by XTSY/i;

  it('no page offers a partner stay', async () => {
    const { ALL_SEO_PAGES } = await import('@/data/seoPages');
    expect(ALL_SEO_PAGES.filter((p) => PARTNER_STAY.test(JSON.stringify(p))).map((p) => p.slug)).toEqual([]);
    for (const f of ['src/components/v2/SiteFooter.tsx', 'src/components/v2/home/HomeSections.tsx', 'src/components/v2/StaysPortfolio.tsx', 'src/pages/v2/StaysV2.tsx', 'src/pages/v2/AboutV2.tsx', 'src/pages/v2/TourDetailV2.tsx', 'src/pages/v2/DestinationV2.tsx', 'src/pages/destinations/CityHub.tsx', 'src/lib/travel/places.ts', 'src/lib/travel/planner.ts', 'src/data/cityGuides.ts', 'src/data/brandFacts.ts', 'public/llms.txt', 'public/llms-full.txt']) {
      expect(readFileSync(f, 'utf8').replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, ''), f).not.toMatch(PARTNER_STAY);
    }
  });

  it('sends stay pages for other towns to /stays and TAB Bistro pages for other areas to /tab-bistro', async () => {
    const { legacyRedirectTarget } = await import('@/data/legacyRedirects');
    for (const s of ['best-hostel-in-cherrapunji', 'best-homestay-in-kohima', 'glamping-near-imphal-airport', 'best-budget-stay-in-guwahati']) expect(legacyRedirectTarget(`/guides/${s}`), s).toBe('/stays');
    for (const s of ['restaurant-in-police-bazar', 'tandoor-restaurant-in-laitumkhrah']) expect(legacyRedirectTarget(`/guides/${s}`), s).toBe('/tab-bistro');
    expect(legacyRedirectTarget('/stays/campsite-dawki')).toBeNull();
  });

  it('removing or merging a page never lets another page in through the category caps', async () => {
    const { ALL_SEO_PAGES } = await import('@/data/seoPages');
    const live = new Set(ALL_SEO_PAGES.map((p) => p.slug));
    for (const s of ['winter-in-kohima', 'monsoon-in-gangtok', 'budget-stay-in-shillong-today', 'guesthouse-in-shillong-tonight']) expect(live.has(s), s).toBe(false);
  });
});

describe('no founder or director is named; XTSY Ventures is the brand owner and franchisor (owner, 5 Dec 2026)', () => {
  it('has no personal name of the founder anywhere in the site source or public files', () => {
    const { execSync } = require('node:child_process') as typeof import('node:child_process');
    const out = execSync('grep -rliE "dhayanidhi|amrudheen" src public || true', { encoding: 'utf8' }).trim();
    expect(out).toBe('');
  });

  it('describes the hostel and TAB Bistro as franchise, commission-based operations', async () => {
    const { OPERATING_MODEL } = await import('@/data/brandFacts');
    expect(OPERATING_MODEL).toMatch(/brand owner and franchisor/);
    expect(OPERATING_MODEL).toMatch(/TAB Bistro by XTSY/);
    expect(readFileSync('src/routes/(company)/about/xtsy-facts.tsx', 'utf8')).not.toMatch(/founder:/);
  });

  it('footer does not carry the operating-model line (owner, 5 Dec 2026)', () => {
    const footer = readFileSync('src/components/v2/SiteFooter.tsx', 'utf8');
    expect(footer).not.toMatch(/commission-based|Travel by XTSY/);
  });
});

describe('robots.txt keeps private paths closed to every indexing crawler (owner, 5 Dec 2026)', () => {
  it('blocks the same private paths for search engines, AI crawlers and the default rule', () => {
    const blocks = readFileSync('public/robots.txt', 'utf8').split(/\n\s*\n/).filter((b) => /^User-agent:/m.test(b));
    const social = /User-agent: (Twitterbot|facebookexternalhit|LinkedInBot|PinterestBot)$/m;
    // AI-training crawlers are closed out completely (owner, 26 Dec 2026; tests/robotsTxt.test.ts).
    for (const b of blocks.filter((b) => !social.test(b) && !/^Disallow: \/$/m.test(b))) {
      for (const p of ['/admin', '/admin-login', '/all-pages', '/book', '/franchise', '/franchise-login', '/api/']) {
        expect(b, b.split('\n')[0]).toMatch(new RegExp(`^Disallow: ${p}$`, 'm'));
      }
    }
    expect(readFileSync('public/robots.txt', 'utf8')).toMatch(/^Sitemap: https:\/\/xtsy\.one\/sitemap_index\.xml$/m);
  });
});

describe('Northeast itinerary pages (SEO plan step 4, owner approved 5 Dec 2026)', () => {
  it('rebuilds the itineraries with a day-by-day plan, merges the -trip twins and adds Tripura; no Manipur or Sikkim changes', async () => {
    const { NE_ITINERARY_PAGES } = await import('@/data/neItineraries');
    const { findSEOPage } = await import('@/data/seoPages');
    const { legacyRedirectTarget } = await import('@/data/legacyRedirects');
    for (const n of NE_ITINERARY_PAGES) {
      const p = findSEOPage(n.slug)!;
      expect(p, n.slug).toBeTruthy();
      expect(p.title.length, n.slug).toBeLessThanOrEqual(60);
      expect(p.metaDescription.length, n.slug).toBeLessThanOrEqual(160);
      expect(p.sections[0].heading).toBe('Day-by-day plan');
      expect(JSON.stringify(p), n.slug).not.toMatch(/budget|handpicked stays|partner stay|nothing is outsourced|owned operations|vetted stays|Mawlynnong and Dawki/i);
    }
    expect(legacyRedirectTarget('/guides/3-day-nagaland-trip')).toBe('/guides/3-day-nagaland-itinerary');
    expect(legacyRedirectTarget('/guides/4-day-assam-trip')).toBe('/guides/4-day-assam-itinerary');
    expect(findSEOPage('2-day-manipur-itinerary')).toBeFalsy();
    expect(NE_ITINERARY_PAGES.some((p) => /sikkim|manipur/.test(p.slug))).toBe(false);
  });
});

describe('restaurant copies merged and homestay pages removed (owner, 5 Dec 2026)', () => {
  it('redirects the copies to one page per intent and every homestay page to /stays', async () => {
    const { legacyRedirectTarget } = await import('@/data/legacyRedirects');
    // best-restaurants-shillong itself was merged into /tab-bistro on 11 Dec 2026; its aliases follow in one hop.
    expect(legacyRedirectTarget('/guides/where-to-eat-in-shillong')).toBe('/tab-bistro');
    expect(legacyRedirectTarget('/guides/chinese-food-in-shillong')).toBe('/guides/best-chinese-restaurant-in-shillong');
    expect(legacyRedirectTarget('/guides/catering-services-in-shillong')).toBe('/tab-bistro/catering');
    // Shillong homestay searches now land on the private-rooms page (owner, 10 Dec 2026).
    expect(legacyRedirectTarget('/stays/homestays-in-shillong')).toBe('/guides/private-rooms-in-shillong');
    expect(legacyRedirectTarget('/guides/homestay-in-shillong-tonight')).toBe('/guides/private-rooms-in-shillong');
    expect(legacyRedirectTarget('/homestays-in-shillong')).toBe('/guides/private-rooms-in-shillong');
    expect(legacyRedirectTarget('/guides/homestay-in-dawki')).toBe('/stays');
    const { ALL_SEO_PAGES } = await import('@/data/seoPages');
    expect(ALL_SEO_PAGES.filter((p) => /homestay/.test(p.slug)).map((p) => p.slug)).toEqual([]);
  });
});

describe('New Shillong cluster (owner, 5 Dec 2026)', () => {
  it('builds every page from a sourced place record, with no homestay offer and honest distances', async () => {
    const { NEW_SHILLONG_PAGES, NS_PLACES } = await import('@/data/newShillong');
    const { findSEOPage } = await import('@/data/seoPages');
    for (const p of NS_PLACES) expect(p.sources.length, p.id).toBeGreaterThan(0);
    for (const n of NEW_SHILLONG_PAGES) {
      const p = findSEOPage(n.slug)!;
      expect(p, n.slug).toBeTruthy();
      expect(p.title.length, n.slug).toBeLessThanOrEqual(60);
      expect(p.metaDescription.length, n.slug).toBeLessThanOrEqual(160);
      expect(JSON.stringify(n), n.slug).not.toMatch(/homestay|budget|from XTSY to/i);
    }
    expect(JSON.stringify(findSEOPage('restaurant-near-mlcu-shillong'))).not.toMatch(/MLCU, New Shillong Township/);
  });
});

describe('private rooms near New Shillong places (owner, 5 Dec 2026)', () => {
  it('has a rooms page per place that never calls XTSY a homestay or guest house', async () => {
    const { ROOMS_PAGES } = await import('@/data/newShillong');
    const { findSEOPage } = await import('@/data/seoPages');
    expect(ROOMS_PAGES.length).toBeGreaterThanOrEqual(14);
    for (const n of ROOMS_PAGES) {
      const p = findSEOPage(n.slug)!;
      expect(p, n.slug).toBeTruthy();
      expect(p.title.length, n.slug).toBeLessThanOrEqual(60);
      expect(p.metaDescription.length, n.slug).toBeLessThanOrEqual(160);
      expect(JSON.stringify(n), n.slug).not.toMatch(/home ?stay|guest ?house|budget/i);
    }
    expect(ROOMS_PAGES.some((p) => /zostel/.test(p.slug))).toBe(false);
  });
});

describe('XTSY Rentals terms (owner, 5 Dec 2026)', () => {
  it('free Guwahati pickup, charged elsewhere, no km limit, damage borne by guest; no stale claims', async () => {
    const { ALL_SEO_PAGES } = await import('@/data/seoPages');
    const page = readFileSync('src/pages/v2/RentalsV2.tsx', 'utf8');
    expect(page).not.toMatch(/400 ?km|extra km|Fully insured|Free delivery|doorstep|Pickup: New Shillong/);
    expect(readFileSync('src/data/rentalTerms.ts', 'utf8')).toMatch(/Guwahati Railway Station or Guwahati Airport/);
    for (const slug of ['self-drive-car-guwahati', 'car-rental-guwahati', 'suv-rental-shillong', 'car-booking-shillong']) {
      const txt = JSON.stringify(ALL_SEO_PAGES.find((p) => p.slug === slug));
      expect(txt, slug).not.toMatch(/Creta|XUV700|Fortuner|Thar|one-way fee|GPS|₹1,200\/day|400 ?km/);
      expect(txt, slug).toMatch(/Guwahati Railway Station/);
    }
  });
});

describe('Dropped pages (owner, 10 Dec 2026)', () => {
  it('out-of-region tours are gone from listings and sitemaps; Nepal, Bhutan, Kerala and Tamil Nadu stay', async () => {
    const { getAllTours } = await import('@/data/travelData');
    const locs = new Set(getAllTours().map((t) => t.location));
    for (const gone of ['Himachal Pradesh', 'Uttarakhand', 'Georgia', 'Morocco', 'Thailand', 'Turkey', 'Vietnam', 'Sri Lanka', 'Bali, Indonesia', 'Manipur']) expect(locs.has(gone), gone).toBe(false);
    for (const kept of ['Nepal', 'Bhutan', 'Kerala', 'Tamil Nadu']) expect(locs.has(kept), kept).toBe(true);
    const maps = readdirSync('public').filter((n) => /^sitemap-.*\.xml$/.test(n)).map((n) => readFileSync(`public/${n}`, 'utf8')).join('');
    expect(maps).not.toMatch(/georgia-wine|corporate-retreat-ziro|manipur\/loktak|adventure-tours-northeast-india|5d-meghalaya-trip-package/);
  });
});

describe('Indexing fixes (GSC, 10 Dec 2026)', () => {
  it('Sikkim pages are out of every sitemap and not indexable', async () => {
    const { isIndexableSEOSlug } = await import('@/data/seoIndexPolicy');
    for (const f of readdirSync('public').filter((n) => /^sitemap-.*\.xml$/.test(n))) {
      expect(readFileSync(`public/${f}`, 'utf8'), f).not.toMatch(/sikkim|gangtok|pelling/);
    }
    expect(isIndexableSEOSlug('sikkim-tour-packages')).toBe(false);
    expect(isIndexableSEOSlug('meghalaya-in-december')).toBe(true);
  });
  it('category links rotate, so each guide is linked from its neighbours', async () => {
    const { ringAfter } = await import('@/lib/seo/guidePageData');
    const list = ['a', 'b', 'c', 'd'].map((slug) => ({ slug }));
    expect(ringAfter(list, 'c', 2).map((p) => p.slug)).toEqual(['d', 'a']);
  });
  it('the recrawl list holds only old addresses, never a sitemap page', () => {
    const recrawl = readFileSync('public/redirects-recrawl.xml', 'utf8');
    const sitemapUrls = new Set(readdirSync('public').filter((f) => /^sitemap.*\.xml$/.test(f))
      .flatMap((f) => [...readFileSync(`public/${f}`, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])));
    const old = [...recrawl.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    expect(old.filter((u) => sitemapUrls.has(u))).toEqual([]);
    expect(readFileSync('public/sitemap_index.xml', 'utf8')).not.toMatch(/redirects-recrawl/);
  });
});
