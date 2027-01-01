/** The real photos of one stay, tour or place, with the way on to its page. */
import { tm } from '@/lib/tm';
import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { albumById, type AlbumPhoto } from '@/data/photoAlbums';
import { BOOKING_URL } from '@/data/booking';
import { avifSrcSet, responsiveImage } from '@/data/cdnImages';
import pagePhotos from '@/data/pagePhotos.json';
import { albumFor, cleanPath, galleryLink } from '@/data/realPhotoPaths';
import { Link } from '@/lib/router-compat';
import { PhotoCaption } from './primitives';

export interface PeekRequest { peek: string; start: number; details: string | null; opener: HTMLElement | null }

const PAGES = pagePhotos.pages as Record<string, string[]>;
const PHOTOS = pagePhotos.photos as unknown as Record<string, [string, string]>;

/** Title and photos for a page address or "album:<id>". */
export function peekPhotos(peek: string): { title: string; photos: AlbumPhoto[]; gallery: string } {
  const id = peek.startsWith('album:') ? peek.slice(6) : albumFor(peek);
  const album = id ? albumById(id) : undefined;
  if (album) return { title: album.title, photos: album.photos, gallery: `/gallery#${album.id}` };
  const photos = (PAGES[cleanPath(peek)] ?? []).map((k) => ({ src: PHOTOS[k][0], alt: PHOTOS[k][1] }));
  return { title: 'Real photos', photos, gallery: galleryLink(peek) };
}

const ARROW = 'absolute top-1/2 flex h-12 w-12 min-w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white p-0! text-xt-ink shadow-lg hover:bg-xt-sand';

export default function RealPhotoPopup({ request, onClose }: { request: PeekRequest; onClose: () => void }) {
  const { title, photos, gallery } = peekPhotos(request.peek);
  const [at, setAt] = useState(Math.min(request.start, Math.max(photos.length - 1, 0)));
  const step = (n: number) => setAt((i) => (i + n + photos.length) % photos.length);
  // Nothing to show: carry on to the page, as the link would have.
  const empty = photos.length === 0;
  useEffect(() => { if (empty) { onClose(); window.location.assign(request.details ?? gallery); } }, [empty]); // eslint-disable-line react-hooks/exhaustive-deps
  if (empty) return null;
  const photo = photos[at];
  const opt = responsiveImage(photo.src);
  const avif = opt?.avifSrcSet ?? avifSrcSet(opt?.srcSet);
  const sizes = '(max-width: 899px) 100vw, 860px';
  const btn = 'flex h-12 flex-1 items-center justify-center whitespace-nowrap rounded-full px-4 text-[15px] font-extrabold sm:flex-none sm:px-6';
  return (
    <Dialog open onOpenChange={(o) => { if (!o) onClose(); }}>
      <DialogContent
        className="xt w-[calc(100vw-24px)] max-w-[860px] gap-0 overflow-y-auto rounded-[24px] border-0 bg-white! p-0! text-xt-ink [&>button:last-child]:hidden"
        onCloseAutoFocus={(e) => { e.preventDefault(); request.opener?.focus({ preventScroll: true }); }}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); }}
      >
        <div className="flex items-center justify-between gap-3 py-3 pl-5 pr-3">
          <DialogTitle className="m-0 text-[18px] font-extrabold leading-tight tracking-normal">{tm(title)}</DialogTitle>
          <DialogClose aria-label="Close photos" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-xt-sand text-xt-ink"><X aria-hidden="true" className="h-5 w-5" /></DialogClose>
        </div>
        <div className="relative bg-xt-ink">
          <picture key={photo.src}>
            {avif && <source type="image/avif" srcSet={avif} sizes={sizes} />}
            <img src={opt?.src ?? photo.src} srcSet={opt?.srcSet} sizes={opt ? sizes : undefined} alt={photo.alt} className="block h-[46dvh] sm:h-[min(58dvh,560px)] w-full object-contain" />
          </picture>
          {photos.length > 1 && (
            <>
              <button type="button" aria-label="Previous photo" onClick={() => step(-1)} className={`${ARROW} left-3`}><ChevronLeft aria-hidden="true" /></button>
              <button type="button" aria-label="Next photo" onClick={() => step(1)} className={`${ARROW} right-3`}><ChevronRight aria-hidden="true" /></button>
            </>
          )}
        </div>
        <div className="flex flex-col gap-4 p-5">
          <div className="flex flex-col gap-1">
            <DialogDescription aria-live="polite" className="m-0 flex justify-between gap-4 text-[16px] font-bold text-xt-ink"><span>{photo.alt}</span>{photos.length > 1 && <span className="shrink-0 font-semibold text-xt-mute">{at + 1} of {photos.length}</span>}</DialogDescription>
            <PhotoCaption src={photo.src} />
          </div>
          <div className="flex gap-3">
            {request.details && <Link to={request.details} onClick={onClose} className={`${btn} bg-xt-crimson text-white hover:text-white`}>{request.details.startsWith(BOOKING_URL) ? 'Check availability' : 'View details'}</Link>}
            <Link to={gallery} onClick={onClose} className={`${btn} border-[1.5px] border-xt-ink text-xt-ink hover:text-xt-ink`}>Full gallery</Link>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
