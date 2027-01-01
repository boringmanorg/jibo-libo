/** ™ follows XTSY in names and headings on screen (owner, 1 January 2027), and never where it would break something. */
import { describe, expect, it } from 'vitest';
import { tm } from '@/lib/tm';

describe('tm', () => {
  it('marks XTSY once, wherever it stands', () => {
    expect(tm('TAB Bistro by XTSY')).toBe('TAB Bistro by XTSY™');
    expect(tm(tm('XTSY Veg Biryani at XTSY'))).toBe('XTSY™ Veg Biryani at XTSY™');
  });
  it('leaves the legal name, web addresses and handles alone', () => {
    for (const s of ['XTSY Ventures Private Limited', 'XTSY.one', 'www.xtsy.one', '@posbyxtsy']) expect(tm(s)).toBe(s);
  });
  it('passes anything that is not text through', () => {
    const node = { a: 1 };
    expect(tm(node)).toBe(node);
    expect(tm(null)).toBeNull();
  });
});
