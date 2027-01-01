/**
 * A page cover painted from a real photo of the place, with the photographer's credit underneath
 * (owner, 31 Dec 2026). Falls back to the drawn scene when the place has no photo of its own.
 */
import { PAINTED, paintedAvifSet, paintedOriginal, showsOriginal, WIDE_PAINTED, type WideName } from '@/data/paintedCovers';
import { cn } from '@/lib/utils';
import { PhotoRow, type PhotoKind } from './PhotoRow';
import { Photo, PhotoCaption } from './primitives';
import { RealPhotosButton } from './RealPhotosButton';
import { SceneArt, type SceneName } from './SceneArt';

export function PaintedCover({ photo, scene, sceneDecorative, sizes, className, figureClassName, captionColor }: {
  photo: string | null;
  scene: SceneName;
  /** The drawn fallback names another place, so hide its description. */
  sceneDecorative?: boolean;
  sizes: string;
  /** Shape of the picture. */
  className?: string;
  /** Place of the whole block in its layout. */
  figureClassName?: string;
  captionColor?: string;
}) {
  const row = (kind: PhotoKind, button = true) => (
    <span className="flex flex-wrap items-center justify-between gap-2 pt-1.5"><PhotoRow kind={kind} className="p-0" />{button && <RealPhotosButton />}</span>
  );
  if (!photo) return <div className={figureClassName}><SceneArt name={scene} eager decorative={sceneDecorative} sizes={sizes} className={className} />{row('animated', false)}</div>;
  const original = paintedOriginal(photo);
  if (showsOriginal(photo)) {
    return (
      <figure className={cn('m-0 flex flex-col gap-1.5', figureClassName)}>
        <Photo src={original} alt={PAINTED[photo][1]} eager sizes={sizes} className={className} />
        {row('original')}
      </figure>
    );
  }
  return (
    <figure className={cn('m-0 flex flex-col gap-1.5', figureClassName)}>
      <span className={cn('relative block overflow-hidden bg-xt-sand', className)}>
        <picture>
          <source type="image/avif" srcSet={paintedAvifSet(photo)} sizes={sizes} />
          <img src={`/img/cover/${photo}-640.webp`} alt={`Painting: ${PAINTED[photo][1]}`} width={640} height={480} fetchPriority="high" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
        </picture>
      </span>
      {row('animated')}
      {/* XTSY's own photos need no credit; everyone else's keep theirs, as their licences ask. */}
      {!original.startsWith('/img/o/') && <figcaption><PhotoCaption src={original} prefix="Painted from a photo by" color={captionColor} className={captionColor ? '[&_a]:text-inherit' : undefined} /></figcaption>}
    </figure>
  );
}

/** A full-width painting; the page places the credit itself with <WideCredit>. */
export function PaintedWide({ name, className, position }: { name: WideName; className?: string; position?: string }) {
  const [, widths, w, h, alt] = WIDE_PAINTED[name];
  return (
    <span className={cn('relative block overflow-hidden bg-xt-sand', className)}>
      <picture>
        <source type="image/avif" srcSet={paintedAvifSet(name, widths)} sizes="100vw" />
        <img src={`/img/cover/${name}-${w}.webp`} alt={alt} width={w} height={h} fetchPriority="high" decoding="async" className="absolute inset-0 h-full w-full object-cover" style={position ? { objectPosition: position } : undefined} />
      </picture>
    </span>
  );
}
export const WideCredit = ({ name, className }: { name: WideName; className?: string }) => (
  <PhotoCaption src={paintedOriginal(WIDE_PAINTED[name][0])} prefix="Painted from a photo by" color="text-white/80" className={cn('[&_a]:text-inherit', className)} />
);
