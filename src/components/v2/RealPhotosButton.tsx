/** "Hey! Check real photos": bottom right of an illustrated cover (owner, 1 Jan 2027). Opens the page's own real photos. */
import { Camera } from 'lucide-react';
import { useLocation } from '@tanstack/react-router';
import { galleryLink, hasRealPhotos } from '@/data/realPhotoPaths';
import { cn } from '@/lib/utils';

export const REAL_PHOTOS_STYLE = 'flex h-11 items-center gap-2 whitespace-nowrap rounded-full bg-[#FFD166] px-4 text-[14px] font-extrabold text-xt-ink shadow-[0_10px_24px_-10px_rgba(31,34,48,.6)] transition-colors hover:bg-white hover:text-xt-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-xt-ink';

export function RealPhotosButton({ className }: { className?: string }) {
  const pathname = useLocation({ select: (l) => l.pathname });
  if (!hasRealPhotos(pathname)) return null;
  return (
    <a href={galleryLink(pathname)} data-peek={pathname} data-peek-self="" className={cn('absolute bottom-3 right-3 z-10', REAL_PHOTOS_STYLE, className)}>
      <Camera aria-hidden="true" className="h-4 w-4" />Hey! Check real photos
    </a>
  );
}
