import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { ANSWERS, SEARCH, TRAINING, robotsTxt } from '../scripts/robotsTxt';

/** The rules a crawler obeys: its own group, or the default one. */
function mayRead(bot: string, path: string) {
  const groups = new Map(robotsTxt().split(/\n\s*\n/).flatMap((b) => { const n = /^User-agent: (.+)$/m.exec(b)?.[1]; return n ? [[n, b] as const] : []; }));
  const rules = [...(groups.get(bot) ?? groups.get('*') ?? '').matchAll(/^(Allow|Disallow): (\S+)$/gm)].filter((m) => path.startsWith(m[2]!));
  return rules.sort((a, b) => b[2]!.length - a[2]!.length || (a[1] === 'Allow' ? -1 : 1))[0]?.[1] !== 'Disallow';
}

describe('robots.txt: AI training by permission only, AI search welcome (owner, 26 Dec 2026)', () => {
  it('is generated from scripts/robotsTxt.ts', () => expect(readFileSync('public/robots.txt', 'utf8')).toBe(robotsTxt()));
  it('lets search engines and AI answer tools read pages and photos, not private paths', () => {
    for (const b of [...SEARCH, ...ANSWERS, 'SomeNewBot']) {
      expect(mayRead(b, '/tours'), b).toBe(true);
      expect(mayRead(b, '/img/o/x.avif'), b).toBe(true);
      expect(mayRead(b, '/admin'), b).toBe(false);
    }
  });
  it('closes the whole site to training and dataset crawlers', () => {
    for (const b of TRAINING) for (const p of ['/', '/tours', '/img/o/x.avif']) expect(mayRead(b, p), b + p).toBe(false);
  });
  it('lists no crawler twice', () => { const all = [...SEARCH, ...ANSWERS, ...TRAINING]; expect(new Set(all).size).toBe(all.length); });
});
