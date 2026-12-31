/**
 * TAB Bistro by XTSY — dine-in questions shown on /tab-bistro ("People also ask", via
 * rankedPageQuestions.ts) and reused for the page's FAQPage schema, so the visible answers
 * and the structured data are the same text.
 *
 * Written for what people ask Google and AI assistants before choosing where to eat in New
 * Shillong (owner brief, 11 Dec 2026: bring in daily dine-ins).
 *
 * This module is loaded on every page through the shared question block, so it does not import
 * the menu or the New Shillong data. Prices and distances are quoted here as literals and
 * tests/tabBistroFaqs.test.ts fails if any of them stops matching tabBistroMenu.ts or
 * NS_PLACES in newShillong.ts.
 */
import { BISTRO_BREAKFAST, BISTRO_BREAKFAST_LAST_ORDER, BISTRO_EVENING, BISTRO_LAST_ORDER, BISTRO_LUNCH_DETAILS } from './tabBistroHours';
import { OFFER_SENTENCE, OFFER_TERMS } from './tabBistroOffer';
import { PLUXEE_FAQ } from './pluxee';

export interface BistroFaq { q: string; a: string }

/** Menu prices quoted below, keyed by the exact menu item name (checked by the test). */
export const FAQ_MENU_PRICES: Record<string, string> = {
  'XTSY Veg Biryani': '₹260',
  'XTSY Chicken Biryani': '₹340',
  'XTSY Egg Biryani': '₹290',
  'Tandoori Chicken Tikka': '₹340',
  'Tandoori Paneer Tikka': '₹320',
  'Paneer Butter Masala': '₹320',
  'Butter Naan': '₹60',
  'Veg & Cheese Sandwich': '₹150',
  'Cheese Maggi': '₹130',
  Cappuccino: '₹120',
  'XTSY Spl. Dal Makhani': '₹280',
  'Kadhai Paneer': '₹320',
  'Masala Dosa': '₹180',
  'North Indian Poha': '₹140',
};
/** Road km from XTSY quoted below, keyed by NS_PLACES id (checked by the test). */
export const FAQ_ROAD_KM: Record<string, number> = { neiah: 1.2, nift: 1.6, neigrihms: 2.2, iim: 3.1, 'police-bazar': 12 };

const p = FAQ_MENU_PRICES;
const k = FAQ_ROAD_KM;

export const tabBistroFaqs: BistroFaq[] = [
  {
    q: 'What are TAB Bistro’s opening hours?',
    a: `TAB Bistro is open every day for breakfast ${BISTRO_BREAKFAST.label} (last order ${BISTRO_BREAKFAST_LAST_ORDER.label}) and for the evening and dinner ${BISTRO_EVENING.label} (last order ${BISTRO_LAST_ORDER.label}). Coffee, tea, shakes and fresh lime are served in both windows. ${BISTRO_LUNCH_DETAILS}`,
  },
  {
    q: 'Is there a discount at TAB Bistro?',
    a: `Yes. ${OFFER_SENTENCE} ${OFFER_TERMS}`,
  },
  { q: PLUXEE_FAQ.q, a: PLUXEE_FAQ.a },
  {
    q: 'Is TAB Bistro open for lunch?',
    a: 'There is no walk-in lunch. You can preorder lunch: choose “Lunch — preorder only” in the table form or message us on WhatsApp, and the team confirms the order and price before you come. Lunch preorders are not an extra table-service window.',
  },
  {
    q: 'Where is TAB Bistro, and how far is it from IIM Shillong, NIFT and NEIGRIHMS?',
    a: `TAB Bistro is inside XTSY Travellers Hostel on Mawdiangdiang Road, New Shillong Township. By road it is ${k.neiah} km from NEIAH, ${k.nift} km from NIFT Shillong, ${k.neigrihms} km from NEIGRIHMS and ${k.iim} km from IIM Shillong. It is about ${k['police-bazar']} km from Police Bazar, so it is not in the city centre.`,
  },
  {
    q: 'What does TAB Bistro serve, and how much does it cost?',
    a: `Breakfast, sandwiches and Maggi in the morning; South Indian, pasta, Indian curries, biryani, Chinese, tandoori and desserts in the evening; coffee and shakes in both. Examples from the menu: masala dosa ${p['Masala Dosa']}, veg and cheese sandwich ${p['Veg & Cheese Sandwich']}, chicken biryani ${p['XTSY Chicken Biryani']} (serves one), tandoori chicken tikka ${p['Tandoori Chicken Tikka']}, paneer butter masala ${p['Paneer Butter Masala']}, butter naan ${p['Butter Naan']}, cappuccino ${p.Cappuccino}. Tandoori dishes are served only when the tandoor is open.`,
  },
  {
    q: 'Is GST added to TAB Bistro menu prices?',
    a: 'No. The official menu prices are the full price, with no GST added. Check the menu and confirm the total with the desk when ordering or requesting catering.',
  },
  {
    q: 'Are there vegetarian options at TAB Bistro?',
    a: `Yes, and the menu marks every item as veg, contains egg or non-veg. Veg dishes include paneer tikka ${p['Tandoori Paneer Tikka']}, dal makhani ${p['XTSY Spl. Dal Makhani']}, kadhai paneer ${p['Kadhai Paneer']}, veg biryani ${p['XTSY Veg Biryani']}, paneer or mushroom chilli, veg fried rice and hakka noodles, and at breakfast masala dosa ${p['Masala Dosa']}, stuffed parathas and poha. The kitchen also cooks non-veg, so it is not a pure-veg restaurant.`,
  },
  // Owner, 25 Dec 2026.
  {
    q: 'Is the food at TAB Bistro halal?',
    a: 'TAB Bistro is not a halal restaurant. The kitchen prefers halal meat when it is available, but supply varies, so we cannot promise it for a given day. Please ask before you order.',
  },
  { q: 'Does TAB Bistro serve alcohol?', a: 'No, TAB Bistro does not serve alcohol.' },
  {
    q: 'How do I book a table at TAB Bistro?',
    a: 'Use Book a table on this page or message +91 88373 17070 on WhatsApp with your date, time and number of people. The team confirms on WhatsApp. Walk-ins are welcome during service hours when tables are free.',
  },
  {
    q: 'Does TAB Bistro serve breakfast?',
    a: `Yes, every day ${BISTRO_BREAKFAST.label}, last order ${BISTRO_BREAKFAST_LAST_ORDER.label}: poha ${p['North Indian Poha']}, stuffed parathas, puri sabji, masala dosa ${p['Masala Dosa']}, omelettes, toast, sandwiches and Maggi, with coffee, chai or a shake. Sandwiches and Maggi are made at breakfast only.`,
  },
  {
    q: 'Can I host a birthday or a group dinner at TAB Bistro?',
    a: 'Yes. Share the date, headcount and budget on WhatsApp and the kitchen will suggest a set menu. For larger events or food delivered to your venue, see TAB Bistro catering and bulk orders.',
  },
  {
    q: 'Does TAB Bistro deliver?',
    a: 'Yes, through Zomato and Swiggy in the areas they cover, and takeaway orders are taken on WhatsApp during service hours.',
  },
  {
    q: 'Can I work from TAB Bistro, and is there a rooftop?',
    a: 'Yes, there is Wi-Fi and laptop-friendly seating during both service windows. The rooftop dining deck is not open yet; for now tables are in the pine-forest setting at the hostel.',
  },
];

/** FAQPage schema built from the same list the page shows. */
export const TAB_BISTRO_FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: tabBistroFaqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};
