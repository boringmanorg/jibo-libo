import { createFileRoute } from '@tanstack/react-router';
import { Suspense } from 'react';
import GuestPortal, { PortalLoading } from '@/guestPortal/GuestPortal';
import { buildRouteHead } from '@/lib/seo-head';

export const Route = createFileRoute('/(stays)/guest-portal')({
  ssr: false,
  head: () => {
    const head = buildRouteHead({ path: '/guest-portal', title: 'Your Booking & Guest Account | XTSY', description: 'Your private XTSY booking, assigned room, stay dates and recorded payments.', noIndex: true });
    return { ...head, meta: [...head.meta, { name: 'referrer', content: 'no-referrer' }] };
  },
  component: () => <Suspense fallback={<PortalLoading />}><GuestPortal /></Suspense>,
  errorComponent: ({ error }) => <div role="alert" className="mx-auto max-w-lg space-y-3 p-6"><h1 className="text-xl font-semibold">Guest portal unavailable</h1><p>{error instanceof Error ? error.message : 'Please try again later.'}</p></div>,
  notFoundComponent: () => <p className="p-6">Guest portal not found.</p>,
});