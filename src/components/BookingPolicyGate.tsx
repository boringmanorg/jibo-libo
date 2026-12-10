import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { BOOKING_URL } from '@/data/booking';
import { zimmerstackBookingRedirect } from '@/booking/zimmerstackBooking';

const ZIMMERSTACK_ORIGIN = new URL(BOOKING_URL).origin;
const BookingPolicyDialog = lazy(() => import('@/components/BookingPolicyDialog'));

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

  if (!pending) return null;
  return (
    <Suspense fallback={null}>
      <BookingPolicyDialog
        onCancel={() => setPending(null)}
        onProceed={proceed}
        returnFocus={origin.current}
      />
    </Suspense>
  );
}
