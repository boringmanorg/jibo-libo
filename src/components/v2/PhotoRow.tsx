/**
 * The line under a card's picture (owner, 1 Jan 2027): says whether it is an original photo or an
 * animated picture, and opens the real photos. Never drawn on top of the picture.
 * The link text is drawn in CSS, so a card's own link keeps its wording for search engines; a tap opens
 * RealPhotoHost.tsx. Keyboard visitors reach the same photos from the page's own button.
 */
import { cn } from '@/lib/utils';

export type PhotoKind = 'original' | 'animated';

export function PhotoRow({ kind, peek, to, className, light }: {
  kind: PhotoKind;
  /** Real photos to open: a page address or "album:<id>". */
  peek?: string;
  /** Where "View details" goes when the card is not one link. */
  to?: string;
  className?: string;
  /** On dark cards. */
  light?: boolean;
}) {
  return (
    <span aria-hidden="true" className={cn('xt-photo-row flex flex-wrap items-center justify-between gap-x-3 gap-y-1 px-1 pt-2.5', light && 'xt-photo-row-light', className)}>
      <span className="xt-photo-tag" data-kind={kind} />
      {peek && <span className="xt-photo-open" data-peek={peek} data-peek-to={to} />}
    </span>
  );
}
