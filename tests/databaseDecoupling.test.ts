import { describe, expect, it } from 'vitest';
import { serverOnlySecurityHeaders } from '@/utils/productionSecurityHeaders';
import { getServiceClient } from '@/admin/serviceClient.server';
import { createSheetDoorbellClient } from '@/booking/sheetDoorbell.client';

describe('site runs without a database', () => {
  it('page security policy allows no backend origin', () => {
    const csp = serverOnlySecurityHeaders({ isDevelopment: false })['Content-Security-Policy'] ?? '';
    expect(csp).toContain('connect-src');
    expect(csp).not.toMatch(/supabase/i);
  });
  it('creates no service or notification client', async () => {
    expect(getServiceClient()).toBeNull();
    expect(await createSheetDoorbellClient()).toBeNull();
  });
});
