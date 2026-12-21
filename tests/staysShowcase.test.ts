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
    for (const s of ['Flagship travellers hostel', 'XTSY Travellers Hostel', 'ShnonpedengStayCard', 'Cherrapunji']) expect(p).toContain(s);
  });
  // Owner, 12 Dec 2026: one factual comparison page; the old Zostel comparison addresses forward to it.
  it('the old Zostel comparison addresses forward to the comparison page', () => {
    expect(legacyRedirectTarget('/stays/xtsy-vs-zostel')).toBe('/guides/hostels-in-shillong-compared');
    expect(legacyRedirectTarget('/guides/zostel-vs-xtsy-shillong')).toBe('/guides/hostels-in-shillong-compared');
    expect(legacyRedirectTarget('/xtsy-vs-zostel')).toBe('/guides/hostels-in-shillong-compared');
  });
  // Owner, 5 Dec 2026: Zostel Shillong may appear as a distance landmark (New Shillong guide and llms files);
  // owner, 12 Dec 2026: and on the one comparison page, /guides/hostels-in-shillong-compared.
  it('no page, sitemap or search file names Zostel except the distance landmark and the comparison page', () => {
    const hits = execSync("git grep -il zostel -- src public ':!src/data/legacyRedirects.ts' ':!src/data/movedPages.ts' ':!src/admin' ':!src/routes/(admin)' ':!src/routeTree.gen.ts' ':!src/booking' ':!src/components/booking' ':!src/data/seoPagesFestivals.ts' ':!src/data/newShillong.ts' ':!src/data/hostelComparison.ts' ':!public/llms.txt' ':!public/llms-full.txt' ':!public/sitemap-guides.xml' ':!public/redirects-recrawl.xml' ':!public/search-pages.json' ':!public/seo-slim-map.json' ':!src/data/seoAffectedSlugs.ts' || true", { encoding: 'utf8' }).trim();
    expect(hits).toBe('');
    for (const f of ['public/llms.txt', 'public/llms-full.txt']) {
      for (const line of readFileSync(f, 'utf8').split('\n').filter((l) => /zostel/i.test(l))) expect(line, f).toMatch(/Zostel Shillong 7\.4 km|hostel-near-zostel-shillong|hostels-in-shillong-compared/);
    }
    // In the sitemap and search files the only Zostel address is the distance-landmark page.
    for (const f of ['public/sitemap-guides.xml', 'public/redirects-recrawl.xml', 'public/search-pages.json', 'public/seo-slim-map.json']) {
      const withoutComparison = readFileSync(f, 'utf8').replace(/\{[^{}]*hostels-in-shillong-compared[^{}]*\}/g, '').replace(/"hostels-in-shillong-compared":\{[^{}]*\}/g, '');
      expect(withoutComparison.replace(/"[^"]*(?:Zostel Shillong|zostel-shillong)[^"]*"/g, '').replace(/hostel-near-zostel-shillong/g, ''), f).not.toMatch(/zostel/i);
    }
  });
});
