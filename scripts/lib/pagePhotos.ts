/** Works out each page's real photos from the same data the pages use, so a photo never stands in for another place. */
import fs from 'node:fs';
import { coverKey, PAINTED, paintedOriginal } from '@/data/paintedCovers';
import { getDestinationImages, meghalayaDestinations } from '@/data/meghalayaDestinations';
import { destinationPath } from '@/data/neTaxonomy';
import { albumFor, hasRealPhotos } from '@/data/realPhotoPaths';
import { routeHero } from '@/data/routeHeroes';
import { SIGNATURE_PACKAGES, signaturePackageToTourPackage } from '@/data/signaturePackages';
import { tourCoverKey } from '@/data/tourCover';
import { reviewedPhoto } from '@/data/tourPhotos';
import { realPhotosIn } from '@/data/tourRealPhotos';
import { getAllTours, mergeItinerary } from '@/data/travelData';
import { programmaticPayload } from '@/lib/seo/guidePageData';

/** Named places shown on a state's own pages, after the page's cover photo. */
const STATES: [RegExp, string[]][] = [
  [/arunachal/, ['tawang monastery', 'bum la', 'to dirang', 'bomdila', 'ziro']],
  [/assam/, ['kamakhya', 'kaziranga', 'majuli']],
  [/nagaland/, ['kohima', 'dzukou', 'war cemetery']],
];
const state = (path: string): Shot[] => named(STATES.find(([re]) => re.test(path) && /^\/(guides\/|destinations\/[a-z-]+$)/.test(path))?.[1] ?? []);

type Shot = { src: string; alt: string };
const MAX = 8;
const slugOf = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
const keyOf = (src: string) => src.replace(/^.*\//, '').replace(/-\d+\.\w+$/, '');
const painted = (key: string | null): Shot[] => (key ? [{ src: paintedOriginal(key), alt: PAINTED[key][1] }] : []);
const named = (texts: string[], max = MAX): Shot[] => realPhotosIn(texts, max).map((r) => ({ src: r.photo.src, alt: r.caption }));
const attraction = (slug: string): Shot[] => getDestinationImages(slug, 6).filter((i) => !i.src.endsWith('placeholder.svg') && !/regional scene/.test(i.alt)).map((i) => ({ src: i.src, alt: i.alt }));
const HIGHLIGHTS = ['Dawki', 'Double-decker', 'Nohkalikai', 'Laitlum', 'Umiam', 'Mawlynnong', 'Krang Suri'];

const tours = new Map<string, any>([...getAllTours().map((t) => [slugOf(t.title), mergeItinerary(t)] as const), ...SIGNATURE_PACKAGES.map((p) => [p.slug, signaturePackageToTourPackage(p)] as const)]);

function shotsFor(path: string): Shot[] {
  const slug = path.split('/').pop()!;
  if (path.startsWith('/tours/') && tours.has(slug)) {
    const t = tours.get(slug);
    return [...painted(tourCoverKey(t, slug)), ...named([...(t.highlights ?? []), ...(t.itinerary ?? []).flatMap((d: any) => [d.title, ...d.activities])])];
  }
  if (path.startsWith('/destinations')) {
    const one = meghalayaDestinations.find((d) => destinationPath(d.slug) === path);
    if (one) return attraction(one.slug);
    const inside = meghalayaDestinations.filter((d) => destinationPath(d.slug).startsWith(`${path}/`)).flatMap((d) => attraction(d.slug).slice(0, 1));
    return [...painted(coverKey(path, routeHero(path)?.src)), ...inside, ...state(path)];
  }
  if (path.startsWith('/guides/')) {
    const data = programmaticPayload(slug);
    const cover = data.status === 'ok' ? data.painted : coverKey(path, routeHero(path)?.src);
    const kind = /^\/guides\/meghalaya-(waterfall|cave|viewpoint|village|lake)/.exec(path)?.[1];
    const list = kind ? meghalayaDestinations.filter((d) => d.category.startsWith(kind)).flatMap((d) => attraction(d.slug).slice(0, 1)) : [];
    return [...painted(cover), ...list, ...(/in-meghalaya|meghalaya-itinerary|meghalaya-photo|visit-meghalaya/.test(path) ? named(HIGHLIGHTS) : []), ...state(path)];
  }
  const own = path.startsWith('/expeditions/') ? reviewedPhoto(`exp-${slug}`) : routeHero(path)?.src;
  return [...painted(coverKey(path, own)), ...(/^\/tours$|(3|5)-day-meghalaya|meghalaya-tour|budget-trip|backpacking|how-to-reach|international-tourists/.test(path) ? named(HIGHLIGHTS) : [])];
}

export function sitemapPaths(): string[] {
  return [...new Set(fs.readdirSync('public').filter((f) => /^sitemap.*\.xml$/.test(f))
    .flatMap((f) => [...fs.readFileSync(`public/${f}`, 'utf8').matchAll(/<loc>https:\/\/xtsy\.one(\/[^<]*)/g)].map((m) => m[1])))]
    .filter((p) => !/\.\w+$/.test(p)).sort();
}

export function pagePhotos(): { photos: Record<string, [string, string]>; pages: Record<string, string[]> } {
  const photos: Record<string, [string, string]> = {};
  const pages: Record<string, string[]> = {};
  // Cards also lead to tours that are not in the sitemap.
  for (const path of [...new Set([...sitemapPaths(), ...[...tours.keys()].map((t) => `/tours/${t}`)])].sort()) {
    if (path === '/' || path === '/gallery' || albumFor(path) || !hasRealPhotos(path)) continue;
    const keys: string[] = [];
    for (const { src, alt } of shotsFor(path)) {
      const key = keyOf(src);
      // The old "Voyage by XTSY" library and the gate photo are never used (owner).
      if (keys.length >= MAX || keys.includes(key) || /^xtsyvoyage|property-images-(2|3|8)$/.test(key)) continue;
      photos[key] ??= [src, alt];
      keys.push(key);
    }
    if (keys.length) pages[path] = keys;
  }
  return { photos: Object.fromEntries(Object.entries(photos).sort(([a], [b]) => a.localeCompare(b))), pages };
}
