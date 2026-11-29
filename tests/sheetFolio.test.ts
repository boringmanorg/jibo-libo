import { describe, expect, it } from 'vitest';
import { sheetFolioReference } from '@/admin/sheetFolio';
describe('sheet folio reference', () => {
  it('is the same for the same Sheet stay, so a folio is never created twice', () => {
    expect(sheetFolioReference('sheet:3:2026-12-01:ravi|mmt|2')).toBe(sheetFolioReference('sheet:3:2026-12-01:ravi|mmt|2'));
    expect(sheetFolioReference('sheet:3:2026-12-01:ravi|mmt|2')).not.toBe(sheetFolioReference('sheet:4:2026-12-01:ravi|mmt|2'));
  });
});
