import { describe, expect, it } from 'vitest';
import { isSoldOut, markSoldOut } from '@/data/publicRates';
import { stayHubFaqs } from '@/data/stayHub';
import { buildTopics } from '@/pages/v2/faqData';
import { ALL_SEO_PAGES } from '@/data/seoPages';

// Owner, 1 Jan 2027: the women-only dorm is sold out everywhere.
describe('women-only dorm is sold out', () => {
  it('marks a text once', () => {
    expect(markSoldOut('A 4-bed women-only dorm.')).toBe('A 4-bed women-only dorm (currently sold out).');
    expect(markSoldOut(markSoldOut('A women-only dorm.'))).toBe('A women-only dorm (currently sold out).');
  });
  it('no answer or guide offers it without saying it is sold out', () => {
    if (!isSoldOut('4-bed-female-only-dorm')) return;
    const texts = [
      ...(['hostels', 'budget'] as const).flatMap((v) => stayHubFaqs(v).map((f) => f.a)),
      ...buildTopics().flatMap((t) => t.q.map(([, a]) => a)),
      ...ALL_SEO_PAGES.flatMap((p) => [p.intro, ...p.sections.flatMap((s) => [s.content, ...(s.listItems ?? [])]), ...p.faqs.map((f) => f.answer)]),
    ];
    for (const t of texts) if (/\b(women-only|female-only|female deluxe|female) dorm(itory)?\b/i.test(t)) expect(t).toMatch(/sold out/i);
  });
});
