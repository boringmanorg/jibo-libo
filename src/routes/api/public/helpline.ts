import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/api/public/helpline')({
  server: { handlers: {
    POST: async ({ request }) => {
      const { handleHelpline } = await import('@/lib/helpline/helpline.server');
      return handleHelpline(request);
    },
    GET: () =>
      new Response('Method Not Allowed', {
        status: 405,
        headers: { allow: 'POST', 'x-robots-tag': 'noindex, nofollow', 'content-type': 'text/plain' },
      }),
  } },
});
