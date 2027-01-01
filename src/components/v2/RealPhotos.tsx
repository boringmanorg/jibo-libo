/** Real photos of the places a page names, with credits (src/data/tourRealPhotos.ts). Nothing when there are none. */
import { tm } from '@/lib/tm';
import { realPhotosIn } from '@/data/tourRealPhotos';
import { cn } from '@/lib/utils';
import { Photo, PhotoCaption } from './primitives';

export function RealPhotos({ places, title = 'The real places', max = 3, className }: { places: string[]; title?: string; max?: number; className?: string }) {
  const items = realPhotosIn(places, max);
  if (!items.length) return null;
  return (
    <section aria-label={title} className={cn('flex flex-col gap-4', className)}>
      <h3 className="m-0 text-[20px] font-extrabold">{tm(title)}</h3>
      <div className={cn('grid gap-4', items.length > 1 && 'sm:grid-cols-2', items.length > 2 && 'lg:grid-cols-3')}>
        {items.map(({ caption, photo }) => (
          <figure key={caption} className="m-0 flex flex-col gap-1.5">
            <Photo src={photo.src} alt={caption} tone="pine" className="aspect-[4/3] rounded-[16px]" sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 22vw" />
            <figcaption className="flex flex-col gap-0.5"><span className="text-[14px] font-bold">{caption}</span><PhotoCaption src={photo.src} /></figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
