import { describe, expect, it } from 'vitest';
import { FAQ_MENU_PRICES, FAQ_ROAD_KM, tabBistroFaqs, TAB_BISTRO_FAQ_SCHEMA } from '@/data/tabBistroFaqs';
import { menuSections } from '@/data/tabBistroMenu';
import { NS_PLACES } from '@/data/newShillong';
import { rankedQuestionsFor } from '@/data/rankedPageQuestions';

describe('TAB Bistro dine-in FAQ (11 Dec 2026)', () => {
  it('quotes prices that match the printed menu', () => {
    const menu = new Map(menuSections.flatMap((s) => s.categories.flatMap((c) => c.items.map((i) => [i.name, i.price] as const))));
    for (const [name, price] of Object.entries(FAQ_MENU_PRICES)) expect(menu.get(name), name).toBe(price);
  });
  it('quotes road distances that match NS_PLACES', () => {
    for (const [id, km] of Object.entries(FAQ_ROAD_KM)) expect(NS_PLACES.find((p) => p.id === id)?.roadKm, id).toBe(km);
  });
  it('shows the same questions on the page that the FAQPage schema lists', () => {
    expect(rankedQuestionsFor('/tab-bistro')).toBe(tabBistroFaqs);
    expect(TAB_BISTRO_FAQ_SCHEMA.mainEntity.map((q) => q.name)).toEqual(tabBistroFaqs.map((f) => f.q));
  });
});
