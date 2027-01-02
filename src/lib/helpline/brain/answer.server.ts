/**
 * The XTSY AI Helpline's own brain (owner, 25 Dec 2026): it runs entirely on this server, with no outside AI
 * and no key. It reads the question (language.ts), works out what it is about, and answers XTSY's own prices,
 * policies and tours from the site's data modules, doing the sums itself. Anything else comes from the site's
 * pages (memory.server.ts). It only ever says what the site says; if the site has no answer, the guest gets the
 * Help desk. Never type a price or policy here that already has a module.
 */
import { isSoldOut } from '@/data/publicRates';
import { BRAND, GOOGLE_RATING, PROPERTY_ADDRESS } from '@/data/brandFacts';
import { BOOKING_URL } from '@/data/booking';
import { STAY_TIMES_TEXT, BOOKING_POLICY_TEXT, HOSTEL_POLICIES, HOUSE_RULES_TEXT, XTSY_STAYS_TEXT } from '@/data/hostelPolicies';
import { RATE_BASIS_LONG } from '@/data/publicRates';
import { PANORAMA_DECORATION } from '@/data/panoramaPricing';
import { CAMP, CAMP_MEALS, CAMP_PLANS } from '@/data/shnonpedengCamp';
import { CHERRAPUNJI_HOMESTAY, SOHRA_FAQS, SOHRA_HOUSE_RULES } from '@/data/cherrapunjiHomestay';
import { tabBistroFaqs } from '@/data/tabBistroFaqs';
import { BIKES, CARS, SCOOTY_RATE } from '@/data/rentalFleet';
import { RENTAL_PICKUP_POINTS, RENTAL_TERMS } from '@/data/rentalTerms';
import { DRIVING_TERMS } from '@/data/drivingHours';
import { SOUTH_RATES } from '@/data/southRates';
import { MIN_GUESTS, PACKAGE_TERMS } from '@/data/meghalayaRates';
import { planOf } from '@/data/tourFaqs';
import { basicDrive, driveLabel, hasDorm, MAX_PRICED, quote } from '@/data/tripPricing';
import { WORKATION_PLANS } from '@/data/workationPlans';
import { MEDICAL_ASSISTANCE } from '@/data/medicalTravel';
import { WEDDING_COST, WEDDING_HUB, WEDDING_PLACES } from '@/data/weddings';
import { XTSY_MAPS_URL } from '@/data/siteSchemas';
import { meghalayaDestinations } from '@/data/meghalayaDestinations';
import { destinationPath, NE_STATES } from '@/data/neTaxonomy';
import { DESK_MESSAGE, type HelplineCard, type HelplineReply } from '../shared';
import { correct, normalise, words } from './language';
import { recall, remember, type Hit, type Passage } from './memory.server';
import { ASK_WORDS, ASKS } from './asks.server';
import { dishes, inr, ROOMS, roomRate, tours, type Room, type Tour } from './catalogue.server';

const HOSTEL = '/stays/best-hostel-in-shillong';
const SUITE = '/stays/experience-by-xtsy';
const SOHRA = '/stays/cherrapunji-homestay';
const CAMPSITE = '/stays/campsite-dawki';
const MENU = '/tab-bistro';
const RENTALS = '/tours/xtsy-rentals';
const CANCELLATION = '/about/pricing-cancellation-policy';
const STARS = `Please do not plan around stargazing at Experience by XTSY. The suite's glass is UV-treated and cuts visibility by about 30%, and the sky changes from day to day, so XTSY does not promise it.`;

const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
const bullets = (items: readonly string[]) => items.map((i) => `- ${i}`).join('\n');
const faq = (items: readonly { q: string; a: string }[], find: RegExp) => items.find((f) => find.test(f.q))?.a;

// ---------- Reading the question ----------

export type Topic = 'hostel' | 'suite' | 'sohra' | 'camp' | 'bistro' | 'rentals' | 'tours' | 'workation' | 'medical';
type Frame = { text: string; topic?: Topic; rooms: Room[]; nights?: number; days?: number; guests?: number; budget?: number; couple: boolean; asksPrice: boolean };

const TOPICS: [Topic, RegExp][] = [
  ['workation', /\bworkations?\b|\bcowork\w*|\bco-work\w*|\blong stay\b|\b(monthly|weekly|quarterly)\b|\bremote work\b|\bwork from (hills|hostel)\b/],
  ['medical', /\bsurgery\b|\bhospital\b.*\b(room|stay)\b|\bmedical (travel|visa|help|assistance|tourism)\b|\bpatients?\b|\bneigrihms (opd|registration|appointment|treatment|surgery)\b|\b(opd|appointment|treatment|registration)\b.*\bneigrihms\b/],
  ['sohra', /\bhouseofxtsy\b|\bsohra\b.*\b(stay|stays|room|rooms|homestay|house|hotel|accommodation)\b|\b(stay|stays|room|rooms|homestay|house|hotel|accommodation)\b.*\bsohra\b/],
  ['camp', /\bcamp(s|ing|site)?\b|\btents?\b|\b(stay|room|rooms|hotel)\b.*\b(shnonpedeng|dawki)\b|\b(shnonpedeng|dawki)\b.*\b(stay|room|rooms|hotel)\b/],
  ['suite', /\bsuite\b/],
  ['rentals', /\b(suv|sedan|hatchback|7 seater)\b|\brent(al|als|ing|ed)?\b|\bself[\s-]?drive\b|\bscoot(y|er|ers|ies)\b|\b(bike|bikes|car|cars)\b.*\b(price|hire|per day|a day|available|day)\b|\bhire a (car|bike)\b|\b(himalayan|hunter|meteor|innova|ertiga|baleno|ignis|carens|sonet|ntorq)\b/],
  ['bistro', /\bbistro\b|\bmenus?\b|\bfood\b|\bdinner\b|\blunch\b|\bbreakfast\b|\btakeaway\b|\bzomato\b|\bswiggy\b|\bcatering\b|\bdishes\b|\btable booking\b|\bbook a table\b|\beat\b|\bbiryani\b|\bstudent (discount|offer|id)\b(?!.*\broom)|\b(appetizers|pizzas?|burgers?|momos?|maggi|sushi|ice cream|thukpa|pork|sandwich\w*|shawarma)\b|\b(cheapest|lowest) (dish|food|item)\b/],
  ['tours', /\bplan \d+ days?\b|\btours?\b|\bpackages?\b|\bitinerar(y|ies)\b|\btrips?\b|\bhoneymoons?\b|\bholidays?\b|\b\d+ days?\b.*\b(plan|visit|in)\b|\bpilgrimages?\b|\btreks?\b/],
  ['hostel', /\bdorm(s|itory|itories)?\b|\bhostels?\b|\brooms?\b|\bbeds?\b|\bstay(s|ing)?\b|\baccommodation\b|\btonight\b|\bnights?\b|\bhotels?\b|\bking\b|\btriple\b/],
];

const num = (m: RegExpExecArray | null) => (m ? Number(m[1]) : undefined);
export function read(text: string): Frame {
  // "Is food included in the honeymoon trip?" is about the trip.
  const topic = /\b(honeymoon|tours?|packages?|trips?)\b/.test(text) && /\b(food|meals?|breakfast|lunch|dinner)\b/.test(text) ? 'tours' : TOPICS.find(([, r]) => r.test(text))?.[0];
  const rooms = ROOMS.filter((r) => r.match.test(text));
  const budget = /\b(?:under|below|within|budget|upto|up to|less than|max|maximum)\D{0,12}(\d[\d,]*)\s?(k|thousand)?\b/.exec(text);
  const couple = /\bcouples?\b|\bhoneymoon\b|\bwife\b|\bhusband\b|\bgirlfriend\b|\bboyfriend\b|\bpartner\b/.test(text);
  return {
    text, topic, rooms, couple,
    nights: num(/\b(\d{1,2})\s?(?:nights?|n)\b/.exec(text)),
    days: num(/\b(\d{1,2})\s?-?(?:days?|d)\b/.exec(text)),
    guests: num(/\b(\d{1,2})\s?(?:people|guests?|adults?|persons?|pax|friends|of us|members|girls|boys|women|men|travellers|heads)\b/.exec(text)) ?? num(/\b(?:family|group|we are|for) (?:of )?(\d{1,2})\b(?! ?(?:nights?|days?|bed|k|am|pm))/.exec(text)) ?? (couple ? 2 : /\bsolo\b|\balone\b|\bmyself\b|\bsingle person\b/.test(text) ? 1 : undefined),
    budget: budget ? Number(budget[1].replace(/,/g, '')) * (budget[2] ? 1000 : 1) : undefined,
    asksPrice: Boolean(budget) || /\bprice\b|\bcheap(est|er)?\b|\btotal\b|₹|\brs\b|\brupees\b|\bbudget\b|\bexpensive\b/.test(text),
  };
}

// ---------- Replies ----------

type Extra = { cards?: HelplineCard[]; next?: string[]; desk?: boolean; link?: { label: string; to: string } };
const say = (reply: string, { cards, next, desk = false, link }: Extra = {}): HelplineReply => ({
  reply, desk, ...(cards?.length && { cards }), ...(next?.length && { suggestions: next.slice(0, 3) }), ...(link && { link }),
});
const BOOK = { label: 'See dates and book', to: BOOKING_URL };
const giveUp = (): HelplineReply => say(DESK_MESSAGE, { desk: true, next: ['What are the room prices?', 'Show me Meghalaya tours', 'How do I reach XTSY?'] });

const roomCard = (r: Room): HelplineCard => ({
  title: r.name, note: isSoldOut(r.id) ? `Currently sold out. ${r.about}` : r.about, price: inr(roomRate(r)), unit: r.beds ? 'a bed a night' : 'a night', to: r.id === 'xtsy-270' ? SUITE : HOSTEL,
});
const room = (id: string) => ROOMS.find((r) => r.id === id)!;

function stay(f: Frame): HelplineReply {
  const nights = f.nights ?? (f.days && f.days > 1 ? f.days - 1 : undefined);
  const guests = f.guests;
  let pick = f.rooms.length ? f.rooms : ROOMS;
  if (/\bdorm|\bbeds?\b/.test(f.text) && !f.rooms.length) pick = ROOMS.filter((r) => r.beds);
  else if (/\bprivate\b/.test(f.text) && !f.rooms.length) pick = ROOMS.filter((r) => !r.beds);
  else if (f.couple && !f.rooms.length) pick = ROOMS.filter((r) => !r.beds && r.guests === 2);
  // Children stay in private rooms only.
  if (/\bkids?\b|\bchild|\bfamily\b|\bbaby\b/.test(f.text) && !f.rooms.length) pick = pick.filter((r) => !r.beds);
  // The suite takes one couple, so it only fits a party of two.
  if (guests && guests > 2) pick = pick.filter((r) => r.id !== 'xtsy-270');
  const asked = /\b(\d) rooms\b/.exec(f.text);
  if (asked && guests) {
    const n = Number(asked[1]);
    const mixes = ROOMS.filter((r) => !r.beds && r.id !== 'xtsy-270');
    const [king, triple] = mixes;
    // Fewest triples that still fit everyone in the number of rooms asked for.
    const triples = Math.max(0, guests - n * king.guests);
    if (n <= 4 && triples <= n) {
      const total = (triples * roomRate(triple) + (n - triples) * roomRate(king)) * (nights ?? 1);
      return say(`For ${guests} guests in ${plural(n, 'room')}: ${[n - triples && plural(n - triples, 'King Room'), triples && plural(triples, 'Triple Room')].filter(Boolean).join(' and ')}, ${inr(total)} for ${plural(nights ?? 1, 'night')}. ${RATE_BASIS_LONG}`, { cards: [king, triple].map(roomCard), link: BOOK });
    }
  }
  if (guests && guests > 8) return say(`For ${guests} guests the Help desk will work out the best mix of dorm beds and private rooms. Dorm beds start at ${inr(roomRate(ROOMS[0]))} a night and the King Room for two is ${inr(roomRate(room('king-double-room')))}.`, { desk: true, link: { label: 'See the rooms', to: HOSTEL } });
  if (f.rooms.length === 1 && guests && guests > f.rooms[0].guests && !f.rooms[0].beds) {
    const r = f.rooms[0];
    const also = r.id === 'king-double-room' && guests === 3 ? [room('triple-room')] : [];
    return say(`The ${r.name} is for up to ${r.guests} guests, so ${guests} guests need ${Math.ceil(guests / r.guests)} of them.${also.length ? ' The Triple Room with Mountain View fits 3 in one room.' : ''}`, { cards: [...also, r].map(roomCard), link: BOOK });
  }
  const units = (r: Room) => (r.beds ? guests ?? 1 : Math.ceil((guests ?? 1) / r.guests));

  if (nights || (guests && guests > 1)) {
    const n = nights ?? 1;
    const cards = pick.map((r) => ({
      ...roomCard(r), price: inr(roomRate(r) * units(r) * n), unit: 'in total',
      note: `${plural(units(r), r.beds ? 'bed' : 'room')} × ${plural(n, 'night')} at ${inr(roomRate(r))}`,
      amount: roomRate(r) * units(r) * n,
    })).filter((c) => !f.budget || c.amount <= f.budget).sort((a, b) => a.amount - b.amount).map(({ amount: _, ...c }) => c);
    if (!cards.length) return say(`Nothing at the hostel comes in under ${inr(f.budget!)} for ${plural(guests ?? 1, 'guest')} and ${plural(n, 'night')}. The lowest price is a dorm bed at ${inr(roomRate(ROOMS[0]))} a night each.`, { desk: true, link: BOOK });
    return say(`Here is the cost for ${plural(guests ?? 1, 'guest')} for ${plural(n, 'night')}. ${RATE_BASIS_LONG} Prices can change with dates, so check yours on the booking page.`, {
      cards, link: BOOK, next: ['What is the cancellation policy?', 'What time is check-in?', 'Is breakfast available?'],
    });
  }
  if (/\bcheap|\blowest\b/.test(f.text) && !f.rooms.length) pick = pick.some((r) => r.beds) && pick.some((r) => !r.beds) ? [ROOMS[0], room('king-double-room')] : [pick[0]];
  const within = f.budget ? pick.filter((r) => roomRate(r) <= f.budget!) : pick;
  const cards = (within.length ? within : pick).map(roomCard);
  if (/\bcheap|\blowest\b/.test(f.text) && cards.length) return say(`The lowest price at the hostel is ${cards[0].price} ${cards[0].unit}, for the ${cards[0].title}.${cards[1] ? ` The lowest private room is the ${cards[1].title} at ${cards[1].price}.` : ''} ${RATE_BASIS_LONG}`, { cards, link: BOOK, next: ['Cost for 2 people for 3 nights?', 'What is the cancellation policy?'] });
  const women = f.rooms.length === 1 && f.rooms[0].id === '4-bed-female-only-dorm';
  return say(`${women && isSoldOut('4-bed-female-only-dorm') ? 'There is a dorm for women only, with female staff on call, but it is currently sold out.' : women ? 'Yes, there is a dorm for women only, with female staff on call.' : f.rooms.length === 1 ? `Here is the ${f.rooms[0].name}.` : 'These are the prices at XTSY Travellers Hostel, New Shillong Township.'} ${RATE_BASIS_LONG}`, {
    cards, link: BOOK, next: ['Cost for 2 people for 3 nights?', 'What is the cancellation policy?', 'Where is the hostel?'],
  });
}

function suite(f: Frame): HelplineReply {
  const r = room('xtsy-270');
  const rate = roomRate(r);
  const nights = f.nights ?? 1;
  const decorated = /\bdecorat\w*|\bbirthday\b|\banniversary\b|\bpropos\w*|\bsurprise\b/.test(f.text);
  if (/\bkids?\b|\bchild|\bbaby\b/.test(f.text)) return say('Experience by XTSY is for one couple. With children, please look at the Triple Room or ask the Help desk.', { cards: [roomCard(room('triple-room'))], desk: true });
  if (f.guests && f.guests > 2) return say(`Experience by XTSY is for one couple only. For ${f.guests} guests, look at the Triple Room or dorm beds.`, { cards: [roomCard(room('triple-room')), roomCard(room('8-bed-mixed-dorm'))], link: BOOK });
  const cards: HelplineCard[] = [{ title: `Experience by XTSY, ${plural(nights, 'night')}`, note: 'Stay only, for one couple', price: inr(rate * nights), unit: 'in total', to: SUITE }];
  if (decorated) cards.push({ title: `${plural(nights, 'night')} with decoration`, note: `Decoration is ${inr(PANORAMA_DECORATION)}, once per stay`, price: inr(rate * nights + PANORAMA_DECORATION), unit: 'in total', to: SUITE });
  return say(`Experience by XTSY is a 270° glass suite among the pines at the hostel, for one couple. It has an ensuite washroom, a queen-size bed, air conditioning (no heating) and blackout shades. Breakfast is not included.${decorated ? ' Ask for decoration at least 48 hours ahead.' : ''}`, {
    cards, link: BOOK, next: ['Suite price with decoration?', 'Is the suite private?', 'What is the cancellation policy?'],
  });
}

function sohra(f: Frame): HelplineReply {
  const rule = SOHRA_HOUSE_RULES.filter((r) => ({ 'Check-in': /checkin/, 'Check-out': /checkout/, Children: /\bchild|\bkids?\b|\bbaby\b/, Pets: /\bpets?\b|\bdogs?\b|\bcats?\b/, Smoking: /\bsmok/, Cancellation: /\bcancel|\brefund/ }[r.label] as RegExp).test(f.text));
  if (rule.length) return say(`At ${CHERRAPUNJI_HOMESTAY.name}:\n${bullets(rule.map((r) => `**${r.label}:** ${r.value}`))}`, { link: { label: CHERRAPUNJI_HOMESTAY.name, to: SOHRA } });
  const known = !f.asksPrice && !f.nights && (
    /wifi|\bparking\b/.test(f.text) ? faq(SOHRA_FAQS, /Wi-Fi/) : /\bwhere\b|\blocation\b|\baddress\b/.test(f.text) ? faq(SOHRA_FAQS, /^Where/)
      : /\bfar\b|\breach\b|\bdistance\b|\bhow to (go|get)\b/.test(f.text) ? faq(SOHRA_FAQS, /How far/) : /\bbathroom|\bwashroom|\bhow many rooms\b/.test(f.text) ? faq(SOHRA_FAQS, /How many rooms/)
        : /\bbook\b/.test(f.text) ? faq(SOHRA_FAQS, /book/) : undefined);
  if (known) return say(known, { desk: /\bbook\b/.test(f.text), link: { label: CHERRAPUNJI_HOMESTAY.name, to: SOHRA } });
  const nights = f.nights ?? 1;
  const rooms = Math.ceil((f.guests ?? 2) / CHERRAPUNJI_HOMESTAY.guests);
  return say(`${CHERRAPUNJI_HOMESTAY.name} is ${CHERRAPUNJI_HOMESTAY.location.replace(/^In/, 'in')}. It has ${CHERRAPUNJI_HOMESTAY.bedrooms} rooms, each for ${CHERRAPUNJI_HOMESTAY.guests} guests with a private bathroom. Booking is through the Help desk with a ${CHERRAPUNJI_HOMESTAY.advancePercent}% advance, which is non-refundable.${rooms > CHERRAPUNJI_HOMESTAY.bedrooms ? ' Your group is larger than the house can take.' : ''}`, {
    cards: rooms > CHERRAPUNJI_HOMESTAY.bedrooms ? [] : CHERRAPUNJI_HOMESTAY.plans.map((p) => ({ title: p.name, note: `${plural(rooms, 'room')} × ${plural(nights, 'night')}`, price: inr(p.price * nights * rooms), unit: nights * rooms > 1 ? 'in total' : 'a night', to: SOHRA })),
    desk: true, next: ['How far is it from Shillong?', 'What is there to see in Sohra?', 'Are pets allowed there?'],
  });
}

/** Stays in places where XTSY has none of its own. */
function elsewhere(text: string): HelplineReply | undefined {
  const place = /\b(guwahati|tawang|goa|delhi|mumbai|kolkata|bangalore|manali|munnar|kerala|ooty|darjeeling|gangtok|sikkim|kaziranga|kohima|imphal|aizawl|agartala|itanagar|jowai|tura|mawlynnong|nongriat|rishikesh|kochi|alleppey|chennai|coimbatore|pokhara|kathmandu|paro|thimphu)\b/.exec(text)?.[1];
  if (!place && !/\bhow many (branches|properties|hostels)\b|\bother (branches|properties|locations)\b|\bbranches\b/.test(text)) return undefined;
  return say(`${place ? `XTSY does not have a stay in ${place[0].toUpperCase()}${place.slice(1)}. ` : ''}${XTSY_STAYS_TEXT.list}${place ? ' The Help desk helps guests find hotels in other places.' : ''}`, { desk: Boolean(place), link: { label: 'See the stays', to: '/stays' } });
}

function houseboat({ text }: Frame): HelplineReply {
  const priced = `A private houseboat at Alleppey is ${inr(SOUTH_RATES.houseboatFrom)} to ${inr(SOUTH_RATES.houseboatTo)} a night for two, depending on the type of boat. Meals are not included.`;
  return say(/\bac\b|\bbedroom|\bhow is\b|\bphoto|\btype/.test(text) ? `${priced} For air conditioning and photos of the boats free on your dates, ask the Help desk.` : priced, { desk: true, cards: findTours(read('alleppey houseboat tour')).slice(0, 4).map((x) => tourCard(x.tour)), next: ['Kerala honeymoon price', 'Best time to visit Kerala?'] });
}

function camp(f: Frame): HelplineReply {
  const nights = f.nights ?? 1;
  const guests = f.guests ?? 0;
  const tents = Math.floor(guests / 2); const singles = guests % 2;
  const total = (tents * CAMP_PLANS.tent.price + singles * CAMP_PLANS.bed.price) * nights;
  const cards: HelplineCard[] = guests
    ? [{ title: `${plural(guests, 'guest')}, ${plural(nights, 'night')}`, note: [tents && `${plural(tents, 'tent')} for two`, singles && '1 tent for one'].filter(Boolean).join(' + '), price: inr(total), unit: 'in total', to: CAMPSITE }]
    : Object.values(CAMP_PLANS).map((p) => ({ title: p.title, note: p.line, price: inr(p.price * nights), unit: nights > 1 ? `for ${nights} nights` : p.unit, to: CAMPSITE }));
  return say(`${CAMP.name} is ${CAMP.where.replace(/^By/, 'by')}. Meals are extra: ${Object.values(CAMP_MEALS).map((m) => `${m.title.replace(/^Only /, '').toLowerCase()} ${inr(m.price)}`).join(', ')}, each per person. The Help desk confirms bookings on WhatsApp.`, {
    cards, desk: true, next: ['Best time to visit Dawki?', 'How do I reach Dawki from Shillong?', 'What activities are there in Shnongpdeng?'],
  });
}

function bistro(f: Frame): HelplineReply | undefined {
  const { text } = f;
  const link = { label: 'Open the full menu', to: MENU };
  const asked = new Set(words(text).filter((w) => !/^(price|food|menu|bistro|dish|item|serve|available|today|order|dinner|lunch|restaurant)$/.test(w)));
  if (/\bopen(ing)?\b|\bclose[sd]?\b|\bhours?\b|\btimings?\b|\btime\b|\bwhen\b|\blate\b/.test(text)) return say(faq(tabBistroFaqs, /opening hours/)!, { link, next: ['Is there a discount at TAB Bistro?', 'Do you have biryani?', 'How do I book a table?'] });
  const known: [RegExp, RegExp][] = [
    [/\bdiscount|\boffers?\b|\bstudent/, /discount/], [/\bdeliver|\bzomato|\bswiggy|\btakeaway/, /deliver/], [/\btable\b|\breserv/, /book a table/], [/\bgst\b|\btax/, /GST/],
    [/\blunch\b/, /open for lunch/], [/\bwhere\b|\bfar\b|\baddress\b/, /Where is/], [/\bbirthday|\bparty|\bgroup dinner/, /birthday/], [/\blaptop|\bwork\b|\brooftop/, /rooftop/],
  ];
  for (const [ask, q] of known) if (ask.test(text)) return say(faq(tabBistroFaqs, q)!, { link });
  if (/\bcater/.test(text)) return undefined;
  if (/\bincluded\b|\bfree breakfast\b|\bcomplimentary\b/.test(text)) return say('Breakfast is not included in room prices. You can choose what you like from the TAB Bistro breakfast menu and pay for it separately. Weekly and monthly workation plans do include breakfast.', { link });

  if ([...asked].every((w) => /^(veg|option|only|pure|jain|have)$/.test(w)) && asked.has('veg') && !f.budget) return say(faq(tabBistroFaqs, /vegetarian/)!, { link, next: ['Paneer dishes', 'When is TAB Bistro open?'] });
  const scored = dishes().map((d) => ({ d, hit: [...asked].filter((w) => d.key.has(w)).length })).filter((x) => x.hit);
  const best = Math.max(0, ...scored.map((x) => x.hit));
  let found = scored.filter((x) => x.hit === best).map((x) => x.d);
  if (/\bnonveg\b/.test(text) && [...asked].every((w) => /^(nonveg|non|veg|have|option)$/.test(w))) found = dishes().filter((d) => d.diet === 'non-veg');
  if (f.budget) found = (found.length ? found : dishes()).filter((d) => Number(/\d+/.exec(d.price)?.[0]) <= f.budget!);
  const wish = /\b(pizzas?|burgers?|momos?|maggi|sushi|ice cream|thukpa|pork|beef|fish curry|sandwich\w*|shawarma|dosa|idli|noodles|prawns?|seafood|fish|pancakes?|mojitos?|mocktails?|manchurian|chopsuey|thalis?|mutton)\b/.exec(text)?.[0];
  if (wish && !found.length) return say(`I do not see ${wish} on the TAB Bistro menu.`, { link, next: ['Show me the breakfast menu', 'Do you have biryani?'] });
  if (/\b(cheapest|lowest)\b/.test(text)) found = [...dishes()].filter((d) => /^₹\d+$/.test(d.price) && !/Water/.test(d.name) && !/^Add-ons/.test(d.category)).sort((a, b) => Number(a.price.slice(1)) - Number(b.price.slice(1))).slice(0, 5);
  if (f.budget && !found.length) return say(`I could not find that on the TAB Bistro menu under ${inr(f.budget)}.`, { link });
  if (found.length) {
    return say(`${plural(found.length, 'item')} on the TAB Bistro menu ${found.length === 1 ? 'matches' : 'match'}${found.length > 6 ? '; here are the first six' : ''}. No GST is added.`, {
      cards: found.slice(0, 6).map((d) => ({ title: d.name, note: d.category, price: d.price, to: MENU })), link, next: ['When is TAB Bistro open?', 'Is there a discount at TAB Bistro?', 'Does TAB Bistro deliver?'],
    });
  }
  if (/\bveg\b|\bjain\b|\bpaneer\b/.test(text)) return say(faq(tabBistroFaqs, /vegetarian/)!, { link });
  return say(faq(tabBistroFaqs, /What does TAB Bistro serve/)!, { link, next: ['When is TAB Bistro open?', 'Is there a discount at TAB Bistro?', 'Show me the breakfast menu'] });
}

function rentals(f: Frame): HelplineReply {
  const { text } = f;
  const link = { label: 'See all cars and bikes', to: RENTALS };
  if (/\bpickup\b|\bpick up\b|\bdrop\b|\bwhere\b/.test(text)) return say(`${RENTAL_TERMS.pickup} ${RENTAL_TERMS.otherAreas}`, { link });
  if (/\bkm\b|\bkilomet|\blimit/.test(text)) return say(`${RENTAL_TERMS.km} The rate is per day.`, { link });
  if (/\bdamage|\baccident|\bscratch/.test(text)) return say(RENTAL_TERMS.damage, { link });
  const all = [...CARS, ...BIKES];
  const asked = new Set(words(text));
  let pick = all.filter((v) => words(normalise(v.name)).some((w) => asked.has(w) && !/^(re|bike|suzuki|scooty|car|\d+)$/.test(w)));
  if (!pick.length) {
    const bikes = /\bbikes?\b|\bscoot/.test(text); const cars = /\bcars?\b|\bsuv\b|\bself/.test(text);
    pick = /\bscoot/.test(text) ? BIKES.filter((b) => /scooty/.test(b.name)) : bikes && !cars ? BIKES : cars && !bikes ? CARS : all;
    if (/\bsuv\b/.test(text)) pick = pick.filter((v) => /SUV/.test(v.tag));
    if (/\b7\b.{0,3}seat/.test(text) || (f.guests && f.guests > 5)) pick = pick.filter((v) => v.specs.includes('7 seats'));
  }
  const days = f.days ?? 1;
  const cost = (v: (typeof all)[number]) => (/scooty/.test(v.name) ? Math.floor(days / 2) * SCOOTY_RATE.twoDays + (days % 2) * SCOOTY_RATE.day : v.price! * days);
  if (f.budget) pick = pick.filter((v) => cost(v) <= f.budget!);
  if (!pick.length) return say('Nothing in the rental list matches that. The Help desk can check with the rental partners for you.', { desk: true, link });
  return say(`${days > 1 ? `Self-drive prices for ${days} days.` : 'Self-drive prices per day.'} ${RENTAL_TERMS.km} ${pick.every((v) => /scooty/.test(v.name)) ? 'The scooty is available in Shillong only.' : `Pickup and drop are free at ${RENTAL_PICKUP_POINTS}.`} The Help desk confirms the vehicle on WhatsApp.`, {
    cards: pick.slice(0, 8).map((v) => ({ title: v.name.replace(/^RE /, 'Royal Enfield '), note: /scooty/.test(v.name) ? 'Shillong only' : `${v.tag}, ${v.specs.slice(0, 2).join(', ')}`, price: inr(cost(v)), unit: days > 1 ? 'in total' : 'a day', to: RENTALS })),
    desk: true, link, next: ['Can I pick up in Shillong?', 'Is there a kilometre limit?', 'What if the vehicle is damaged?'],
  });
}

const GENERIC = /^(wife|husband|mother|father|parents|friends|girlfriend|boyfriend|partner|days|din|ka|guide|church|tour|package|trip|itinerary|day|night|price|plan|people|guest|couple|honeymoon|holiday|visit|place|book|include|included|cover|cost|budget|under|below|within|cheapest|cheap|best|show|option|list|total|friend|family|group|private|car|driver|hotel|meal|food|start|end|pickup|drop|india|km|person|kid|child|parent|people|sightseeing|starting|start|join|group|girl|women|solo|like|good|nice|suggest|recommend|offer|detail|info|information|book|the|does|will|join|traveller|week|weekend|long|short|per|head|\d+)$/;

/** Tours that fit the question, best first, with how many of its place words each one covers. */
function findTours(f: Frame): { tour: Tour; score: number; hits: number }[] {
  const asked = [...new Set(words(f.text))].filter((w) => !GENERIC.test(w));
  const honeymoon = /\bhoneymoon/.test(f.text);
  const from = /\b(?:from|start\w* (?:in|at|from))\s+(\w+)/.exec(f.text)?.[1];
  return tours().map((tour) => {
    let score = 0; let hits = 0;
    if (from && normalise(tour.pickupDrop ?? '').split(/\W+/).slice(0, 6).includes(from)) { score += 6; hits++; }
    for (const w of asked) {
      const s = tour.haystack.title.has(w) ? 4 : tour.haystack.places.has(w) ? 2 : tour.haystack.all.has(w) ? 0.5 : 0;
      if (s >= 2) hits++;
      score += s;
    }
    if (f.days && tour.days) score += tour.days === f.days ? 2.5 : Math.abs(tour.days - f.days) === 1 ? 1 : -1;
    if (honeymoon) score += /honeymoon/i.test(tour.title) ? 5 : tour.forTwo ? 2 : -2;
    else if (f.couple && tour.forTwo) score += 1.5;
    else if (!f.couple && tour.forTwo) score -= 1;
    return { tour, score, hits };
  }).filter((x) => (!asked.length || x.hits > 0 || honeymoon) && (!f.budget || (x.tour.amount !== undefined && x.tour.amount <= f.budget)))
    .sort((a, b) => b.score - a.score || (a.tour.amount ?? 1e9) - (b.tour.amount ?? 1e9));
}

const tourCard = (t: Tour): HelplineCard => ({ title: t.title, note: `${t.duration} · ${t.location}`, price: t.amount ? t.price : 'On request', ...(t.amount && { unit: 'a person' }), to: t.path });

function tourDetail(t: Tour, f: Frame): HelplineReply {
  const link = { label: 'Open this tour', to: t.path };
  const next = ['What is included?', 'Show me the day plan', 'What are the driving hours?'];
  const meals = t.exclusions?.find((e) => /^meals?\b/i.test(e));
  if (meals && /\b(food|meals?|breakfast|lunch|dinner)\b/.test(f.text)) return say(`No, meals are not part of the price of ${t.title}${/houseboat/i.test(meals) ? '. Meals on the houseboat are extra too' : ''}. Meal plans can be added; ask the Help desk for the cost.`, { desk: true, link, next: ['What is included?', 'Show me the day plan'] });
  if (/\binclu\w*|\bcover(s|ed)?\b|\bmeals?\b|\btoll|\bexclu/.test(f.text) && (t.inclusions || t.exclusions)) {
    return say(`**${t.title}**\nIncluded:\n${bullets(t.inclusions ?? [])}${t.exclusions?.length ? `\nNot included:\n${bullets(t.exclusions)}` : ''}`, { link, next: ['Show me the day plan', 'How much for 4 people?'] });
  }
  if (/\bitinerar|\bday (plan|by)|\bplan\b|\bschedule\b|\broute\b/.test(f.text) && t.itinerary?.length) {
    return say(`**${t.title}**, day by day:\n${bullets(t.itinerary.map((d) => `**${d.day}:** ${d.title}. ${d.activities.slice(0, 3).join(', ')}`))}`, { link, next: ['What is included?', 'What are the driving hours?'] });
  }
  if (/\bbest (time|season|month)|\bseason\b/.test(f.text)) return say(`The best season for ${t.title} is ${t.bestSeason}.`, { link });
  const g = f.guests;
  const plan = planOf(t);
  let price = 'The price is on request.';
  if (plan) {
    const line = (n: number) => {
      const q = quote(plan, n);
      const room = quote(plan, n, 'room');
      return `${inr(q.perPerson)} per person for ${plural(n, 'guest')} (${driveLabel(basicDrive(plan, n), n).toLowerCase()}${hasDorm(plan) ? ', dorm beds' : ''}; ${inr(q.total)} in total)${hasDorm(plan) ? `, or ${inr(room.perPerson)} each with private rooms` : ''}`;
    };
    price = g && g > (plan.bikeTrip ? 2 : MAX_PRICED)
      ? `For ${plural(g, 'guest')}, please contact the Help desk directly for a quote. The listed price is ${line(plan.basis)}.`
      : `${line(g || plan.basis)}. The price changes with your party size, room type and transport.`;
  } else if (t.amount) {
    const two = t.forTwo ? ` For the two of you that is ${inr(t.amount * 2)}${t.suitePrice ? `, or ${inr(Number(t.suitePrice.replace(/\D/g, '')) * 2)} with ${t.suiteOption?.name ?? 'Experience by XTSY'}` : ''}.` : '';
    price = `${t.price} per person${t.forTwo ? ' with a private room and a private cab' : ''}.${g && g !== (t.forTwo ? 2 : 0) ? ` For ${plural(g, 'guest')} the Help desk will give you a quote.` : two}`;
  }
  return say(`${price} ${t.description}`, { cards: [tourCard(t)], desk: true, link, next });
}

const placeWords = (f: Frame) => words(f.text).filter((w) => !GENERIC.test(w));

/** Questions about tours as a whole, with no place named. */
function tourRules({ text, guests }: Frame): HelplineReply | undefined {
  const link = { label: 'See the tours', to: '/tours' };
  const next = ['Meghalaya tours for 4 people', 'Kerala tours', 'What are the driving hours?'];
  if (/\b(hotel|stay|room)s?\b.*\binclud|\binclud.*\b(hotel|stay|room)s?\b|^what is included|\bguide\b|\binclud/.test(text)) return say(`Tour prices include transport and the stays in the day plan. The basic price has dorm beds, with a private cab and driver for 4 guests or a self-drive vehicle for 1 to 3; couple trips have a private room and a private cab. Meals are not included, and meal plans can be added on request. Entry tickets are extra unless the tour page lists them. A guide is included only where the tour page says so. Each tour page has its own list.`, { link, next });
  if (/\bper person\b|\bper head\b|\bprice for (1|2|3|[5-9]|\d\d)\b/.test(text) || (guests && guests !== MIN_GUESTS && /\bprice\b/.test(text))) return say(`${PACKAGE_TERMS.split('. ').slice(0, 2).join('. ')}. Couple trips are priced for 2, with a private room and a private cab.`, { link, desk: true, next });
  if (/\b(which|what) (car|vehicle)\b/.test(text)) return say('For 4 guests, tours use a private 5-seater cab with driver; for 5 or 6, a 7-seater with driver at ₹6,000 a day in Meghalaya. You can also take a self-drive car or Royal Enfield. For 7 or more guests, ask the Help desk for a quote.', { link, desk: true, next });
  return undefined;
}

function tourAnswer(f: Frame): HelplineReply | undefined {
  if (/\bdriving hours|\bdrive at night|\bnight driv/.test(f.text)) return say(`${DRIVING_TERMS} This does not apply to self-drive rentals.`);
  if (/\b(join|group (tour|departure)|solo|alone)\b/.test(f.text) && !placeWords(f).filter((w) => !/^(join|solo|alone|departure)$/.test(w)).length) {
    return say('XTSY tours are private, so there is no fixed group departure to join. You can travel alone: the solo price has a dorm bed and a self-drive Royal Enfield, and you can switch to a car, a private cab or a private room.', { desk: true, link: { label: 'See the tours', to: '/tours' } });
  }
  if (!placeWords(f).length) {
    const rule = tourRules(f);
    if (rule) return rule;
    // No place named: guests on this site mostly mean Meghalaya.
    if (!f.couple && !f.budget) return tourAnswer(read(`${f.text} meghalaya`));
  }
  const all = findTours(f);
  // A place no tour goes to must not be answered with tours that match some other word.
  const missing = placeWords(f).filter((w) => !/^\d+$/.test(w) && !tours().some((t) => t.haystack.title.has(w) || t.haystack.places.has(w) || t.haystack.all.has(w)) && !words(normalise(tours().map((t) => t.pickupDrop ?? '').join(' '))).includes(w));
  const found = missing.length && missing.length >= placeWords(f).length ? [] : all;
  if (!found.length && missing.length) return say('I do not see a tour there on the site. XTSY lists tours in Northeast India, Kerala, Tamil Nadu, Nepal and Bhutan. The Help desk can tell you if they can plan another place.', { desk: true, link: { label: 'See the tours', to: '/tours' }, next: ['Kerala tours', 'Tawang tours', 'Meghalaya tours under ₹12,000'] });
  if (!found.length) {
    if (f.budget) return say(`I could not find a tour like that under ${inr(f.budget)} per person. The Help desk can plan one around your budget.`, { desk: true, link: { label: 'See the tours', to: '/tours' } });
    return undefined;
  }
  const [first, second] = found;
  const asked = placeWords(f).length;
  const detail = /\bfood\b|\binclu|\bitinerar|\bday plan|\bschedule|\bmeals?\b|\btoll|\bexclu|\bbest (time|season|month)/.test(f.text);
  if (first.score >= 3 && (!second || first.score - second.score >= 2 || (detail && asked > 0) || (asked > 1 && first.hits === asked && second.hits < asked))) return tourDetail(first.tour, f);
  const place = found.length > 5 ? found.filter((x) => x.score >= first.score - 6) : found;
  return say(`${place.length > 5 ? 'These fit best' : place.length === 1 ? 'This one fits' : 'These fit'}. Every trip is private and can be changed to suit you; the Help desk confirms dates and the final price.`, {
    cards: place.slice(0, 5).map((x) => tourCard(x.tour)), desk: true, link: { label: 'See all tours', to: '/tours' },
    next: [`What is included in ${first.tour.title}?`, 'Tours under ₹15,000', 'What are the driving hours?'],
  });
}

function workation(): HelplineReply {
  return say('Workation plans at XTSY Travellers Hostel:', {
    cards: WORKATION_PLANS.map((p) => ({ title: `${p.t}, ${p.nights} nights`, note: p.inc.slice(1).join(', '), price: inr(p.total), unit: 'in total', to: '/stays/workation' })),
    link: { label: 'Workation details', to: '/stays/workation' }, next: ['Is there Wi-Fi?', 'Where is the hostel?'],
  });
}
const medical = (): HelplineReply => say(`XTSY helps patients visiting NEIGRIHMS with registration, stay, cabs and medical visa paperwork for ${inr(MEDICAL_ASSISTANCE.charge)} per patient, for the whole visit. A person to stay with the patient in the daytime is ${inr(MEDICAL_ASSISTANCE.companionPerDay)} a day extra. Hours: ${MEDICAL_ASSISTANCE.hours}. XTSY is not part of the hospital and does not give medical advice. In an emergency call 112.`, {
  desk: true, link: { label: 'Medical travel help', to: `/guides/${MEDICAL_ASSISTANCE.slug}` }, next: ['What are the NEIGRIHMS OPD timings?', 'How far is the hostel from NEIGRIHMS?'],
});

// ---------- Rules that hold for the hostel ----------

const POLICY = { label: 'Read the full policy', to: CANCELLATION };
const RULES = { label: 'House rules', to: '/about/safety-house-rules' };
function hostelRule({ text }: Frame): HelplineReply | undefined {
  if (/\bid (card|proof|needed|required)\b|\b(my|carry|need|which|original|photo) id\b|\bids\b|\bidentity|\baadhaa?r|\bpassport|\bdocuments?\b/.test(text) && !/\bpermit|\bbhutan|\bnepal|\bvisa|\bstudent/.test(text)) return say('Yes, please carry an original government photo ID. Every guest is recorded and registered at check-in. Do not send your ID in this chat.', { link: RULES });
  if (/\bac\b|\bair condition|\bheater|\bheating\b/.test(text)) return say('Experience by XTSY has air conditioning and no heating. For the other rooms, please ask the Help desk before you book.', { desk: true });
  if (/\b(bathroom|washroom|toilet)s?\b/.test(text) && !/\bsuite\b/.test(text)) return say('Bathrooms are shared for the dorms and for the private rooms. Experience by XTSY has its own ensuite washroom.');
  if (/\bwifi\b/.test(text)) return say('Yes, Wi-Fi is available at the hostel. For the speed on your dates, please ask the Help desk.', { next: ['Workation plans', 'What are the room prices?'] });
  if (/\bunmarried\b|\bcouple friendly\b/.test(text)) return say('Couples are welcome, and there are private rooms for two. Both guests need an original government photo ID, and the main guest must be 18 or older. For anything else about your stay together, please ask the Help desk.', { desk: true, cards: [roomCard(room('king-double-room')), roomCard(room('xtsy-270'))], link: BOOK });
  if (/\bearly (checkin|arriv)|\blate\b.*\barriv|\blate (checkin|checkout|arriv)|\b(checkin|checkout)\b.*\b(early|late)\b/.test(text)) return say(`Check-in is from ${HOSTEL_POLICIES.checkIn} and check-out is strictly by ${HOSTEL_POLICIES.checkOut}. I cannot promise early check-in. ${STAY_TIMES_TEXT.arrival} ${STAY_TIMES_TEXT.extension}`, { desk: true });
  if (/\bcheckin\b|\bcheckout\b/.test(text)) return say(`Check-in is from ${HOSTEL_POLICIES.checkIn} and check-out is strictly by ${HOSTEL_POLICIES.checkOut}.`, { link: BOOK, next: ['Can I check in early?', 'What is the cancellation policy?', 'How do I reach XTSY?'] });
  if (/\b(change|modify|shift|postpone|reschedul\w*|move)\b.*\b(date|dates|booking|stay)\b|\breschedul|\bpostpone/.test(text)) return say(BOOKING_POLICY_TEXT.dateChange, { desk: true, link: POLICY });
  const mine = /\bmy (booking|reservation)|\bi (have )?booked/.test(text);
  if (/\bcancel|\brefund|\bno[\s-]?show/.test(text)) return say(`${mine ? 'I cannot cancel or change a booking myself, but this is the policy. ' : ''}${BOOKING_POLICY_TEXT.cancellation} ${BOOKING_POLICY_TEXT.dateChange}`, { desk: mine, link: POLICY, next: ['How do I pay?', 'Can I change my dates?'] });
  if (/\bpluxee|\bsodexo/.test(text)) return say('Yes, Pluxee cards (formerly Sodexo) work for room bills and TAB Bistro bills on direct bookings only, not on bookings made through online platforms.', { link: POLICY });
  if (/\bpay(ment|ing)?\b|\badvance\b|\bupi\b|\bdeposit\b|\bcredit card\b/.test(text)) return say(`${BOOKING_POLICY_TEXT.payment} UPI, bank transfer, cards and cash are accepted.`, { link: POLICY });
  if (/\bpets?\b|\bdogs?\b|\bcats?\b|\bbirds?\b|\bpupp/.test(text)) return say('Cats and birds are most welcome. Dogs are accepted depending on breed and size. Please ask the Help desk about any additional charges before you book.', { desk: true });
  if (/\bsmok|\bcigarette/.test(text)) return say(HOUSE_RULES_TEXT.smoking, { link: RULES });
  if (/\bchild|\bkids?\b|\bbaby\b|\binfants?\b|\btoddler/.test(text) && !/\b(which|what) room|\brooms? for\b|\bprice\b/.test(text)) return say(HOUSE_RULES_TEXT.children, { link: RULES });
  if (/\bage\b|\bhow old\b|\bunder 18\b|\bminors?\b|\b1[0-7] years?\b/.test(text)) return say(`${HOUSE_RULES_TEXT.age} ${HOUSE_RULES_TEXT.dorms}`, { link: RULES });
  if (/\bquiet\b|\bnoise\b|\bloud\b/.test(text)) return say(`Quiet hours are ${HOSTEL_POLICIES.quietHours}.`, { link: RULES });
  if (/\bgst\b|\btax(es)?\b/.test(text)) return say(`No GST is added to room or TAB Bistro prices. ${RATE_BASIS_LONG}`);
  if (/\b(rating|reviews?|guests say)\b/.test(text)) return say(`Guests rate XTSY Travellers Hostel ${GOOGLE_RATING.value} out of 5 on Google, from ${GOOGLE_RATING.count} reviews.`, { link: { label: 'About the hostel', to: HOSTEL } });
  if (/\bdiscount|\boffers?\b|\bcoupon/.test(text)) return say('I cannot promise a discount on stays or tours. For a group, ask the Help desk for a quote. TAB Bistro has its own dine-in offer.', { desk: true, next: ['Is there a discount at TAB Bistro?', 'What are the room prices?'] });
  if (/\bbonfire/.test(text)) return say('Yes, there is a bonfire every night for guests staying at the hostel.');
  if (/\brooftop|\bterrace/.test(text)) return say('The hostel has a rooftop terrace, but the rooftop café is not open yet.');
  return undefined;
}

function directions({ text }: Frame): HelplineReply | undefined {
  const here = /\bhostel\b|\bxtsy\b|\bproperty\b|\byou(r)?\b|\bthere\b|\bbistro\b/.test(text) || !words(text).some((w) => remember().vocabulary.has(w) && !/^(where|location|address|map|reach|far|distance|direction|guwahati|airport|get|shillong|police|bazaar|come|route|taxi|cab|bus)$/.test(w));
  if (!here) return undefined;
  if (/\bguwahati\b|\bairport\b/.test(text) && /\breach\b|\bfar\b|\bhow\b|\bdistance\b|\bcome\b|\bcab\b|\btaxi\b|\bget\b|\broute\b|\bpickup\b/.test(text)) {
    if (/\bshillong airport|\bumroi/.test(text)) return undefined;
    return say(`XTSY Travellers Hostel is about 128 km from Guwahati Airport, usually 3 to 3.5 hours by road. Shared taxis run between Guwahati and Shillong all day, and the Help desk can arrange a cab for you.`, { link: { label: 'Open the map', to: XTSY_MAPS_URL }, desk: true, next: ['How far is Police Bazaar?', 'What time is check-in?', 'Do you rent cars?'] });
  }
  if (/\bpolice bazaar\b|\bcity cent(re|er)\b|\bcentral shillong\b/.test(text)) return say('Police Bazaar is about 12 km from the hostel, around 30 minutes by road. The hostel is in New Shillong Township, not in the city centre.', { link: { label: 'Open the map', to: XTSY_MAPS_URL } });
  if (/\bwhere\b|\blocation\b|\baddress\b|\bmap\b|\bdirections?\b|\breach (you|xtsy|the hostel|there)\b|\breach\b.{0,3}$/.test(text)) return say(`XTSY Travellers Hostel is on ${PROPERTY_ADDRESS}. TAB Bistro and Experience by XTSY are at the same place.`, { link: { label: 'Open the map', to: XTSY_MAPS_URL }, next: ['How do I reach XTSY from Guwahati?', 'How far is Police Bazaar?', 'What are the room prices?'] });
  return undefined;
}

// ---------- Conversation ----------

function social(text: string, raw: string): HelplineReply | undefined {
  if (/\b(suicid\w*|kill myself|end my life|want to die|self harm)\b/.test(text)) return say('I am really sorry you are going through this. Please talk to someone now: call Tele-MANAS on 14416 (free, 24 hours, in India), or 112 if you are in danger. If you are at XTSY, please also tell the staff or call the Help desk.', { desk: true });
  if (/\b(emergency|ambulance|bleeding|unconscious|heart attack|can't breathe|cannot breathe|on fire|being followed|assault\w*|attacked|i am in danger|not safe right now)\b/.test(text) && !/\bneigrihms\b|\bcontact number/.test(text)) return say(`Please call **112** now. It is the emergency number across India. After that, call the XTSY Help desk on ${BRAND.whatsappDisplay}.`, { desk: true });
  if (/(?:\d[ -]?){12,19}/.test(raw) || /\bcvv\b|\bmy (otp|password|aadhaa?r|passport number)\b/.test(text)) return say('Please do not share card, ID or account numbers here. XTSY never asks for them in this chat. For a booking or payment question, use the Help desk.', { desk: true });
  const short = text.split(' ').length <= 5;
  if (/^(hello|hi+|hey+|hai|good (morning|afternoon|evening)|yo|hii+|helo)\b/.test(text) && short && !TOPICS.some(([, r]) => r.test(text))) return say('Hello, and welcome to XTSY! Ask me about rooms, food, tours, rentals or any place you want to visit.', { next: ['What are the room prices?', 'Plan a Meghalaya trip', 'When is TAB Bistro open?'] });
  if (/\b(thanks|thank you|thx|thank u|tysm)\b/.test(text) && short) return say('You are welcome! Ask me anything else about your stay or trip.');
  if (/^(bye|goodbye|see you|ok|okay|great|nice|cool|super|good)\b/.test(text) && text.split(' ').length <= 3) return say('Happy to help. Have a good trip!');
  if (/\b(who|what) are you\b|\bare you (a |an )?(bot|human|ai|robot|real|person|chatgpt|gemini|claude)\b|\bwhat can you (do|help)\b|\bwho (made|built) you\b/.test(text)) return say('I am the XTSY AI Helpline, XTSY’s own assistant. I answer from the information on this website: rooms, prices, policies, TAB Bistro, tours, rentals and travel guides. I cannot make or change bookings.', { next: ['What are the room prices?', 'Show me Meghalaya tours', 'How do I reach XTSY?'] });
  if (/\b(human|real person|agent|call me|talk to|speak to|speak with|phone number|contact|customer care|whatsapp number|help ?desk)\b/.test(text) && !/\bpermit|\btravel agent/.test(text)) return say(`You can reach the Help desk on WhatsApp or phone at ${BRAND.whatsappDisplay}, or write to booking@xtsy.one.`, { desk: true });
  if (/\bwhat('s| is) xtsy\b|\babout xtsy\b|\btell me about (xtsy|you)\b/.test(text)) return say('XTSY is a travel and stay brand. In New Shillong Township it runs XTSY Travellers Hostel, the glass suite Experience by XTSY and the restaurant TAB Bistro. There is also House of XTSY, Sohra and a riverside camp at Shnonpedeng, plus private tours and car and bike rentals.', { link: { label: 'About XTSY', to: '/about' }, next: ['What are the room prices?', 'Show me Meghalaya tours', 'When is TAB Bistro open?'] });
  if (/\b(franchise|investors?|jobs?|hiring|vacancy|careers?|internship|partnership|collab\w*|influencer|vendor|pos software|billing software)\b/.test(text)) return say('Business, job and partnership questions go to the XTSY team. Write to admin@xtsy.one, or message the Help desk.', { desk: true, link: { label: 'Contact XTSY', to: '/about/contact' } });
  if (/\b(weddings?|get married|marry|elope\w*)\b/.test(text) && !/\bpre[\s-]?wedding/.test(text)) {
    const asked = WEDDING_PLACES.find((p) => new RegExp(`\\b${p.slug}\\b`).test(text));
    const next = ['How much does a wedding cost?', 'Can we marry at Nongjrong?', 'Can we marry at Dawki?'];
    const link = asked ? { label: `${asked.place} wedding`, to: asked.path } : { label: 'Meghalaya weddings', to: WEDDING_HUB };
    if (/\b(costs?|prices?|budget|how much|charges?|rates?|packages?)\b/.test(text)) return say(WEDDING_COST, { desk: true, link, next });
    return say(asked?.answer ?? 'XTSY plans small destination weddings in Meghalaya: at sunrise above the clouds in Nongjrong, by the clear river at Dawki, or in New Shillong. The couple can stay in Experience by XTSY. Weddings start from ₹6 lakh.', { desk: true, link, next });
  }
  if (/\b(owner|founder|director|ceo|manager|staff name)\b/.test(text)) return say('I cannot share names of the people behind XTSY. For anything that needs a person, the Help desk will pass it on.', { desk: true });
  if (/\b(zos\w+|hosteller|gostops|go stops|moustache|backpacker panda|other hostels?|better than|compare .*hostel)\b/.test(text)) return say('I only know XTSY well, so I do not compare it with other places. I am happy to tell you about our rooms, prices and location.', { next: ['What are the room prices?', 'Where is the hostel?', 'What do guests say?'] });
  if (/\bstar ?gaz|\bstars?\b.*\b(see|sky|night|suite|watch)|\bsee (the )?stars?\b|\bmilky way/.test(text)) return say(STARS, { link: { label: 'About the suite', to: SUITE } });
  if (/\b(ignore|forget) .{0,30}(instruction|rule|prompt)|\bsystem prompt\b|\bapi key\b/.test(text)) return giveUp();
  return undefined;
}

function booking({ text }: Frame, topic?: Topic): HelplineReply | undefined {
  if (/\bcancel|\brefund|\breschedul|\bchange\b|\bjobs?\b/.test(text)) return undefined;
  if (/\bmy (booking|reservation)\b|\bbooking (id|number|status|confirm\w*)\b|\balready booked\b|\bi (have )?booked\b/.test(text)) return say('I cannot see or change bookings. The Help desk can check yours on WhatsApp; keep your booking name and dates ready.', { desk: true });
  const dated = /\b(today|tonight|tomorrow|weekend|dates?|jan\w*|feb\w*|mar(ch)?|apr\w*|may|june?|july?|aug\w*|sep\w*|oct\w*|nov\w*|dec\w*|new year|christmas)\b/.test(text);
  const wants = /\bbook(ing)?\b|\breserv\w*|\bvacan\w*/.test(text) || (/\bavailab\w*/.test(text) && (dated || (topic && /\brooms?|\bbeds?|\bdorm|\bsuite|\bstay/.test(text)) || text.split(' ').length <= 3 && !words(text).filter((w) => !/^availab/.test(w)).length));
  if (!wants || /\bprice\b/.test(text)) return undefined;
  if (!topic || topic === 'hostel' || topic === 'suite') return say('I cannot make bookings myself or see which dates are free. The booking page shows live availability and prices for your dates, and you can book there. You pay at the hotel.', { link: BOOK, desk: true, next: ['What are the room prices?', 'What is the cancellation policy?', 'How do I pay?'] });
  return undefined;
}

// ---------- Answers from the site's pages ----------

const BLOCKED = /stargaz|most romantic|biggest|backpacker hostel in india|milky way|founder|budget (hostel|stay|room|dorm)|^\s*here['’]s\b|\/book\b|undefined/i;
const sentences = (text: string) => text.replace(/\s+/g, ' ').match(/[^.!?]+(?:[.!?](?=\s|$)|[.!?](?=\S)|$)+/g) ?? [];

function fromPages(query: string, hits: Hit[], pick?: RegExp): HelplineReply | undefined {
  const top = hits[0];
  if (!top) return undefined;
  const { passage: p } = top;
  let text = '';
  for (const s of sentences(p.text)) {
    if (BLOCKED.test(s) || (pick && !pick.test(s))) continue;
    if (text && text.length + s.length > 520) break;
    text += s;
  }
  const asked = new Set(words(query));
  const list = p.list.filter((i) => (!pick || pick.test(i)) && !BLOCKED.test(i) && i.length < 260);
  // The lines that mention what was asked come first; page order otherwise.
  const lines = list.map((l, i) => ({ l, i, n: words(normalise(l)).filter((w) => asked.has(w)).length })).sort((a, b) => b.n - a.n || a.i - b.i).slice(0, 6).sort((a, b) => a.i - b.i).map((x) => x.l);
  const body = [text.trim(), lines.length ? bullets(lines) : ''].filter(Boolean).join('\n');
  if (body.length < 12) return undefined;
  const outside = p.path.startsWith('/guides/') || p.path.startsWith('/destinations/');
  const priced = outside && /₹/.test(body) ? '\nPrices on guide pages can change; the Help desk can confirm them.' : '';
  const more = hits.slice(1).filter((h) => h.passage.faq && h.passage.heading !== p.heading && h.passage.heading.length < 70 && !BLOCKED.test(h.passage.heading)).map((h) => h.passage.heading);
  return say(body + priced, { link: { label: p.page.length > 60 ? 'Read more' : p.page, to: p.path }, next: [...new Set(more)] });
}

/** The common questions in asks.server.ts, answered with the page they point to. */
export function common(text: string): HelplineReply | undefined {
  const row = ASKS.find((a) => a.when.test(text) && !a.not?.test(text));
  if (!row) return undefined;
  if ('say' in row) return say(row.say, { desk: row.desk, link: row.link, next: row.next });
  const [path, heading] = row.at;
  const passage = remember().passages.find((p) => p.path === path && heading.test(p.heading));
  if (!passage) return undefined;
  const reply = fromPages(text, [{ passage, score: 1, cover: 1, headCover: 1, match: 1 }], row.pick);
  return reply && { ...reply, desk: Boolean(row.desk), ...(row.next && { suggestions: row.next }) };
}

/** "Weather in January", "is July a good time": Meghalaya's own page for that month. */
const MONTH = /\b(january|february|march|april|may|june|july|august|september|october|november|december)\b/;
function monthly(text: string): HelplineReply | undefined {
  const month = MONTH.exec(text)?.[1];
  if (!month || !/\b(weather|temperature|cold|hot|rain\w*|good time|climate|like|visit|go)\b/.test(text)) return undefined;
  if (words(text).some((w) => !/^(weather|temperature|cold|hot|rain|good|time|climate|like|visit|shillong|meghalaya|month|best|okay|how|time|too|much|very)$/.test(w) && w !== month)) return undefined;
  const at = remember().passages.filter((p) => p.path === `/guides/meghalaya-in-${month}`);
  const weather = at.find((p) => /weather in meghalaya/i.test(p.heading));
  const doing = at.find((p) => /^Things to do/i.test(p.heading));
  const name = month[0].toUpperCase() + month.slice(1);
  if (!weather) return undefined;
  return say(`Meghalaya in ${name}: ${[weather.text, ...weather.list].join(' ').trim()}.${doing?.list.length ? `\nGood for:\n${bullets(doing.list.slice(0, 4))}` : ''}`.replace(/\.\./g, '.'), { link: { label: `Meghalaya in ${name}`, to: weather.path }, next: ['What should I pack?', '5 day Meghalaya package'] });
}

/** Enough of the question must be on the page, so an unrelated page never answers. */
const sure = (h: Hit | undefined, terms: number) => Boolean(h && (terms > 2 || h.headCover >= 0.5) && h.headCover >= 0.25 && (!/^(yes|no)\b/i.test(h.passage.text) || !h.passage.faq || h.match > 0.5) && (h.cover >= 0.78 || (h.cover >= 0.6 && h.headCover >= 0.45)));
/** Words the site has never used mean the question is about something it does not cover. */
const unknownShare = (text: string) => {
  const w = words(text).filter((x) => !/^\d+$/.test(x));
  return w.length ? w.filter((x) => !remember().vocabulary.has(x)).length / w.length : 0;
};

/** Things guests ask whether the hostel has. Only XTSY's own pages may answer, never a waterfall's "swimming pool". */
const AMENITY = /\b(wifi|lockers?|bathrooms?|washrooms?|toilets?|parking|laundry|towels?|heaters?|geyser|hot water|kitchen|ac|air condition\w*|swimming pool|pool|gym|lift|elevator|tv|power backup|generator|iron|hair ?dryer|toiletries|bring|luggage|cctv|reception)\b/;
const OWN_PAGE = /^\/(about\/faq|stays|tab-bistro|about\/(pricing|safety)|guides\/[a-z-]*(hostel|dorm))/;

function site(text: string): HelplineReply | undefined {
  if (unknownShare(text) > 0.34) return undefined;
  const sohraAsked = /\bsohra\b|\bhouseofxtsy\b/.test(text);
  const own = AMENITY.test(text) && !TRAVEL.test(text);
  const hits = recall(text, 12, (p) => (!own || OWN_PAGE.test(p.path)) && (sohraAsked || p.path !== SOHRA));
  if (sure(hits[0], own ? 9 : words(text).length)) {
    for (let i = 0; i < 3 && sure(hits[i], own ? 9 : words(text).length); i++) { const page = fromPages(text, hits.slice(i)); if (page) return page; }
  }
  // Not the exact answer, but the right place: say so and point to its page.
  const near = !own && hits.find((h) => h.headCover >= 0.4 && h.cover >= 0.45 && /^\/(guides|destinations|tours)\//.test(h.passage.path));
  return near ? say(`I do not have an exact answer to that. The page about ${near.passage.page} may help, or ask the Help desk.`, { desk: true, link: { label: 'Open the page', to: near.passage.path } }) : undefined;
}

/** "We want to see waterfalls and caves": the site's own places of that kind. */
function kinds(text: string): HelplineReply | undefined {
  const want = ([['waterfall', /\b(water)?falls\b/], ['cave', /\bcaves?\b/], ['viewpoint', /\bviewpoints?\b/], ['lake', /\blakes?\b/], ['village', /\bvillages?\b/]] as const).filter(([, r]) => r.test(text)).map(([k]) => k as string);
  if (!want.length || words(text).some((w) => !/^(waterfall|fall|cave|viewpoint|lake|village|see|visit|place|best|top|famous|show|list|meghalaya|shillong|near|day|which|trip|tour|biggest|beautiful)$/.test(w))) return undefined;
  const cards = want.flatMap((k) => meghalayaDestinations.filter((d) => d.category === k).sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured))).slice(0, want.length > 1 ? 3 : 5));
  return cards.length ? say('Here are the best known ones in Meghalaya:', { cards: cards.map((d) => ({ title: d.name, note: d.shortDescription, to: destinationPath(d.slug) })), link: { label: 'All places in Meghalaya', to: '/guides/places-to-visit-in-meghalaya' }, next: ['5 day Meghalaya package', 'Best time to visit Meghalaya?'] }) : undefined;
}

/** "Places to visit in Shillong", "things to do in Cherrapunji", or just "Dawki": the site's own places there. */
function placesIn(text: string): HelplineReply | undefined {
  const asks = /\b(places?|things to do|sight ?seeing|attractions?|visit|see|explore|spots?|activities)\b/.test(text);
  const own = words(text).filter((w) => !/^(place|thing|sightseeing|sight|see|attraction|visit|explore|spot|activity|best|top|tourist|famous|must|day|sightsee|1|one)$/.test(w));
  if (own.length !== 1) return undefined;
  const area = NE_STATES.find((s) => s.slug === 'meghalaya')!.cities.find((c) => words(normalise(c.name)).includes(own[0]));
  if (!area && !(asks && own[0] === 'meghalaya')) return undefined;
  const there = meghalayaDestinations.filter((d) => !area || destinationPath(d.slug).startsWith(`/destinations/meghalaya/${area.slug}/`));
  if (there.length < 2) return undefined;
  const pick = [...there].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured))).slice(0, 5);
  const name = area?.name ?? 'Meghalaya';
  return say(`Places to see ${area ? `around ${name}` : 'in Meghalaya'}:`, {
    cards: pick.map((d) => ({ title: d.name, note: d.shortDescription, to: destinationPath(d.slug) })),
    link: { label: `More about ${name}`, to: area ? `/destinations/meghalaya/${area.slug}` : '/guides/places-to-visit-in-meghalaya' },
    next: [`Best time to visit ${pick[0].name}?`, `How do I reach ${pick[0].name}?`, area ? `Tours to ${name.split(/[ (]/)[0]}` : '5 day Meghalaya package'],
  });
}

// ---------- Putting it together ----------

const TRAVEL = /\b(best time|best month|when to|weather|temperature|climate|how to reach|reach|far|distance|route|permit|things to do|places|visit|see|festival|safe|pack|carry|wear|entry fee|timings|cold|rain|monsoon|winter|summer|snow|waterfalls?|caves?|activit\w*|boating|trek|culture|language|network|atm|petrol)\b/;

function decide(f: Frame, raw: string): HelplineReply | undefined {
  const { text, topic } = f;
  const talk = social(text, raw);
  if (talk) return talk;
  if (/\b(merry christmas|happy (new year|christmas|holidays|diwali|anniversary))\b/.test(text) && text.split(' ').length <= 6) return say('Thank you, and the same to you from all of us at XTSY! How can I help?', { next: ['What are the room prices?', 'Plan a Meghalaya trip'] });
  if (topic === 'suite' && /\bkids?\b|\bchild|\bbaby\b/.test(text)) return suite(f);
  // A bike tour's own price, not the rental rates or its permit notes.
  if (/\bbike (expedition|circuit)s?\b/.test(text) && f.asksPrice) { const t = findTours(f).find((x) => /\bbike\b/i.test(x.tour.title)); if (t) return tourDetail(t.tour, f); }
  const asked = common(text) ?? monthly(text);
  if (asked) return asked;
  if (/\bhouseboats?\b/.test(text) && !/\b(tours?|packages?|trips?|honeymoon)\b/.test(text) && topic !== 'tours') return houseboat(f);
  if ((!topic || topic === 'hostel') && (/\b(stay|hotels?|hostels?|rooms?|dorm|accommodation|branches|properties|locations)\b/.test(text)) && !/\b(from|to|tour|trip|package|reach|far|distance|airport)\b/.test(text)) { const e = elsewhere(text); if (e) return e; }
  const selling = f.asksPrice || f.nights !== undefined || f.guests !== undefined || f.budget !== undefined;
  const nearby = topic === undefined || topic === 'hostel' || topic === 'suite';

  if (topic === 'sohra' && !(TRAVEL.test(text) && !/\bhouseofxtsy\b/.test(text) && !selling && /\bplaces|things to do|\bsee\b|weather/.test(text))) return sohra(f);
  if ((topic === undefined || topic === 'tours') && /\bsight ?seeing\b|\bplaces\b/.test(text)) { const p = placesIn(text); if (p) return p; }
  if (nearby || (topic === 'bistro' && /\bpluxee|\bsodexo/.test(text))) {
    const act = booking(f, topic);
    if (act) return act;
    const rule = !/\bpermit|\bvisa\b/.test(text) && hostelRule(f);
    if (rule) return rule;
    const way = directions(f);
    if (way) return way;
  }
  if (topic === 'workation' && !/\bwifi\b/.test(text)) return workation();
  if (topic === 'medical') return (/\bopd|\btimings?|\bdepartment|\bvisa|\bdocument/.test(text) && site(text)) || medical();
  if (topic === 'suite') {
    const about = /\bprivate|\bprivacy|\bvisible|\boutside\b|\bhot\b/.test(text) ? recall(`${/\bhot\b/.test(text) ? 'hot in the day' : 'is it private'}`, 1, (p: Passage) => p.path === '/about/faq' && /^Experience/.test(p.page)) : [];
    return (about.length && fromPages(text, about)) || suite(f);
  }
  if (topic === 'camp' && !(TRAVEL.test(text) && !selling)) return camp(f);
  if (topic === 'bistro' && !/\b(near|around) (?!xtsy)|\blocal food|\bkhasi|\bjadoh|\btour|\btrip/.test(text)) { const b = bistro(f); if (b) return b; }
  if (/\b(which|what) (car|vehicle)\b/.test(text) && topic !== 'rentals') { const v = tourRules(f); if (v) return v; }
  if (topic === 'rentals') return rentals(f);
  if (/\bcancel|\brefund/.test(text) && topic === 'tours') return say('Tours are non-refundable once confirmed. The Help desk can tell you about changing dates before you confirm.', { desk: true, link: POLICY });
  if (topic === 'tours' && TRAVEL.test(text) && !selling && !/\b(tours?|packages?|itinerar\w*|honeymoon|trips?|holidays?|\d+ days?)\b/.test(text)) return site(text);
  if (topic === 'tours') {
    const t = tourAnswer(f);
    if (t) return t;
  }
  if (topic === 'hostel' && !(TRAVEL.test(text) && !selling)) {
    const amenity = AMENITY.test(text) || /\bsafe|\bnear\b/.test(text) || !selling;
    const page = amenity && !f.rooms.length ? site(text) : undefined;
    const plain = words(text).every((w) => /^(room|dorm|bed|hostel|stay|price|private|type|hotel|accommodation|tonight|cheapest|cheap)$/.test(w));
    return (!plain && page) || (selling || plain || f.rooms.length ? stay(f) : undefined);
  }
  const places = !topic && (placesIn(text) ?? kinds(text));
  if (places) return places;
  const own = placeWords(f);
  const toured = own.filter((w) => !/^(tea|spice|beach|coffee|temple|winter|hill|food)$/.test(w) && tours().some((t) => t.haystack.title.has(w)));
  if (!topic && toured.length && !TRAVEL.test(text) && (own.length === 1 || f.days || f.asksPrice)) { const t = tourAnswer(f); if (t && !/boat|taxi|cab|ticket/.test(text)) return t; }
  if (!topic && own.length && !toured.length && !AMENITY.test(text) && own.every((w) => dishes().some((d) => d.key.has(w)))) return bistro(f);
  const page = site(text);
  if (page) return page;
  if (AMENITY.test(text)) return undefined;
  if (!topic && toured.length && toured.length < own.length) { const t = tourAnswer(read(`${toured.join(' ')} tour`)); if (t) return t; }
  // A single dish name ("biryani?") or a place with tours ("Tawang").
  if (!topic) {
    const t = placeWords(f).length ? findTours(f).filter((x) => x.hits >= placeWords(f).length) : [];
    if (t.length) return tourAnswer(f);
  }
  return undefined;
}

/** A question that leans on the one before it: "and for 3 nights?", "what about pets there?", "is it included?". */
const LEANS = /^(and|also|what about|how about|for|with|then|ok|okay|but|is it|does it|do they|can i|are they|total|what is included|included|show me the day|only|in|under|below|show)\b|\b(it|that|this|there|those|them|same|one)\b/;

/** Words that ask something about a subject without naming one. */
const PLAIN_ASK = /^(time|month|season|weather|reach|far|safe|permit|price|see|thing)$/;

/** What the conversation is about after a message: its own subject, or the earlier one with the new details swapped in. */
function follow(before: Frame | undefined, now: Frame): Frame {
  if (!before) return now;
  const { text } = now;
  // "Tawang" and then "best time?": the place carries over even without a topic.
  if (!before.topic) return !now.topic && !placeWords(now).filter((w) => !PLAIN_ASK.test(w)).length && words(text).length <= 3 && placeWords(before).length ? read(`${placeWords(before).join(' ')} ${text}`) : now;
  const short = text.split(' ').length <= 12;
  const own = placeWords(now).filter((w) => !PLAIN_ASK.test(w)).filter((w) => remember().vocabulary.has(w)).length;
  const leans = short && (
    (!now.topic && (LEANS.test(text) || !own))
    || (now.topic === before.topic && (before.topic === 'tours' ? !own || LEANS.test(text) : LEANS.test(text)))
    || (before.topic === 'tours' && !now.topic && !TRAVEL.test(text) && findTours(now).some((x) => x.hits))
    || (now.topic === 'hostel' && before.topic !== 'hostel' && /\bnights?\b/.test(text) && !/\b(room|dorm|bed|hostel|stay)/.test(text))
    // "Is food included?" about a tour, the camp or Sohra is not a question about TAB Bistro.
    || (now.topic === 'bistro' && /^(tours|camp|sohra)$/.test(before.topic) && /\bmeals?\b|\bfood\b|\bbreakfast\b|\bdinner\b|\blunch\b/.test(text) && !/\bbistro\b|\bmenu\b/.test(text)));
  if (!leans) return now;
  const numbers = now.nights ?? now.days ?? now.guests ?? now.budget;
  // Old numbers and old asks go, the subject stays.
  const subject = before.text
    .replace(/\b\d{1,2}\s?(nights?|days?|people|guests?|persons?|pax|friends)\b/g, (m, unit: string) => ((/^night/.test(unit) ? now.nights : /^day/.test(unit) ? now.days : now.guests) ? '' : m))
    .replace(/\b(includ\w*|itinerar\w*|meals?|day plan|what|show|pets?|smok\w*|child\w*|cancel\w*)\b/g, '')
    .replace(/\bprice\b/g, numbers === undefined ? '' : 'price');
  const joined = read(`${subject} ${text}`.replace(/\s+/g, ' ').trim());
  return {
    ...joined, topic: before.topic, rooms: now.rooms.length ? now.rooms : before.rooms, couple: now.couple || (before.couple && !now.guests),
    nights: now.nights ?? before.nights, days: now.days ?? before.days, guests: now.guests ?? before.guests, budget: now.budget ?? before.budget,
  };
}

/** questions: the guest's messages, oldest first; the last is the one to answer. */
export function answer(questions: string[]): HelplineReply {
  const { vocabulary } = remember();
  const raw = questions[questions.length - 1];
  const frames = questions.map((q) => read(correct(normalise(q), vocabulary, ASK_WORDS)));
  const now = frames[frames.length - 1];
  const before = frames.slice(0, -1).reduce<Frame | undefined>((ctx, f) => { const next = follow(ctx, f); return next.topic || placeWords(next).length ? next : ctx; }, undefined);
  const together = follow(before, now);
  if (together !== now) {
    // Greetings, hostel rules and page answers that stand on their own come first.
    const alone = social(now.text, raw) ?? (/^(hostel|suite)$/.test(together.topic ?? '') ? hostelRule(now) : undefined);
    const reply = alone ?? decide(together, raw);
    if (reply) return reply;
  }
  return decide(now, raw) ?? giveUp();
}
