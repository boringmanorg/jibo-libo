/**
 * What the XTSY AI Helpline remembers: every public page of the site, split into passages and indexed in
 * memory when the server starts. A guide, tour, destination or FAQ added to the site's data modules is known
 * here with the next publish; nothing needs to be typed in or trained.
 */
import { ALL_SEO_PAGES } from '@/data/seoPages';
import { isIndexableSEOSlug } from '@/data/seoIndexPolicy';
import { meghalayaDestinations } from '@/data/meghalayaDestinations';
import { destinationPath } from '@/data/neTaxonomy';
import { PAGE_FAQS } from '@/data/pageFaqs';
import { STATIC_PAGE_DIRECTORY } from '@/data/staticPageDirectory';
import { tabBistroFaqs } from '@/data/tabBistroFaqs';
import { SOHRA_FAQS } from '@/data/cherrapunjiHomestay';
import { buildTopics } from '@/pages/v2/faqData';
import { programmaticPayload } from '@/lib/seo/guidePageData';
import { normalise, words } from './language';
import { tours } from './catalogue.server';

export type Passage = { path: string; page: string; heading: string; text: string; list: string[]; faq: boolean };
type Indexed = Passage & { count: Map<string, number>; length: number; head: Set<string>; ask: Set<string> };

/** FAQ answers on /about/faq that disagree with the current facts, or describe the retired /book enquiry form. */
export const OUTDATED_FAQS = new Set([
  'How much is it?', 'Can I book through WhatsApp?', 'Can I book it on OTAs?', 'Why book direct?', 'Does XTSY have properties in other places?',
  'Are hotels included on tours outside New Shillong?', 'How do I reach XTSY from Guwahati?', 'Do groups get discounts?',
]);
/** Sections that repeat on many pages and answer nothing by themselves. */
const BOILERPLATE = /^(why (travellers|xtsy|choose|book)|about xtsy|sources?$|quick facts|related|group facilities|group packages)/i;

type Memory = { passages: Indexed[]; seen: Map<string, number[]>; vocabulary: Map<string, number>; average: number };
let memory: Memory | undefined;

export function remember(): Memory {
  if (memory) return memory;
  const raw: Passage[] = [];
  const add = (path: string, page: string, heading: string, text: string, list: string[] = [], faq = false) => {
    if ((text || list.length) && !BOILERPLATE.test(heading)) raw.push({ path, page, heading, text: text ?? '', list, faq });
  };

  for (const t of buildTopics()) for (const [q, a] of t.q) if (!OUTDATED_FAQS.has(q)) add('/about/faq', t.n, q, a, [], true);
  for (const f of tabBistroFaqs) add('/tab-bistro', 'TAB Bistro by XTSY', f.q, f.a, [], true);
  for (const f of SOHRA_FAQS) add('/stays/cherrapunji-homestay', 'House of XTSY, Sohra', f.q, f.a, [], true);
  for (const p of ALL_SEO_PAGES) {
    if (!isIndexableSEOSlug(p.slug)) continue;
    const data = programmaticPayload(p.slug);
    if (data.status !== 'ok') continue;
    const { page } = data.model;
    const path = `/guides/${p.slug}`;
    add(path, p.h1, p.h1, page.quickAnswer ?? page.intro);
    for (const s of page.sections) add(path, p.h1, s.heading, s.content, s.listItems ?? []);
    for (const f of page.faqs) add(path, p.h1, f.question, f.answer, [], true);
  }
  for (const d of meghalayaDestinations) {
    const path = destinationPath(d.slug);
    add(path, d.name, d.name, d.description);
    add(path, d.name, `Best time to visit ${d.name}`, d.bestTimeToVisit);
    add(path, d.name, `How to reach ${d.name}`, d.howToReach);
    add(path, d.name, `Things to do at ${d.name}`, '', d.thingsToDo);
    add(path, d.name, `Travel tips for ${d.name}`, '', d.travelTips);
    for (const f of d.extraFaqs ?? []) add(path, d.name, f.q, f.a, [], true);
  }
  for (const t of tours()) for (const f of t.faqs ?? []) add(t.path, t.title, `${t.title}: ${f.q}`, f.a, [], true);
  const covered = new Set(raw.map((p) => p.path));
  for (const p of STATIC_PAGE_DIRECTORY) {
    if (!covered.has(p.path)) add(p.path, p.title, p.title, p.description);
    for (const f of PAGE_FAQS[p.path] ?? []) add(p.path, p.title, f.q, f.a, [], true);
  }

  const seen = new Map<string, number[]>();
  const vocabulary = new Map<string, number>();
  let total = 0;
  const passages = raw.map((p, i) => {
    const count = new Map<string, number>();
    const put = (text: string, weight: number) => { for (const w of words(normalise(text))) count.set(w, (count.get(w) ?? 0) + weight); };
    put(p.page, 2); put(p.heading, 3); put(p.text, 1); put(p.list.join(' '), 1);
    let length = 0;
    for (const [w, n] of count) {
      length += n;
      const at = seen.get(w);
      if (at) at.push(i); else seen.set(w, [i]);
      vocabulary.set(w, (vocabulary.get(w) ?? 0) + 1);
    }
    total += length;
    return { ...p, count, length, head: new Set(words(normalise(`${p.page} ${p.heading}`))), ask: new Set(words(normalise(p.heading))) };
  });
  memory = { passages, seen, vocabulary, average: total / passages.length };
  return memory;
}

export type Hit = { passage: Passage; score: number; /** Share of the question's meaning the passage covers, 0 to 1. */ cover: number; /** The same, for its title and heading alone. */ headCover: number; /** Share of the heading's own words that the question uses: low when the page answers a different question. */ match: number };

/** Best passages for a question (BM25), each with how much of the question it really covers. */
export function recall(normalised: string, limit = 5, keep: (p: Passage) => boolean = () => true): Hit[] {
  const { passages, seen, average } = remember();
  const terms = [...new Set(words(normalised))].slice(0, 16);
  if (!terms.length) return [];
  const rarity = (w: string) => { const n = seen.get(w)?.length ?? 0; return Math.log(1 + (passages.length - n + 0.5) / (n + 0.5)); };
  const all = terms.reduce((s, w) => s + rarity(w), 0);
  const scores = new Map<number, number>();
  for (const w of terms) {
    for (const i of seen.get(w) ?? []) {
      const p = passages[i];
      const n = p.count.get(w)!;
      scores.set(i, (scores.get(i) ?? 0) + rarity(w) * ((n * 2.2) / (n + 1.2 * (0.25 + 0.75 * (p.length / average)))));
    }
  }
  const yesNo = /^(is|are|do|does|can|will|should|has|have|did|any)\b/.test(normalised);
  return [...scores]
    .filter(([i]) => keep(passages[i]))
    .map(([i, score]) => {
      const p = passages[i];
      const share = (has: (w: string) => boolean) => terms.reduce((s, w) => s + (has(w) ? rarity(w) : 0), 0) / all;
      const headCover = share((w) => p.head.has(w));
      // A heading that is mostly about the question beats one that only mentions it among other things.
      const exact = headCover * (terms.filter((w) => p.head.has(w)).length / Math.max(1, p.head.size));
      const fits = p.faq && !yesNo && /^(yes|no)\b/i.test(p.text) ? 0.6 : p.faq ? 1.1 : p.heading === p.page ? 0.85 : 1;
      const match = p.ask.size ? terms.filter((w) => p.ask.has(w)).length / p.ask.size : 0;
      return { passage: p, cover: share((w) => p.count.has(w)), headCover, match, score: score * (1 + headCover + 3 * exact) * fits };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}
