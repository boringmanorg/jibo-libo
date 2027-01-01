/**
 * The page's hero photo as a rounded card beside its heading, as on /tab-bistro (owner, 4 Dec 2026:
 * no full-width photo band at the top of pages other than the homepage and Things to Do). The photo
 * for each address comes from src/data/routeHeroes.ts; pages without one show their text only.
 * Addresses listed in src/data/tourScenes.ts show an illustrated cover instead (owner, 31 Dec 2026).
 */
import type { ReactNode } from 'react';
import { useLocation } from '@tanstack/react-router';
import { routeHero } from '@/data/routeHeroes';
import { cn } from '@/lib/utils';
import { pageScene } from '@/data/tourScenes';
import { Photo, PhotoCaption } from './primitives';
import { PaintedCover } from './PaintedCover';
import { PhotoRow } from './PhotoRow';
import { RealPhotosButton } from './RealPhotosButton';
import { albumFor } from '@/data/realPhotoPaths';
import { SOHRA_COVER } from '@/data/cherrapunjiHomestay';
import { coverKey } from '@/data/paintedCovers';

export const COVER_SIZES = '(max-width: 768px) 100vw, 45vw';

export function useRouteHero() {
  const pathname = useLocation({ select: (l) => l.pathname });
  return routeHero(pathname);
}

/** The photo card with its credit underneath, or nothing when the page has no hero photo. */
export function RouteHeroCard({ className, dark = false }: { className?: string; dark?: boolean }) {
  const pathname = useLocation({ select: (l) => l.pathname });
  const hero = useRouteHero();
  if (pageScene(pathname)) return <div className={className} data-route-hero><PageCover captionColor={dark ? 'text-white/80' : undefined} /></div>;
  if (!hero) return null;
  return (
    <figure className={cn('m-0 flex flex-col gap-1.5', className)} data-route-hero>
      <Photo src={hero.src} alt={hero.alt} eager tone="slate" sizes={COVER_SIZES} position={hero.position} className="aspect-[628/520] w-full rounded-[28px]" />
      <figcaption><PhotoCaption src={hero.src} color={dark ? 'text-white/80' : 'text-xt-mute'} className={dark ? '[&_a]:text-white' : undefined} /></figcaption>
    </figure>
  );
}

/** The page's painted cover at the shared size, so the head preload in inlineStylesheet.server.ts matches it. */
export function PageCover({ className, figureClassName, captionColor }: { className?: string; figureClassName?: string; captionColor?: string }) {
  const pathname = useLocation({ select: (l) => l.pathname });
  const scene = pageScene(pathname);
  if (!scene) return null;
  // House of XTSY, Sohra opens with its own room, not a waterfall (owner, 1 Jan 2027: original photos for every stay).
  if (albumFor(pathname) === 'sohra') {
    const room = SOHRA_COVER;
    return (
      <figure className={cn('m-0 flex flex-col gap-1.5', figureClassName)}>
        <Photo src={room.src} alt={room.alt} eager sizes={COVER_SIZES} className={cn('aspect-[628/520] w-full rounded-[28px]', className)} />
        <span className="flex flex-wrap items-center justify-between gap-2 pt-1.5"><PhotoRow kind="original" className="p-0" /><RealPhotosButton /></span>
      </figure>
    );
  }
  return <PaintedCover photo={coverKey(pathname, routeHero(pathname)?.src)} scene={scene} sizes={COVER_SIZES} className={cn('aspect-[628/520] w-full rounded-[28px]', className)} figureClassName={figureClassName} captionColor={captionColor} />;
}

/** The real, credited photo of the place an illustrated page is about, for the inside of the page. */
export function RoutePhoto({ className }: { className?: string }) {
  const hero = useRouteHero();
  if (!hero) return null;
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
  if (!hero && !pageScene(pathname)) return <>{children}</>;
  return (
    <div className={cn('grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,42%)] md:gap-10', className)}>
      <div className="min-w-0">{children}</div>
      <RouteHeroCard dark={dark} />
    </div>
  );
}
