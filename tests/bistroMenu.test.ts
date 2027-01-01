import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { menuSections } from '@/data/tabBistroMenu';
import { buildMenuSchema } from '@/data/tabBistroSchema';

const items = menuSections.flatMap((s) => s.categories.flatMap((c) => c.items));
const root = path.resolve(__dirname, '..');

describe('TAB Bistro menu, 1 January 2027', () => {
  it('has a unique full name, one rupee price and a diet mark for every dish', () => {
    expect(new Set(items.map((i) => i.name)).size).toBe(items.length);
    for (const i of items) {
      expect(i.price, i.name).toMatch(/^₹\d+$/);
      expect(['veg', 'egg', 'non-veg']).toContain(i.diet);
    }
  });
  it('never marks a dish named for chicken or egg as veg', () => {
    expect(items.filter((i) => i.diet === 'veg' && /chicken|\begg|omelette|wings|drums|non-veg/i.test(i.name))).toEqual([]);
    expect(items.filter((i) => i.diet !== 'non-veg' && /chicken|wings|drums/i.test(i.name))).toEqual([]);
  });
  it('gives Google the same dishes and prices as the page', () => {
    const rows = buildMenuSchema().hasMenuSection.flatMap((s) => s.hasMenuSection.flatMap((c) => c.hasMenuItem));
    expect(rows.map((r) => [r.name, `₹${r.offers?.price}`])).toEqual(items.map((i) => [i.name, i.price]));
  });
  it('has every illustration it names, in three files', () => {
    const src = fs.readFileSync(path.join(root, 'src/components/v2/bistro/BistroArt.tsx'), 'utf8');
    const names = [...src.matchAll(/^ {2}'([a-z0-9-]+)': \[/gm)].map((m) => m[1]);
    expect(names.length).toBeGreaterThan(30);
    for (const n of names) for (const f of ['s.avif', 'l.avif', 's.webp']) expect(fs.existsSync(path.join(root, 'public/img/bistro', `${n}-${f}`)), `${n}-${f}`).toBe(true);
  });
});
