/**
 * The page's hero photo as a rounded card beside its heading, as on /tab-bistro (owner, 4 Dec 2026:
 * no full-width photo band at the top of pages other than the homepage and Things to Do). The photo
 * for each address comes from src/data/routeHeroes.ts; pages without one show their text only.
 * src/data/coverPhotos.ts names the photo where a page needs another one.
 */
import type { ReactNode } from 'react';
import { useLocation } from '@tanstack/react-router';
import { routeHero } from '@/data/routeHeroes';
import { cn } from '@/lib/utils';
import { Photo, PhotoCaption } from './primitives';
import { CoverFigure, CoverPhoto } from './CoverPhoto';
import { albumFor } from '@/data/realPhotoPaths';
import { SOHRA_COVER } from '@/data/cherrapunjiHomestay';
import { coverKey } from '@/data/photoLibrary';

export const COVER_SIZES = '(max-width: 768px) 100vw, 45vw';

export function useRouteHero() {
  const pathname = useLocation({ select: (l) => l.pathname });
  return routeHero(pathname);
}

const pageCoverKey = (pathname: string) => coverKey(pathname, routeHero(pathname)?.src);

/** The page's photo, its credit and the real-photos button, or nothing when the page has no photo. */
export function RouteHeroCard({ className, dark = false }: { className?: string; dark?: boolean }) {
  const pathname = useLocation({ select: (l) => l.pathname });
  const hero = useRouteHero();
  if (pageCoverKey(pathname)) return <div className={className} data-route-hero><PageCover captionColor={dark ? 'text-white/80' : undefined} /></div>;
  if (!hero) return null;
  return (
    <figure className={cn('m-0 flex flex-col gap-1.5', className)} data-route-hero>
      <Photo src={hero.src} alt={hero.alt} eager tone="slate" sizes={COVER_SIZES} position={hero.position} className="aspect-[628/520] w-full rounded-[28px]" />
      <figcaption><PhotoCaption src={hero.src} color={dark ? 'text-white/80' : 'text-xt-mute'} className={dark ? '[&_a]:text-white' : undefined} /></figcaption>
    </figure>
  );
}

/** The page's cover photo at the shared size, so the head preload in inlineStylesheet.server.ts matches it. */
export function PageCover({ className, figureClassName, captionColor }: { className?: string; figureClassName?: string; captionColor?: string }) {
  const pathname = useLocation({ select: (l) => l.pathname });
  const shape = cn('aspect-[628/520] w-full rounded-[28px]', className);
  // House of XTSY, Sohra opens with its own room, not a waterfall.
  if (albumFor(pathname) === 'sohra') return <CoverFigure src={SOHRA_COVER.src} alt={SOHRA_COVER.alt} sizes={COVER_SIZES} className={shape} figureClassName={figureClassName} />;
  return <CoverPhoto photo={pageCoverKey(pathname)} sizes={COVER_SIZES} className={shape} figureClassName={figureClassName} captionColor={captionColor} />;
}

/** The real, credited photo of the place a page is about, for the inside of the page. */
export function RoutePhoto({ className }: { className?: string }) {
  const pathname = useLocation({ select: (l) => l.pathname });
  const hero = useRouteHero();
  // Not twice on one page: shown only when the cover is a different photo.
  const cover = pageCoverKey(pathname);
  if (!hero || (cover && hero.src.includes(`/${cover}-`))) return null;
  return (
    <figure className={cn('m-0 flex flex-col gap-1.5', className)}>
      <Photo src={hero.src} alt={hero.alt} tone="slate" sizes="(max-width: 1024px) 100vw, 800px" position={hero.position} className="aspect-[16/9] w-full rounded-[20px]" />
      <figcaption><PhotoCaption src={hero.src} /></figcaption>
    </figure>
  );
}

/**
 * A page's heading and intro on the left, its photo card on the right (stacked on phones, text
 * first). Without a hero photo the children render as they are.
 */
export function HeroSplit({ children, className, dark }: { children: ReactNode; className?: string; dark?: boolean }) {
  const pathname = useLocation({ select: (l) => l.pathname });
  const hero = useRouteHero();
  if (!hero && !pageCoverKey(pathname)) return <>{children}</>;
  return (
    <div className={cn('mb-8 grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,42%)] md:gap-10', className)}>
      <div className="min-w-0">{children}</div>
      <RouteHeroCard dark={dark} />
    </div>
  );
}
