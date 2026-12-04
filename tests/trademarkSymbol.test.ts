import { describe, expect, it } from 'vitest';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

// The XTSY trademark applications (filed 18 Nov 2026) are not registered yet; the owner asked on
// 3 Dec 2026 that their numbers are not shown anywhere on the site. Until the certificates issue, the site uses ™; showing ®
// or "registered trademark" for an unregistered mark is an offence (Trade Marks Act 1999, s.107).
describe('XTSY trademark marking', () => {
  const files: string[] = [];
  const walk = (d: string) => {
    for (const n of readdirSync(d)) {
      const p = join(d, n);
      if (statSync(p).isDirectory()) walk(p);
      else if (/\.(ts|tsx)$/.test(n)) files.push(p);
    }
  };
  walk('src');
  files.push('public/llms.txt', 'public/llms-full.txt');

  it('never shows ® or "registered trademark" while the applications are pending', () => {
    const hits = files.flatMap((f) =>
      readFileSync(f, 'utf8').split('\n').filter((l) => /®|&reg;|\\u00ae|registered trade ?mark/i.test(l)).map((l) => `${f}: ${l.trim().slice(0, 100)}`),
    );
    expect(hits).toEqual([]);
  });

  it('the footer credits XTSY Ventures Private Limited, with no application numbers anywhere', () => {
    const footer = readFileSync('src/components/v2/SiteFooter.tsx', 'utf8');
    // Owner, 5 Dec 2026: XTSY Ventures is the brand owner and franchisor; the hostel and TAB Bistro are franchise operations.
    expect(footer).toMatch(/XTSY™ is a trademark of XTSY Ventures Private Limited, the brand owner and franchisor\./);
    const hits = files.filter((f) => /812862[234]|trademark applications? \d/i.test(readFileSync(f, 'utf8')));
    expect(hits).toEqual([]);
  });
});
