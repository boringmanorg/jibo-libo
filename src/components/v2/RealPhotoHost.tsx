/**
 * Opens the real photos behind an illustrated card or cover. Any element with data-peek (a page address
 * or "album:<id>") opens the popup on a plain tap; the card's name and text still go straight to the page.
 * Before this has loaded, or in a new tab, the same tap simply follows the link.
 */
import { lazy, Suspense, useEffect, useState } from 'react';
import type { PeekRequest } from './RealPhotoPopup';

const load = () => import('./RealPhotoPopup');
const RealPhotoPopup = lazy(load);

export default function RealPhotoHost() {
  const [open, setOpen] = useState<PeekRequest | null>(null);
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const el = (e.target as Element | null)?.closest?.<HTMLElement>('[data-peek]');
      if (!el) return;
      e.preventDefault();
      e.stopPropagation();
      const link = el.closest('a');
      setOpen({
        peek: el.dataset.peek ?? '',
        start: Number(el.dataset.peekIndex ?? 0),
        // A cover's own button has nowhere further to go; a card leads to its page.
        details: 'peekSelf' in el.dataset ? null : link?.getAttribute('href') ?? el.dataset.peekTo ?? null,
        opener: link ?? el,
      });
    };
    const warm = (e: PointerEvent) => { if ((e.target as Element | null)?.closest?.('[data-peek]')) void load(); };
    document.addEventListener('click', onClick, true);
    document.addEventListener('pointerdown', warm, { capture: true, passive: true });
    return () => {
      document.removeEventListener('click', onClick, true);
      document.removeEventListener('pointerdown', warm, true);
    };
  }, []);
  return open ? <Suspense fallback={null}><RealPhotoPopup request={open} onClose={() => setOpen(null)} /></Suspense> : null;
}
