import { execFileSync } from 'node:child_process';
import { expect, it } from 'vitest';
import { CHERRAPUNJI_HOMESTAY } from '@/data/cherrapunjiHomestay';

it('always calls the Sohra property "House of XTSY, Sohra"', () => {
  expect(CHERRAPUNJI_HOMESTAY.name).toBe('House of XTSY, Sohra');
  let old = '';
  try { old = execFileSync('git', ['grep', '-lIiE', 'XTSY 1011|sohra house', '--', 'src', 'public', ':!src/lib/helpline/helpline.server.ts'], { encoding: 'utf8' }); } catch { /* git grep exits 1 when nothing matches */ }
  expect(old).toBe('');
});
