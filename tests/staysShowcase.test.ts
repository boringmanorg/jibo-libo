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
  // Owner, 5 Dec 2026: Zostel Shillong may appear only as a distance landmark (New Shillong guide and llms files).
  it('no page, sitemap or search file names Zostel except the distance landmark', () => {
    const hits = execSync("git grep -il zostel -- src public ':!src/data/legacyRedirects.ts' ':!src/data/movedPages.ts' ':!src/admin' ':!src/routes/(admin)' ':!src/routeTree.gen.ts' ':!src/booking' ':!src/components/booking' ':!src/data/seoPagesFestivals.ts' ':!src/data/newShillong.ts' ':!public/llms.txt' ':!public/llms-full.txt' ':!public/sitemap-guides.xml' ':!public/redirects-recrawl.xml' ':!public/search-pages.json' ':!public/seo-slim-map.json' ':!src/data/seoAffectedSlugs.ts' || true", { encoding: 'utf8' }).trim();
    expect(hits).toBe('');
    for (const f of ['public/llms.txt', 'public/llms-full.txt']) {
      for (const line of readFileSync(f, 'utf8').split('\n').filter((l) => /zostel/i.test(l))) expect(line, f).toMatch(/Zostel Shillong 7\.4 km|hostel-near-zostel-shillong/);
    }
    // In the sitemap and search files the only Zostel address is the distance-landmark page.
    for (const f of ['public/sitemap-guides.xml', 'public/redirects-recrawl.xml', 'public/search-pages.json', 'public/seo-slim-map.json']) {
      expect(readFileSync(f, 'utf8').replace(/"[^"]*(?:Zostel Shillong|zostel-shillong)[^"]*"/g, '').replace(/hostel-near-zostel-shillong/g, ''), f).not.toMatch(/zostel/i);
    }
  });
});
