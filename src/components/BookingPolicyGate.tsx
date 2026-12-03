import { useEffect, useRef, useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { BOOKING_URL } from '@/data/booking';
import { PAY_AT_HOTEL_POINTS } from '@/data/hostelPolicies';
import { zimmerstackBookingRedirect } from '@/booking/zimmerstackBooking';

const ZIMMERSTACK_ORIGIN = new URL(BOOKING_URL).origin;

/**
 * Where a link click would take the guest if it leads to the ZimmerStack booking site, else null.
 * Covers direct ZimmerStack links and old same-site /book links (which the server forwards there);
 * /book links that forward to the camp page are not bookings on ZimmerStack, so they pass through.
 */
export function bookingDestination(href: string, pageOrigin: string): string | null {
  let url: URL;
  try {
    url = new URL(href, pageOrigin);
  } catch {
    return null;
  }
  if (url.origin === ZIMMERSTACK_ORIGIN) return url.href;
  if (url.origin !== pageOrigin) return null;
  const forward = zimmerstackBookingRedirect(new Request(url.href))?.headers.get('location') ?? '';
  return forward.startsWith(ZIMMERSTACK_ORIGIN) ? forward : null;
}

/**
 * Pay-at-hotel note shown before any button or link opens the ZimmerStack booking site
 * (owner, 3 Dec 2026). One listener for the whole site, so every Book now, Check availability
 * and enquiry button is covered without each one opting in.
 */
export default function BookingPolicyGate() {
  const [pending, setPending] = useState<{ url: string; newTab: boolean } | null>(null);
  const origin = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0) return;
      const link = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!link) return;
      const url = bookingDestination(link.getAttribute('href') ?? '', window.location.origin);
      if (!url) return;
      e.preventDefault();
      origin.current = link;
      setPending({ url, newTab: link.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey });
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  const proceed = () => {
    if (!pending) return;
    const { url, newTab } = pending;
    origin.current = null;
    setPending(null);
    if (newTab) window.open(url, '_blank', 'noopener');
    else window.location.assign(url);
  };

  return (
    <Dialog open={pending !== null} onOpenChange={(open) => !open && setPending(null)}>
      <DialogContent
        style={{ fontFamily: '"Manrope", "Manrope Fallback", system-ui, sans-serif', paddingTop: 36, paddingBottom: 28, paddingLeft: 'max(24px, env(safe-area-inset-left))', paddingRight: 'max(24px, env(safe-area-inset-right))' }}
        className="max-w-lg overflow-y-auto rounded-3xl border-0 bg-xt-paper text-xt-ink"
        onCloseAutoFocus={(e) => {
          if (origin.current) {
            e.preventDefault();
            origin.current.focus();
          }
        }}
      >
        <DialogTitle
          className="m-0 pr-8 text-[34px] font-normal leading-none"
          style={{ fontFamily: '"Staatliches", "Staatliches Fallback", Impact, sans-serif' }}
        >Pay at hotel policy</DialogTitle>
        <DialogDescription className="m-0 text-[15px] text-xt-ink/75">
          Please read this before you continue to the XTSY booking page.
        </DialogDescription>
        <ul className="m-0 flex list-none flex-col gap-3 p-0 text-[16px] leading-snug">
          {PAY_AT_HOTEL_POINTS.map((point) => (
            <li key={point} className="flex gap-3">
              <span aria-hidden="true" className="mt-[7px] h-2 w-2 shrink-0 rounded-full bg-xt-crimson" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
        <div className="mt-2 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={() => setPending(null)}
            className="inline-flex min-h-12 shrink-0 items-center justify-center whitespace-nowrap rounded-full border-[1.5px] border-xt-ink px-6 text-[15px] font-extrabold"
          >
            Go back
          </button>
          <button
            type="button"
            autoFocus
            onClick={proceed}
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-xt-crimson px-6 text-[15px] font-extrabold text-white"
          >
            I understand, continue to booking
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
