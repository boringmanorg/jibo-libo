/**
 * Content + JSON-LD for the two Shillong stay hubs:
 *   /stays/best-hostel-in-shillong  → "hostels in Shillong" (guide / comparison intent)
 *   /stays/budget-hostels-shillong   → "budget hostel in Shillong" (budget intent)
 * The homepage owns "best hostel in Shillong" (brand + head term), so these
 * pages support it instead of competing with it.
 * Prices are the existing owner-approved catalogue rates; live availability is on ZimmerStack.
 */
import { isSoldOut } from './publicRates';
import { BOOKING_URL } from '@/data/booking';
import { inr, lowestDormPrice, roomPrice } from '@/components/v2/pricing';
import { BRAND, GOOGLE_RATING, PROPERTY_ADDRESS, PROPERTY_CHECK_IN, PROPERTY_CHECK_OUT } from './brandFacts';
import { HOSTEL_SCHEMA, XTSY_MAPS_URL } from './siteSchemas';
import { STAY_TIMES_TEXT, PAY_AT_HOTEL_POINTS } from './hostelPolicies';
import { PANORAMA_DECORATION, PANORAMA_STAY_ONLY } from '@/data/panoramaPricing';
import { fromXtsy } from '@/lib/travel/routing';
import { BISTRO_HOURS_SENTENCE } from './tabBistroHours';
import { RATE_BASIS_LONG } from './publicRates';
import { BOOKING_POLICY_ANSWER, BOOKING_POLICY_TEXT, HOSTEL_POLICIES } from '@/data/hostelPolicies';

export type StayHubVariant = 'hostels' | 'budget';
const SITE = 'https://xtsy.one';

/** The seven room types, named as on ZimmerStack (owner, 3 Dec 2026: the final list). */
export const rooms = () => [
  { id: '8-bed-mixed-dorm', name: 'Bed in 8 Bed Mixed Dormitory', price: roomPrice('8-bed-mixed-dorm').now, note: 'Best-value bunk with curtain, locker, reading light and charging point.' },
  { id: '6-bed-standard-dorm', name: 'Bed in 6 Bed Standard Dormitory', price: roomPrice('6-bed-standard-dorm').now, note: 'A simpler 6-bed mixed dorm, without lockers.' },
  { id: '6-bed-mixed-dorm', name: 'Bed in 6 Bed Mixed Dormitory', price: roomPrice('6-bed-mixed-dorm').now, note: 'Smaller dorm, same in-bunk comforts — a favourite with backpackers.' },
  { id: '4-bed-female-only-dorm', name: 'Bed in 4 Bed Female Deluxe Dormitory', price: roomPrice('4-bed-female-only-dorm').now, note: 'Women-only, female staff on call, lockers.', soldOut: isSoldOut('4-bed-female-only-dorm') },
  { id: 'king-double-room', name: 'King Room with Mountain View', price: roomPrice('king-double-room').now, note: 'Private room for two with a view of the pines.' },
  { id: 'triple-room', name: 'Triple Room with Mountain View', price: roomPrice('triple-room').now, note: 'Private room for three with a view of the pines.' },
  { id: 'xtsy-270', name: 'Experience by XTSY (glass suite)', price: PANORAMA_STAY_ONLY, note: `India’s Most Romantic Couple En-suite. Stay only; decoration +${inr(PANORAMA_DECORATION)}.` },
].filter((r) => r.price > 0);

export function stayHubCopy(v: StayHubVariant) {
  const dorm = inr(lowestDormPrice());
  const budget = v === 'budget';
  return {
    path: budget ? '/stays/budget-hostels-shillong' : '/stays/best-hostel-in-shillong',
    // 21 Dec 2026: the hostels hub targets "best hostel in shillong" (Google India: ~1,050 impressions a
    // month at position 7.5). Brand searches already land on the homepage. The rating is the proof.
    title: budget
      ? `Hostel Beds in Shillong from ${dorm} | XTSY`
      : `Best Hostel in Shillong: XTSY, ${GOOGLE_RATING.value}★ from ${GOOGLE_RATING.count} Google Reviews`,
    description: budget
      ? `XTSY dorm beds from ${dorm}, lockers, Wi-Fi and TAB Bistro on site in New Shillong Township. Book direct, no OTA mark-up.`
      : 'A pine-forest hostel in New Shillong: mixed dorms, groups of 20 or more, pets welcome, a bonfire every night and TAB Bistro on site.',
    h1: budget ? 'Hostel beds in Shillong' : 'XTSY Travellers Hostel: a top-rated hostel in Shillong',
    eyebrow: budget ? `Dorm beds from ${dorm} · book direct` : `${GOOGLE_RATING.value}★ from ${GOOGLE_RATING.count} Google reviews · New Shillong Township`,
    quick: budget
      ? `The entry-level bed at XTSY Travellers Hostel is an 8-bed dorm bunk at ${dorm} a night, with a curtain, locker and charging point. The women-only dorm is currently sold out. You save more by booking direct on xtsy.one or WhatsApp (+91 88373 17070), staying midweek and staying 3+ nights.`
      : `XTSY Travellers Hostel is rated ${GOOGLE_RATING.value} out of 5 from ${GOOGLE_RATING.count} Google reviews. It suits groups (whole dorms for 20 or more), travellers with pets, and anyone who wants a quiet pine-forest base with a bonfire every night and TAB Bistro downstairs; for nightlife on foot, a hostel near Police Bazaar suits better. Choose an 8-bed mixed dorm, a 6-bed standard dorm without lockers, a 6-bed mixed dorm or a 4-bed women-only dorm (currently sold out). Beds start at ${dorm} per person per night. Private options include King and Triple Rooms with Mountain View and Experience by XTSY. Check live availability and the final total on our ZimmerStack booking page; TAB Bistro is on site.`,
    keywords: budget
      ? 'budget hostel in shillong, budget hostels shillong, affordable hostel shillong, dorm bed shillong price, affordable stay shillong'
      : 'best hostel in shillong, hostels in shillong, hostel in shillong, best hostels in shillong, backpacker hostel shillong, female dorm shillong, hostel near iim shillong, pet friendly hostel shillong',
  };
}

export function stayHubFaqs(v: StayHubVariant): { q: string; a: string }[] {
  const dorm = inr(lowestDormPrice());
  const base = [
    { q: 'Which is the best hostel in Shillong?', a: `It depends on your trip. XTSY Travellers Hostel in New Shillong Township is one of the best-rated (${GOOGLE_RATING.value}★ from ${GOOGLE_RATING.count} Google reviews) and suits groups, pets and quiet nights, with a bonfire every night and TAB Bistro on site. Dorms start at ${dorm}, with private King and Triple rooms and the Experience by XTSY glass suite. For nightlife on foot, pick a hostel near Police Bazaar or Laitumkhrah.` },
    { q: 'What are some good hostel stays in Shillong?', a: 'Shillong hostels sit in two areas: around Police Bazaar, Laitumkhrah and Golf Links in the city, and in New Shillong Township on the edge of town. Compare group limits, pets, whether the bonfire and breakfast cost extra, and check-out time. XTSY takes groups of 20 or more, welcomes pets, runs a bonfire every night for in-house guests and has check-out at 11 AM. See the side-by-side comparison of Shillong hostels on xtsy.one.' },
    { q: 'Is there a bonfire at the hostel?', a: 'Yes. A bonfire runs every night for in-house guests at XTSY and stays open late; it is where most guests meet.' },
    { q: 'How much is a hostel in Shillong per night?', a: `At XTSY, dorm beds are ${dorm} (8-bed mixed), ${inr(roomPrice('6-bed-standard-dorm').now)} (6-bed standard without lockers) and ${inr(roomPrice('6-bed-mixed-dorm').now)} (6-bed mixed), the King Room with Mountain View ${inr(roomPrice('king-double-room').now)}, and Experience by XTSY ${inr(PANORAMA_STAY_ONLY)} per room per night. Dorm rates are per person per night. ${RATE_BASIS_LONG} Confirm the final total for your dates on ZimmerStack.` },
    { q: 'Where is XTSY Travellers Hostel?', a: 'Mawdiangdiang Road, New Shillong Township, Shillong, Meghalaya 793018 — near NIFT Shillong, IIM Shillong, NEIGRIHMS, NEIAH and Martin Luther Christian University. It is not in Police Bazaar or central Shillong; the drive to Police Bazaar takes about 30 minutes.' },
    { q: 'Is there a women-only dorm in Shillong?', a: `XTSY has a 4-bed women-only dorm, but it is currently sold out. When beds open again it is ${inr(roomPrice('4-bed-female-only-dorm').now)} a night, with female staff on call, lockers, in-house night security and a gate that is locked at 11:30 PM.` },
    { q: 'What are check-in and check-out times?', a: `Standard check-in is ${HOSTEL_POLICIES.checkIn} and check-out is strictly ${HOSTEL_POLICIES.checkOut}. ${STAY_TIMES_TEXT.gate} ${STAY_TIMES_TEXT.arrival} Early check-in is not guaranteed. ${STAY_TIMES_TEXT.leaving} ${STAY_TIMES_TEXT.extension} ${STAY_TIMES_TEXT.nightly}` },
    { q: 'What is the cancellation policy?', a: BOOKING_POLICY_ANSWER },
    { q: 'Are pets allowed?', a: 'Cats and birds are most welcome. Dogs are accepted depending on breed and size — please contact the XTSY desk about any additional charges before booking.' },
    { q: 'How do I get to XTSY from Guwahati airport?', a: `It is about ${fromXtsy('guwahati').hours + 0.25} hours by road (roughly 120 km). Shared taxis run Guwahati–Shillong all day, or the XTSY desk can send a cab.` },
    { q: 'Is it better to book the hostel direct?', a: 'Yes. OTAs add their commission to the price you see. Booking direct on xtsy.one gets you the base rate, and the XTSY desk on WhatsApp can help with groups and long stays.' },
    { q: 'Can I plan day trips from the hostel?', a: `Yes — Cherrapunji (~${fromXtsy('nohkalikai').hours} h), Dawki and Mawlynnong (~${fromXtsy('dawki').hours} h) and Laitlum (~${fromXtsy('laitlum').hours} h) are day trips from XTSY. Far places like Wari Chora or Tawang need nights nearby, which come included on XTSY's multi-day tours.` },
    { q: 'Do you take groups?', a: 'Yes — whole-dorm stays and group rates for 6–60 people, with transport, guides and TAB Bistro meals.' },
  ];
  if (v === 'budget') {
    base.unshift({ q: 'What is the entry-level hostel bed at XTSY?', a: `At XTSY the entry-level bed is the 8-bed mixed dorm at ${dorm} a night, with a privacy curtain, locker and charging point at every bunk.` });
    base.push({ q: 'How can I save money on a Shillong hostel?', a: 'Book direct, travel Sunday to Thursday, and share a group dorm. Staying 7 nights or more gets 5% off every room type except the 8-bed mixed dorm; ask the desk on WhatsApp.' });
  } else {
    base.push({ q: 'Central Shillong or New Shillong Township — where should I stay?', a: 'Stay central (Police Bazaar, Laitumkhrah) if you want nightlife on foot. Stay at XTSY in New Shillong Township for quieter pines, more space, a restaurant downstairs, easy parking and quicker starts for Cherrapunji and Dawki day trips.' });
  }
  return base;
}

/**
 * The hostel's key facts as label/value pairs: shown as a table near the top of the stay hubs and
 * the same everywhere, so search engines and AI answers can quote them exactly.
 */
export function hostelFacts(): { k: string; v: string; href?: string }[] {
  const dorm = inr(lowestDormPrice());
  const hm = (t: string) => { const [h, m] = t.split(':').map(Number); return `${((h + 11) % 12) + 1}${m ? `:${String(m).padStart(2, '0')}` : ''} ${h < 12 ? 'AM' : 'PM'}`; };
  return [
    { k: 'Name', v: 'XTSY Travellers Hostel' },
    { k: 'Type', v: 'Backpacker hostel with dorms, private rooms and a glass couple suite' },
    { k: 'Address', v: PROPERTY_ADDRESS, href: XTSY_MAPS_URL },
    { k: 'Map location', v: '25.6025° N, 91.9449° E (gate of the hostel)', href: XTSY_MAPS_URL },
    { k: 'Google rating', v: `${GOOGLE_RATING.value} out of 5 from ${GOOGLE_RATING.count} reviews` },
    { k: 'Dorm beds', v: `from ${dorm} a night (8-bed, 6-bed and a 4-bed women-only dorm, currently sold out)` },
    { k: 'Private rooms', v: `King Room ${inr(roomPrice('king-double-room').now)}, Triple Room ${inr(roomPrice('triple-room').now)} a night` },
    { k: 'Glass suite', v: `Experience by XTSY, ${inr(PANORAMA_STAY_ONLY)} a night, stay only` },
    { k: 'Check-in / check-out', v: `${hm(PROPERTY_CHECK_IN)} / ${hm(PROPERTY_CHECK_OUT)}` },
    { k: 'Payment', v: PAY_AT_HOTEL_POINTS.join(' ') },
    { k: 'Food', v: `TAB Bistro on site. ${BISTRO_HOURS_SENTENCE}` },
    { k: 'Internet', v: 'Stable business internet across the property' },
    { k: 'Pets', v: 'Cats and birds welcome; dogs depending on breed and size' },
    { k: 'Book', v: 'Check live availability and book on ZimmerStack (opens the hostel booking page)', href: BOOKING_URL },
    { k: 'Contact', v: `WhatsApp ${BRAND.whatsappDisplay} · booking@xtsy.one` },
  ];
}

export function stayHubSchema(v: StayHubVariant) {
  const c = stayHubCopy(v);
  const url = `${SITE}${c.path}`;
  const faqs = stayHubFaqs(v);
  return [{
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: c.title, description: c.description, about: { '@id': `${SITE}/#hostel` }, isPartOf: { '@id': `${SITE}/#website` }, inLanguage: 'en-IN', dateModified: v === 'hostels' ? '2026-12-19' : '2026-12-05', abstract: c.quick, speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', '[data-quick-answer]'] } },
      {
        '@type': 'ItemList',
        name: `${c.h1}: rooms at XTSY Travellers Hostel`,
        itemListElement: rooms().map((r, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'Offer', name: r.name, price: String(r.price), priceCurrency: 'INR', availability: isSoldOut(r.id) ? 'https://schema.org/SoldOut' : 'https://schema.org/InStock', url: BOOKING_URL, offeredBy: { '@id': `${SITE}/#hostel` } } })),
      },
      // The hostel itself, so this page carries its address, map point, rating and amenities.
      (({ '@context': _c, ...h }) => h)(HOSTEL_SCHEMA),
      { '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` }, { '@type': 'ListItem', position: 2, name: c.h1, item: url }] },
    ],
  }];
}
