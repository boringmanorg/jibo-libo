import { createServerFn } from '@tanstack/react-start';
import { requirePropertyAdmin } from './adminAuth';

/** Explicit staff action only: read the owner's fixed Sheet, never write to Google. */
export const refreshSheetGuestRoster = createServerFn({ method: 'POST' })
  .middleware([requirePropertyAdmin])
  .handler(async ({ context }) => {
    const { refreshGuestRoster } = await import('./sheetRoster.server');
    return refreshGuestRoster(context);
  });
