/**
 * XTSY Destination Weddings (owner, 25 Dec 2026): Meghalaya first, with two signature settings, Nongjrong and Dawki,
 * and the New Shillong property. XTSY has not published any past wedding, so pages never imply one, never claim a
 * "first" and never call a package popular. The suite is never sold on stars (owner, 13 Nov 2026).
 */
import type { WideName } from './paintedCovers';
import type { SceneName } from '@/components/v2/SceneArt';
import { reviewedPhoto } from './tourPhotos';
import { coupleLine, RATES, rupees } from './meghalayaRates';

export const WEDDING_HUB = '/tours/destination-wedding-meghalaya';
const camp = (n: number) => `/img/o/shnonpedeng-camp-${n}-1280.webp`;

export interface WeddingPlace {
  slug: 'nongjrong' | 'dawki';
  path: string;
  /** The wedding's name, from the owner's decks. */
  concept: string;
  place: string;
  line: string;
  answer: string;
  hero: { src: string; alt: string; position?: string };
  /** The illustrated card. The real `hero` photo is shown inside the page. */
  scene: SceneName;
  /** The painted full-width cover, made from the real place. */
  painting: WideName;
  photos: { src: string; alt: string; position?: string }[];
  /** Short facts for couples comparing places. */
  facts: { l: string; v: string }[];
  story: { title: string; text: string };
  /** Film section (owner, 25 Dec 2026: "A wedding to remember", never "the first wedding in Nongjrong"). */
  film: { title: string; text: string };
  day: { when: string; t: string; d: string }[];
  plan: { t: string; d: string }[];
  faqs: { q: string; a: string }[];
  title: string;
  description: string;
}

export const WEDDING_COST = 'XTSY weddings start from ₹6 lakh for 2–15 guests and from ₹8 lakh for 30–50 guests. The desk quotes each one around the place, guest list and season.';
const PERMISSION = 'Outdoor ceremonies need the village’s permission. The XTSY desk asks for it, and tells you the local rules on music, lights and timing, before you fix a date.';

export const WEDDING_PLACES: WeddingPlace[] = [
  {
    slug: 'nongjrong',
    path: '/tours/destination-wedding-nongjrong',
    concept: 'Above the Clouds',
    scene: 'wedding',
    painting: 'nongjrong-wide',
    place: 'Nongjrong',
    line: 'Say your vows on a ridge at sunrise, with the valley under a sea of clouds.',
    answer: 'A Nongjrong wedding is a small sunrise ceremony on a ridge in the East Khasi Hills, about 60 km from Shillong. XTSY plans the travel, stays, food, décor and film.',
    hero: { src: reviewedPhoto('dest-nongjrong-sunrise-viewpoint') ?? '', alt: 'The stone path along the Nongjrong ridge, with clouds filling the valley below', position: '60% 60%' },
    photos: [],
    facts: [
      { l: 'From Shillong', v: 'About 60 km, 2 hours' },
      { l: 'Best months', v: 'November to February' },
      { l: 'Best hour', v: 'Sunrise' },
      { l: 'Suits', v: 'Small guest lists' },
    ],
    story: {
      title: 'A ridge, a sunrise and the people you love',
      text: 'No ballroom and no city lights. Guests reach the hilltop in the dark, wrapped in shawls. The sky turns gold, the valley fills with cloud, and the ceremony begins as the sun comes up.',
    },
    film: { title: 'A wedding to remember', text: 'We can turn your Nongjrong wedding into a 30-minute film: the drive in the dark, the first light on the ridge, your vows and the people around you.' },
    day: [
      { when: 'Before dawn', t: 'The drive to the ridge', d: 'Cars leave Shillong early, with hot tea waiting at the top.' },
      { when: 'Sunrise', t: 'The vows', d: 'A short ceremony at the edge of the hills, in your own tradition.' },
      { when: 'Morning', t: 'Breakfast and portraits', d: 'Food with your guests and photographs in the soft early light.' },
      { when: 'Evening', t: 'The celebration in New Shillong', d: 'Dinner by TAB Bistro, and Experience by XTSY for the two of you.' },
    ],
    plan: [
      { t: 'Clouds are a gift, not a promise', d: 'The sea of clouds is most likely from November to February. It depends on the weather, so we plan a ceremony that is beautiful without it too.' },
      { t: 'It is cold before sunrise', d: 'Plan warm layers for guests and a covered, heated place to wait for older relatives.' },
      { t: 'The last stretch is on foot', d: 'The path is uneven. Tell us early about any guest who needs help walking.' },
      { t: 'The village comes first', d: PERMISSION },
    ],
    faqs: [
      { q: 'Can you get married at Nongjrong?', a: `Yes, as a small outdoor ceremony. ${PERMISSION}` },
      { q: 'Which month is best for a Nongjrong wedding?', a: 'November to February has the best chance of a sea of clouds at sunrise. Clouds are never guaranteed. Avoid June to September, when rain is heavy.' },
      { q: 'How much does a wedding at Nongjrong cost?', a: WEDDING_COST },
      { q: 'Where do guests stay?', a: 'Most guests stay in New Shillong, at XTSY Travellers Hostel or hotels the desk arranges, and drive up before dawn. The couple can stay in Experience by XTSY.' },
      { q: 'What if it rains?', a: 'We agree a covered backup with you while planning, usually at the New Shillong property, so the day goes ahead.' },
    ],
    title: 'Nongjrong Wedding, Meghalaya: Vows Above the Clouds | XTSY',
    description: 'Plan a sunrise wedding at Nongjrong, Meghalaya, about 60 km from Shillong. Travel, stays, food, décor and film by XTSY, from ₹6 lakh.',
  },
  {
    slug: 'dawki',
    path: '/tours/destination-wedding-dawki',
    concept: 'Where Love Floats',
    scene: 'wedding-river',
    painting: 'dawki-wide',
    place: 'Dawki',
    line: 'Arrive by boat on the clear Umngot River and marry on its bank.',
    answer: 'A Dawki wedding is a riverside ceremony on the Umngot, about 3 hours from Shillong, with a boat arrival and green hills on both sides. XTSY plans the travel, stays, food, décor and film.',
    hero: { src: reviewedPhoto('vx-dawki') ?? '', alt: 'The still, clear Umngot River between green hills at Dawki', position: '50% 55%' },
    photos: [
      { src: camp(1), alt: 'The Umngot River at Shnonpedeng, with kayaks, tents and the suspension bridge' },
      { src: camp(2), alt: 'Sunset over the Umngot riverbank at Shnonpedeng' },
      { src: camp(6), alt: 'Green hills and the riverbank at Shnonpedeng' },
    ],
    facts: [
      { l: 'From Shillong', v: 'About 3 hours' },
      { l: 'Best months', v: 'November to April' },
      { l: 'Best hour', v: 'Late afternoon' },
      { l: 'Stay by the river', v: 'Shnonpedeng Riverside Camping' },
    ],
    story: {
      title: 'Vows by water you can see through',
      text: 'In the dry months the Umngot is so clear that boats seem to float on air. There is no banquet hall here, only a quiet river, a sandy bank and hills on every side.',
    },
    film: { title: 'Your day, told like a film', text: 'We can turn your Dawki wedding into a 30-minute film: the boat arriving, your vows by the water and the evening on the riverbank.' },
    day: [
      { when: 'Morning', t: 'The boat procession', d: 'The couple arrives in a flower-decked boat.' },
      { when: 'Afternoon', t: 'Vows by the water', d: 'A riverbank ceremony, with the hills as witnesses.' },
      { when: 'Evening', t: 'Riverside celebration', d: 'Dinner, music and lanterns by the river, within village hours.' },
      { when: 'Night', t: 'Stay by the river', d: 'Riverside tents for guests who want them. The couple can return to Experience by XTSY the next day.' },
    ],
    plan: [
      { t: 'Clear water has a season', d: 'The river is clearest from November to April. In the monsoon it turns brown and runs fast.' },
      { t: 'Safety on the water', d: 'Everyone who boards a boat wears a life jacket, the couple included.' },
      { t: 'It is near the border', d: 'Dawki is close to Bangladesh. Drone filming needs permission and may not be allowed.' },
      { t: 'The village comes first', d: PERMISSION },
    ],
    faqs: [
      { q: 'Can you have a wedding at Dawki?', a: `Yes, on the riverbank at Shnonpedeng near Dawki. ${PERMISSION}` },
      { q: 'Which month is best for a Dawki wedding?', a: 'November to April, when the Umngot is clearest and rain is light. Avoid June to September.' },
      { q: 'How much does a wedding at Dawki cost?', a: WEDDING_COST },
      { q: 'Where do guests stay near Dawki?', a: `At Shnonpedeng Riverside Camping by XTSY, our trusted accommodation partner by the river, where a tent for two is ${rupees(RATES.campTent)} a night. The desk can also arrange hotels, or rooms in New Shillong.` },
      { q: 'Can the couple arrive by boat?', a: 'Yes, when the river is calm. Boatmen decide on the day if it is safe, and life jackets are worn on board.' },
    ],
    title: 'Dawki Wedding, Meghalaya: Vows by the Umngot | XTSY',
    description: 'Plan a riverside wedding at Dawki, Meghalaya, with a boat arrival on the clear Umngot. Travel, stays, food, décor and film by XTSY, from ₹6 lakh.',
  },
];

export const weddingPlace = (slug: WeddingPlace['slug']) => WEDDING_PLACES.find((p) => p.slug === slug)!;

/** From the owner's decks. */
export const WEDDING_INCLUDED = [
  { t: 'Travel', d: 'Guwahati arrival to the ceremony and back' },
  { t: 'Stays', d: 'Guest beds, family rooms and a suite for the couple' },
  { t: 'Food', d: 'Multi-cuisine, veg and non-veg, on your own menu' },
  { t: 'Planning', d: 'Stage, flowers, lighting and budgeting' },
  { t: 'Film', d: 'Photo and video, and drone where it is allowed' },
  { t: 'Albums', d: 'Printed photo and video albums' },
  { t: 'Styling', d: 'Make-up artists for the couple' },
  { t: 'Costumes', d: 'Themed outfits for the couple and guests' },
  { t: 'Music', d: 'DJ or live band, with sound' },
  { t: 'Backup', d: 'Power backup and an emergency kit' },
];

export const WEDDING_PRICES = [
  { t: 'Elopement', price: 'From ₹6 lakh', per: '2–15 guests', text: 'A private ceremony, couple photography, a dinner and the couple’s stay.' },
  { t: 'Small wedding', price: 'From ₹8 lakh', per: '30–50 guests', text: 'Ceremony, catering, guest stays, décor and someone running the day.' },
  { t: 'Multi-day celebration', price: 'Custom quote', per: '50–100 guests', text: 'Mehendi, sangeet, ceremony and reception over two or three days.' },
];

export const MEGHALAYA_WEDDING_FAQS = [
  { q: 'Is Meghalaya good for a destination wedding?', a: 'Yes, for a small wedding outdoors. Sunrise ridges, a clear river and pine hills are within about 3 hours of Shillong, and the days are cool and mostly dry from October to April.' },
  { q: 'What are the best places for a wedding in Meghalaya?', a: 'Nongjrong for a sunrise ceremony above the clouds, Dawki for a riverside wedding on the Umngot, and New Shillong for a celebration where guests can stay on site.' },
  { q: 'How much does a destination wedding in Meghalaya cost?', a: WEDDING_COST },
  { q: 'Which month is best for a wedding in Meghalaya?', a: 'October to April. November to February suits Nongjrong, and November to April suits Dawki. June to September is the monsoon.' },
  { q: 'How do wedding guests reach Meghalaya?', a: 'Most fly or take a train to Guwahati. Shillong is 3 to 4 hours away by road, and XTSY arranges cars for guests. Indian visitors need no Inner Line Permit for Meghalaya.' },
  { q: 'Where does the couple stay?', a: `Experience by XTSY, a 270° glass suite for two in New Shillong. It is ${rupees(RATES.suite)} a night, or ${rupees(RATES.suiteWithBreakfast)} with breakfast, and decoration is ₹2,500 once per stay.` },
  { q: 'Can we add a honeymoon in Meghalaya?', a: `Yes. A private 5-day trip after the wedding is ${coupleLine('5d')}.` },
  { q: 'Can you plan a wedding elsewhere in Northeast India?', a: 'Yes. Meghalaya is where we are based, and the desk also plans weddings in the other Northeast states on request.' },
];
