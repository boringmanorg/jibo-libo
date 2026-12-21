/**
 * Dated, sourced news that answer engines look for (SEO/AEO audit, 11 Dec 2026). Each item says when
 * it happened, so the copy stays true as it ages. Re-check before changing the wording.
 *
 * Sources:
 *  - BBC Travel's 20 best places to travel in 2027 includes Meghalaya, naming Nokrek Biosphere
 *    Reserve, the Shillong Cherry Blossom Festival and the living root bridges (reported by Time Out
 *    India, 25 Nov 2026).
 *  - India submitted the "Jingkieng Jri: Living Root Bridge Cultural Landscapes" nomination dossier
 *    to UNESCO for World Heritage status in January 2026 (All India Radio News, 29 Jan 2026).
 *  - Shillong Cherry Blossom Festival 2026: 20–21 November at Madan Kurkalang, Bhoirymbong
 *    (Outlook Traveller, 21 Nov 2026).
 */
import type { SEOSection } from './seoPages';

const BBC_2027 = "In November 2026, BBC Travel named Meghalaya one of its 20 best places to travel in 2027, the only Indian destination on the list. It singled out the Nokrek Biosphere Reserve, the Shillong Cherry Blossom Festival and the living root bridges, and the state's community-led tourism.";
const UNESCO = "In January 2026, India submitted the living root bridges of Meghalaya (Jingkieng Jri: Living Root Bridge Cultural Landscapes) to UNESCO for World Heritage status. A nomination is not an inscription: UNESCO's decision comes after its evaluation.";

/** Extra questions for destination pages, by destination slug. */
export const DESTINATION_NEWS_FAQS: Record<string, { q: string; a: string }[]> = {
  'nokrek-biosphere-reserve': [
    { q: 'Why is Nokrek in the news?', a: BBC_2027 },
  ],
  'double-decker-living-root-bridge': [
    { q: 'Are the living root bridges a UNESCO World Heritage Site?', a: UNESCO },
    { q: 'Is Meghalaya on BBC Travel’s 2027 list?', a: BBC_2027 },
  ],
};

/** A dated section placed first on these guides. */
export const GUIDE_NEWS_SECTIONS: Record<string, SEOSection> = {
  'meghalaya-travel-guide': {
    heading: 'Meghalaya in the news: BBC Travel’s 2027 list',
    content: BBC_2027,
    listItems: ['Living root bridges: nominated to UNESCO in January 2026', 'Shillong Cherry Blossom Festival: November (20–21 Nov in 2026)', 'Nokrek Biosphere Reserve: West Garo Hills, home of the wild citrus memang narang'],
  },
  'living-root-bridges-meghalaya': {
    heading: 'UNESCO nomination and BBC Travel’s 2027 pick',
    content: `${UNESCO} ${BBC_2027}`,
  },
  'shillong-cherry-blossom-festival': {
    heading: 'Cherry Blossom Festival 2026 and BBC Travel’s 2027 list',
    content: `The 2026 Shillong Cherry Blossom Festival ran on 20–21 November at Madan Kurkalang, Bhoirymbong. ${BBC_2027}`,
  },
};
