/** A page's cover: the real photo of the place, its credit, and the button to more real photos underneath (owner, 1 Jan 2027). */
import { LIBRARY, photoFile } from '@/data/photoLibrary';
import { cn } from '@/lib/utils';
import { PhotoRow } from './PhotoRow';
import { Photo, PhotoCaption } from './primitives';
import { RealPhotosButton } from './RealPhotosButton';

/** The cover card on guide pages. */
export const GUIDE_COVER_SIZES = '(max-width: 1024px) 100vw, 40vw';

export function CoverPhoto({ photo, sizes, className, figureClassName, captionColor }: {
  /** A key of src/data/photoLibrary.ts, or null when the place has no photo of its own: nothing is shown. */
  photo: string | null;
  sizes: string;
  /** Shape of the picture. */
  className?: string;
  /** Place of the whole block in its layout. */
  figureClassName?: string;
  captionColor?: string;
}) {
  if (!photo) return null;
  return <CoverFigure src={photoFile(photo)} alt={LIBRARY[photo][1]} {...{ sizes, className, figureClassName, captionColor }} />;
}

export function CoverFigure({ src, alt, sizes, className, figureClassName, captionColor }: { src: string; alt: string; sizes: string; className?: string; figureClassName?: string; captionColor?: string }) {
  return (
    <figure className={cn('m-0 flex flex-col gap-1.5', figureClassName)}>
      {/* The hostel's front: keep the whole lit sign in the frame. */}
      <Photo src={src} alt={alt} eager sizes={sizes} position={src.includes('xtsy-hostel-front') ? '88% 50%' : undefined} className={className} />
      <span className="flex flex-wrap items-center justify-between gap-2 pt-1.5"><PhotoRow className="p-0" /><RealPhotosButton /></span>
      {/* XTSY's own photos need no credit; everyone else's keep theirs, as their licences ask. */}
      {/^\/img\/(pl|px|sp)\//.test(src) && <figcaption><PhotoCaption src={src} color={captionColor} className={captionColor ? '[&_a]:text-inherit' : undefined} /></figcaption>}
    </figure>
  );
}

/** A card's photo from the library. Without a photo of its own the slot shows the plain XTSY tile. */
export function CardPhoto({ photo, peek, className, sizes, eager }: { photo: string | null; peek?: string; className?: string; sizes?: string; eager?: boolean }) {
  return <Photo src={photo ? photoFile(photo) : undefined} alt={photo ? LIBRARY[photo][1] : ''} peek={peek} className={className} sizes={sizes} eager={eager} tone="pine" />;
}
