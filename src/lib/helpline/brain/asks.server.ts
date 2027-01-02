/**
 * Questions travellers commonly ask, and where the site answers each one (25 Dec 2026: collected from public
 * travel FAQs, forums and hostel help pages). A row points at a page and heading, so the answer is always the
 * site's own text and follows it when it changes; tests/helpline.test.ts fails if a heading goes away. `say`
 * is only for facts held in a data module, or for telling a guest that the site has no answer yet.
 * Patterns run on text already normalised by language.ts ("checkin", "wifi", "price", "sohra"), first match wins.
 */
import { BRAND } from '@/data/brandFacts';
import { PANORAMA_DECORATION } from '@/data/panoramaPricing';
import { BISTRO_BREAKFAST } from '@/data/tabBistroHours';
import { HOSTEL_POLICIES, STAY_TIMES_TEXT, HOUSE_RULES_TEXT } from '@/data/hostelPolicies';
import { RENTAL_TERMS } from '@/data/rentalTerms';
import { inr } from './catalogue.server';

export type Ask = { when: RegExp; not?: RegExp; next?: string[]; desk?: boolean } & ({ at: [path: string, heading: RegExp]; /** Only the sentences and list lines that match, when the section covers more than was asked. */ pick?: RegExp } | { say: string; link?: { label: string; to: string } });

const RULES = { label: 'House rules', to: '/about/safety-house-rules' };
const g = (slug: string) => `/guides/${slug}`;
const HOSTEL = g('best-hostel-in-shillong');
const COUPLES = g('couples-hostel-shillong');
const ROOT = g('living-root-bridges-meghalaya');
const DAWKI = g('dawki-river-boating');
const REACH = g('how-to-reach-shillong');
const GHY = g('guwahati-to-shillong');
const CAR = g('car-rental-guwahati');
const SAFE = g('is-northeast-india-safe-for-tourists');
const PERMIT = g('meghalaya-permit-for-tourists');
const OPD = g('neigrihms-opd-timings-and-departments');
const MEDICAL = g('neigrihms-medical-travel-assistance');

/** For things guests ask that no page answers yet: say so plainly and hand over. */
const notYet = (what: string) => `I do not have ${what} yet. Kindly reach out to Help desk on WhatsApp directly!`;

const VEHICLE = /\b(bikes?|scoot\w*|cars?|rent\w*|vehicle|self[\s-]?drive|re)\b/;
/** Words that move a question away from the hostel itself. */
const AWAY = /\b(tents?|camp\w*|houseboat|tours?|packages?|trip|dawki|sohra|houseofxtsy|suite|tawang|neigrihms|bikes?|cars?)\b/;

export const ASKS: Ask[] = [
  { when: /\b(leave|leaving|go out|exit|check ?out|checkout)\b.*\b(early|before (8|9)|[4-8] ?am|sunrise)\b/, not: /\bguwahati\b|\btaxi\b|\btours?\b|\btrek/, say: `Yes. ${STAY_TIMES_TEXT.leaving}`, link: RULES },
  // ---- When something goes wrong
  { when: /\b(lost|left|forgot|missing|stolen)\b.*\b(phone|bag|wallet|charger|luggage|item|laptop|key|jacket|something)\b|\blost and found\b/, say: 'I am sorry to hear that. Please message the Help desk with what it is, where you last had it and your stay dates, so the team can look for it.', desk: true },
  { when: /\b(give|share|leave|send)\b.*\b(feedback|review|suggestion)\b/, say: 'Thank you, the team reads all feedback. Please write to admin@xtsy.one or send it to the Help desk on WhatsApp.', desk: true },
  { when: /\bcall (me )?back\b|\bback call\b/, say: `Please message or call the Help desk on ${BRAND.whatsappDisplay}, and the team will get back to you.`, desk: true },
  { when: /\b(list|register|add|partner)\b.*\bmy (homestay|hotel|property|guest ?house|resort)\b/, say: 'XTSY does not take listing requests from other stays on this site at the moment.' },
  { when: /\bcomplain\w*|\bfeedback\b|\b(food|room|service|staff|stay|bathroom)\b.*\b(was|is|were) (very |so |too )?(bad|dirty|rude|poor|worst|terrible|horrible)\b|\bnot happy\b|\bnot clean\b/, say: 'I am sorry about that, and thank you for telling us. Please send the details to the Help desk on WhatsApp, or write to admin@xtsy.one, so the team can put it right.', desk: true },
  { when: /\binstagram\b|\binsta\b|\byoutube\b|\bfacebook\b|\bsocial media\b/, say: 'XTSY is @xtsy.one on Instagram, and @voyagebyxtsy on YouTube.' },
  { when: /\bregistered\b.*\bcompany\b|\bcompany name\b|\b(who|which company) (owns?|runs?)\b|\bis xtsy (real|genuine|legit|fake|a scam)\b|\bparent company\b/, say: `XTSY is the brand of ${BRAND.legalName}, a registered company with its head office in ${BRAND.hqCity}, ${BRAND.hqState}.`, link: { label: 'About XTSY', to: '/about' } },
  { when: /\bwhen\b.*\bxtsy\b.*\b(start|open|begin|found)\w*|\bhow old is xtsy\b/, say: `XTSY celebrates its second anniversary at Christmas 2026. The company, ${BRAND.legalName}, was incorporated on ${BRAND.incorporationLabel}.`, link: { label: 'About XTSY', to: '/about' } },

  { when: /\b(upper|lower|top|bottom)\b.*\b(bunk|berth|bed)\b|\b(bunk|berth)\b/, say: 'I cannot choose or promise an upper or lower bunk. Please ask the Help desk when you book, and the team will tell you what is free.', desk: true },
  { when: /\b(mixed|coed)\b.*\b(mean|women|men|boys|together)\b/, not: /\bstandard\b|\bprice\b/, say: 'Yes, a mixed dorm is shared by men and women. There is also a 4-bed dorm for women only, currently sold out.', next: ['Women-only dorm price', 'What are the room prices?'] },
  { when: /\bprint\w*\b.*\bbooking\b|\bbooking\b.*\bprint\w*/, say: 'The site does not ask for a printed booking. Keep it on your phone and carry an original government photo ID.' },
  { when: /\bdriver\b.*\b(stay|sleep|room|accommodation)\b/, say: notYet('a rule on rooms for drivers'), desk: true },
  { when: /\bpassword\b/, say: 'The team at the hostel will give you the Wi-Fi password when you check in. I cannot share it here.' },
  { when: /\b(arrange|make|apply|get)\b.*\bpassport\b/, say: 'XTSY does not arrange passports. The Help desk can explain which documents a trip needs.', desk: true },
  { when: /\bshillong peak\b.*\b(open|close\w*|timing|time|wednesday)\b/, at: [g('meghalaya-itinerary'), /^Closed days/], pick: /Shillong Peak/ },
  { when: /\bguwahati to tawang\b|\bhow many days\b.*\btawang\b|\btawang\b.*\bhow many days\b/, not: /\btour\b|\bpackage|\bprice/, at: [g('4-day-arunachal-pradesh-itinerary'), /How long is the drive/], next: ['Tawang tours', 'Permit for Tawang?'] },
  { when: /\bkids?\b.*\b(charge|price|extra|free)\b|\b(charge|price|extra|free)\b.*\b(kids?|child\w*)\b/, not: /\btour|\brooms? for\b|\bnights?\b|\bhouseofxtsy|\bsohra/, say: 'There is no extra charge for children under 5. Children stay in private rooms only, not in dorms. For older children, please ask the Help desk.', desk: true },
  { when: /\bflights?\b|\bair ?fare\b|\btrain ticket|\bairline\b/, not: /\bcancel|\bland|\breach\w*/, say: 'I cannot look up flight or train prices, and tickets are not part of XTSY prices. For Shillong, most people fly to Guwahati and continue about 100 km by road.', next: ['How do I reach XTSY from Guwahati?', 'Taxi price from Guwahati to Shillong'] },
  { when: /\b(raining|weather|snowing|foggy|road (open|closed|blocked))\b.*\b(now|today|currently|tomorrow)\b|\bnow\b.*\braining\b/, say: 'I cannot see live weather or road conditions. Please ask the Help desk, who are in New Shillong.', desk: true, next: ['Best time to visit Meghalaya?', 'Weather in January'] },
  { when: /\b(photos?|pictures?|images?|videos?)\b.*\b(rooms?|hostel|suite|property)\b|\b(rooms?|hostel|suite)\b.*\b(photos?|pictures?|videos?)\b/, say: 'I cannot send photos here, but the room photos are on the stays page.', link: { label: 'See the rooms', to: '/stays/best-hostel-in-shillong' } },
  { when: /\b(scratch\w*|damage\w*|dent)\b/, say: 'Any damage to the vehicle during the rental is borne by the guest. Take photos of the vehicle at pickup, and tell the Help desk at once if something happens.', desk: true, link: { label: 'Rental terms', to: '/tours/xtsy-rentals' } },
  { when: /\bcab\b.*\bfrom (the )?hostel\b|\bdrop\b.*\b(airport|station)\b|\b(hostel|xtsy) to (guwahati )?airport\b/, not: VEHICLE, say: 'The Help desk can arrange a cab from the hostel and tell you the price. Allow up to 4 hours to Guwahati airport, and book early-morning cabs the day before.', desk: true },
  { when: /\bland\w*\b.*\bguwahati\b/, at: [g('guwahati-to-shillong'), /From Guwahati airport/], desk: true },
  { when: /\bwithout (a )?(booking|reservation)\b|\bwalk[\s-]?in\b/, not: /\bbistro|\blunch|\bdinner|\btable/, say: 'Please check your dates on the booking page before you come, because the hostel has a small number of rooms and can be full.', desk: true },
  { when: /\bsingle room\b|\broom for (1|myself|me)\b/, not: /\bnights?\b/, say: 'There is no single private room. For one person, choose a dorm bed, or take the King Room for yourself at the full room price.', next: ['What are the room prices?', 'Women-only dorm price'] },
  { when: /\bbarbe[cq]ue\b|\bbbq\b/, say: notYet('details of a barbecue at the hostel'), desk: true },

  { when: /\bopen\b.*\b(christmas|new year|holi|diwali|25 dec\w*|holidays?)\b/, say: notYet('the holiday opening plan'), desk: true },

  // ---- Hostel
  { when: /\bpower (backup|cuts?)\b|\bgenerator\b|\binverter\b|\belectricity\b/, at: ['/about/faq', /power backup/] },
  { when: /\btv\b|\btelevision\b/, at: ['/about/faq', /a TV in/] },
  { when: /\bbalcon(y|ies)\b/, at: ['/about/faq', /have a balcony/] },
  { when: /\bparking\b|\bpark (my|our|the|a)\b/, not: /\b(fee|laitlum|falls|dawki|houseofxtsy|sohra)\b|\bhyatt/, at: ['/about/faq', /^Is there parking/] },
  { when: /\blift\b|\belevator\b|\bwheelchair\b|\bbath ?tub\b|\broom size\b|\bsquare feet\b|\bhair ?dryer\b|\biron\b|\bgym\b|\bswimming pool\b|\bpool\b/, not: /\bfalls?\b|\brainbow\b/, say: notYet('that detail about the property'), desk: true },
  { when: /\btowels?\b|\bblankets?\b|\bpillows?\b|\bbed ?sheets?\b|\blinens?\b/, not: /\btents?\b|\bcamp/, at: [HOSTEL, /towels and lockers/], pick: /linens|Towels/ },
  { when: /\bpad ?lock\b|\b(own|bring|need) .*\block\b/, at: [HOSTEL, /towels and lockers/], pick: /padlock/ },
  { when: /\blockers?\b/, at: [g('shillong-dormitory'), /Dorm Amenities and Locker/i] },
  { when: /\bcurfew\b|\bgates?\b.*\b(clos|shut|lock|open)\w*|\bcome (back|in) late\b/, not: AWAY, say: `${STAY_TIMES_TEXT.gate} Please be back before then. ${STAY_TIMES_TEXT.leaving} Quiet hours are ${HOSTEL_POLICIES.quietHours}.`, link: RULES },
  { when: /\bvisitors?\b|\boutside guests?\b|\bfriends?\b.*\b(visit|come to|meet me|room)\b/, not: /\b\d+ friends?\b|\bprice\b|\bstay\b|\btour|\btrip/, say: `${HOUSE_RULES_TEXT.visitors} To stay the night, each person needs their own booking, and a room cannot take more than its limit.`, link: RULES },
  { when: /\blocal (id|guests?|people|resident)\b|\bfrom shillong\b.*\bstay\b|\bshillong id\b/, say: `${HOUSE_RULES_TEXT.localGuests} Tell the Help desk the reason for your stay when you book.`, link: RULES, desk: true },
  { when: /\bpan card\b|\bcollege id\b|\b(which|what) id\b/, say: 'Please carry an original government photo ID, such as Aadhaar, Voter ID, passport or driving licence. If you only have another card, check with the Help desk first. Do not send your ID in this chat.' },
  { when: /\b(alcohol|beers?|wine|liquor|byob)\b.*\b(houseofxtsy|sohra|camp\w*|tents?)\b|\b(houseofxtsy|sohra|camp\w*|tents?)\b.*\b(alcohol|beers?|wine|liquor|byob)\b/, say: notYet('a rule on alcohol for that stay'), desk: true },
  { when: /\balcohol\b|\bbeers?\b|\bwine\b|\bliquor\b|\bbyob\b|\bbar\b|\bdrink(ing)?\b.*\b(allow|room|hostel)\w*|\bcan (we|i) drink\b/, not: /\bdrinking water\b|\bcold drink\b|\bhouseofxtsy\b|\bsohra\b|\btents?\b|\bcamp/, say: HOUSE_RULES_TEXT.alcohol, link: RULES },
  { when: /\bcommon (area|room)\b|\blounge\b|\bmeet (people|other|traveller)\w*|\bmake friends\b|\bboard games\b/, not: AWAY, at: [g('solo-travel-hostel-shillong'), /^Community/], pick: /common area/ },
  { when: /\bromantic\b/, at: [COUPLES, /^Romantic Things/] },
  { when: /\b(good|best|suitable|nice)\b.*\bsolo\b|\bsolo\b.*\b(good|suitable|hostel|stay)\b/, not: /\btour|\btrip|\bpackage|\bjoin/, at: [g('solo-travel-hostel-shillong'), /^The Ultimate Guide/] },
  { when: /\bsafe\b.*\b(women|solo|alone)\b|\b(women|alone)\b.*\bsafe\b|\bsafety\b.*\bwomen\b/, not: /\bhostel\b|\bdorm|\bstay\b/, at: [SAFE, /safe for solo female/] },
  { when: /\bfemale staff\b|\bwomen staff\b|\bcctv\b|\bsecurity (camera|guard)|\b(hostel|stay|dorm\w*)\b.*\bsafe\b|\bsafe\b.*\b(hostel|stay|dorm\w*)\b/, not: /\bcamp|\btent/, at: ['/about/faq', /^Is it safe for solo women/] },
  { when: /\bluggage\b|\bbaggage\b|\b(keep|store|leave)\b.*\bbags?\b/, not: AWAY, say: notYet('a rule on keeping bags at the hostel'), desk: true },
  { when: /\bhot water\b|\bgeysers?\b|\bhot showers?\b|\bkitchen\b|\bcan i cook\b|\bself cook\w*/, not: AWAY, at: [g('stays-in-shillong'), /^What's Included/] },
  { when: /\b(rent|quiet|noisy|noise|loud)\b.*\b(noisy|noise|quiet|loud)\b|\bnoisy\b/, say: 'Quiet hours are 10 PM to 7 AM. The hostel is in New Shillong Township, away from the city centre, and the private rooms are quieter than the dorms.' },
  { when: /\bwashing machine\b|\blaundry\b|\bwash clothes\b/, say: 'Laundry is a paid extra at the hostel, and it is included in the monthly workation plan. Please ask the Help desk for the price.', desk: true },
  { when: /\bextra (bed|mattress|person|guest)\b/, not: /\btour|\bhouseofxtsy|\bsohra/, at: ['/about/faq', /extra bed/] },
  { when: /\b(double|single|queen|king size|twin) bed\b|\bbed (double|size|type)\b|\bbed is\b/, not: /\bsuite\b/, say: 'The King Room is for up to 2 guests and the Triple Room for up to 3. The site does not list bed sizes, so please ask the Help desk before you book.', desk: true },
  { when: /\b(reach\w*|arriv\w*|land\w*)\b.*\bin the morning\b|\bcheckin\b.*\b([1-9]|10|11) ?(:\d\d)? ?am\b|\b(reach|arriv\w*|come|coming)\b.*\b([1-9]|10|11) ?am\b|\b(6|7|8|9) in the morning\b/, not: /\btours?\b|\bdriver\b/, say: `Check-in starts at ${HOSTEL_POLICIES.checkIn}, and I cannot promise a room earlier. The gate opens at ${HOSTEL_POLICIES.gateOpens}. Tell the Help desk your arrival time.`, desk: true },
  { when: /\b(reach|arriv\w*|come|coming|checkin)\b.*\b(late|midnight|night|\d{1,2} ?pm)\b|\blate night\b|\b24 ?(x|\/|hours?)\b.*\b(reception|checkin|desk)\b|\breception\b/, not: /\bguwahati\b|\btaxi\b|\btrek/, say: `Check-in is from ${HOSTEL_POLICIES.checkIn}. ${STAY_TIMES_TEXT.gate} ${STAY_TIMES_TEXT.arrival}`, desk: true },
  { when: /\bhourly\b|\b(1|2|3|4|few|some) hours?\b.*\b(room|stay|book)\b|\b(room|stay|book)\b.*\b(1|2|3|4|few) hours?\b|\bday use\b/, not: /\bcheckout\b/, say: `${STAY_TIMES_TEXT.nightly} ${STAY_TIMES_TEXT.extension}`, desk: true },
  { when: /\btransfer\b.*\bbooking\b|\bchange (the )?(guest )?name\b|\bbooking\b.*\bto (my )?friend\b/, say: 'I cannot change a booking. The site does not cover passing a booking to someone else, so please ask the Help desk before your check-in date.', desk: true },
  { when: /\binvoice\b|\bgst bill\b|\bbill for company\b/, say: 'XTSY does not add GST to its prices. For a bill or invoice for your stay, please ask the Help desk.', desk: true },
  { when: /\bbooking\.?com\b|\bagoda\b|\bmakemytrip\b|\bmmt\b|\bgoibibo\b|\bairbnb\b|\bhostelworld\b|\bota\b/, say: 'If you booked through another website, please make changes or cancel in that website or app, because it holds your booking. XTSY does not refund a cancelled booking for any reason.', desk: true },
  { when: /\battached (bath\w*|wash\w*|toilet)|\bprivate (bath\w*|wash\w*)\b|\b(bath|wash)room in (the )?(room|king)/, not: /\bsuite\b|\bdorm|\bhouseofxtsy|\bsohra/, at: [COUPLES, /attached washrooms/] },
  { when: /\bunmarried\b|\bcouple friendly\b|\bnot married\b/, at: [COUPLES, /unmarried couples/] },
  { when: /\bfamily room\b|\bparents\b|\bfamily\b.*\broom|\broom.*\bfamily\b/, not: /\b\d+ nights?\b|\bprice\b/, at: [g('private-rooms-in-shillong'), /family room/] },
  { when: /\b(local|near\w*|walking distance)\b.*\b(atm|medical|pharmacy|chemist|hospital)\b|\b(atm|pharmacy|chemist|medical (shop|store))\b.*\b(near\w*|close|hostel)\b/, not: /\bneigrihms\b/, at: ['/about/faq', /ATMs and medical shops/] },
  { when: /\bnear\w*\b.*\b(market|shop|petrol)\b/, say: notYet('the markets and shops near the hostel'), desk: true },
  { when: /\bwhat (is|are) (there )?near\b.*\b(hostel|you|xtsy)\b|\bnearby\b.*\bhostel\b/, at: ['/about/faq', /^Where exactly is XTSY/] },
  { when: /\b(birthday|anniversary|propos\w*|surprise|romantic (stay|dinner|room|night)|candle ?light)\b/, not: /\bbistro\b|\btable\b|\bcake\b|\btour|\bpackage|\btrip/, say: `For a celebration for two, Experience by XTSY can be decorated for ${inr(PANORAMA_DECORATION)}, once per stay. Ask at least 48 hours ahead. For a dinner or a bigger group, TAB Bistro can plan a set menu.`, link: { label: 'About the suite', to: '/stays/experience-by-xtsy' }, desk: true, next: ['Suite price with decoration?', 'Group dinner at TAB Bistro'] },
  { when: /\bnew year\b.*\b(party|event|celebrat\w*)|\b(party|event)\b.*\bnew year\b|\blive music\b|\bparty\b|\bdj\b/, say: 'There is a bonfire every night for in-house guests. XTSY has no regular live music, but a private party or music event can be arranged if it is booked ahead. Please ask the Help desk.', desk: true },
  { when: /\bhost\b.*\bevent\b|\bevent\b.*\b(hostel|space|venue)\b|\bvenue\b/, not: /\bwedding/, at: [g('outdoor-venue-shillong'), /Venue|Space|Outdoor/i], pick: /guests|Bonfire|Garden|terrace/i, desk: true },

  // ---- Food
  { when: /\bjadoh\b|\bkhasi food\b|\b(local|famous|traditional) (food|dish\w*|cuisine)\b|\bfood of meghalaya\b|\bwhat to eat\b/, at: [HOSTEL, /best local food/] },
  { when: /\bhalal\b/, at: ['/tab-bistro', /halal/], desk: true },
  { when: /\bbuffet\b|\boutside food\b|\broom service\b|\bfood in (my |the )?room\b/, say: notYet('that detail about TAB Bistro'), desk: true },
  { when: /\bcater\w*\b/, at: ['/about/faq', /^Do you cater events/], desk: true },
  { when: /\bcake\b|\btable for (1\d|[2-9]\d)\b|\bgroup dinner\b/, at: ['/tab-bistro', /birthday or a group dinner/], desk: true },
  { when: /\btable for\b|\bbook (a )?table\b/, at: ['/tab-bistro', /book a table/], desk: true },
  { when: /\b(order|delivery|deliver)\b.*\b(food|online|room|hostel)\b|\bfood\b.*\b(order|deliver\w*)\b/, at: ['/tab-bistro', /deliver/] },
  { when: /\bbreakfast\b.*\b(free|included|complimentary)\b|\b(free|complimentary)\b.*\bbreakfast\b/, not: /\btour|\bpackage|\btrip|\bhouseofxtsy|\bsohra|\bcamp|\btent/, say: `Breakfast is not included in room prices. TAB Bistro serves it ${BISTRO_BREAKFAST.label}, and you pay for what you choose. Weekly and monthly workation plans do include breakfast.`, link: { label: 'Open the menu', to: '/tab-bistro' } },

  // ---- Rentals
  { when: /\bhelmets?\b/, at: [g('scooty-rental-shillong'), /^Renting for/], pick: /Helmet/ },
  { when: /\b(bike|scooty|car)\b.*\bto (tawang|arunachal|nagaland|sohra|dawki|cherrapunji)\b|\btake (the )?(bike|scooty|car)\b/, not: /\bprice\b/, say: 'The scooty is best kept to Shillong city. Bikes and cars have no kilometre limit, and longer routes such as Tawang also need an Inner Line Permit. Tell the Help desk your route so the right vehicle and papers are arranged.', desk: true, link: { label: 'XTSY Rentals', to: '/tours/xtsy-rentals' } },
  { when: /\bfuel\b|\bpetrol\b/, not: /\bpump\b|\bdiesel\b/, at: [CAR, /fuel included/] },
  { when: /\b(security )?deposit\b|\bdocuments?\b|\bpapers\b/, not: /\bvisa\b|\bbhutan\b|\bnepal\b|\bpatient|\bneigrihms|\bhostel|\broom|\bcheckin/, at: [CAR, /What documents/] },
  { when: /\blicen[cs]e\b/, say: `${RENTAL_TERMS.driverAge} International visitors need an International Driving Permit.`, link: { label: 'Rental terms', to: '/tours/xtsy-rentals' } },
  { when: /\b(age limit|minimum age|how old)\b.*\b(rent\w*|bike|car|scooty|drive)\b|\b(rent\w*|bike|car|scooty)\b.*\b(age limit|minimum age|years old)\b/, say: RENTAL_TERMS.driverAge, link: { label: 'Rental terms', to: '/tours/xtsy-rentals' } },
  { when: /\bbreak ?down\b|\bbreaks down\b|\bpuncture\b|\binsurance\b/, not: /\bnerv/, say: `${notYet('the insurance and breakdown rules for rentals').replace('Kindly', `${RENTAL_TERMS.damage} Kindly`)}`, desk: true, link: { label: 'Rental terms', to: '/tours/xtsy-rentals' } },
  { when: /\b(car|innova|cab|taxi|ertiga|suv)\b.*\bdriver\b|\bchauffeur\b|\bdriver\b.*\b(price|hire|car)\b/, not: /\btours?\b|\bpackage|\bcan (the )?driver/, at: [CAR, /^Rental Options/], pick: /Driver on request/, desk: true },
  { when: /\b(caravan|camper ?van|urbania|tempo|traveller for \d+|mini ?bus|\d+ seater bus)\b/, say: 'Vans, tempo travellers, a Force Urbania and a caravan are arranged on request. Send the Help desk your dates, route and number of people for a price.', desk: true, link: { label: 'XTSY Rentals', to: '/tours/xtsy-rentals' } },
  { when: /\bpickup\b.*\b(included|free)\b|\bairport pickup\b/, not: VEHICLE, say: 'Meghalaya tour prices include pickup and drop in Guwahati, at the airport or railway station. Without a tour, the Help desk can arrange a paid cab from Guwahati or Shillong airport.', desk: true },
  { when: /\bmonthly\b.*\b(car|bike|rent\w*)\b|\b(car|bike)\b.*\bmonthly\b/, not: /\broom\b|\bbed\b|\bhostel\b/, say: 'The listed rental prices are per day. For a month, please ask the Help desk for a price.', desk: true, link: { label: 'Daily prices', to: '/tours/xtsy-rentals' } },
  { when: /\bone way\b.*\b(rent\w*|car|bike)|\b(drop|return)\b.*\b(shillong|another city)\b.*\b(car|bike|rent)|\bpickup in shillong\b/, at: [g('self-drive-car-guwahati'), /drop in Shillong/] },
  { when: /\bunlimited km\b|\bkm limit\b/, say: 'There is no kilometre limit on XTSY rentals. The price is per day and fuel is extra.', link: { label: 'XTSY Rentals', to: '/tours/xtsy-rentals' } },

  // ---- Medical
  { when: /\b(which|best|good) (doctor|specialist|department)\b|\bearlier appointment\b/, at: [MEDICAL, /What we cannot do/] },
  { when: /\bneigrihms\b.*\b(appointment|online|register|registration|book)\b|\bappointment\b.*\bneigrihms\b/, at: [OPD, /appointment online/], next: ['What are the NEIGRIHMS OPD timings?', 'What does medical travel help cost?'] },
  { when: /\bayushman\b|\bbpl\b|\bneigrihms\b.*\b(price|cost|free|bill)\b/, at: [OPD, /What it costs/], desk: true },
  { when: /\bneigrihms\b.*\b(sunday|emergency)\b/, at: [OPD, /open on Sunday/] },
  { when: /\bbangladesh\b.*\bpatients?\b|\bpatients?\b.*\bbangladesh\b/, at: [g('neigrihms-international-patients'), /^Patients from Bangladesh/], desk: true },
  { when: /\bmedical visa\b/, at: [g('neigrihms-international-patients'), /^NEIGRIHMS for International/], desk: true },
  { when: /\battendants?\b|\bstay with (the )?patient\b/, not: /\bvisa\b/, at: [MEDICAL, /^Where to stay/] },

  // ---- Tours in general
  { when: /\bsolo\b.*\bjoin\b|\bjoin\b.*\b(group|solo|tour|trip)\b|\bgroup (tour|departure)\b/, say: 'XTSY tours are private, so there is no group departure to join. You can travel alone: the solo price has a dorm bed and a self-drive Royal Enfield, and you can switch to a car, a private cab or a private room.', desk: true, link: { label: 'See the tours', to: '/tours' } },
  { when: /\bemi\b|\binstal?ments?\b|\bpay later\b/, say: notYet('an instalment option'), desk: true },
  { when: /\badvance\b.*\btours?\b|\btours?\b.*\badvance\b/, say: 'The Help desk tells you the advance when it confirms your tour. Tours are non-refundable once confirmed.', desk: true },
  { when: /\bcustomi[sz]\w*|\bchange the (plan|itinerary)\b|\bown (plan|itinerary)\b/, at: ['/about/faq', /customise a trip/], desk: true },
  { when: /\bnight driv\w*|\bdriv\w* (at|in) (the )?night\b.*\b(allow|tour|driver)|\bdriver\b.*\b([1-7]) ?am\b|\bcan (the )?driver\b/, say: 'On tours, the car and driver are available from 8 AM to 8 PM. Driving earlier or later may cost extra. This does not apply to self-drive rentals.', desk: true },
  { when: /\bvip darshan\b|\bspecial darshan\b|\bdarshan tickets?\b/, say: 'Temple tour prices do not include special or VIP darshan tickets. The Help desk can tell you about tickets for your date.', desk: true },
  { when: /\btoy train\b|\bnilgiri mountain railway\b/, say: 'The Ooty tour is planned around the Nilgiri Mountain Railway, but seats are limited and train tickets are not part of the tour price. Ask the Help desk about seats for your date.', desk: true, link: { label: 'Open the Ooty tour', to: '/tours/ooty-coonoor-nilgiri-mountain-railway' } },
  { when: /\b(school|college|student|corporate|office|team)\b.*\b(trips?|tours?|outing|retreat|picnic)\b/, say: 'XTSY plans private trips for schools, colleges and company teams. Send the Help desk your dates, number of people and the places you want, and the team will send a price.', desk: true, link: { label: 'Group bookings', to: '/stays/group-bookings-meghalaya' } },
  { when: /\b(senior citizen|elderly|old (people|parents|age)|grandparents)\b/, not: /\broot bridge|\btrek|\bnongriat/, say: 'Yes, trips are private, so the pace, walks and stays can be planned around older travellers. In Meghalaya, the root bridge at Riwai is an easy 10 to 15 minute walk, while the Nongriat bridge has about 3,500 steps each way.', desk: true },
  { when: /\btours?\b.*\b(tomorrow|today)\b|\btour starting\b/, say: 'XTSY tours are private and start on the date you choose, if a car and rooms are free. For a start this soon, please message the Help desk now.', desk: true },
  { when: /\b(girls|women)\b.*\btrip\b|\ball women\b/, say: 'XTSY plans private trips for groups of women, staying at the hostel in Shillong. The women-only dorm is currently sold out. Tour prices are shown for 1 to 6 guests; for 7 or more, ask the desk for a quote.', desk: true, link: { label: 'For women travellers', to: '/stays/female-travellers' }, next: ['Women-only dorm price', 'Meghalaya tours for 4 people'] },

  // ---- Reaching Shillong
  { when: /\b(train|railway)\b.*\bshillong\b|\bshillong\b.*\b(train|railway)\b|\bnearest (railway|train)\b/, at: [REACH, /nearest railway station/] },
  { when: /\bnearest airport\b|\bshillong\b.*\bhave\b.*\bairport\b/, at: [REACH, /have an airport/] },
  { when: /\b(distance|far|km)\b.*\bshillong airport\b|\bshillong airport\b.*\b(distance|far|hostel|km)\b|\bumroi\b/, at: [g('private-rooms-in-shillong'), /^Location/], pick: /Shillong Airport/ },
  { when: /\blast\b.*\b(taxi|sumo|bus|cab)\b|\bland\w* (late|at night)\b|\bevening flight\b/, at: [GHY, /From Guwahati airport/] },
  { when: /\b(bus|shared (taxi|sumo)|sumo|taxi|cab)\b.*\bguwahati\b|\bguwahati\b.*\b(bus|shared|sumo)\b/, not: /\bto (sohra|dawki|tawang|kaziranga)\b|\bbook\b/, at: [REACH, /By road from Guwahati/], desk: true },
  { when: /\buber\b|\bola\b|\brapido\b/, at: [g('solo-travel-hostel-shillong'), /^Getting to XTSY Safely/], pick: /Uber|Input/ },

  // ---- Meghalaya
  { when: /\b(is|how) (meghalaya|shillong|sohra|dawki)( is)? safe\b|\bsafe (is )?(meghalaya|shillong)\b|\bis it safe to (go|visit|travel)\b/, at: [SAFE, /^Is Meghalaya safe/] },
  { when: /\bdriv\w*\b.*\bnight\b|\bnight\b.*\bdriv\w*|\b(hill|mountain) roads?\b.*\bsafe\b|\broad safe\b/, at: [g('northeast-india-road-trip-routes'), /night/i] },
  { when: /\b(bangladeshi|nepali|american|british|european|foreign friend)\b.*\bstay\b|\bforeign\w*\b.*\b(permit|stay|allowed|register|visit)\b|\bpermit\b.*\bforeign\w*/, not: /\btawang|\barunachal|\bnagaland|\bbhutan|\bnepal/, at: [PERMIT, /Do foreigners need/] },
  { when: /\b(sim|jio|airtel|vi|vodafone|bsnl|mobile network|network|signal)\b/, at: [g('guwahati-to-cherrapunji'), /Travel Tips/], pick: /Network/ },
  { when: /\batms?\b|\bcash\b|\bupi\b.*\bvillages?\b/, not: /\bhostel\b|\brooms?\b|\bpay\b/, at: [SAFE, /^Practical safety/], pick: /cash/ },
  { when: /\blanguages?\b|\bspeak (hindi|english|tamil|bengali)\b/, say: notYet('a page on local languages'), desk: true },
  { when: /\bpack(ing)?\b|\bclothes\b|\bwhat to (wear|carry|bring)\b|\brain ?coats?\b|\bumbrella\b|\btrekking shoes\b|\bjackets?\b/, not: /\bhostel\b|\btawang|\bkerala|\bwayanad|\bnepal|\bpackage/, at: [g('meghalaya-tour-packages-pillar'), /What should I pack/] },
  { when: /\bbudget (for|of)\b.*\b(meghalaya|shillong|trip)\b|\b(meghalaya|shillong)\b.*\btrip price\b|\btrip price\b|\bis meghalaya expensive\b/, not: /\btour\b|\bpackage\b|\bkerala|\btamil|\bbhutan|\bnepal|\btawang|\bunder\b/, at: [g('meghalaya-trip-cost'), /Trip Cost by Duration/], next: ['Meghalaya tours for 4 people', 'What are the room prices?'] },
  { when: /\bgaro\b/, at: [g('meghalaya-travel-guide'), /Top Destinations/], pick: /Garo/ },
  { when: /\bhow many days\b.*\brameswaram\b|\brameswaram\b.*\bhow many days\b/, say: 'The Madurai and Rameswaram tour takes 3 days. With Kanyakumari it takes 6.', next: ['Madurai Rameswaram tour price', 'Madurai Rameswaram Kanyakumari tour'] },
  { when: /\bhow many days\b|\bdays (are )?(enough|needed|required)\b/, not: /\b(kerala|tamil|bhutan|nepal|tawang|rameswaram|munnar|ooty|assam)\b/, at: [g('meghalaya-travel-guide'), /How many days are enough/], next: ['5 day Meghalaya package', 'Best time to visit Meghalaya?'] },
  { when: /\b(which|best) (month|season)\b.*\bmeghalaya\b|\bbest time\b.*\b(meghalaya|shillong)\b|\bwhen\b.*\b(visit|go)\b.*\b(meghalaya|shillong)\b|\b(meghalaya|shillong) (visit|ghum\w*)? ?when\b/, at: [g('best-time-to-visit-meghalaya'), /best month to visit/] },
  { when: /\b(no|not|without|don't|dont|hate)\b.*\btrek\w*/, not: /\broot bridge/, say: 'You can see a lot by car with only short walks: Umiam Lake, Elephant Falls, Laitlum viewpoint, Mawsmai Cave, Nohkalikai Falls, Mawlynnong with the easy Riwai root bridge, and boating at Dawki.', link: { label: 'Places to visit in Meghalaya', to: '/guides/places-to-visit-in-meghalaya' }, next: ['5 day Meghalaya package', 'How far is Dawki from Shillong?'] },
  { when: /\bsnow(fall)?\b/, not: /\btawang|\bsela|\bnepal|\bmechuka/, say: 'I do not have anything about snowfall in Shillong. December and January there are cold, dry and clear, about 4 to 15°C. For snow, Tawang in Arunachal Pradesh is the usual choice in winter.', next: ['Tawang tours', 'Weather in December'] },
  { when: /\bsunday\b/, at: [g('meghalaya-itinerary'), /^Closed days/] },
  { when: /\b(sohra|dawki)\b.*\b(and|with)\b.*\b(sohra|dawki)\b.*\b1 day\b|\b1 day\b.*\bdawki\b.*\bsohra\b/, say: 'It is better to keep a full day for each. Dawki is 3 to 3.5 hours by road from Shillong one way, and Cherrapunji is a separate 54 km drive.', next: ['5 day Meghalaya package', 'How far is Dawki from Shillong?'] },
  { when: /\b(sohra|dawki)\b.*\bor\b.*\b(sohra|dawki)\b/, say: 'They are different. Dawki is for the clear Umngot river, boating and camping, best from November to March. Cherrapunji is for waterfalls, caves and living root bridges, with the fullest falls from June to September. Most people do both.', next: ['Best time for clear water in Dawki?', 'Things to do in Cherrapunji'] },
  { when: /\bscuba\b|\bsnorkel\w*|\bkayak\w*|\bcliff jump\w*/, at: ['/destinations/meghalaya/dawki/shnongpdeng', /^Things to do/] },
  { when: /\bzip ?lin\w*/, at: [g('zip-lining-meghalaya'), /./] },
  { when: /\bwangala\b|\bnongkrem\b|\bbehdienkhlam\b|\bshad suk\b/, at: [g('meghalaya-festivals'), /./] },
  { when: /\b(old|elderly|knee|heart|kids?|child\w*)\b.*\b(root bridge|nongriat|trek)\b|\b(root bridge|nongriat)\b.*\b(old|elderly|knee|heart|kids?|child\w*|difficult\w*|hard)\b/, at: [ROOT, /^Who should not/], next: ['Is there a root bridge without a long trek?', 'How many steps to the double decker bridge?'] },
  { when: /\bhow long\b.*\b(nongriat|root bridge|double decker)\b|\b(nongriat|double decker)\b.*\b(time|hours|long)\b/, not: /\bbest time\b/, at: [ROOT, /^The double-decker trek/] },
  { when: /\bbest time\b.*\bdawki\b|\bdawki\b.*\b(best time|clear)\b|\bclear water\b/, at: [DAWKI, /^When to Visit/] },
  { when: /\btents?\b.*\b(toilet|bathroom|washroom|bed|mattress)\w*|\bcamp\w*\b.*\b(toilet|bathroom|washroom)\w*/, at: [g('dawki-tour-package'), /Shnonpedeng Riverside Camping/] },
  { when: /\bcamping\b.*\bsafe\b|\bsafe\b.*\b(camp\w*|tents?)\b/, at: [g('dawki-tour-package'), /safe to camp/] },
  { when: /\bplaces\b.*\b(kids|children|family)\b|\b(kids|children)\b.*\bplaces\b/, say: 'With children, easy choices are Umiam Lake for boating, Mawlynnong village with the short 10 to 15 minute walk to the Riwai root bridge, and the Mawsmai Cave area near Cherrapunji. Skip the long Nongriat steps with small children.', link: { label: 'Places to visit in Meghalaya', to: '/guides/places-to-visit-in-meghalaya' } },
  { when: /\b(buy|shopping|souvenirs?)\b/, not: /\btickets?\b/, at: [g('things-to-do-meghalaya'), /^Cultural and Lifestyle/], pick: /handicraft|Market|weaving/ },

  // ---- Arunachal, Nepal, Bhutan
  { when: /\b(oxygen|altitude|breathing)\b.*\b(tawang|sela)\b|\b(tawang|sela)\b.*\b(oxygen|altitude|breathing)\b/, say: 'The road to Tawang crosses Sela Pass at about 4,215 m, where altitude sickness is possible. Go slowly, drink water, and speak to your doctor before the trip if you have a heart or breathing problem. For what the car carries, ask the Help desk.', desk: true },
  { when: /\b(tawang|sela)\b.*\b(december|january|february|winter|snow)\b/, at: [g('4-day-arunachal-pradesh-itinerary'), /Sela Pass open in winter/], next: ['Tawang tours', 'Permit for Tawang?'] },
  { when: /\bbum ?la\b/, at: ['/tours/tri-nation-himalayan-motorbike-expedition', /Which permits/] },
  { when: /\bnepal\b.*\b(visa|passport|documents?|id|permit)\b|\b(visa|passport|documents?|id)\b.*\bnepal\b/, at: [g('nepal-trip-from-india'), /need a passport/] },
  { when: /\bbhutan\b.*\b(visa|passport|documents?|id|permit)\b|\b(visa|passport|documents?)\b.*\bbhutan\b/, at: [g('bhutan-trip-from-india'), /need a visa/] },
  { when: /\beverest\b|\bebc\b/, at: [g('everest-base-camp-trek'), /./], desk: true },
];

/** Every ordinary word in the patterns, so the spelling check never "corrects" one of them. */
const EVERYDAY = 'hiring vacancy wife husband girlfriend boyfriend friend friends mother father parents family coat rain speak hindi english plan surgery starters stay stays doing going coming come back give take want need please could would about there their where which while with without from this that'.split(' ');
export const ASK_WORDS = new Set([...EVERYDAY, ...ASKS.flatMap((a) => `${a.when.source} ${a.not?.source ?? ''}`.replace(/\\[a-z]/g, ' ').match(/[a-z]{4,}/g) ?? [])]);
