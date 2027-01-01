import { longStayAnswer } from '@/data/publicRates';
import { XTSY_STAYS_TEXT } from '@/data/hostelPolicies';
/** /about/faq content and FAQPage JSON-LD — kept out of the page component so the route head
 *  (bundled into every page) doesn't pull the whole FAQ page into the main chunk. */
import { inr, lowestDormPrice, roomPrice } from '@/components/v2/pricing';
import { PROPERTY_ADDRESS } from '@/data/brandFacts';
import { BOOKING_POLICY_ANSWER, BOOKING_POLICY_TEXT, FACILITIES_TEXT, HOSTEL_POLICIES, HOUSE_RULES_TEXT } from '@/data/hostelPolicies';
import { PANORAMA_DECORATION } from '@/data/panoramaPricing';
import { PLUXEE_FAQ } from '@/data/pluxee';

export type Topic = { id: string; n: string; q: [string, string][] };

export function buildTopics(): Topic[] {
  const suite = roomPrice('xtsy-270');
  const female = roomPrice('4-bed-female-only-dorm');
  return [
    { id: 'stay', n: 'Staying at XTSY', q: [
      ['How much does a hostel in Shillong cost?', `At XTSY Travellers Hostel, a bed in the 8-bed mixed dorm is ${inr(roomPrice('8-bed-mixed-dorm').now)}, in the 6-bed standard dorm ${inr(roomPrice('6-bed-standard-dorm').now)}, and in the 6-bed mixed dorm ${inr(roomPrice('6-bed-mixed-dorm').now)} per person per night. The 4-bed women-only dorm is currently sold out. The King Room with Mountain View is ${inr(roomPrice('king-double-room').now)} per night for up to two guests, and the Triple Room with Mountain View ${inr(roomPrice('triple-room').now)} for up to three. Breakfast is not included. Experience by XTSY is ${inr(suite.now)} per night, stay only.`],
      ['Where is New Shillong Township?', `New Shillong Township is the newer Shillong area around Mawdiangdiang, away from the city centre and Police Bazaar. XTSY’s address is ${PROPERTY_ADDRESS}, near NIFT Shillong, IIM Shillong, NEIGRIHMS, NEIAH and Martin Luther Christian University. Share the hostel map pin with your driver rather than asking for central Shillong.`],
      ['Can I book through WhatsApp?', "For a dorm bed, a private room or Experience by XTSY, the quickest way is to book online. Tap Book now on xtsy.one to see live availability and the full price for your dates, and book there. You can also message the XTSY desk on +91 88373 17070 with your dates and number of guests. A WhatsApp chat alone is not a confirmed booking. House of XTSY, Sohra, the Shnonpedeng camp and tours are booked with the desk on WhatsApp."],
      ['Where exactly is XTSY?', 'XTSY Travellers Hostel, Mawdiangdiang Road, New Shillong Township, Shillong, Meghalaya – 793018. Near NIFT Shillong, IIM Shillong, NEIGRIHMS, NEIAH and Martin Luther Christian University, in a calm, green part of Shillong away from the city centre.'],
      ['Does XTSY have properties in other places?', `${XTSY_STAYS_TEXT.list} ${XTSY_STAYS_TEXT.booking} ${XTSY_STAYS_TEXT.elsewhere}`],
      ['What rooms do you have?', `Dorms: an 8-bed mixed dorm from ${inr(lowestDormPrice())}, a 6-bed standard dorm, a 6-bed mixed dorm and a 4-bed women-only dorm (${inr(female.now)}, currently sold out), priced per bed. Private rooms: the King Room for two, the Triple Room for three, both with a mountain view, and Experience by XTSY, our glass suite for two, priced per room. Every dorm has lockers except the 6-bed standard dorm.`],
      ['What are check-in and check-out times?', 'Standard check-in is 12 PM and check-out is strictly 11 AM. The gate closes at 11:30 PM and opens at 9 AM, so please arrive before 11:30 PM. If you need to leave before 9 AM, you can open the gate from inside; please tell reception beforehand. There is no late check-out and no hourly extension; to stay on, book another full night at the nightly rate, if your room or bed is free.'],
      ['Is it safe for solo women?', `XTSY has a 4-bed women-only dorm at ${inr(female.now)} per bed per night, currently sold out. The hostel has secure access, personal lockers, CCTV in common areas, in-house night security and female staff support. The gate is locked at 11:30 PM. The desk can help arrange trusted transport. No property can guarantee complete safety: secure your belongings and contact the desk immediately if you feel uncomfortable.`],
      ['Can children stay at XTSY?', `${HOUSE_RULES_TEXT.children} ${HOUSE_RULES_TEXT.age}`],
      ['Is smoking allowed?', HOUSE_RULES_TEXT.smoking],
      ['Is alcohol allowed?', HOUSE_RULES_TEXT.alcohol],
      ['Can outside visitors come in?', HOUSE_RULES_TEXT.visitors],
      ['Can local residents stay at XTSY?', HOUSE_RULES_TEXT.localGuests],
      ['Is there parking?', FACILITIES_TEXT.parking],
      ['Is there power backup?', FACILITIES_TEXT.power],
      ['Is there a TV in the rooms?', FACILITIES_TEXT.tv],
      ['Which rooms have a balcony?', FACILITIES_TEXT.balcony],
      ['Can I get an extra bed?', FACILITIES_TEXT.extraBed],
      ['Are there ATMs and medical shops nearby?', FACILITIES_TEXT.nearby],
      ['What are the quiet hours?', `Quiet hours are ${HOSTEL_POLICIES.quietHours}. Keep voices and phone calls low, use headphones, and avoid disturbing guests who are sleeping. The Safety & House Rules page has the full guest conduct rules.`],
      ['What should I bring to a hostel?', 'Bring your identification, booking or enquiry reference, personal toiletries and any medication you need. A padlock and earplugs can be useful; ask the desk about locker locks and any item you want to borrow before arrival.'],
      ['Are bathrooms shared?', 'Every room has an attached bathroom. In the King Room, the Triple Room and Experience by XTSY it is only for you; in a dorm it is shared by the guests of that dorm.'],
      ['Is there a kitchen guests can use?', 'No, there is no kitchen for guests. TAB Bistro by XTSY is on site for breakfast and dinner, with lunch by pre-order.'],
      ['What are the weekly and monthly rates?', longStayAnswer()],
      ['Is Wi-Fi and food available?', 'Wi-Fi is available at XTSY and TAB Bistro by XTSY is on site for meals and beverages. Meals are paid separately; breakfast is not included in the displayed room rates. Ask the desk about laundry or work-space requirements before booking.'],
      ['Why book direct?', "You see the current direct rate and live availability for your dates, with no travel-site commission added, and you can reach the XTSY desk directly if your plans raise a question."],
    ] },
    { id: 'suite', n: 'Experience by XTSY', q: [
      ['What is Experience by XTSY?', 'India’s Most Romantic Couple En-suite: a 270° panoramic glass suite in the pines of New Shillong, for one couple a night.'],
      ['How much is it?', `${inr(suite.now)} a night, stay only; breakfast is not included. Decoration for a special occasion is ${inr(PANORAMA_DECORATION)}, once per stay, so one night with decoration is ${inr(suite.now + PANORAMA_DECORATION)}.`],
      ['Is it private?', 'Yes. The glass faces natural landscapes, not buildings, and there are blackout shades for total seclusion.'],
      ['Can I book it on OTAs?', "Yes. Experience by XTSY is part of XTSY Travellers Hostel, so you may also find it on the travel sites we work with. To book direct, tap Book now on xtsy.one for live availability. There is only one suite, so book 2 to 3 weeks ahead in peak season, and ask for decoration at least 48 hours ahead."],
      ['Does it get hot in the day?', 'Daytime sun can warm any glass structure. The suite has air conditioning, blackout shades and cross ventilation.'],
    ] },
    { id: 'tours', n: 'Tours & rentals', q: [
      ['What are the must-see spots?', 'Living root bridges, Dawki’s clear Umngot river, Nohkalikai Falls and Mawlynnong village. We arrange guided trips to all of them.'],
      ['Can you customise a trip?', 'Yes. Tell the XTSY desk on WhatsApp where and when you want to go, and we plan the days, stays and transport with you.'],
      ['Are hotels included on tours outside New Shillong?', "Yes. Multi-day XTSY tours include your stays and a private car with driver. Guide fees, entry tickets and meals are extra unless your quote says otherwise. XTSY stays your single point of contact."],
      ['Do you handle permits?', 'Yes, for Arunachal Pradesh, parts of Nagaland and border areas. Share your details 15–20 days before travel.'],
      ['Do you rent bikes and cars?', 'Yes. Royal Enfields from ₹1,300 a day and cars from ₹1,800, booked through trusted rental partners, with drivers on request.'],
    ] },
    { id: 'booking', n: 'Booking & payments', q: [
      ['What is your cancellation policy?', `${BOOKING_POLICY_ANSWER} Full details are on the Pricing & Cancellation Policy page.`],
      ['What payment methods work?', `UPI, bank transfers, cards and cash. International guests can pay by PayPal or wire transfer. Pluxee cards (formerly Sodexo) work on direct bookings and TAB Bistro bills, not on bookings through online platforms.`],
      [PLUXEE_FAQ.q, PLUXEE_FAQ.a],
      ['Is airport pickup available?', 'Yes, from Guwahati Airport and Shillong Airport (Umroi). Ask the desk when you book.'],
      ['Do groups get discounts?', "Groups can take a whole dorm or a block of rooms. The price depends on your dates and how many of you there are, so send both to the XTSY desk on WhatsApp for a quote."],
    ] },
    { id: 'food', n: 'TAB Bistro', q: [
      ['When is TAB Bistro open?', 'Every day: breakfast 8:45–11:30 AM, evening & dinner 4:30–11 PM. Lunch by preorder.'],
      ['Do you cater events?', 'Yes. Weddings, corporate events and bulk orders, with veg, non-veg and Jain options.'],
    ] },
    { id: 'pets', n: 'Pets', q: [
      ['Can I bring my pet?', 'Cats and birds are most welcome. Dogs depending on breed and size. Please contact the XTSY desk about any additional charges.'],
      ['Do you help with pet travel?', 'Yes, with domestic and international pet paperwork, vet coordination and pet sitting.'],
    ] },
    { id: 'travel', n: 'Getting here', q: [
      ['How do I reach XTSY from Guwahati?', "By road it takes about 3 hours from Guwahati city and about 3¼ hours from Guwahati Airport, roughly 125 km. Shared taxis run to Shillong through the day, or the XTSY desk can arrange a cab. Plan to arrive before the gate closes at 11:30 PM."],
      ['When is the best time to visit?', 'October to April for clear skies. June to September for the waterfalls at full force.'],
      ['Is the Northeast safe for international tourists?', 'Yes, and people are welcoming. Some areas need permits for foreign nationals, which the XTSY desk helps with.'],
    ] },
  ];
}

export function faqSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': 'https://xtsy.one/about/faq#faq',
    about: { '@id': 'https://xtsy.one/#hostel' },
    mainEntity: buildTopics().flatMap((t) => t.q.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } }))),
  };
}
