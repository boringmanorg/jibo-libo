import { describe, expect, it } from 'vitest';
import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { legacyRedirectTarget } from '@/data/legacyRedirects';

// Owner, 3 Dec 2026: /stays showcases the flagship hostel, the Shnonpedeng camp and upcoming
// partner stays; no competitor comparison anywhere on the site.
describe('/stays showcase, no Zostel comparison', () => {
  it('the Stays menu opens /stays, which shows all three', () => {
    expect(readFileSync('src/components/v2/SiteHeader.tsx', 'utf8')).toContain("{ to: '/stays', label: 'Stays' }");
    const p = readFileSync('src/components/v2/StaysPortfolio.tsx', 'utf8');
    for (const s of ['Flagship travellers hostel', 'XTSY Travellers Hostel', 'CAMP.name', 'Cherrapunji']) expect(p).toContain(s);
  });
  it('the old comparison pages forward to /stays', () => {
    expect(legacyRedirectTarget('/stays/xtsy-vs-zostel')).toBe('/stays');
    expect(legacyRedirectTarget('/guides/zostel-vs-xtsy-shillong')).toBe('/stays');
    expect(legacyRedirectTarget('/xtsy-vs-zostel')).toBe('/stays');
  });
  it('no page, sitemap or search file names Zostel', () => {
    const hits = execSync("git grep -il zostel -- src public ':!src/data/legacyRedirects.ts' ':!src/data/movedPages.ts' ':!src/admin' ':!src/routes/(admin)' ':!src/routeTree.gen.ts' ':!src/booking' ':!src/components/booking' ':!src/data/seoPagesFestivals.ts' || true", { encoding: 'utf8' }).trim();
    expect(hits).toBe('');
  });
});
