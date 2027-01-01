/** An attraction's card picture: its own real photo, or a plain tile with its name when there is none (owner, 1 Jan 2027). */
import { getDestinationImages } from '@/data/meghalayaDestinations';
import { destinationPath } from '@/data/neTaxonomy';
import { Photo } from './primitives';

export function DestinationCardPhoto({ slug, name, className, sizes }: { slug: string; name: string; className: string; sizes?: string }) {
  const own = getDestinationImages(slug, 1)[0];
  if (!own || own.src.endsWith('placeholder.svg') || /regional scene/.test(own.alt)) {
    return (
      <div className={`relative flex items-end overflow-hidden bg-xt-pine p-5 ${className}`}>
        <span className="xt-display text-[28px] leading-[0.95] text-[#EAF0EA]">{name}</span>
      </div>
    );
  }
  return <Photo src={own.src} alt={own.alt} tone="pine" peek={destinationPath(slug)} className={className} sizes={sizes ?? '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw'} />;
}
