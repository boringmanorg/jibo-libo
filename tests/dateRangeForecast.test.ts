import { describe, expect, it } from 'vitest';
import { resolveRange } from '@/admin/dateRange';
describe('dashboard forward shortcuts', () => {
  it('tomorrow is the next day', () => { expect(resolveRange('tomorrow', undefined, undefined, '2026-11-29')).toMatchObject({ from: '2026-11-30', to: '2026-11-30' }); });
  it('this week runs from today for seven nights', () => { expect(resolveRange('week', undefined, undefined, '2026-11-29')).toMatchObject({ from: '2026-11-29', to: '2026-12-05' }); });
});
