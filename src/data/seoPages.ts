// Programmatic SEO Page Registry — 1,400+ keyword-targeted pages
import { LONG_STAY_OFFER, longStayAnswer, longStayList } from './publicRates';
import { partyLine, partySizes } from './tripPricing';
import { coupleLine, couplePrice, DAY_TRIP_PER_PERSON, MIN_GUESTS, PACKAGE_TERMS, priceLine, RATES, rupees } from './meghalayaRates';
import { isRemovedBeforeCaps, isRemovedGuide } from './removedPages';
import { GUIDE_NEWS_SECTIONS } from './timelyUpdates';
import { TRENDING_NE_PAGES, TRENDING_NB_PAGES } from './trendingPages';
import { INDIA_DISCOVERY_PAGES } from './indiaDiscovery';
import { HOSTEL_COMPARISON_PAGES } from './hostelComparison';
import { GLOBAL_DISCOVERY_PAGES } from './globalDiscovery';
import { MEDICAL_TRAVEL_PAGES } from './medicalTravel';
import { NORTHEAST_PLANNING_PAGES } from './northeastPlanning';
import { NE_ITINERARY_NEW_PAGES } from './neItineraries';
import { NEW_SHILLONG_NEW_PAGES } from './newShillong';
import { NEPAL_BHUTAN_NEW_PAGES } from './nepalBhutan';
import { EXPANSION_SEO_PAGES } from './seoPagesExpansion';
import { publicRate } from './publicRates';
import { STAY_TIMES_TEXT, BOOKING_POLICY_TEXT, HOSTEL_POLICIES } from './hostelPolicies';
import { CAMP_PLANS } from './shnonpedengCamp';
import { CHERRAPUNJI_HOMESTAY } from './cherrapunjiHomestay';
const inr = (id: string) => `₹${publicRate(id).toLocaleString('en-IN')}`;
import { PILLAR_PAGES } from './seoPillarPages';
import { DESTINATION_PAGES } from './seoDestinationPages';
import { LAST_MINUTE_SEO_PAGES } from './seoLastMinutePages';
import { ROUTE_SEO_PAGES } from './seoPagesRoutes';
import { INTENT_STAY_SEO_PAGES } from './seoPagesIntent';
import { INSTITUTION_SEO_PAGES } from './seoPagesInstitutions';
import { ACTIVITY_SEO_PAGES } from './seoPagesActivities';
import { DURATION_ITINERARY_SEO_PAGES } from './seoPagesDurations';
import { GLOBAL_NE_SEO_PAGES } from './seoPagesGlobalNE';
import { NE_EXPANSION_SEO_PAGES } from './seoPagesNortheastExpansion';
import { DINING_SEO_PAGES } from './seoPagesDining';
import { DINING_EXPANSION_SEO_PAGES } from './seoPagesDiningExpansion';
import { DINING_SPOKE_PAGES } from './seoPagesDiningSpokes';
import { diningInstitutionPages } from './seoPagesDiningInstitutions';

export type SEOPageCategory = 
  | 'hostels' | 'hotels' | 'homestays' | 'glamping' | 'accommodation'
  | 'rentals' | 'tours' | 'travel-guides' | 'destinations' | 'attractions'
  | 'itineraries' | 'activities' | 'hospitals' | 'restaurants' | 'weddings'
  | 'transport' | 'competitor-capture' | 'food-dining' | 'seasonal' | 'events' | 'travel-agency'
  | 'group-tours' | 'corporate' | 'workation' | 'themed-trips' | 'road-bike-trips' | 'international';

export type SchemaType = 
  | 'LodgingBusiness' | 'Hostel' | 'Hotel' | 'TouristAttraction' 
  | 'TravelGuide' | 'Article' | 'TouristTrip' | 'Restaurant'
  | 'EventVenue' | 'LocalBusiness' | 'Product' | 'AutoRental';

export interface SEOFaq {
  question: string;
  answer: string;
}

export interface SEOSection {
  heading: string;
  content: string;
  listItems?: string[];
  /** Optional internal links shown under the section (site paths only). */
  links?: { to: string; label: string }[];
}

export interface SEOPageData {
  slug: string;
  category: SEOPageCategory;
  title: string;
  metaDescription: string;
  h1: string;
  intro: string;
  sections: SEOSection[];
  faqs: SEOFaq[];
  schemaType: SchemaType;
  relatedSlugs: string[];
  ctaText: string;
  ctaLink: string;
  keywords: string[];
  /** Concise 1–2 sentence answer surfaced as "Quick Answer for Travelers" + Speakable schema */
  quickAnswer?: string;
  /** Optional list of nearby attraction labels for the Nearby Attractions section */
  nearbyAttractions?: string[];
  /** Replaces the computed key-facts table when a page has its own facts. */
  keyFacts?: { k: string; v: string }[];
  /** Replaces the standard "Written by the XTSY travel team" text. */
  authorNote?: string;
}

// Helper to generate page data efficiently
const hostel = (slug: string, title: string, metaDesc: string, h1: string, intro: string, sections: SEOSection[], faqs: SEOFaq[], related: string[], keywords: string[]): SEOPageData => ({
  slug, category: 'hostels', title, metaDescription: metaDesc, h1, intro, sections, faqs,
  schemaType: 'Hostel', relatedSlugs: related, ctaText: 'Book Your Stay', ctaLink: BOOKING_URL, keywords
});

const hotel = (slug: string, title: string, metaDesc: string, h1: string, intro: string, sections: SEOSection[], faqs: SEOFaq[], related: string[], keywords: string[]): SEOPageData => ({
  slug, category: 'hotels', title, metaDescription: metaDesc, h1, intro, sections, faqs,
  schemaType: 'Hotel', relatedSlugs: related, ctaText: 'Check Availability', ctaLink: BOOKING_URL, keywords
});

const homestay = (slug: string, title: string, metaDesc: string, h1: string, intro: string, sections: SEOSection[], faqs: SEOFaq[], related: string[], keywords: string[]): SEOPageData => ({
  slug, category: 'homestays', title, metaDescription: metaDesc, h1, intro, sections, faqs,
  schemaType: 'LodgingBusiness', relatedSlugs: related, ctaText: 'Book Homestay', ctaLink: BOOKING_URL, keywords
});

const rental = (slug: string, title: string, metaDesc: string, h1: string, intro: string, sections: SEOSection[], faqs: SEOFaq[], related: string[], keywords: string[]): SEOPageData => ({
  slug, category: 'rentals', title, metaDescription: metaDesc, h1, intro, sections, faqs,
  schemaType: 'AutoRental', relatedSlugs: related, ctaText: 'Book Now', ctaLink: 'https://wa.me/918837317070?text=Hi, I need a rental vehicle in Shillong', keywords
});

const tour = (slug: string, title: string, metaDesc: string, h1: string, intro: string, sections: SEOSection[], faqs: SEOFaq[], related: string[], keywords: string[]): SEOPageData => ({
  slug, category: 'tours', title, metaDescription: metaDesc, h1, intro, sections, faqs,
  schemaType: 'TouristTrip', relatedSlugs: related, ctaText: 'Book This Package', ctaLink: 'https://wa.me/918837317070?text=Hi, I am interested in a tour package', keywords
});

const guide = (slug: string, title: string, metaDesc: string, h1: string, intro: string, sections: SEOSection[], faqs: SEOFaq[], related: string[], keywords: string[]): SEOPageData => ({
  slug, category: 'travel-guides', title, metaDescription: metaDesc, h1, intro, sections, faqs,
  schemaType: 'TravelGuide', relatedSlugs: related, ctaText: 'Plan Your Trip', ctaLink: '/tours', keywords
});

const attraction = (slug: string, title: string, metaDesc: string, h1: string, intro: string, sections: SEOSection[], faqs: SEOFaq[], related: string[], keywords: string[]): SEOPageData => ({
  slug, category: 'attractions', title, metaDescription: metaDesc, h1, intro, sections, faqs,
  schemaType: 'TouristAttraction', relatedSlugs: related, ctaText: 'Explore Tours', ctaLink: '/tours', keywords
});

const destination = (slug: string, title: string, metaDesc: string, h1: string, intro: string, sections: SEOSection[], faqs: SEOFaq[], related: string[], keywords: string[]): SEOPageData => ({
  slug, category: 'destinations', title, metaDescription: metaDesc, h1, intro, sections, faqs,
  schemaType: 'TouristAttraction', relatedSlugs: related, ctaText: 'View Packages', ctaLink: '/tours', keywords
});

const itinerary = (slug: string, title: string, metaDesc: string, h1: string, intro: string, sections: SEOSection[], faqs: SEOFaq[], related: string[], keywords: string[]): SEOPageData => ({
  slug, category: 'itineraries', title, metaDescription: metaDesc, h1, intro, sections, faqs,
  schemaType: 'TouristTrip', relatedSlugs: related, ctaText: 'Book This Itinerary', ctaLink: 'https://wa.me/918837317070?text=Hi, I want to plan my Meghalaya trip', keywords
});

const activity = (slug: string, title: string, metaDesc: string, h1: string, intro: string, sections: SEOSection[], faqs: SEOFaq[], related: string[], keywords: string[]): SEOPageData => ({
  slug, category: 'activities', title, metaDescription: metaDesc, h1, intro, sections, faqs,
  schemaType: 'TouristAttraction', relatedSlugs: related, ctaText: 'Book Adventure', ctaLink: '/tours', keywords
});

// ============================================================================
// CATEGORY 1: HOSTELS & BUDGET ACCOMMODATION (40+ pages)
// ============================================================================

const hostelPages: SEOPageData[] = [
  hostel('backpacker-hostel-shillong', 'Best Backpacker Hostel in Shillong 2026 | XTSY', 'Top-rated backpacker hostel in Shillong with dorms from ₹450. Free WiFi, TAB Bistro on site, social lounge. Perfect for solo travelers & groups.', 'Best Backpacker Hostel in Shillong', 'Looking for a lively, affordable backpacker hostel in Shillong? XTSY Travellers Hostel is the top-rated hostel for solo travelers, backpackers, and groups exploring Meghalaya. Located on Mawdiangdiang Road in New Shillong Township, near NIFT Shillong and IIM Shillong.',
    [
      { heading: 'Why Backpackers Love XTSY Hostel', content: 'XTSY is designed ground-up for the backpacker community. Our common areas, TAB Bistro on site and social lounge make it the perfect basecamp for exploring Meghalaya.', listItems: ['Mixed & female-only dormitories from ₹450/night', 'Stable business internet throughout the property', 'TAB Bistro on site for meals, tea and coffee', 'Social lounge with board games & Netflix', 'Laundry service', 'Reception from 9 AM to 11:30 PM, with local travel advice'] },
      { heading: 'Location & Accessibility', content: 'Situated on Mawdiangdiang Road in New Shillong Township, near NIFT Shillong, IIM Shillong and NEIGRIHMS, XTSY is a cab ride from Police Bazaar and serves as the perfect base for day trips to Cherrapunji, Dawki, and Mawlynnong.' },
      { heading: 'Room Types & Pricing', content: 'We offer a range of accommodation to suit every budget:', listItems: ['8-Bed Mixed Dormitory — ₹450/night', '6-Bed Mixed Dormitory — ₹550/night', '4-Bed Female Dormitory — ₹650/night', 'King Room with Mountain View — ₹2,600/night'] },
      { heading: 'Activities & Experiences', content: 'XTSY isn\'t just a place to sleep — it\'s an experience. Join our community events, guided treks, city walks, and bonfire nights. Meet fellow travelers and create memories that last a lifetime.' },
      { heading: 'How to Reach XTSY Hostel', content: 'From Guwahati Airport (SHL/GAU): Take a shared taxi to Shillong (₹500, 2.5 hours) or book a private cab. From Shillong city: take a cab from Police Bazaar, or ask the XTSY desk to arrange a pickup.' },
    ],
    [
      { question: 'Is XTSY a party hostel?', answer: "No. XTSY is a social hostel: there is a bonfire every night for in-house guests and it is easy to meet people. Quiet hours are 10 PM to 7 AM so everyone can rest." },
      { question: 'Can I book a bed in a dormitory?', answer: 'Yes! Individual bed bookings are available in all our dormitories. You can book online or walk in.' },
      { question: 'Is there a female-only dorm?', answer: "Yes, a 4-bed women-only dorm with secure access and personal lockers." },
      { question: 'Do you provide meals?', answer: 'TAB Bistro, our in-house restaurant, serves breakfast and dinner, with lunch by preorder. There is no kitchen for guests to cook in.' },
    ],
    ['budget-hostels-shillong', 'shillong-dormitory', 'budget-stay-shillong', 'hostel-near-police-bazar-shillong'],
    ['backpacker hostel shillong', 'hostel in shillong', 'shillong backpacker hostel', 'best hostel shillong for backpackers']
  ),

  hostel('cheap-hostel-shillong', 'Budget-Friendly Hostel in Shillong — Beds from ₹450 | XTSY', 'Best budget-friendly hostel in Shillong with beds from ₹450/night. Clean dorms, free WiFi, hot showers. Best value budget accommodation in Meghalaya.', 'Best Budget-Friendly Hostel in Shillong — Starting ₹450', 'Find the most affordable hostel stay in Shillong at XTSY Travellers Hostel. With dormitory beds starting at just ₹450 per night, enjoy clean rooms, hot showers, free WiFi, and a social atmosphere without breaking the bank.',
    [
      { heading: 'Budget-Friendly Pricing', content: 'At XTSY, we believe great experiences shouldn\'t cost a fortune. Our competitive pricing makes Shillong accessible to every traveler.', listItems: ['Dorm beds from ₹450/night — the lowest in Shillong', 'No hidden charges — WiFi, hot water included', 'Group booking discounts for 4+ guests'] },
      { heading: 'What You Get for ₹450', content: 'Every bed at XTSY comes with a comfortable mattress, clean linen, reading light, charging point, a personal locker (except in the 6-bed standard dorm), and access to all common areas, including the lounge and outdoor spaces.' },
    ],
    [
      { question: 'What is the best budget-friendly room at XTSY?', answer: 'Our 8-bed mixed dormitory starts at ₹450 per night per bed, making it the most affordable option in Shillong.' },
      { question: 'Are there any hidden charges?', answer: 'No hidden charges. WiFi, hot water and parking are included in the room price. Meals and the online payment fee are extra.' },
      { question: 'Can I get a discount for longer stays?', answer: longStayAnswer() },
    ],
    ['backpacker-hostel-shillong', 'budget-stay-shillong', 'shillong-dormitory'],
    ['budget-friendly hostel shillong', 'best budget-friendly hostel in shillong', 'affordable hostel shillong', 'low budget stay shillong']
  ),

  { ...hostel('shillong-dormitory', 'Dormitory in Shillong: 4 Dorm Choices & Prices | XTSY', 'Dormitory in Shillong at XTSY: four mixed and women-only dorm choices in New Shillong Township. Compare per-bed rates, lockers and live availability online.', 'Dormitory in Shillong: Compare XTSY Dorm Beds', 'XTSY Travellers Hostel offers four dorm choices on Mawdiangdiang Road in New Shillong Township: 8-bed mixed, 6-bed standard, 6-bed mixed and 4-bed women-only. The standard dorm is a separate room type without lockers, not another name for the mixed dorm. Prices below are per person per night, so a group should budget for each bed and each night. Breakfast and payment gateway charges are excluded. Open the hostel’s ZimmerStack booking page to check live availability, the final total and the booking terms for your dates. The hostel is near NIFT Shillong and IIM Shillong, not in Police Bazaar; plan transport if you want to visit the city centre.',
    [
      { heading: 'Dorm Options at XTSY', content: 'Compare the room type, facilities and nightly rate before booking. Each dorm booking is for one bed, not exclusive use of the room. The four-bed dorm is women-only; there is no four-bed mixed dorm. For exclusive group use, ask the desk before assuming all beds will be available together.', listItems: [`8-Bed Mixed Dorm — ${inr('8-bed-mixed-dorm')}/person/night, with locker`, `6-Bed Standard Dorm — ${inr('6-bed-standard-dorm')}/person/night, without lockers`, `6-Bed Mixed Dorm — ${inr('6-bed-mixed-dorm')}/person/night, with locker`, `4-Bed Women-Only Dorm — ${inr('4-bed-female-only-dorm')}/person/night, with locker`] },
      { heading: 'Dorm Amenities and Locker Differences', content: 'The 8-bed mixed, 6-bed mixed and 4-bed women-only dorms have lockers, reading lights and charging points. The 6-bed standard dorm does not have lockers. Check the selected room description and ask the desk about lock arrangements or any facility essential to your stay before paying.', listItems: ['Fresh bed linen', 'Hot showers', 'Stable business internet', 'TAB Bistro on site; breakfast is not included in the bed rate'] },
      // 21 Dec 2026: what people searching "dormitory in Shillong" weigh up beyond price.
      { heading: 'Choosing a Dormitory in Shillong', content: 'Shillong’s dorms sit in two areas. Hostels around Police Bazaar and Laitumkhrah put you in the city centre, with cafés and shared taxis on the doorstep. XTSY is in New Shillong Township, in pine forest 12 km from Police Bazaar: quieter at night, closer to IIM Shillong, NIFT and NEIGRIHMS, and on the road out towards Sohra and Dawki. Before you book any dorm, compare:', listItems: ['Location: city centre, or a quieter base on the edge of town', 'Women-only dorm: XTSY has a 4-bed women-only dorm', 'Lockers: in every XTSY dorm except the 6-bed standard dorm', 'Food on site: TAB Bistro, with 10% off dine-in for in-house guests and everyone else', 'Group size: some hostels cap groups; XTSY takes groups of 4 to 20 or more'], links: [{ to: '/guides/hostels-in-shillong-compared', label: 'Shillong hostels compared side by side' }] },
      { heading: 'Evenings at the Hostel', content: 'A bonfire runs every night for in-house guests and stays open late, which is where most dorm guests meet. TAB Bistro serves breakfast and dinner on site, so you do not need a cab into town to eat. Pets are welcome too: cats and birds, and dogs depending on breed and size; ask the desk about any extra charge.' },
      { heading: 'Groups: Book a Whole Dorm', content: 'Travelling as a group of friends, a college trip or a team? Ask the desk to hold a whole dorm so your group sleeps together; groups of 4 to 20 or more can be split across dorms and private rooms. Share your dates and headcount on WhatsApp before booking.', links: [{ to: '/guides/group-stay-shillong', label: 'Group stays in Shillong' }] },
      { heading: 'Getting to the Dorm', content: 'XTSY is on Mawdiangdiang Road, New Shillong Township: about 110 km from Guwahati by road and 12 km from Police Bazaar. Shared taxis from Guwahati run to Shillong all day; from Shillong, a local taxi takes you out to New Shillong Township. The desk can arrange a cab or a car with driver.', links: [{ to: '/travel-guide/guwahati-to-shillong-transport', label: 'Guwahati to Shillong: getting there' }] },
      { heading: 'Check Availability and Book Your Dorm Bed', content: 'Use ZimmerStack to select dates, check live availability and review the final total before booking. The website’s listed prices are catalogue rates, not a guarantee of a bed for a particular night. Follow the booking confirmation and payment instructions on ZimmerStack; a WhatsApp conversation alone does not confirm a booking. Contact the desk for group arrangements or specific room questions.', links: [{ to: '/stays/best-hostel-in-shillong', label: 'See the hostel, private rooms and booking details' }, { to: '/about/faq', label: 'Read hostel booking and arrival FAQs' }] },
      { heading: 'Arrival and Payment Terms', content: `Standard check-in is ${HOSTEL_POLICIES.checkIn}; check-out is strictly ${HOSTEL_POLICIES.checkOut}. Contact the desk in advance about early check-in, which is not guaranteed. ${STAY_TIMES_TEXT.arrival} ${STAY_TIMES_TEXT.leaving} ${STAY_TIMES_TEXT.extension} ${BOOKING_POLICY_TEXT.payment} Review the full policy before continuing to ZimmerStack.` },
    ],
    [
      { question: 'Do dorms have lockers?', answer: 'The 8-bed mixed, 6-bed mixed and 4-bed women-only dorms have lockers. The 6-bed standard dorm does not. Ask the desk about locks before arrival.' },
      { question: 'Are the dorms co-ed?', answer: 'We have both mixed (co-ed) dormitories and a dedicated female-only dormitory for solo women travelers.' },
    ],
    ['hostels-in-shillong-compared', 'group-stay-shillong', 'private-rooms-in-shillong'],
    ['dormitory in shillong', 'shillong dorm', 'mixed dormitory shillong', 'female dormitory shillong', 'dorms in shillong', 'shillong backpackers hostel']
  ), quickAnswer: `XTSY Travellers Hostel in New Shillong Township offers four dorm choices: 8-bed mixed ${inr('8-bed-mixed-dorm')}, 6-bed standard ${inr('6-bed-standard-dorm')} without lockers, 6-bed mixed ${inr('6-bed-mixed-dorm')} and 4-bed women-only ${inr('4-bed-female-only-dorm')} per person per night. Breakfast and payment gateway charges are excluded. Check live availability and book on ZimmerStack. Standard check-in is 12 PM; check-out is 11 AM.` },

  hostel('budget-stay-shillong', 'Budget Stay in Shillong — From ₹450/Night | XTSY', 'Best budget stays & budget hotels in Shillong starting ₹450. Hostel dorms, private rooms & group accommodation. New Shillong Township location, all amenities included.', 'Budget Stay in Shillong — Affordable Hotels & Hostels', 'Planning a budget trip to Shillong? XTSY Travellers Hostel offers the best value accommodation with options ranging from ₹450 dorm beds to ₹2,600 King Room with Mountain Views. If you are searching for budget hotels in Shillong, our private rooms give you hotel-grade comfort at hostel prices — a quiet New Shillong Township location, free WiFi, hot water, and a vibrant travel community.',
    [
      { heading: 'Budget Accommodation Options', content: 'We offer accommodation for every budget level — from social dorm beds to private rooms that rival budget hotels in Shillong:', listItems: ['Dormitory beds from ₹450/night', 'Private rooms from ₹2,600/night', 'King Room with Mountain Views from ₹2,600/night', 'Group packages for 6+ travelers'] },
      { heading: 'Budget Hotels vs Hostel Stays in Shillong', content: 'Most budget hotels in Shillong charge ₹1,500–2,500 for a basic room with few extras. At XTSY you get a private room from ₹2,600 with free stable business internet, hot water, an in-house restaurant (TAB Bistro), and a tour desk — plus the option to drop to a ₹450 dorm bed when you want to travel even leaner. You also book direct, so there are no OTA markups inflating your nightly rate.' },
      { heading: 'Save Money in Shillong', content: 'Tips to make your Shillong trip affordable:', listItems: ['Join shared day trips to split transport costs', 'Visit free attractions like Laitlum Canyons', 'Use shared taxis instead of private cabs', 'Book direct for best rates — no OTA markups', 'Travel in shoulder season (June–September) for lower rates'] },
      { heading: 'What\'s Included in Your Stay', content: 'Every booking at XTSY includes WiFi, hot water, common area access, and local travel advice. No hidden fees or surprise charges — the price you see is the price you pay, whether you book a dorm bed or a private room.' },
      { heading: 'Location — New Shillong Township', content: 'XTSY sits on Mawdiangdiang Road in New Shillong Township, near NIFT and IIM Shillong — a cab ride from Police Bazaar and a comfortable base for day trips to Cherrapunji, Dawki, and Mawlynnong. For a budget stay you get genuinely convenient access without paying a city-centre premium.' },
    ],
    [
      { question: 'What is the best budget-friendly way to stay in Shillong?', answer: 'XTSY dorm beds at ₹450/night are the most affordable quality accommodation in Shillong. Add meals at local eateries or TAB Bistro and a share of a cab to work out your daily cost.' },
      { question: 'Are there good budget hotels in Shillong?', answer: 'Budget hotels in Shillong typically start around ₹1,500–2,500. XTSY\'s private rooms from ₹2,600 offer comparable comfort plus free WiFi, hot water, an in-house restaurant, and a tour desk — making them one of the best-value budget stays in the city.' },
      { question: 'Is Shillong expensive for tourists?', answer: 'Shillong is quite affordable compared to other tourist destinations. Budget travelers can explore comfortably on ₹1,500-2,500 per day including stay, food, and local transport.' },
      { question: 'Do budget stays in Shillong include WiFi and hot water?', answer: 'At XTSY, yes — free stable business internet and hot water are included in every room and dorm at no extra cost. Always confirm with smaller budget hotels, as some charge extra for these.' },
    ],
    ['budget-hostels-shillong', 'backpacker-hostel-shillong', 'shillong-dormitory', 'hotels-in-shillong', 'hostel-near-police-bazar-shillong'],
    ['budget stay shillong', 'budget hotels in shillong', 'budget hotel shillong', 'affordable accommodation shillong', 'budget-friendly stay shillong']
  ),

  hostel('hostel-near-police-bazar-shillong', 'Hostel Near Police Bazar Shillong | XTSY', 'Looking near Police Bazar? XTSY is in New Shillong Township, a cab ride from the city centre. Dorms from ₹450, private rooms from ₹2,600.', 'Hostel Near Police Bazar, Shillong', 'Looking for a hostel near Police Bazar in Shillong? XTSY Travellers Hostel is not in Police Bazaar — it is on Mawdiangdiang Road in New Shillong Township, near NIFT and IIM Shillong. Police Bazaar is a cab ride away, and the XTSY desk can book one.',
    [
      { heading: 'Location Advantage', content: 'Getting around from XTSY:', listItems: ['Police Bazaar and Iewduh (Bara Bazaar) — a cab ride away', 'Shillong Peak and Elephant Falls — short drives', 'Cabs and day trips booked by the XTSY desk', 'Near NIFT Shillong, IIM Shillong and NEIGRIHMS'] },
      { heading: 'Nearby Attractions', content: 'From XTSY, easily access Shillong\'s top spots including Police Bazaar market, Ward\'s Lake, Don Bosco Museum, Shillong Peak, and Lady Hydari Park — all within 20 minutes.' },
    ],
    [
      { question: 'How far is XTSY from Police Bazaar?', answer: 'XTSY is in New Shillong Township, a cab ride from Police Bazaar. The XTSY desk can book a cab for you.' },
      { question: 'Is there public transport from Police Bazaar to XTSY?', answer: 'Yes, shared autos and city buses run frequently between Police Bazaar and New Shillong Township. Auto fare is around ₹30-50.' },
    ],
    ['backpacker-hostel-shillong', 'budget-stay-shillong'],
    ['hostel near police bazar shillong', 'hostel near police bazaar', 'accommodation near police bazar shillong']
  ),

  hostel('hostels-in-meghalaya', 'Best Hostels in Meghalaya 2026 — Top Rated | XTSY', 'Discover the best hostels in Meghalaya. From Shillong to Cherrapunji, find budget dorms & backpacker hostels. Top-rated stays for solo & group travel.', 'Best Hostels in Meghalaya — Complete Guide', 'Meghalaya is emerging as a top backpacker destination in India, and hostels are the best way to explore this beautiful state on a budget. Here\'s your complete guide to hostels across Meghalaya.',
    [
      { heading: 'Top Hostels in Meghalaya', content: 'XTSY Travellers Hostel in Shillong leads the hostel scene in Meghalaya with modern facilities, social atmosphere, and the best location for day trips.', listItems: ['XTSY Travellers Hostel, Shillong — From ₹450', 'New Shillong Township location', 'In-house restaurant (TAB Bistro)', 'Tour desk for Cherrapunji, Dawki trips'] },
      { heading: 'Why Choose Hostels in Meghalaya', content: 'Hostels offer the perfect base for Meghalaya exploration:', listItems: ['Meet fellow travelers', 'Local travel advice from staff', 'Shared transport to save costs', 'Social events & bonfire nights', 'Affordable long-stay options'] },
      { heading: 'Hostel Tips for Meghalaya', content: 'Book in advance during peak season (October-April). Carry warm clothes as Shillong gets cold. Most hostels provide lockers — bring a padlock. Split a cab with other guests to save on transport costs.' },
    ],
    [
      { question: 'Are there hostels in Cherrapunji?', answer: "For a private room in Cherrapunji, House of XTSY, Sohra has three bedrooms, each with its own bathroom, at ₹2,600 a night for two (₹2,900 with breakfast). For a dorm bed, stay at XTSY Travellers Hostel in New Shillong, about 2 hours away by road." },
      { question: 'What is the best hostel in Meghalaya?', answer: 'XTSY Travellers Hostel in New Shillong Township is one of the highest-rated hostels in Meghalaya, with 4.7 stars from 274 Google reviews.' },
    ],
    ['backpacker-hostel-shillong', 'budget-hostels-shillong', 'budget-stay-shillong'],
    ['hostels in meghalaya', 'best hostels meghalaya', 'meghalaya hostel', 'backpacker hostel meghalaya']
  ),

  hostel('couples-hostel-shillong', 'Couple-Friendly Hostel in Shillong | Private Rooms', 'Couple-friendly hostel in Shillong with private rooms from ₹2,600. Cozy rooms, scenic views, and romantic dining at TAB Bistro. Book at XTSY.', 'Couple-Friendly Hostel in Shillong', 'Traveling as a couple to Shillong? XTSY offers private rooms perfect for couples, combining hostel affordability with hotel-level privacy. Enjoy cozy rooms, forest views, and romantic dining at our in-house TAB Bistro.',
    [
      { heading: 'Private Rooms for Couples', content: 'Our couple-friendly rooms offer:', listItems: ['King Room with Mountain View — ₹2,600/night', 'Experience by XTSY — ₹5,400/night (romantic getaway)', 'All rooms with attached bathroom & hot water', 'Forest/mountain views available'] },
      { heading: 'Romantic Experiences', content: 'Make your Shillong trip special with candlelight dinner at TAB Bistro, sunset views from Laitlum Canyons, private Dawki boating, and stargazing from Experience by XTSY.' },
    ],
    [
      { question: 'Is XTSY couple-friendly?', answer: "Yes. Couples, married or not, are welcome with valid photo ID for both guests. The King Room with Mountain View is a private room for two with an attached bathroom, and Experience by XTSY is a glass suite for two with its own en-suite bathroom." },
      { question: 'What is the best room for couples?', answer: "Experience by XTSY: a glass suite for two with a queen bed, a private en-suite bathroom and forest views, at ₹5,400 a night, stay only. Breakfast is ordered separately from TAB Bistro. We do not promise stargazing, as it depends on the sky and the glass reduces visibility." },
    ],
    ['backpacker-hostel-shillong', 'luxury-glamping-shillong'],
    ['couple friendly hostel shillong', 'couple hotel shillong', 'romantic stay shillong', 'couple room shillong']
  ),

  hostel('group-stay-shillong', 'Group Stay in Shillong — 4 to 20 Guests | XTSY', 'Book group accommodation in Shillong for 4-20 guests. Dorms, private rooms & full floor booking. Best group discounts at XTSY Hostel.', 'Group Accommodation in Shillong', 'Planning a group trip to Shillong? XTSY offers flexible accommodation for groups of 4 to 20+ guests with special group discounts, shared spaces, and customized tour arrangements.',
    [
      { heading: 'Group Booking Options', content: 'Flexible options for every group size:', listItems: ['4-6 guests: Private dorm room booking', '6-10 guests: Multiple rooms + common area', '10-20 guests: Full floor exclusive booking', 'Custom packages with meals & tours', 'Corporate/college group rates available'] },
      { heading: 'Group Activities', content: 'We organize group-specific activities including bonfire nights, guided treks, Dawki camping trips, and Cherrapunji excursions. Our tour desk handles all logistics.' },
    ],
    [
      { question: 'Do you offer group discounts?', answer: 'Yes! Groups of 6+ get 10% off, groups of 10+ get 15% off. Contact us on WhatsApp for custom group pricing.' },
      { question: 'Can we book an entire floor?', answer: 'Yes, we offer full floor bookings for groups of 10-20 guests with exclusive access to common areas.' },
    ],
    ['backpacker-hostel-shillong', 'budget-stay-shillong'],
    ['group stay shillong', 'group accommodation shillong', 'group trip shillong hostel', 'college trip shillong']
  ),

  hostel('solo-travel-hostel-shillong', 'Solo Travel Hostel in Shillong | Meet Travelers | XTSY', 'Best hostel in Shillong for solo travelers. Social atmosphere, group activities, female-only dorms. Safe & affordable from ₹450/night.', 'Solo Travel Hostel in Shillong', 'Shillong is one of the best solo travel destinations in India, and XTSY is designed to make solo travelers feel at home. Meet fellow travelers, join group activities, and explore Meghalaya with new friends.',
    [
      { heading: 'Why Solo Travelers Choose XTSY', content: 'Our hostel is built for social connections:', listItems: ['Social lounge for meeting fellow travelers', 'Help planning private trips and treks', 'Community dinners & bonfire nights', 'Safe female-only dormitories', 'Local travel advice from experienced staff', 'WhatsApp community for trip planning'] },
      { heading: 'Solo Travel Tips for Shillong', content: 'Shillong is safe for solo travelers, including women. Use shared taxis, try local food at Police Bazaar, and don\'t miss the live music scene. XTSY staff can help plan your entire itinerary.' },
    ],
    [
      { question: 'Is Shillong safe for solo travelers?', answer: 'Yes! Shillong is one of the safest cities in India for solo travelers. The locals are friendly and helpful, and XTSY provides a safe, social environment.' },
      { question: 'Does the hostel run group trips?', answer: 'No. XTSY plans private trips on your dates. Guests who meet at the hostel often split a cab to Cherrapunji, Dawki or Mawlynnong.' },
    ],
    ['backpacker-hostel-shillong', 'budget-hostels-shillong'],
    ['solo travel hostel shillong', 'solo traveler shillong', 'shillong solo trip', 'solo backpacking meghalaya']
  ),

  hostel('long-stay-hostel-shillong', 'Long Stay Hostel Shillong — Weekly & Monthly | XTSY', 'Long-term hostel stay in Shillong by the week or month, with 5% off most rooms. Stable business internet, coworking space. Ideal for remote workers & digital nomads.', 'Long Stay Hostel in Shillong — Weekly & Monthly Rates', 'XTSY offers special long-stay packages for digital nomads, remote workers, and travelers who want to experience Shillong beyond a weekend trip. Weekly and monthly stays get 5% off every room type except the 8-bed mixed dorm, without meals.',
    [
      { heading: 'Long Stay Packages', content: `${LONG_STAY_OFFER} Prices are for the stay only, without meals:`, listItems: [...longStayList(7).map((t) => `7 nights: ${t}`), ...longStayList(30).map((t) => `30 nights: ${t}`), 'Includes: WiFi and paid laundry', 'Coworking-friendly common areas', 'Extend by the night at the nightly rate, if the room is free'] },
      { heading: 'Why Stay Long in Shillong', content: 'Shillong\'s pleasant climate, affordable living costs, and stunning surroundings make it ideal for remote work. XTSY provides stable business internet, quiet workspaces, and a community of like-minded travelers.' },
    ],
    [
      { question: 'What is the monthly rate at XTSY?', answer: longStayAnswer() },
      { question: 'Is the WiFi good enough for remote work?', answer: 'Yes. XTSY has stable business internet across the property, good for video calls and everyday work.' },
    ],
    ['backpacker-hostel-shillong', 'budget-stay-shillong'],
    ['long stay hostel shillong', 'monthly stay shillong', 'digital nomad shillong', 'coworking hostel shillong']
  ),
];

// ============================================================================
// CATEGORY 2: HOTELS & ACCOMMODATION (20+ pages)
// ============================================================================

const hotelPages: SEOPageData[] = [
  hotel('budget-hotel-shillong', 'Budget Hotels in Shillong — From ₹999 | XTSY', 'Affordable budget hotels in Shillong from ₹999/night. Clean rooms, free WiFi, New Shillong Township location.', 'Budget Hotels in Shillong', 'Looking for a budget hotel in Shillong? While traditional hotels can be expensive, XTSY offers hotel-quality private rooms at hostel prices. Enjoy clean rooms, attached bathrooms, and premium amenities from just ₹999.',
    [
      { heading: 'Why Choose XTSY Over Traditional Hotels', content: 'XTSY offers the best of both worlds:', listItems: ['Private rooms at 40-50% less than hotels', 'Modern amenities: WiFi, hot water, clean linen', 'In-house restaurant (no need to go out)', 'Social atmosphere if you want it', 'Quiet private rooms if you need peace'] },
      { heading: 'Compare Hotel Prices in Shillong', content: 'Average hotel room in Shillong costs ₹2,500-5,000/night. XTSY private rooms start at ₹2,600 with the same amenities and a better location.' },
    ],
    [
      { question: 'How do XTSY rooms compare to budget hotels?', answer: "Private rooms at XTSY start at ₹2,600 a night, with free Wi-Fi, free parking, TAB Bistro on site and a nightly bonfire. They have the privacy of a hotel room with the company of a hostel when you want it." },
    ],
    ['backpacker-hostel-shillong', 'budget-stay-shillong'],
    ['budget hotel shillong', 'budget-friendly hotel shillong', 'affordable hotel shillong', 'hotel under 1000 shillong']
  ),

  hotel('hotel-near-neigrihms-shillong', 'Hotel Near NEIGRIHMS Shillong — XTSY Hostel', 'Affordable hotel near NEIGRIHMS Hospital Shillong. Private rooms from ₹2,600. Clean, safe & comfortable. Near the NEIGRIHMS campus.', 'Hotel Near NEIGRIHMS Hospital, Shillong', 'Need accommodation near NEIGRIHMS Hospital in Shillong? XTSY Travellers Hostel is located in New Shillong Township, close to the NEIGRIHMS campus. Ideal for patients\' families and visitors.',
    [
      { heading: 'Proximity to NEIGRIHMS', content: 'XTSY is conveniently located near NEIGRIHMS:', listItems: ['10 minutes by auto-rickshaw from NEIGRIHMS', 'Affordable daily & weekly rates', 'Home-cooked meals at TAB Bistro', 'Quiet, peaceful environment', 'Stay as many nights as you need'] },
      { heading: 'Amenities for Hospital Visitors', content: 'We understand the needs of hospital visitors. XTSY offers quiet rooms, check-in until 11:30 PM, breakfast and dinner at TAB Bistro, WiFi for staying connected, and a supportive staff.' },
    ],
    [
      { question: 'How far is XTSY from NEIGRIHMS?', answer: 'XTSY is 2.2 km by road from NEIGRIHMS.' },
      { question: 'Do you offer discounts for long stays?', answer: longStayAnswer() },
    ],
    ['guest-house-neigrihms-shillong', 'lodge-neigrihms-shillong', 'homestay-neigrihms-shillong'],
    ['hotel near neigrihms shillong', 'accommodation near neigrihms', 'stay near neigrihms hospital', 'hotel near neigrihms']
  ),

  hotel('guest-house-neigrihms-shillong', 'Guest House Near NEIGRIHMS Shillong | XTSY', 'Guest house accommodation near NEIGRIHMS Hospital. Private rooms, home-cooked meals, stay by the night or week. Safe & clean stay at XTSY.', 'Guest House Near NEIGRIHMS, Shillong', 'XTSY offers guest house-style accommodation near NEIGRIHMS Hospital in Shillong. Private rooms with attached bathrooms, home-cooked meals, and a peaceful environment for hospital visitors.',
    [
      { heading: 'Guest House Facilities', content: 'A comfortable home away from home:', listItems: ['Private rooms with attached bathroom', 'Home-cooked meals at TAB Bistro', 'Hot water & clean linen daily', 'WiFi for staying connected', 'Friendly staff for local assistance'] },
    ],
    [
      { question: 'Is XTSY like a guest house?', answer: 'XTSY offers both hostel dormitories and private rooms. For hospital visitors, our private rooms provide a guest house experience with added amenities.' },
    ],
    ['hotel-near-neigrihms-shillong', 'lodge-neigrihms-shillong'],
    ['guest house near neigrihms shillong', 'guest house neigrihms', 'accommodation neigrihms']
  ),

  hotel('lodge-neigrihms-shillong', 'Lodge Near NEIGRIHMS Shillong — Affordable Stay', 'Affordable lodge near NEIGRIHMS Hospital Shillong. Clean rooms from ₹999. Daily & weekly rates. Safe location for hospital visitors.', 'Lodge Near NEIGRIHMS Hospital, Shillong', 'Looking for an affordable lodge near NEIGRIHMS? XTSY offers clean, comfortable rooms close to the hospital at budget-friendly rates. Perfect for patient attendants and visitors.',
    [
      { heading: 'Affordable Lodging Options', content: 'Budget-friendly stays near NEIGRIHMS:', listItems: ['Dorm beds from ₹450/night', 'Private rooms from ₹2,600/night', 'Meal packages at TAB Bistro'] },
    ],
    [
      { question: 'Is there a more affordable option than hotels near NEIGRIHMS?', answer: 'Yes! XTSY dorm beds start at ₹450/night and private rooms at ₹2,600 — significantly more affordable than most hotels in the area.' },
    ],
    ['hotel-near-neigrihms-shillong', 'guest-house-neigrihms-shillong'],
    ['lodge near neigrihms shillong', 'lodge neigrihms', 'budget-friendly lodge shillong']
  ),

  hotel('homestay-neigrihms-shillong', 'Homestay Near NEIGRIHMS Shillong | XTSY', 'Cozy homestay-style accommodation near NEIGRIHMS Shillong. Home-cooked meals, family environment. Weekly & monthly rates available.', 'Homestay Near NEIGRIHMS Hospital, Shillong', 'XTSY offers a homestay-like experience near NEIGRIHMS Hospital with home-cooked meals, a warm family environment, and rates that won\'t strain your budget during a stressful time.',
    [
      { heading: 'Homestay Experience at XTSY', content: 'Experience the warmth of a homestay:', listItems: ['Home-cooked meals at TAB Bistro', 'Warm, family-like atmosphere', 'Personal attention from staff', 'Quiet environment for rest'] },
    ],
    [
      { question: 'Does XTSY feel like a homestay?', answer: "The private rooms are quiet and homely, with TAB Bistro on site and a team at reception from 9 AM to 11:30 PM. In-house security is on site at night." },
    ],
    ['hotel-near-neigrihms-shillong', 'guest-house-neigrihms-shillong'],
    ['homestay near neigrihms shillong', 'homestay neigrihms', 'home stay near neigrihms hospital']
  ),

  hotel('places-to-stay-shillong', 'Best Places to Stay in Shillong 2026 — Complete Guide', 'Complete guide to places to stay in Shillong. Hostels, hotels, homestays, glamping compared. Prices, locations & booking links.', 'Best Places to Stay in Shillong — 2026 Guide', 'Planning your Shillong trip and confused about where to stay? This comprehensive guide covers every accommodation type in Shillong from budget dorm beds to luxury glamping experiences.',
    [
      { heading: 'Accommodation Types in Shillong', content: 'Shillong offers diverse stay options:', listItems: ['Hostels & Dorms — ₹450-999/night (best for solo/backpackers)', 'Budget Hotels — ₹1,000-2,500/night', 'Mid-Range Hotels — ₹2,500-5,000/night', 'Homestays — ₹1,500-3,000/night', 'Luxury Hotels — ₹5,000-15,000/night', 'Glamping — ₹5,400+/night (Experience by XTSY)'] },
      { heading: 'Best Areas to Stay in Shillong', content: 'Top areas for tourists:', listItems: ['Police Bazaar — central, shopping & food hub', 'Laitumkhrah — quiet, local restaurants', 'New Shillong Township — spacious, near XTSY', 'Upper Shillong — scenic, forest surroundings'] },
      { heading: 'Our Recommendation', content: 'For the best value and experience, XTSY Travellers Hostel in New Shillong Township offers dorms (₹450), private rooms (₹2,600), and Experience by XTSY (₹5,400) — catering to every budget and travel style.' },
    ],
    [
      { question: 'What is the best area to stay in Shillong?', answer: 'For tourists, Police Bazaar area offers the most convenience. For a peaceful experience with nature views, New Shillong Township (where XTSY is located) is ideal.' },
      { question: 'How much does accommodation cost in Shillong?', answer: 'Accommodation ranges from ₹450/night for dorm beds at XTSY to ₹15,000+ for luxury hotels. Budget travelers can find excellent stays for ₹500-1,500/night.' },
    ],
    ['backpacker-hostel-shillong', 'budget-stay-shillong', 'luxury-glamping-shillong'],
    ['places to stay in shillong', 'where to stay shillong', 'best accommodation shillong', 'shillong stay options']
  ),
];

// ============================================================================
// CATEGORY 3: HOMESTAYS (15+ pages)
// ============================================================================

const homestayPages: SEOPageData[] = [
  homestay('homestay-in-cherrapunji', 'Homestay in Cherrapunji — Local Experience | XTSY', 'Book homestay-style stays near Cherrapunji. Traditional Khasi hospitality, local food, guided tours. Base at XTSY Shillong for day trips.', 'Homestay Experience Near Cherrapunji', 'Experience authentic Khasi hospitality near Cherrapunji. While most homestays in Cherrapunji are basic, XTSY offers a modern homestay-like experience in Shillong with organized day trips to Cherrapunji — the best of both worlds.',
    [
      { heading: 'Cherrapunji Homestay Experience', content: 'Enjoy Cherrapunji\'s magic while staying at comfortable XTSY:', listItems: ['Day trips to all Cherrapunji attractions', 'Traditional Khasi food at TAB Bistro', 'Comfortable beds & modern amenities', 'Local guides for trekking & sightseeing', 'Sunset views & bonfire nights'] },
      { heading: 'What to See in Cherrapunji', content: 'Cherrapunji (Sohra) is home to stunning attractions:', listItems: ['Nohkalikai Falls — India\'s tallest plunge waterfall', 'Seven Sisters Falls viewpoint', 'Mawsmai Cave — illuminated limestone cave', 'Double Decker Root Bridge — UNESCO tentative site', 'Eco Park — panoramic views of Bangladesh plains'] },
    ],
    [
      { question: 'Should I stay in Cherrapunji or Shillong?', answer: "Shillong suits most trips, because it has more places to eat and you can reach Cherrapunji, Dawki and Laitlum on day trips. Spend a night in Cherrapunji if you want early waterfalls or the root bridge trek: House of XTSY, Sohra is about 3 km from Mawsmai Cave." },
    ],
    ['homestay-in-dawki', 'homestay-in-mawlynnong', 'cherrapunji-travel-guide'],
    ['homestay in cherrapunji', 'homestay cherrapunjee', 'stay in cherrapunji', 'accommodation cherrapunji']
  ),

  homestay('homestay-in-dawki', 'Homestay in Dawki — Near Umngot River | XTSY', 'Homestay accommodation near Dawki and Umngot River. Day trips from XTSY Shillong. Crystal-clear boating, camping & river experiences.', 'Homestay Near Dawki & Umngot River', 'Dawki is famous for the crystal-clear Umngot River. Stay at XTSY in Shillong and enjoy organized day trips to Dawki with boating, camping, and photography experiences.',
    [
      { heading: 'Dawki Experience from XTSY', content: 'We organize the perfect Dawki trip:', listItems: ['Full-day Dawki excursion from Shillong', 'Crystal-clear Umngot River boating', 'Visit to India-Bangladesh border', 'Shnongpdeng camping option', 'Zip-lining & cliff jumping activities'] },
    ],
    [
      { question: 'Can I stay overnight in Dawki?', answer: "Yes, by the river at Shnonpedeng, close to Dawki. Shnonpedeng Riverside Camping by XTSY has tents for one or two, and is a trusted accommodation partner of Voyage by XTSY. Book with the XTSY desk on WhatsApp." },
    ],
    ['homestay-in-cherrapunji', 'shnongpdeng-camping-guide', 'dawki-river-travel-guide'],
    ['homestay in dawki', 'stay near dawki', 'accommodation dawki meghalaya', 'homestay near umngot river']
  ),

  homestay('homestay-in-mawlynnong', 'Homestay in Mawlynnong — Asia\'s Cleanest Village', 'Visit Mawlynnong, Asia\'s cleanest village. Homestay-style experience from XTSY Shillong. Day trips with living root bridge visit included.', 'Homestay Near Mawlynnong Village', 'Mawlynnong, Asia\'s cleanest village, is a must-visit in Meghalaya. Stay at XTSY and explore Mawlynnong on a guided day trip that includes the living root bridge, bamboo skywalk, and traditional Khasi village life.',
    [
      { heading: 'Mawlynnong Day Trip', content: 'Experience the cleanest village in Asia:', listItems: ['Guided tour of Mawlynnong village', 'Living root bridge walk', 'Bamboo sky platform (viewpoint to Bangladesh)', 'Traditional Khasi lunch', 'Combined with Dawki visit'] },
    ],
    [
      { question: 'Is Mawlynnong worth visiting?', answer: 'Absolutely! Asia\'s cleanest village is a unique experience. The living root bridge, bamboo skywalk, and Khasi culture make it a highlight of any Meghalaya trip.' },
    ],
    ['homestay-in-dawki', 'homestay-in-cherrapunji'],
    ['homestay in mawlynnong', 'stay in mawlynnong', 'mawlynnong village accommodation']
  ),

  homestay('homestay-shillong-city', 'Homestay in Shillong City — Local Living | XTSY', 'Authentic homestay experience in Shillong. Private rooms, home-cooked Khasi food, cultural immersion. From ₹2,600/night at XTSY.', 'Homestay in Shillong City', 'Experience Shillong like a local with XTSY\'s homestay-style private rooms. Enjoy home-cooked Khasi cuisine at TAB Bistro, cultural exchanges with local staff, and genuine Meghalaya hospitality.',
    [
      { heading: 'What Makes Our Stay Special', content: 'XTSY combines modern comfort with local warmth:', listItems: ['Home-cooked Khasi & multi-cuisine meals', 'Local staff sharing cultural insights', 'Traditional music & cultural evenings', 'Nature-surrounded property', 'Personalized trip planning'] },
    ],
    [
      { question: 'Does XTSY offer local food?', answer: "TAB Bistro does not serve Khasi dishes. Its menu is South Indian, Indian, Chinese, Italian, Continental, biryani and tandoori. For jadoh, doh khlieh and tungrymbai, go to a local Khasi eatery; the desk can point you to one." },
    ],
    ['places-to-stay-shillong', 'budget-stay-shillong'],
    ['homestay in shillong', 'shillong homestay', 'local homestay shillong', 'authentic stay shillong']
  ),
];

// ============================================================================
// CATEGORY 4: CAR & BIKE RENTALS (20+ pages)
// ============================================================================

const rentalPages: SEOPageData[] = [
  rental('car-rental-shillong', 'Car Rental in Shillong — Self Drive & Chauffeur | XTSY', 'Rent a car in Shillong from ₹2,500/day. Self-drive & chauffeur options. Sedan, SUV, Innova available. Airport pickup included.', 'Car Rental in Shillong — Self Drive & Chauffeur', 'Explore Meghalaya at your own pace with XTSY car rental service in Shillong. Choose from sedans, SUVs, and premium vehicles with self-drive or chauffeur options. Airport pickup and drop available.',
    [
      { heading: 'Vehicle Options', content: 'Choose the right vehicle for your trip:', listItems: ['Maruti Swift/i20 — ₹2,500/day (city exploration)', 'Hyundai Creta/Seltos — ₹3,500/day (hills & waterfalls)', 'Toyota Innova — ₹4,500/day (family trips)', 'Mahindra Thar — ₹5,000/day (adventure & off-road)', 'Premium SUV (Fortuner) — ₹7,000/day'] },
      { heading: 'Self-Drive vs Chauffeur', content: 'Self-drive is available for Indian license holders. Chauffeur-driven is recommended for first-time visitors as Meghalaya roads can be challenging. All chauffeurs are local experts who double as guides.' },
      { heading: 'Rental Packages', content: 'Multi-day packages for popular routes:', listItems: ['Shillong Local — ₹2,500/day', 'Shillong-Cherrapunji — ₹3,500/day', 'Shillong-Dawki-Mawlynnong — ₹4,000/day', 'Full Meghalaya Circuit (5 days) — ₹15,000', 'Airport Transfer (Guwahati-Shillong) — ₹3,500 one way'] },
    ],
    [
      { question: 'Can I rent a self-drive car in Shillong?', answer: 'Yes! We offer self-drive cars with Indian driving license. Minimum age 18, valid license required. A refundable security deposit of ₹5,000 may be asked for by the front desk, depending on your group size; small groups of 6 to 8 usually do not pay one.' },
      { question: 'Is it safe to self-drive in Meghalaya?', answer: 'Roads in Meghalaya can be narrow and winding. If you\'re experienced with hill driving, self-drive is fine. Otherwise, our local chauffeur-drivers are recommended.' },
      { question: 'Do you offer airport pickup?', answer: 'Yes! Guwahati Airport to Shillong transfer costs ₹3,500 one way (2.5-hour drive). We also offer Shillong Helipad transfers.' },
    ],
    ['bike-rental-shillong', 'self-drive-car-shillong', 'luxury-car-rental-shillong'],
    ['car rental shillong', 'rent a car shillong', 'car hire shillong', 'car rental meghalaya']
  ),

  rental('bike-rental-shillong', 'Bike Rental in Shillong — Royal Enfield & More | XTSY', 'Rent a bike in Shillong from ₹800/day. Royal Enfield, Himalayan, KTM available. Explore Meghalaya on two wheels. Helmet & gear included.', 'Bike Rental in Shillong — Ride Meghalaya', 'Explore Meghalaya on two wheels! XTSY offers bike rentals in Shillong with Royal Enfield, Himalayan, and KTM options. Helmets, raincoats, and basic gear included. Perfect for adventure seekers.',
    [
      { heading: 'Available Bikes', content: 'Choose your ride:', listItems: ['Honda Activa/Dio — ₹500/day (city rides)', 'Royal Enfield Classic 350 — ₹800/day', 'Royal Enfield Himalayan — ₹1,200/day', 'KTM Duke 200 — ₹1,000/day', 'Bajaj Avenger — ₹700/day'] },
      { heading: 'What\'s Included', content: 'Every bike rental comes with helmet, riding raincoat, basic tool kit, phone mount, and 24/7 roadside assistance within Shillong.' },
      { heading: 'Best Bike Routes in Meghalaya', content: 'Top routes for biking:', listItems: ['Shillong to Cherrapunji — 54 km, scenic waterfalls', 'Shillong to Dawki — about 80 km, river valley views', 'Shillong to Laitlum Canyons — about 24 km, canyon drive', 'Shillong to Mawphlang Sacred Forest — 25 km', 'Upper Shillong Loop — 15 km, forest ride'] },
    ],
    [
      { question: 'Do I need a license to rent a bike?', answer: 'Yes, a valid Indian two-wheeler driving license is required. International visitors need an International Driving Permit.' },
      { question: 'Is biking safe in Meghalaya?', answer: 'Meghalaya roads are scenic but can be challenging with curves and occasional rain. Wear proper gear, drive slow on bends, and avoid night riding.' },
    ],
    ['car-rental-shillong', 'self-drive-car-shillong'],
    ['bike rental shillong', 'rent bike shillong', 'royal enfield rental shillong', 'motorcycle rental meghalaya']
  ),

  rental('self-drive-car-shillong', 'Self Drive Car Rental Shillong — From ₹2,500/Day', 'Self-drive car rental in Shillong. Sedan & SUV available from ₹2,500/day. Explore Meghalaya at your pace. Easy booking via WhatsApp.', 'Self Drive Car Rental in Shillong', 'Want the freedom to explore Meghalaya on your own schedule? XTSY self-drive car rentals let you pick up a vehicle in Shillong and drive to Cherrapunji, Dawki, Mawlynnong, and beyond.',
    [
      { heading: 'Self-Drive Benefits', content: 'Freedom to explore at your pace:', listItems: ['No schedule constraints', 'Stop anywhere for photos', 'Explore off-beat destinations', 'Cost-effective for couples/small groups', 'GPS navigation included'] },
      { heading: 'Requirements', content: 'To rent a self-drive car:', listItems: ['Valid Indian driving license', 'Minimum age: 18 years', 'Security deposit: ₹5,000 (refundable), only if the front desk asks; it depends on group size', 'Aadhar/Passport ID verification', 'Fuel at your own cost'] },
    ],
    [
      { question: 'Is self-drive available for out-of-state visitors?', answer: 'Yes! Any valid Indian driving license works. We also accept International Driving Permits for foreign visitors.' },
    ],
    ['car-rental-shillong', 'bike-rental-shillong'],
    ['self drive car shillong', 'self drive rental shillong', 'rent car without driver shillong']
  ),

  rental('luxury-car-rental-shillong', 'Luxury Car Rental Shillong — Fortuner, Innova Crysta', 'Premium luxury car rental in Shillong. Toyota Fortuner, Innova Crysta with professional driver. Corporate, wedding & VIP transfers.', 'Luxury Car Rental in Shillong', 'Need a premium vehicle in Shillong? XTSY offers luxury car rentals including Toyota Fortuner, Innova Crysta, and other premium SUVs with professional drivers. Perfect for weddings, corporate events, and VIP transfers.',
    [
      { heading: 'Luxury Fleet', content: 'Premium vehicles available:', listItems: ['Toyota Innova Crysta — ₹5,500/day', 'Toyota Fortuner — ₹7,000/day', 'MG Hector — ₹5,000/day', 'Mahindra XUV700 — ₹5,500/day'] },
      { heading: 'Services', content: 'Premium service includes professional driver in formal attire, airport meet & greet, in-car amenities, flexible scheduling, and multi-city tours.' },
    ],
    [
      { question: 'Can I book a luxury car for a wedding?', answer: 'Yes! We provide decorated luxury vehicles for weddings and special occasions. Contact us for wedding car packages.' },
    ],
    ['car-rental-shillong', 'premium-suv-rental-shillong'],
    ['luxury car rental shillong', 'fortuner rental shillong', 'premium car hire shillong']
  ),

  rental('premium-suv-rental-shillong', 'Premium SUV Rental Shillong — Thar, Fortuner, XUV', 'Rent premium SUVs in Shillong. Mahindra Thar, Toyota Fortuner, XUV700. Perfect for off-road Meghalaya adventures. From ₹5,000/day.', 'Premium SUV Rental in Shillong', 'Meghalaya\'s terrain demands a capable vehicle. Rent a premium SUV from XTSY for the ultimate road trip experience — from Shillong\'s hills to Dawki\'s valleys and Cherrapunji\'s winding roads.',
    [
      { heading: 'SUV Options', content: 'Adventure-ready vehicles:', listItems: ['Mahindra Thar (4x4) — ₹5,000/day', 'Toyota Fortuner (4x4) — ₹7,000/day', 'Mahindra XUV700 — ₹5,500/day', 'Hyundai Creta — ₹3,500/day'] },
    ],
    [
      { question: 'Do I need an SUV for Meghalaya?', answer: 'While a sedan works for main roads, an SUV is recommended for off-beat destinations, monsoon travel, and the Dawki-Shnongpdeng route.' },
    ],
    ['car-rental-shillong', 'luxury-car-rental-shillong'],
    ['premium suv rental shillong', 'suv rental meghalaya', 'thar rental shillong', 'off road car rental shillong']
  ),

  rental('car-rental-northeast-india', 'Car Rental Northeast India — Meghalaya, Assam, Nagaland', 'Rent a car for Northeast India road trips. Cover Meghalaya, Assam, Nagaland, Arunachal. Multi-state packages from ₹3,500/day.', 'Car Rental for Northeast India Road Trip', 'Planning a road trip across Northeast India? XTSY offers multi-state car rental packages covering Meghalaya, Assam, Nagaland, and Arunachal Pradesh. Start from Guwahati and explore the entire region.',
    [
      { heading: 'Multi-State Packages', content: 'Road trip packages across Northeast India:', listItems: ['Meghalaya Circuit (5 days) — ₹18,000', 'Meghalaya + Assam (7 days) — ₹25,000', 'Northeast Grand Circuit (10 days) — ₹40,000', 'Guwahati Airport pickup included'] },
      { heading: 'Route Recommendations', content: 'Popular Northeast road trip routes:', listItems: ['Guwahati → Shillong → Cherrapunji → Dawki', 'Shillong → Jowai → Dawki → Shnongpdeng', 'Guwahati → Kaziranga → Majuli Island', 'Shillong → Nongpoh → Guwahati'] },
    ],
    [
      { question: 'Can I drive from Guwahati to Shillong?', answer: 'Yes! It\'s a 100 km drive taking about 2.5-3 hours via NH6. The road is well-maintained with beautiful views of Umiam Lake.' },
    ],
    ['car-rental-shillong', 'self-drive-car-shillong'],
    ['car rental northeast india', 'car hire northeast india', 'road trip northeast india car']
  ),

  rental('tempo-traveller-shillong', 'Tempo Traveller Rental Shillong — 12-26 Seater', 'Book tempo traveller in Shillong for your group. 12, 17, 20 & 26 seater available. Meghalaya sightseeing, airport transfers. From ₹6,000/day.', 'Tempo Traveller Rental in Shillong', 'Traveling with a large group to Meghalaya? Rent a tempo traveller in Shillong for comfortable group travel to Cherrapunji, Dawki, Mawlynnong, and other destinations.',
    [
      { heading: 'Tempo Traveller Options', content: 'Group vehicle fleet:', listItems: ['12-Seater Tempo — ₹6,000/day', '17-Seater Tempo — ₹7,500/day', '20-Seater Mini Bus — ₹9,000/day', '26-Seater Bus — ₹12,000/day', 'AC & Non-AC options available'] },
    ],
    [
      { question: 'Can a tempo traveller go to Cherrapunji?', answer: 'Yes, tempo travellers regularly ply on the Shillong-Cherrapunji route. The road is suitable for larger vehicles.' },
    ],
    ['car-rental-shillong', 'group-stay-shillong'],
    ['tempo traveller shillong', 'tempo traveller rental meghalaya', 'bus rental shillong', 'group vehicle shillong']
  ),
];

// ============================================================================
// CATEGORY 5: TOUR PACKAGES (30+ pages)
// ============================================================================

const tourPages: SEOPageData[] = [
  tour('meghalaya-tour-package-3-days', '3 Day Meghalaya Tour Package with Stay and Cab | XTSY', 'Private 3-day Meghalaya tour from Guwahati: Shillong, Elephant Falls and Laitlum Canyons, with stay, car and driver. Prices for 1 to 6 guests.', '3-Day Meghalaya Tour Package', 'Short on time? Our 3-day Meghalaya package covers Shillong\'s best attractions with two nights at XTSY and a private car with driver.',
    [
      { heading: 'Day-by-Day Itinerary', content: 'A compact but complete Meghalaya experience:', listItems: ['Day 1: Arrive Shillong → Umiam Lake → XTSY check-in → Police Bazaar evening', 'Day 2: Shillong Peak → Elephant Falls → Laitlum Canyons → Bonfire', 'Day 3: Ward\'s Lake → Don Bosco Museum → Departure'] },
      { heading: 'What\'s Included', content: 'Everything you need:', listItems: ['Private 5-seater car with driver', 'Pickup and drop in Guwahati', 'Your stays: dorm beds in Shillong, or private rooms at the higher price', 'Not included: meals, entry tickets, boating and trek guide fees'] },
      { heading: 'Pricing', content: `${priceLine('3d')}. ${PACKAGE_TERMS}`, listItems: partySizes('3d') },
    ],
    [
      { question: 'Is 3 days enough for Meghalaya?', answer: 'Three days covers Shillong\'s highlights well. For Cherrapunji and Dawki, we recommend our 5-day or 7-day packages.' },
      { question: 'Can I customize this package?', answer: 'Yes! We offer fully customizable packages. Contact us on WhatsApp to build your perfect itinerary.' },
    ],
    ['meghalaya-tour-package-5-days', 'meghalaya-tour-package-7-days', 'shillong-tour-package-2-days'],
    ['3 day meghalaya tour package', 'meghalaya 3 day trip', 'short trip meghalaya', 'weekend meghalaya package']
  ),

  tour('meghalaya-tour-package-5-days', '5 Day Meghalaya Tour Package with Stay and Cab | XTSY', 'Private 5-day Meghalaya tour from Guwahati: Shillong, Cherrapunji, Dawki and Mawlynnong, with stays, car and driver. Prices for 1 to 6 guests.', '5-Day Meghalaya Tour Package — Complete Experience', 'Our most popular package! 5 days covering Shillong, Cherrapunji waterfalls, Dawki river, and Mawlynnong village. It includes four nights at XTSY and a private car with driver.',
    [
      { heading: 'Complete Itinerary', content: 'The perfect Meghalaya exploration:', listItems: ['Day 1: Guwahati → Shillong, Umiam Lake, Police Bazaar', 'Day 2: Shillong Peak, Elephant Falls, Laitlum Canyons', 'Day 3: Cherrapunji — Nohkalikai Falls, Mawsmai Cave, Seven Sisters', 'Day 4: Dawki boating, Mawlynnong village, Living Root Bridge', 'Day 5: Local market shopping, departure'] },
      { heading: 'Package Includes', content: 'What the price covers:', listItems: ['Private 5-seater car with driver', 'Pickup and drop in Guwahati', 'Your stays: dorm beds in Shillong, or private rooms at the higher price', 'Not included: meals, entry tickets, boating and trek guide fees'] },
      { heading: 'Pricing', content: `${priceLine('5d')}. ${PACKAGE_TERMS}`, listItems: partySizes('5d') },
    ],
    [
      { question: 'Is this package suitable for families?', answer: 'Yes! We have family-friendly vehicles, kid-safe accommodations, and adjustable activity levels.' },
      { question: 'What if it rains during the trip?', answer: 'We provide rain gear and adjust the itinerary for indoor activities or covered attractions. Meghalaya is beautiful even in the rain!' },
    ],
    ['meghalaya-tour-package-3-days', 'meghalaya-tour-package-7-days', 'meghalaya-honeymoon-package'],
    ['5 day meghalaya tour', 'meghalaya 5 day package', 'meghalaya tour 5 days', 'complete meghalaya tour']
  ),

  tour('meghalaya-tour-package-7-days', '7 Day Meghalaya Tour Package with Stays and Cab | XTSY', 'Private 7-day Meghalaya tour from Guwahati: root bridge trek, Cherrapunji, Krang Suri and a riverside tent night, with car and driver. Prices for 1 to 6 guests.', '7-Day Complete Meghalaya Tour Package', 'The ultimate Meghalaya experience! 7 days covering every major destination including the Nongriat trek to Double Decker Root Bridge, Dawki camping, Shnongpdeng adventures, and all Cherrapunji waterfalls.',
    [
      { heading: 'Full 7-Day Itinerary', content: 'The complete Meghalaya circuit:', listItems: ['Day 1: Guwahati to Shillong, Umiam Lake', 'Day 2: Shillong and Mawphlang Sacred Forest', 'Day 3: Cherrapunji: Nohkalikai Falls, Mawsmai Cave; night in Cherrapunji', 'Day 4: Double-decker root bridge trek; night in Cherrapunji', 'Day 5: Krang Suri Falls and Dawki; night in a riverside tent at Shnonpedeng', 'Day 6: Mawlynnong, then back to Shillong', 'Day 7: Shillong to Guwahati'] },
      { heading: 'Adventure Highlights', content: 'This package includes thrilling experiences:', listItems: ['Nongriat trek (3,500 steps each way) to the double-decker root bridge, with a registered guide', 'Boating on the Umngot River at Dawki (paid at the river)', 'Krang Suri Falls', 'A night in a riverside tent'] },
      { heading: 'Pricing Details', content: `${priceLine('7d')}. It includes a private car with driver, pickup and drop in Guwahati, your stays and the tent night. ${PACKAGE_TERMS}`, listItems: partySizes('7d') },
    ],
    [
      { question: 'Is the Nongriat trek difficult?', answer: 'The trek involves 3,500 steps down and up. It requires moderate fitness. A registered guide is compulsory and costs around ₹800 one way for the whole group. Not recommended for elderly or those with knee issues.' },
      { question: 'Is camping at Shnongpdeng safe?', answer: 'Yes! We use professional camping gear, and our guides are experienced. The campsite is well-maintained with basic sanitation facilities.' },
    ],
    ['meghalaya-tour-package-5-days', 'nongjrong-tour-package', 'meghalaya-adventure-package'],
    ['7 day meghalaya tour', 'meghalaya week trip', 'complete meghalaya package', 'meghalaya 7 day itinerary']
  ),

  tour('shillong-tour-package-2-days', 'Shillong Tour Package 2 Days with Stay and Cab | XTSY', 'Private 2-day Shillong tour: Shillong Peak, Elephant Falls, Police Bazaar and Ward\'s Lake, with a night at XTSY, car and driver. Prices for 1 to 6 guests.', '2-Day Shillong Tour Package — Weekend Getaway', 'Perfect for a quick weekend escape! Our 2-day Shillong package covers the city\'s best attractions with a night at XTSY and a private car with driver.',
    [
      { heading: 'Weekend Itinerary', content: 'Pack the best of Shillong in 2 days:', listItems: ['Day 1: Arrive → Shillong Peak → Elephant Falls → Police Bazaar', 'Day 2: Ward\'s Lake → Cathedral → Don Bosco Museum → Departure'] },
      { heading: 'Package Price', content: `${priceLine('2d')}. It includes one night at XTSY and a private car with driver. ${PACKAGE_TERMS}`, listItems: partySizes('2d') },
    ],
    [
      { question: 'Can I extend to 3 days?', answer: `Yes. The 3-day tour adds Laitlum Canyons and Mawphlang Sacred Forest: ${priceLine('3d')}.` },
    ],
    ['meghalaya-tour-package-3-days', 'shillong-weekend-trip'],
    ['shillong tour package 2 days', '2 day shillong trip', 'shillong weekend getaway', 'quick shillong tour']
  ),

  tour('meghalaya-honeymoon-package', 'Meghalaya Honeymoon Package: Prices for Couples | XTSY', `Private 5-day Meghalaya honeymoon from Guwahati: ${rupees(couplePrice('5d').room)} per couple, or ${rupees(couplePrice('5d').suite)} with Experience by XTSY.`, 'Meghalaya Honeymoon Package for Couples', `A private honeymoon in Meghalaya with your own car and driver. Five days from Guwahati cost ${coupleLine('5d')}. Meals are extra and can be added on request.`,
    [
      { heading: 'Five-Day Plan', content: 'All four nights are in New Shillong, so you unpack once:', listItems: ['Day 1: Guwahati to Shillong, with a stop at Umiam Lake', 'Day 2: Shillong viewpoints and sunset at Laitlum', 'Day 3: Dawki and Mawlynnong day trip', 'Day 4: Cherrapunji waterfalls day trip', 'Day 5: Shillong to Guwahati'] },
      { heading: 'Honeymoon Prices per Couple', content: 'Prices are for two guests and cover the car, driver and stays:', listItems: [`5 days, all nights in Shillong: ${coupleLine('5d')}`, `6 days with Cherrapunji and a riverside tent: ${coupleLine('6d-honeymoon')}`, `7 days with the root bridge trek: ${coupleLine('7d')}`] },
      { heading: 'Add-Ons', content: 'Ask the desk for a quote:', listItems: ['Meal plans', 'Candlelight dinner', 'Decoration in Experience by XTSY (₹2,500 once per stay)', 'Photography', 'Boat ride on the Umngot'] },
    ],
    [
      { question: 'How much does a honeymoon in Meghalaya cost?', answer: `With XTSY, a private 5-day trip is ${coupleLine('5d')}. Meals, entry tickets and boating are extra.` },
      { question: 'Is Meghalaya good for honeymoon?', answer: 'Yes. It has quiet viewpoints, waterfalls, clear rivers in the dry months and cool weather. October to April is the easiest time to travel.' },
      { question: 'What is Experience by XTSY?', answer: `It is a 270-degree glass suite for two at XTSY Travellers Hostel in New Shillong. It costs ${rupees(RATES.suite)} a night, or ${rupees(RATES.suiteWithBreakfast)} with breakfast. Sky views depend on the weather.` },
    ],
    ['meghalaya-tour-package-5-days', 'luxury-glamping-shillong', 'couples-hostel-shillong'],
    ['meghalaya honeymoon package', 'honeymoon in meghalaya', 'romantic trip meghalaya', 'couples meghalaya trip']
  ),

  tour('nongjrong-tour-package', 'Nongjrong Tour Package from Shillong | XTSY', 'Book Nongjrong tour package from Shillong. Famous sunrise viewpoint, living root bridges, Khasi village trek. Full day by private cab.', 'Nongjrong Sunrise & Living Root Bridges Day Tour', 'Nongjrong is one of Meghalaya\'s hidden gems, famous for its breathtaking sunrise viewpoint and living root bridges. This full-day trip from Shillong by private cab takes you through authentic Khasi village life.',
    [
      { heading: 'Tour Highlights', content: 'What you\'ll experience:', listItems: ['Pre-dawn departure for sunrise viewpoint', 'Panoramic views of river valleys & clouds', 'Living root bridge trek', 'Traditional Khasi village visit', 'Local Khasi lunch, on request', 'Return to Shillong by evening'] },
      { heading: 'Pricing', content: `${rupees(RATES.cabPerDay)} for a private cab with driver for the day, up to 4 guests: ${rupees(DAY_TRIP_PER_PERSON)} each for 4. Setting off before 8 AM for the sunrise may cost extra. A local guide, lunch and entry tickets are extra; the desk quotes them for your date.` },
    ],
    [
      { question: 'How difficult is the Nongjrong trek?', answer: 'Moderate difficulty. The trek involves approximately 2,000 steps. Suitable for anyone with basic fitness.' },
    ],
    ['meghalaya-tour-package-5-days', 'meghalaya-adventure-package'],
    ['nongjrong tour package', 'nongjrong sunrise', 'nongjrong viewpoint', 'nongjrong trek']
  ),

  tour('cherrapunji-tour-package', 'Cherrapunji Tour Package From Shillong | XTSY', 'Full-day Cherrapunji trip from Shillong by private cab: Nohkalikai Falls, Mawsmai Cave, Seven Sisters Falls and Eco Park.', 'Cherrapunji Tour Package From Shillong', 'Experience Cherrapunji (Sohra), the wettest place on Earth, on our guided day trip from Shillong. Visit Nohkalikai Falls, Mawsmai Cave, Seven Sisters Falls, and the stunning Eco Park.',
    [
      { heading: 'Full Day Cherrapunji Tour', content: 'Complete Cherrapunji experience:', listItems: ['Nohkalikai Falls — India\'s tallest plunge waterfall', 'Mawsmai Cave — illuminated limestone cave', 'Seven Sisters Falls (seasonal)', 'Eco Park — panoramic views', 'Thangkharang Park — cliff edge viewpoint', 'Optional: Double Decker Root Bridge trek'] },
      { heading: 'Package Details', content: `${rupees(RATES.cabPerDay)} for a private cab with driver for the day, up to 4 guests: ${rupees(DAY_TRIP_PER_PERSON)} each for 4. Guide, entry tickets and meals are extra. Depart 8 AM, return by 6 PM.` },
    ],
    [
      { question: 'How far is Cherrapunji from Shillong?', answer: 'Cherrapunji (Sohra) is 54 km from Shillong, approximately 2 hours by car through beautiful mountainous terrain.' },
    ],
    ['meghalaya-tour-package-5-days', 'nongjrong-tour-package', 'dawki-tour-package'],
    ['cherrapunji tour package', 'cherrapunjee tour', 'sohra tour package', 'cherrapunji from shillong']
  ),

  tour('dawki-tour-package', 'Dawki Tour Package From Shillong — ₹3,000/Day', 'Dawki day trip from Shillong at ₹3,000. Crystal-clear Umngot River boating, India-Bangladesh border, Shnongpdeng. Full-day guided tour.', 'Dawki Tour Package From Shillong', 'Visit Dawki, home to the crystal-clear Umngot River, on our guided day trip from Shillong. Includes boating, India-Bangladesh border visit, and optional Shnongpdeng activities.',
    [
      { heading: 'Dawki Day Trip', content: 'Full-day Dawki experience:', listItems: ['Crystal-clear Umngot River boating', 'India-Bangladesh border viewpoint', 'Shnongpdeng — cliff jumping, zip-line (optional)', 'Visit to Mawlynnong (Asia\'s cleanest village)', 'Living Root Bridge walk', 'Photo stops along the scenic route'] },
      { heading: 'Package Details', content: '₹3,000/person including transport, guide, boating. Additional activities at Shnongpdeng charged separately.' },
    ],
    [
      { question: 'When is the best time to visit Dawki?', answer: 'October to March offers the clearest water in Umngot River. The river turns slightly green-blue during monsoon but is still stunning.' },
    ],
    ['cherrapunji-tour-package', 'meghalaya-tour-package-5-days'],
    ['dawki tour package', 'dawki trip from shillong', 'umngot river tour', 'dawki boating package']
  ),

  tour('meghalaya-adventure-package', 'Meghalaya Adventure Package — Trek, Camp, Explore', 'Adventure tour package in Meghalaya. Trekking, camping, cliff jumping, caving. 5 days of adrenaline. From ₹16,999/person.', 'Meghalaya Adventure Package — For Thrill Seekers', 'Meghalaya is India\'s adventure capital. Our adventure package combines trekking to root bridges, camping at Shnongpdeng, cliff jumping, caving, and more for the ultimate adrenaline experience.',
    [
      { heading: 'Adventure Itinerary', content: '5 days of pure adventure:', listItems: ['Day 1: Arrive → Laitlum Canyon trek', 'Day 2: Nongriat trek → Double Decker Root Bridge', 'Day 3: Mawsmai Cave → Arwah Cave exploration', 'Day 4: Shnongpdeng — cliff jumping, zip-line, kayaking', 'Day 5: Mawryngkhang bamboo trail → Departure'] },
      { heading: 'Activities Included', content: 'All adventure activities included:', listItems: ['Living root bridge trek (Nongriat)', 'Cave exploration (Mawsmai & Arwah)', 'Cliff jumping at Shnongpdeng', 'Zip-lining over Umngot River', 'Bamboo trail walking', 'River kayaking', 'Night camping under stars'] },
    ],
    [
      { question: 'Is the adventure package suitable for beginners?', answer: 'Yes! Our guides adjust difficulty levels. Some activities (cliff jumping heights) are optional. Basic fitness is sufficient for most activities.' },
    ],
    ['meghalaya-tour-package-7-days', 'trekking-in-meghalaya', 'camping-in-meghalaya'],
    ['meghalaya adventure package', 'adventure tour meghalaya', 'meghalaya adventure trip', 'extreme sports meghalaya']
  ),

  tour('meghalaya-photography-tour', 'Meghalaya Photography Tour — Capture the Beauty', 'Photography tour in Meghalaya. Golden hour shoots, waterfall photography, village portraits. 5-day guided photo tour from ₹19,999.', 'Meghalaya Photography Tour — Capture Every Moment', 'Meghalaya is a photographer\'s paradise. Our photography tour is designed for enthusiasts and professionals, covering the most photogenic spots at golden hour with local guides.',
    [
      { heading: 'Photography Hotspots', content: 'Best locations for photography:', listItems: ['Laitlum Canyons — sunrise & cloud formations', 'Dawki River — glass-clear water reflections', 'Nohkalikai Falls — dramatic waterfall shots', 'Living Root Bridges — architectural marvels', 'Mawlynnong — village life & colors', 'Shillong streets — cultural photography'] },
      { heading: 'What\'s Special', content: 'Photography-focused itinerary:', listItems: ['Timed for golden hour at each location', 'Early morning & late evening shoots', 'Local models/subjects arranged', 'Drone-friendly locations identified', 'Post-processing workshop included'] },
    ],
    [
      { question: 'Can I bring a drone?', answer: 'Drones are allowed in most areas of Meghalaya. We identify drone-safe zones in advance. Some restricted areas (near borders) may require permits.' },
    ],
    ['meghalaya-tour-package-5-days', 'meghalaya-photo-gallery'],
    ['meghalaya photography tour', 'photo tour meghalaya', 'photography trip shillong', 'meghalaya for photographers']
  ),
];

// ============================================================================
// CATEGORY 6: TRAVEL GUIDES (40+ pages)
// ============================================================================

const guidePages: SEOPageData[] = [
  guide('places-to-visit-meghalaya', 'Places to Visit in Meghalaya 2026 — 50+ Destinations', 'Complete guide to 50+ places to visit in Meghalaya. Waterfalls, caves, villages, viewpoints. Maps, timings, entry fees & travel tips.', 'Places to Visit in Meghalaya — Complete Guide', 'Meghalaya, the "Abode of Clouds," offers some of India\'s most stunning natural attractions. From the highest waterfalls to the clearest rivers, ancient caves to living root bridges — here\'s your complete guide to 50+ must-visit places.',
    [
      { heading: 'Top 10 Must-Visit Places', content: 'Don\'t miss these iconic attractions:', listItems: ['1. Dawki & Umngot River — Crystal-clear water boating', '2. Nohkalikai Falls — India\'s tallest plunge waterfall', '3. Living Root Bridges — UNESCO-worthy natural wonders', '4. Laitlum Canyons — Dramatic cliff viewpoints', '5. Mawlynnong — Asia\'s cleanest village', '6. Mawsmai Cave — Illuminated limestone cave', '7. Elephant Falls — Three-tiered waterfall', '8. Shillong Peak — Highest point of Shillong', '9. Krang Suri Falls — Blue lagoon swimming', '10. Shnongpdeng — Adventure sports paradise'] },
      { heading: 'Region-Wise Breakdown', content: 'Meghalaya\'s attractions are spread across three regions:', listItems: ['East Khasi Hills: Shillong, Cherrapunji, Mawlynnong, Dawki', 'West Khasi Hills: Nongkhnum Island, Mawthadraishan', 'Jaintia Hills: Krang Suri Falls, Thadlaskein Lake', 'Garo Hills: Tura Peak, Siju Cave, Balpakram'] },
      { heading: 'Best Time to Visit', content: 'October to April is the best season. Monsoon (June-September) brings heavy rain but creates stunning waterfalls. Avoid December-January if you dislike cold weather.' },
    ],
    [
      { question: 'How many days do I need for Meghalaya?', answer: 'Minimum 5 days to cover the highlights. 7-10 days for a comprehensive experience including treks and off-beat destinations.' },
      { question: 'Is Meghalaya safe for tourists?', answer: 'Yes! Meghalaya is one of the safest states in India for tourists. The Khasi people are known for their warm hospitality.' },
    ],
    ['things-to-do-meghalaya', 'meghalaya-backpacking-guide', 'meghalaya-itinerary-planning'],
    ['places to visit in meghalaya', 'best places meghalaya', 'meghalaya tourist places', 'meghalaya sightseeing']
  ),

  guide('meghalaya-backpacking-guide', 'Meghalaya Backpacking Guide 2026 — Budget Tips & Routes', 'Complete backpacking guide to Meghalaya. Budget tips, routes, hostels, local transport. Explore Meghalaya on ₹1,500/day. Backpacker tested.', 'Meghalaya Backpacking Guide — Budget Travel', 'Meghalaya is emerging as one of India\'s top backpacking destinations. This guide covers everything you need to know about budget travel in Meghalaya — from ₹450 hostel beds to shared transport hacks and free attractions.',
    [
      { heading: 'Daily Budget Breakdown', content: 'Meghalaya on a budget:', listItems: ['Hostel dorm bed: ₹450–600/night', 'Food (local restaurants): ₹300-500/day', 'Local transport (shared): ₹200-400/day', 'Entry fees: ₹50-200/attraction', 'Total: ₹1,200-1,800/day'] },
      { heading: 'Budget Travel Tips', content: 'Save money while exploring:', listItems: ['Stay at XTSY — best budget-friendly quality hostel in Shillong', 'Use shared Sumo/taxi instead of private cars', 'Split a cab with other guests', 'Visit free attractions: Laitlum, Sacred Forest, viewpoints', 'Travel in shoulder season (March-May) for lower prices'] },
      { heading: 'Best Backpacking Routes', content: 'Tested routes for backpackers:', listItems: ['Route 1: Guwahati → Shillong → Cherrapunji → Dawki (5 days)', 'Route 2: Shillong → Jowai → Krang Suri → Dawki (4 days)', 'Route 3: Shillong → Nongriat Trek → Shillong (3 days)', 'Route 4: Full Circuit including Tura & Garo Hills (10 days)'] },
    ],
    [
      { question: 'Can I backpack Meghalaya solo?', answer: 'Absolutely! Meghalaya is very safe for solo backpackers. XTSY Hostel in Shillong is the perfect base to meet fellow travelers.' },
      { question: 'Is public transport available in Meghalaya?', answer: 'Shared Sumos (jeeps) connect major towns. From Shillong, shared transport goes to Cherrapunji, Dawki, and Jowai. For remote areas, hiring a car is recommended.' },
    ],
    ['budget-trip-meghalaya', 'backpacking-northeast-india', 'places-to-visit-meghalaya'],
    ['meghalaya backpacking guide', 'backpacking meghalaya', 'budget travel meghalaya', 'meghalaya budget trip']
  ),

  guide('meghalaya-trip-cost', 'Meghalaya Trip Cost 2026 — Complete Budget Breakdown', 'How much does a Meghalaya trip cost? Complete budget breakdown for 3, 5, 7-day trips. Transport, stay, food, activities. Budget to luxury.', 'Meghalaya Trip Cost — Budget Breakdown 2026', 'Planning your Meghalaya trip budget? Here\'s a detailed cost breakdown covering accommodation, transport, food, and activities for different trip durations and travel styles.',
    [
      { heading: 'Trip Cost by Duration', content: 'Average per-person costs:', listItems: ['3-Day Trip: ₹5,000-12,000 (budget to comfort)', '5-Day Trip: ₹8,000-20,000 (budget to comfort)', '7-Day Trip: ₹12,000-30,000 (budget to comfort)', '10-Day Trip: ₹18,000-45,000 (budget to luxury)'] },
      { heading: 'Accommodation Costs', content: 'Stay options and pricing:', listItems: ['Hostel dorm (XTSY): ₹450–600/night', 'Hostel private room: from ₹2,600/night', 'Budget hotel: ₹1,000-2,500/night', 'Mid-range hotel: ₹2,500-5,000/night', 'Luxury/Glamping: ₹5,000-15,000/night'] },
      { heading: 'Transport Costs', content: 'Getting around Meghalaya:', listItems: ['Guwahati to Shillong (shared): ₹500/person', 'Guwahati to Shillong (private): ₹3,500', 'Shillong to Cherrapunji (shared): ₹300', 'Full-day car rental: ₹2,500-5,000', 'Bike rental: ₹500-1,200/day'] },
    ],
    [
      { question: 'Is Meghalaya expensive?', answer: 'Meghalaya is quite affordable compared to Himachal, Goa, or Kerala. Budget travelers can manage on ₹1,500-2,000/day while comfort travelers spend ₹3,000-5,000/day.' },
    ],
    ['meghalaya-backpacking-guide', 'budget-trip-meghalaya'],
    ['meghalaya trip cost', 'meghalaya tour budget', 'how much meghalaya trip costs', 'meghalaya travel expenses']
  ),

  guide('meghalaya-road-trip-guide', 'Meghalaya Road Trip Guide — Routes, Tips & Stops', 'Complete Meghalaya road trip guide. Best routes, road conditions, fuel stops, scenic viewpoints. Self-drive tips for Meghalaya highways.', 'Meghalaya Road Trip Guide — Drive Through the Clouds', 'A road trip through Meghalaya is one of India\'s most scenic driving experiences. Winding mountain roads, lush green valleys, dramatic waterfalls, and friendly villages make every kilometer memorable.',
    [
      { heading: 'Best Road Trip Routes', content: 'Top driving routes in Meghalaya:', listItems: ['Guwahati → Shillong (NH6) — 100 km, 2.5 hrs, scenic Umiam Lake', 'Shillong → Cherrapunji — 54 km, 2 hrs, waterfall route', 'Shillong → Dawki — about 80 km, 2.5 hrs, valley views', 'Shillong → Jowai → Krang Suri — about 90 km, 2.5–3 hrs', 'Shillong → Mawphlang — 25 km, 1 hr, forest drive'] },
      { heading: 'Road Conditions', content: 'What to expect on Meghalaya roads: Generally well-maintained on national highways. Some stretches to remote destinations have narrow, winding roads. Monsoon can cause temporary landslides. 4WD recommended for off-beat locations.' },
      { heading: 'Essential Road Trip Tips', content: 'Before you drive:', listItems: ['Carry extra fuel — petrol pumps are sparse on some routes', 'Start early — fog/cloud cover increases by afternoon', 'Drive slow on bends — local trucks share the road', 'Download offline maps — network can be patchy', 'Keep rain gear accessible — weather changes fast'] },
    ],
    [
      { question: 'Can I do a road trip in Meghalaya with a sedan?', answer: 'Major routes (Shillong-Cherrapunji, Shillong-Dawki) are sedan-friendly. For Nongriat, Shnongpdeng, and remote villages, an SUV is recommended.' },
    ],
    ['car-rental-shillong', 'self-drive-car-shillong', 'bike-rental-shillong'],
    ['meghalaya road trip', 'self drive meghalaya', 'road trip to meghalaya', 'driving in meghalaya']
  ),

  guide('backpacking-northeast-india', 'Backpacking Northeast India 2026 — Complete Guide', 'Ultimate backpacking guide to Northeast India. Meghalaya, Assam, Nagaland, Arunachal, Sikkim. Routes, budgets, hostels & tips.', 'Backpacking Northeast India — The Ultimate Guide', 'Northeast India is the final frontier for backpackers in India. This comprehensive guide covers all seven sister states plus Sikkim — routes, budgets, permits, hostels, and insider tips.',
    [
      { heading: 'State-by-State Guide', content: 'Northeast India overview:', listItems: ['Meghalaya — Caves, waterfalls, root bridges (5-7 days)', 'Assam — Kaziranga, Majuli, river cruises (3-5 days)', 'Nagaland — Hornbill Festival, tribal culture (4-6 days)', 'Arunachal Pradesh — Tawang, monasteries (5-7 days, permit needed)', 'Sikkim — Pelling, Gangtok, Gurudongmar (5-7 days, permit needed)', 'Manipur — Loktak Lake, INA Museum (3-4 days)', 'Tripura — Ujjayanta Palace, Unakoti (2-3 days)'] },
      { heading: 'Permit Requirements', content: 'Some states require permits:', listItems: ['Arunachal Pradesh — Inner Line Permit (apply online)', 'Nagaland — Inner Line Permit (apply online)', 'Sikkim — Restricted Area Permit for North Sikkim', 'Meghalaya — No permit required for Indians', 'Assam — No permit required'] },
      { heading: 'Budget Overview', content: 'Northeast India is remarkably affordable. Budget travelers can explore on ₹1,500-2,500/day covering hostel stay, local food, and shared transport.' },
    ],
    [
      { question: 'Is Northeast India safe for solo travelers?', answer: 'Yes! Northeast India is among the safest regions in India for solo travelers, including women. People are incredibly friendly and helpful.' },
      { question: 'What is the best time for Northeast India?', answer: 'October to April is ideal for most states. Nagaland\'s Hornbill Festival is in December. Avoid June-August for heavy monsoon.' },
    ],
    ['meghalaya-backpacking-guide', 'meghalaya-trip-cost'],
    ['backpacking northeast india', 'northeast india travel guide', 'seven sisters travel', 'northeast india trip']
  ),

  guide('how-to-reach-shillong', 'How to Reach Shillong — Flights, Trains, Buses & Taxis', 'Complete guide on how to reach Shillong from anywhere in India. Flight routes, train options, bus services, taxi booking & travel tips.', 'How to Reach Shillong — Complete Transport Guide', 'Planning to visit Shillong? Here\'s everything you need to know about reaching Meghalaya\'s capital, whether you\'re coming from Delhi, Kolkata, Mumbai, or nearby Guwahati.',
    [
      { heading: 'By Air', content: 'Flight options to reach Shillong:', listItems: ['Nearest major airport: LGBI Airport, Guwahati (about 128 km)', 'Shillong Airport (Umroi) — limited flights from Kolkata', 'Helicopter service: Guwahati to Shillong (30 min)', 'Airlines: IndiGo, SpiceJet, Air India from major cities'] },
      { heading: 'By Road from Guwahati', content: 'Most common route:', listItems: ['Distance: 100 km via NH6', 'Shared Sumo/Taxi: ₹500/person (3 hours)', 'Private Taxi: ₹3,000-3,500 (2.5 hours)', 'XTSY Airport Pickup: ₹3,500 (door-to-door)', 'Meghalaya Transport buses: ₹250 (4 hours)'] },
      { heading: 'By Train', content: 'Nearest railway station is Guwahati. Trains from Delhi (Rajdhani Express), Kolkata, and other major cities arrive at Guwahati. From there, take a taxi to Shillong.' },
    ],
    [
      { question: 'Is there a direct flight to Shillong?', answer: 'Shillong\'s Umroi Airport has limited flights. Most travelers fly to Guwahati and drive 2.5 hours to Shillong.' },
      { question: 'What is the best budget-friendly way to reach Shillong?', answer: 'Fly to Guwahati, then take a shared Sumo/taxi for ₹500. Total journey time from Guwahati airport to Shillong is about 3 hours.' },
    ],
    ['places-to-stay-shillong', 'backpacker-hostel-shillong'],
    ['how to reach shillong', 'shillong travel', 'guwahati to shillong', 'flights to shillong']
  ),

  guide('shillong-travel-guide', 'Shillong Travel Guide 2026 — Scotland of the East', 'Complete Shillong travel guide. Top attractions, food, nightlife, shopping, weather, transport. Everything you need for your Shillong trip.', 'Shillong Travel Guide 2026 — Scotland of the East', 'Known as the "Scotland of the East," Shillong is a charming hill station that serves as the gateway to Meghalaya. This comprehensive guide covers everything from attractions and food to nightlife and shopping.',
    [
      { heading: 'Top Attractions in Shillong', content: 'Must-visit places in and around Shillong:', listItems: ['Shillong Peak — Panoramic views of the city', 'Elephant Falls — Iconic three-tiered waterfall', 'Laitlum Canyons — Dramatic cliff viewpoints', 'Ward\'s Lake — Beautiful botanical garden', 'Don Bosco Museum — Northeast India culture', 'Police Bazaar — Shopping & street food', 'Umiam Lake — Kayaking & boating'] },
      { heading: 'Food & Dining', content: 'Shillong\'s food scene:', listItems: ['TAB Bistro (XTSY) — Forest dining with multi-cuisine menu', 'Police Bazaar street food — Momos, noodles, kebabs', 'Café Shillong — Live music & coffee', 'City Hut Dhaba — Local Khasi food', 'ML 05 Café — Artisan coffee'] },
      { heading: 'Nightlife & Music', content: 'Shillong is the rock capital of India! Live music venues, cafés with performances, and a vibrant nightlife scene make evenings exciting.' },
      { heading: 'Weather & What to Pack', content: 'Shillong has pleasant weather year-round. Summer (Apr-Jun): 15-25°C. Monsoon (Jul-Sep): Heavy rain, 18-23°C. Winter (Nov-Feb): 4-15°C. Pack layers, rain gear, and comfortable walking shoes.' },
    ],
    [
      { question: 'How many days do I need in Shillong?', answer: '2-3 days for Shillong city. Add 2-3 more days for day trips to Cherrapunji, Dawki, and other destinations.' },
    ],
    ['places-to-visit-meghalaya', 'how-to-reach-shillong', 'backpacker-hostel-shillong'],
    ['shillong travel guide', 'shillong tourism', 'shillong tourist guide', 'visiting shillong']
  ),

  guide('cherrapunji-travel-guide', 'Cherrapunji (Sohra) Guide: Places to Visit & Shillong Distance', 'Places to visit in Cherrapunji (Sohra), Meghalaya: Nohkalikai and Seven Sisters falls, Mawsmai Cave, root bridges. Distance from Shillong, how to reach, best time.', 'Cherrapunji (Sohra) Travel Guide: Places to Visit from Shillong', 'Cherrapunji, officially Sohra, is in the East Khasi Hills of Meghalaya, about 54 km (roughly 2 hours by road) south of Shillong. The main places to visit are Nohkalikai Falls, Seven Sisters Falls, Mawsmai Cave, Eco Park and the living root bridges near Nongriat. It is one of the rainiest places in India — nearby Mawsynram now holds the record — so its waterfalls are fullest from June to October.',
    [
      { heading: 'Top Attractions', content: 'Must-visit in Cherrapunji:', listItems: ['Nohkalikai Falls — India\'s tallest plunge waterfall (340m)', 'Seven Sisters Falls — Seven streams cascading down', 'Mawsmai Cave — Illuminated limestone cave walk', 'Double Decker Root Bridge — Living root bridge marvel', 'Eco Park — Stunning canyon viewpoints', 'Thangkharang Park — Cliff-edge views of Bangladesh'] },
      { heading: 'How to Reach', content: 'Getting to Cherrapunji:', listItems: ['From Shillong: 54 km, 2 hours by car', 'Shared Sumo from Shillong: ₹300/person', 'Private car rental: ₹3,500 (day trip)', 'XTSY organized day trips: ₹2,500/person all-inclusive'] },
    ],
    [
      { question: 'Is Cherrapunji still the wettest place?', answer: 'Mawsynram, a village near Cherrapunji, now holds the record. But Cherrapunji remains incredibly wet during monsoon and is the more accessible destination.' },
    ],
    ['shillong-travel-guide', 'dawki-river-travel-guide', 'cherrapunji-tour-package'],
    ['cherrapunji', 'sohra', 'cherrapunji meghalaya', 'places to visit in cherrapunji', 'tourist places in cherrapunji', 'shillong to cherrapunji distance', 'where is cherrapunji', 'cherrapunji travel guide', 'sohra travel guide']
  ),

  guide('dawki-river-travel-guide', 'Dawki River Travel Guide — Crystal Clear Umngot River', 'Complete guide to Dawki and Umngot River. Boating, swimming, camping at Shnongpdeng. How to reach, best time, costs & tips.', 'Dawki & Umngot River Travel Guide', 'Dawki\'s Umngot River is famous for its crystal-clear water where boats appear to float in mid-air. This guide covers everything about visiting Dawki, from boating to camping at Shnongpdeng.',
    [
      { heading: 'Dawki Highlights', content: 'What to do at Dawki:', listItems: ['Umngot River boating (₹800-1,200/boat, 30 min)', 'Shnongpdeng camping & water sports', 'Cliff jumping & zip-lining', 'India-Bangladesh border viewpoint', 'Riverside photography', 'Combined visit with Mawlynnong village'] },
      { heading: 'Best Time to Visit', content: 'October to March: Crystal-clear water, perfect for boating. April to June: Warm weather, less crowded. July to September: Monsoon, water level high, limited boating.' },
    ],
    [
      { question: 'Can you swim in Dawki river?', answer: 'Yes! Swimming is allowed at Shnongpdeng (near Dawki). The river has gentle currents in the dry season. Always wear a life jacket.' },
    ],
    ['cherrapunji-travel-guide', 'shnongpdeng-camping-guide', 'dawki-tour-package'],
    ['dawki river guide', 'umngot river travel', 'dawki boating', 'crystal clear river india']
  ),

  { ...guide('budget-trip-meghalaya', 'Meghalaya Budget Trip: 5 Days from ₹7,200 a Person', 'What 5 days in Meghalaya cost: a private car and dorm beds come to ₹7,200 each for 4 guests. Meals, entry tickets and boating are extra. Full breakdown.', 'Meghalaya Budget Trip: Plan Your 5-Day Costs', 'Build your Meghalaya budget trip from accommodation, transport, meals and activities rather than a guaranteed all-in total. This proposed five-day, four-night route starts and ends in Guwahati and uses Shillong as a base. The accommodation figures below come from the site’s published catalogue; the private-tour figures follow the already deployed owner-set calculation. Neither is a promise of availability. Shared transport, food and attraction charges need current quotes for your dates, so this guide does not promise that every traveller can complete the route for under ₹10,000.',
    [
      { heading: 'Four-night accommodation: what you are paying for', content: 'Dorm prices are per person per night, not for a whole room. Multiply your chosen bed rate by four nights and by the number of travellers. These are accommodation-only calculations, not complete trip budgets. Breakfast and payment gateway charges are excluded; review the final total for your dates on ZimmerStack.', listItems: [
        `8-bed mixed dorm: ${inr('8-bed-mixed-dorm')} a bed a night × 4 = ${rupees(publicRate('8-bed-mixed-dorm') * 4)} per person.`,
        `6-bed standard dorm (without lockers): ${inr('6-bed-standard-dorm')} × 4 = ${rupees(publicRate('6-bed-standard-dorm') * 4)} per person.`,
        `6-bed mixed dorm: ${inr('6-bed-mixed-dorm')} × 4 = ${rupees(publicRate('6-bed-mixed-dorm') * 4)} per person.`,
        `4-bed women-only dorm: ${inr('4-bed-female-only-dorm')} × 4 = ${rupees(publicRate('4-bed-female-only-dorm') * 4)} per person.`,
        `King Room: ${inr('king-double-room')} a room a night for up to two guests; four nights cost ${rupees(publicRate('king-double-room') * 4)} per room, or ${rupees(publicRate('king-double-room') * 4 / 2)} each when two share.`,
      ], links: [{ to: '/guides/shillong-dormitory', label: 'Compare the four Shillong dorm choices' }, { to: '/stays/best-hostel-in-shillong', label: 'Check the hostel location and room options' }] },
      { heading: 'Five-day private tour: compare like for like', content: `${priceLine('5d')}. The calculation is for ${MIN_GUESTS} guests sharing one private car: five days at ${rupees(RATES.cabPerDay)} per car per day divided by four = ${rupees(5 * RATES.cabPerDay / MIN_GUESTS)} transport per person. Add four Shillong nights at ${rupees(RATES.shillongBed)} per dorm bed, or two private rooms at ${rupees(RATES.shillongRoom)} per room per night shared by four. The dorm package uses the 6-bed mixed dorm, not the lowest-priced 8-bed dorm.`, listItems: [
        'Includes a private 5-seater car with driver, pickup and drop in Guwahati, and four Shillong nights.',
        'Excludes meals, entry tickets, boating, trek guide fees, flights or trains to Guwahati, personal expenses and tips.',
        PACKAGE_TERMS,
        partyLine('5d'),
      ], links: [{ to: '/guides/meghalaya-tour-package-5-days', label: 'View the five-day Meghalaya private tour' }, { to: '/tours', label: 'Compare current trips and request a quote' }] },
      { heading: 'Variable costs and estimates: no guaranteed total', content: 'For independent travel, use this planning formula: four-night accommodation + arrival and departure transfers + local and day-trip transport + five days of meals + entry tickets and chosen activities + a contingency. Until those variable items have quotes, the result is an estimate, not a bookable package. This replaces the former ₹8,500 example and unsupported shared-Sumo fares; no published room or tour price has been changed.', listItems: [
        'Ask transport operators about the pickup point, destination, last return, luggage and any onward transfer to New Shillong Township. Do not assume shared taxis serve each sightseeing stop.',
        'Price meals from the menu or accommodation meal plan you actually choose; they are not included in a dorm bed or this five-day tour.',
        'Confirm entry, parking, boat and guide charges locally before travel. Do not assume viewpoints or attractions are free.',
        'Keep a separate contingency for weather, changed routes and an extra night; decide its amount from your own travel needs.',
      ], links: [{ to: '/travel-guide/guwahati-to-shillong-transport', label: 'Plan the Guwahati–Shillong arrival transfer' }, { to: '/tab-bistro', label: 'See TAB Bistro dining and menu information' }] },
      { heading: 'Proposed five-day route, not a confirmed booking', content: 'Use this as a starting plan and confirm stops, transport and opening conditions before paying. XTSY Travellers Hostel is in New Shillong Township, not Police Bazaar; include local transfers in your budget. Returning to the same base each night can mean more driving than staying near a distant stop.', listItems: [
        'Day 1: Guwahati to Shillong; allow time for arrival and the transfer to your accommodation.',
        'Day 2: Shillong sightseeing, choosing stops such as Elephant Falls or Laitlum around the available time and transport.',
        'Day 3: Sohra (Cherrapunji) sightseeing; agree the waterfall and cave stops and return journey in advance.',
        'Day 4: Dawki and Mawlynnong; confirm whether boating is operating and whether it is part of your quote.',
        'Day 5: Local time if your departure allows, then return to Guwahati with a travel buffer.',
      ] },
      { heading: 'Stay closer to Sohra or the river', content: 'These are alternatives to a Shillong night, not inclusions in the five-day fixed-base package. A changed route needs a revised transport and stay quote. Confirm the property, meal plan and availability before setting out.', listItems: [
        `${CHERRAPUNJI_HOMESTAY.name}: ${rupees(CHERRAPUNJI_HOMESTAY.plans[0].price)} per night for two, stay only. A ${CHERRAPUNJI_HOMESTAY.advancePercent}% non-refundable advance is required; availability is confirmed through the WhatsApp desk.`,
        `Shnonpedeng riverside camping: ${rupees(CAMP_PLANS.tent.price)} per tent per night for two. Solo tent: ${rupees(CAMP_PLANS.bed.price)} per person per night. Meals and river activities are separate; ask the desk to confirm your choices and conditions.`,
      ], links: [{ to: '/stays/cherrapunji-homestay', label: 'See House of XTSY, Sohra and its booking terms' }, { to: '/stays/campsite-dawki', label: 'See Shnonpedeng riverside tents and meal options' }] },
      { heading: 'Booking terms: check before you commit', content: `For hostel beds and rooms, use ZimmerStack to select dates, check availability and review the final total. Standard check-in is ${HOSTEL_POLICIES.checkIn}; check-out is ${HOSTEL_POLICIES.checkOut}. ${STAY_TIMES_TEXT.gate} ${STAY_TIMES_TEXT.arrival} Early check-in is not guaranteed. A WhatsApp conversation alone is not a confirmed booking.`, listItems: [BOOKING_POLICY_TEXT.payment, BOOKING_POLICY_TEXT.cancellation, BOOKING_POLICY_TEXT.dateChange, 'For tours, send dates, guest count and preferred stops to the desk and confirm the written itinerary, inclusions, payment and cancellation terms before booking. Do not assume hostel terms apply to a tour, the camp or House of XTSY, Sohra.'], links: [{ to: '/about/pricing-cancellation-policy', label: 'Read the published pricing and cancellation policy' }] },
    ],
    [],
    ['shillong-dormitory', 'meghalaya-tour-package-5-days', 'meghalaya-itinerary-planning'],
    ['meghalaya budget trip', 'budget trip meghalaya', 'meghalaya trip costs', '5 day meghalaya budget']
  ), quickAnswer: 'A five-day Meghalaya budget needs four nights of accommodation plus transfers, sightseeing transport, meals and activities. Compare the accommodation-only totals and the four-guest private-tour calculation below; independent-travel totals remain estimates until you have current quotes.', keyFacts: [{ k: 'Plan', v: '5 days / 4 nights; proposed route' }, { k: 'Start and finish', v: 'Guwahati' }, { k: 'Independent travel', v: 'Total needs current transport, meal and activity quotes' }, { k: 'Private tour', v: `${priceLine('5d')}; for 4 guests; exclusions below` }] },

  guide('meghalaya-itinerary-planning', 'Meghalaya Itinerary Planning — 3 to 10 Day Plans', 'Plan your perfect Meghalaya itinerary. Day-by-day plans for 3, 5, 7, 10-day trips. Routes, timings, and booking tips. Updated for 2026.', 'Meghalaya Itinerary Planning Guide — 3 to 10 Days', 'Not sure how to plan your Meghalaya trip? This guide provides ready-made itineraries for 3-day weekends to 10-day adventures, with flexible options for every travel style.',
    [
      { heading: '3-Day Itinerary (Weekend)', content: 'Quick Shillong experience:', listItems: ['Day 1: Arrive → Shillong Peak → Police Bazaar', 'Day 2: Elephant Falls → Laitlum → Mawphlang', 'Day 3: Ward\'s Lake → Shopping → Departure'] },
      { heading: '5-Day Itinerary (Most Popular)', content: 'Covers all highlights:', listItems: ['Day 1-2: Shillong sightseeing', 'Day 3: Cherrapunji day trip', 'Day 4: Dawki + Mawlynnong', 'Day 5: Leisure → Departure'] },
      { heading: '7-Day Itinerary (Complete)', content: 'The full Meghalaya experience:', listItems: ['Day 1-2: Shillong exploration', 'Day 3: Cherrapunji waterfalls', 'Day 4-5: Nongriat trek (Root Bridge)', 'Day 6: Dawki + Shnongpdeng', 'Day 7: Mawlynnong → Departure'] },
      { heading: '10-Day Itinerary (Explorer)', content: 'Off the beaten path:', listItems: ['Day 1-3: Shillong + surroundings', 'Day 4-5: Cherrapunji + Nongriat', 'Day 6-7: Dawki + Shnongpdeng camping', 'Day 8: Jowai + Krang Suri Falls', 'Day 9: Mawryngkhang Bamboo Trail', 'Day 10: Leisure → Departure'] },
    ],
    [
      { question: 'What is the ideal duration for Meghalaya?', answer: '5-7 days is ideal to cover the major highlights without rushing. If you have 3 days, focus on Shillong and either Cherrapunji or Dawki.' },
    ],
    ['meghalaya-tour-package-5-days', 'meghalaya-tour-package-7-days'],
    ['meghalaya itinerary', 'meghalaya trip plan', 'how to plan meghalaya trip', 'meghalaya days planning']
  ),

  guide('things-to-do-meghalaya', 'Things to Do in Meghalaya — 50 Best Experiences', 'Top 50 things to do in Meghalaya. Adventure sports, waterfall trekking, cave exploration, cultural experiences. Complete activity guide.', 'Things to Do in Meghalaya — Top 50 Experiences', 'Meghalaya offers an incredible range of activities from gentle nature walks to extreme cliff jumping. This guide covers the 50 best things to do in the Abode of Clouds.',
    [
      { heading: 'Adventure Activities', content: 'For thrill seekers:', listItems: ['Trek to Double Decker Root Bridge (Nongriat)', 'Cliff jumping at Shnongpdeng', 'Zip-lining over Umngot River', 'Cave exploration at Mawsmai & Arwah', 'Mawryngkhang Bamboo Trail (scariest trail!)', 'Kayaking at Umiam Lake', 'Waterfall rappelling', 'Camping under stars'] },
      { heading: 'Nature & Sightseeing', content: 'For nature lovers:', listItems: ['Boating on crystal-clear Dawki river', 'Sunrise at Laitlum Canyons', 'Visit Asia\'s cleanest village (Mawlynnong)', 'Explore Mawphlang Sacred Forest', 'Photography at Nohkalikai Falls', 'Swim at Krang Suri Falls blue lagoon'] },
      { heading: 'Culture & Food', content: 'Cultural experiences:', listItems: ['Try traditional Khasi cuisine (Jadoh, Tungrymbai)', 'Visit Don Bosco Museum', 'Attend Nongkrem Dance Festival (November)', 'Shop at Iewduh (Bara Bazaar)', 'Learn archery — Shillong Teer game', 'Live music at Shillong cafés'] },
    ],
    [
      { question: 'What are the must-do activities in Meghalaya?', answer: 'Top 5: 1) Root Bridge trek, 2) Dawki boating, 3) Laitlum sunrise, 4) Mawsmai Cave, 5) Shnongpdeng cliff jumping.' },
    ],
    ['places-to-visit-meghalaya', 'meghalaya-adventure-package'],
    ['things to do in meghalaya', 'meghalaya activities', 'what to do meghalaya', 'meghalaya experiences']
  ),

  guide('meghalaya-monsoon-travel-guide', 'Meghalaya in Monsoon — Rainy Season Travel Guide', 'Is monsoon good for Meghalaya? Complete guide to visiting Meghalaya during rainy season. Waterfall peaks, road safety, what to pack.', 'Meghalaya Monsoon Travel Guide — Rainy Season Magic', 'Monsoon transforms Meghalaya into a waterfall wonderland. While challenging, visiting during June-September offers the most spectacular waterfall views and lush green landscapes.',
    [
      { heading: 'Why Visit in Monsoon', content: 'Monsoon advantages:', listItems: ['Waterfalls at full force — Nohkalikai, Seven Sisters', 'Lush green everything — picture-perfect landscapes', 'Fewer tourists — peaceful experience', 'Lower prices — off-season discounts', 'Unique cloud experiences — literally inside clouds'] },
      { heading: 'Monsoon Precautions', content: 'Stay safe during rains:', listItems: ['Carry waterproof bags & rain gear', 'Avoid river activities when water level is high', 'Check road conditions before travel', 'Keep buffer days for weather delays', 'Wear anti-skid shoes for treks'] },
    ],
    [
      { question: 'Is it safe to visit Meghalaya during monsoon?', answer: 'Generally yes, but with precautions. Avoid river sports, check road conditions daily, and carry rain gear. Some remote treks may be closed.' },
    ],
    ['meghalaya-backpacking-guide', 'cherrapunji-travel-guide'],
    ['meghalaya monsoon', 'meghalaya rainy season', 'meghalaya in june', 'meghalaya in july']
  ),

  guide('shnongpdeng-camping-guide', 'Shnongpdeng Camping Guide — Adventure on Umngot River', 'Complete Shnongpdeng camping guide. Riverside camping, cliff jumping, zip-lining, kayaking. Packages, costs & what to carry.', 'Shnongpdeng Camping Guide — River Adventure', 'Shnongpdeng is Meghalaya\'s adventure paradise, located on the banks of the crystal-clear Umngot River. This guide covers camping, water sports, and everything you need for an unforgettable experience.',
    [
      { heading: 'Activities at Shnongpdeng', content: 'Adventure sports available:', listItems: ['Cliff jumping (various heights)', 'Zip-lining over Umngot River', 'Kayaking & snorkeling', 'River swimming', 'Scuba diving (seasonal)', 'Bonfire & stargazing camping'] },
      { heading: 'Camping Options', content: 'Where to stay:', listItems: ['Riverside tent camping — ₹1,500-2,500/night', 'Basic huts — ₹1,000-1,500/night', 'Or stay at XTSY Shillong & do a day trip', 'XTSY overnight camping package — ₹3,500 (all activities included)'] },
    ],
    [
      { question: 'Is Shnongpdeng safe for camping?', answer: 'Yes! Professional camping operators maintain the sites. Activities have safety gear and trained instructors. Avoid swimming in monsoon when water levels rise.' },
    ],
    ['dawki-river-travel-guide', 'meghalaya-adventure-package', 'camping-in-meghalaya'],
    ['shnongpdeng camping', 'shnongpdeng adventure', 'camping near dawki', 'shnongpdeng activities']
  ),
];

// ============================================================================
// CATEGORY 7: DESTINATIONS (20+ pages)
// ============================================================================

const destinationPages: SEOPageData[] = [
  destination('shillong-guide', 'Shillong — The Scotland of the East | Complete Guide', 'Complete Shillong guide. Attractions, food, nightlife, weather, transport. Where to stay, what to eat, how to explore. Updated 2026.', 'Shillong — Scotland of the East', 'Shillong, the charming capital of Meghalaya, is known as the Scotland of the East for its rolling hills, pleasant climate, and colonial architecture. A complete guide to exploring this vibrant hill station.',
    [
      { heading: 'Why Visit Shillong', content: 'Shillong offers a unique blend of nature, culture, and adventure:', listItems: ['Pleasant weather year-round (10-25°C)', 'Gateway to Cherrapunji, Dawki, and other attractions', 'Vibrant music & café culture', 'Delicious local Khasi cuisine', 'Affordable travel destination'] },
      { heading: 'When to Visit', content: 'October to April: Best weather. March-May: Cherry blossoms & pleasant. June-September: Monsoon, lush green. December-January: Cold but festive.' },
    ],
    [
      { question: 'Is Shillong worth visiting?', answer: 'Absolutely! Shillong combines natural beauty, cultural richness, and a vibrant social scene. It\'s also the perfect base for exploring all of Meghalaya.' },
    ],
    ['shillong-travel-guide', 'places-to-stay-shillong', 'how-to-reach-shillong'],
    ['shillong', 'shillong meghalaya', 'shillong city guide', 'visit shillong']
  ),

  destination('cherrapunji-guide', 'Cherrapunji (Sohra) — Wettest Place on Earth | Guide', 'Complete Cherrapunji guide. Nohkalikai Falls, Root Bridges, caves. How to reach, where to stay, what to see. Day trip from Shillong.', 'Cherrapunji (Sohra) — Wettest Place on Earth', 'Cherrapunji, now officially known as Sohra, is famous as one of the wettest places on Earth. Home to India\'s tallest plunge waterfall and ancient living root bridges.',
    [
      { heading: 'Key Attractions', content: 'Top places in Cherrapunji:', listItems: ['Nohkalikai Falls — 340m, India\'s tallest plunge waterfall', 'Double Decker Root Bridge — Nongriat trek', 'Mawsmai Cave — Walk-through limestone cave', 'Seven Sisters Falls — Seasonal waterfall', 'Eco Park — Canyon viewpoints', 'Arwah Cave — Ancient fossil cave'] },
    ],
    [
      { question: 'How far is Cherrapunji from Shillong?', answer: '54 km, approximately 2 hours by car. Best visited as a day trip from Shillong.' },
    ],
    ['cherrapunji-travel-guide', 'cherrapunji-tour-package'],
    ['cherrapunji', 'sohra meghalaya', 'cherrapunjee guide', 'wettest place earth']
  ),

  destination('dawki-guide', 'Dawki — Crystal Clear Umngot River | Travel Guide', 'Dawki travel guide. Crystal-clear Umngot River boating, Shnongpdeng, India-Bangladesh border. How to reach, best time, costs.', 'Dawki — Crystal-Clear Umngot River', 'Dawki is a small border town in Meghalaya famous for the Umngot River, whose crystal-clear water makes boats appear to float in mid-air. A must-visit destination for every Meghalaya traveler.',
    [
      { heading: 'What to Do in Dawki', content: 'Dawki experiences:', listItems: ['Boat ride on Umngot River (₹800-1,200)', 'Visit India-Bangladesh border', 'Shnongpdeng adventure sports', 'Photography — boats floating on clear water', 'Riverside camping'] },
    ],
    [
      { question: 'When is the water clearest at Dawki?', answer: 'November to February offers the clearest water conditions. The river is stunning year-round but monsoon makes it slightly turbid.' },
    ],
    ['dawki-river-travel-guide', 'dawki-tour-package'],
    ['dawki', 'dawki meghalaya', 'umngot river dawki', 'dawki boat ride']
  ),

  destination('mawlynnong-guide', 'Mawlynnong — Asia\'s Cleanest Village | Guide', 'Visit Mawlynnong, Asia\'s cleanest village. Living root bridge, sky platform, Khasi culture. Day trip from Shillong. Complete guide.', 'Mawlynnong — Asia\'s Cleanest Village', 'Mawlynnong earned the title of Asia\'s cleanest village and remains a model of community-driven cleanliness. Visit the living root bridge, climb the bamboo sky platform, and experience authentic Khasi village life.',
    [
      { heading: 'Village Highlights', content: 'What to see in Mawlynnong:', listItems: ['Community-maintained cleanliness system', 'Living Root Bridge walk', 'Bamboo Sky Platform — views to Bangladesh', 'Traditional Khasi homes & gardens', 'Balancing Rock formation', 'Local Khasi food experience'] },
    ],
    [
      { question: 'Is Mawlynnong worth visiting?', answer: 'Yes! The 30-minute walk through the village is charming. Combined with Dawki (30 minutes away), it makes a perfect day trip from Shillong.' },
    ],
    ['dawki-guide', 'homestay-in-mawlynnong'],
    ['mawlynnong', 'cleanest village asia', 'mawlynnong village', 'mawlynnong meghalaya']
  ),
];

// ============================================================================
// CATEGORY 8: ATTRACTIONS (30+ pages)
// ============================================================================

const attractionPages: SEOPageData[] = [
  attraction('nohkalikai-falls-guide', 'Nohkalikai Falls — India\'s Tallest Waterfall | Guide', 'Complete guide to Nohkalikai Falls, India\'s tallest plunge waterfall (340m). How to visit, best time, entry fee, viewpoint tips.', 'Nohkalikai Falls — India\'s Tallest Plunge Waterfall', 'At 340 meters, Nohkalikai Falls is India\'s tallest plunge waterfall, plunging into a stunning turquoise pool. Located near Cherrapunji, it\'s one of Meghalaya\'s most iconic attractions.',
    [
      { heading: 'Visitor Information', content: 'Plan your visit:', listItems: ['Location: 7 km from Cherrapunji town', 'Entry fee: small, reported at ₹20–50 per person, plus a camera charge', 'Best time: Post-monsoon (Oct-Dec) for best flow', 'Time needed: 1-2 hours', 'Viewpoint is well-maintained & accessible', 'Photography tip: Visit in morning for best light'] },
    ],
    [
      { question: 'Can you swim at Nohkalikai Falls?', answer: 'No, swimming is not possible at the base. The falls plunge into a deep pool far below the viewpoint. You can view from the top viewpoint.' },
    ],
    ['cherrapunji-travel-guide', 'waterfalls-in-meghalaya'],
    ['nohkalikai falls', 'tallest waterfall india', 'nohkalikai falls cherrapunji', 'nohkalikai falls guide']
  ),

  attraction('living-root-bridge-trek', 'Living Root Bridge Trek — Double Decker Root Bridge', 'Complete guide to the Living Root Bridge trek in Meghalaya. Nongriat Double Decker Root Bridge. Trail details, difficulty, what to carry.', 'Living Root Bridge Trek — Nongriat Trail', 'The living root bridges of Meghalaya are among the world\'s most unique natural wonders. Created by the Khasi people over centuries, these bridges grow stronger with time. The Double Decker at Nongriat is the most famous.',
    [
      { heading: 'Trek Details', content: 'Nongriat Trek information:', listItems: ['Trailhead: Tyrna village (near Cherrapunji)', 'Distance: ~3.5 km one way', 'Steps: ~3,500 (down and up)', 'Difficulty: Moderate to challenging', 'Time: 3-4 hours one way', 'Overnight stay recommended at Nongriat'] },
      { heading: 'What to Carry', content: 'Essential trekking gear:', listItems: ['2 liters water minimum', 'Trail shoes with good grip', 'Rain jacket/poncho', 'Snacks & energy bars', 'Small backpack (not suitcase!)', 'Camera/phone waterproof case'] },
    ],
    [
      { question: 'How difficult is the root bridge trek?', answer: 'Moderate difficulty. The 3,500 steps are the main challenge. Going down is easier but coming back up requires stamina. Most reasonably fit people complete it in 6-8 hours round trip.' },
    ],
    ['trekking-in-meghalaya', 'nongjrong-tour-package', 'meghalaya-adventure-package'],
    ['living root bridge trek', 'double decker root bridge', 'nongriat trek', 'root bridge meghalaya']
  ),

  attraction('laitlum-canyons-guide', 'Laitlum Canyons — Shillong\'s Best Viewpoint | Guide', 'Complete Laitlum Canyons guide. How to reach, best time for sunrise, trekking route. Free entry, about 24 km from Shillong. Photography tips.', 'Laitlum Canyons — The End of Hills', 'Laitlum, meaning "end of hills" in Khasi, offers some of the most dramatic cliff-edge views in Northeast India. This free attraction is just 22 km from Shillong and is a must for every Meghalaya visitor.',
    [
      { heading: 'Visiting Laitlum', content: 'Everything you need to know:', listItems: ['Distance from Shillong: about 24 km (1 hour)', 'Entry fee: Free', 'Best time: Sunrise or late afternoon', 'Trekking: Optional 2-hour canyon trek', 'Photography: Stunning cloud & valley views', 'Food: Small shops near viewpoint'] },
    ],
    [
      { question: 'Is Laitlum Canyons free?', answer: 'Yes! Laitlum Canyons has no entry fee, making it one of the best free attractions in Meghalaya.' },
    ],
    ['shillong-travel-guide', 'places-to-visit-meghalaya'],
    ['laitlum canyons', 'laitlum canyon shillong', 'laitlum viewpoint', 'best viewpoint shillong']
  ),

  attraction('krang-suri-falls-guide', 'Krang Suri Falls — Blue Lagoon of Meghalaya | Guide', 'Krang Suri Falls travel guide. Swimming in blue lagoon, how to reach from Shillong, entry fee, best time. Hidden gem of Jaintia Hills.', 'Krang Suri Falls — Meghalaya\'s Blue Lagoon', 'Krang Suri Falls in Jaintia Hills is famous for its stunning turquoise blue pool where visitors can swim. One of Meghalaya\'s most beautiful and Instagram-worthy attractions.',
    [
      { heading: 'Visitor Information', content: 'Plan your Krang Suri visit:', listItems: ['Location: Jaintia Hills, about 90 km from Shillong', 'Entry fee: about ₹50 per person; life jackets for swimming are rented separately', 'Drive time: 2.5 hours from Shillong', 'Swimming: Allowed in the blue lagoon pool', 'Best time: October-April (clear water)', 'Time needed: 2-3 hours'] },
    ],
    [
      { question: 'Can you swim at Krang Suri Falls?', answer: 'Yes! Swimming is the highlight. The blue lagoon pool beneath the falls is safe for swimming. Life jackets are available for rent.' },
    ],
    ['waterfalls-in-meghalaya', 'meghalaya-adventure-package'],
    ['krang suri falls', 'krang suri falls meghalaya', 'blue lagoon meghalaya', 'swimming waterfall meghalaya']
  ),

  attraction('elephant-falls-guide', 'Elephant Falls Shillong — Three-Tiered Waterfall', 'Elephant Falls guide. Shillong\'s most popular waterfall with three tiers. Entry fee ₹20, 12 km from city. How to reach, tips.', 'Elephant Falls — Shillong\'s Iconic Waterfall', 'Elephant Falls is Shillong\'s most visited waterfall, featuring three beautiful tiers surrounded by lush greenery. Located just 12 km from Shillong, it\'s an easy half-day excursion.',
    [
      { heading: 'Visit Details', content: 'Quick guide:', listItems: ['Location: 12 km from Shillong city', 'Entry fee: ₹20/person', 'Three distinct tiers to explore', 'Well-maintained steps & pathways', 'Time needed: 45 minutes to 1 hour', 'Best combined with Shillong Peak visit'] },
    ],
    [
      { question: 'Why is it called Elephant Falls?', answer: 'The British named it after an elephant-shaped rock near the falls. Though the rock was destroyed in a 1897 earthquake, the name persists.' },
    ],
    ['shillong-travel-guide', 'waterfalls-in-meghalaya'],
    ['elephant falls shillong', 'elephant falls', 'waterfalls near shillong', 'elephant falls entry fee']
  ),

  attraction('wei-sawdong-falls-guide', 'Wei Sawdong Falls — Three-Tiered Hidden Gem', 'Wei Sawdong Falls guide. Three-tiered waterfall near Cherrapunji. Trek route, difficulty, best time. One of Meghalaya\'s most beautiful.', 'Wei Sawdong Falls — Meghalaya\'s Hidden Three-Tiered Gem', 'Wei Sawdong Falls is a stunning three-tiered waterfall near Cherrapunji, often considered more beautiful than its more famous neighbors. The trek to the base offers a rewarding adventure.',
    [
      { heading: 'Trek & Visit Details', content: 'What to know:', listItems: ['Location: Near Cherrapunji (Sohra)', 'Trek difficulty: Moderate (steel ladders & steps)', 'Time: 1.5-2 hours round trip', 'Best tier: Third tier (most photogenic)', 'Swimming: Possible at the pool below', 'Best time: October-March'] },
    ],
    [
      { question: 'How difficult is the Wei Sawdong trek?', answer: 'Moderate. Involves climbing down steel ladders and stone steps. Shoes with good grip are essential. Not suitable for those with vertigo.' },
    ],
    ['waterfalls-in-meghalaya', 'cherrapunji-travel-guide'],
    ['wei sawdong falls', 'wei sawdong waterfall', 'hidden waterfall meghalaya', 'three tier waterfall cherrapunji']
  ),

  attraction('rainbow-falls-guide', 'Rainbow Falls Meghalaya — Nongriat Trek Guide', 'Rainbow Falls trek guide. Located beyond Double Decker Root Bridge in Nongriat. Trail details, difficulty, best time for rainbow.', 'Rainbow Falls — Beyond the Double Decker Root Bridge', 'Rainbow Falls is a stunning waterfall accessible only by extending the Nongriat trek beyond the Double Decker Root Bridge. Named for the rainbow that forms in its spray, it\'s one of Meghalaya\'s most rewarding treks.',
    [
      { heading: 'Trek to Rainbow Falls', content: 'From Double Decker Root Bridge:', listItems: ['Additional 1 hour walk from DDRB', 'Trail goes through dense forest', 'River crossings on foot', 'Rainbow visible: 9-11 AM (sunny days)', 'Swimming possible at the base pool', 'Overnight at Nongriat recommended'] },
    ],
    [
      { question: 'When can you see the rainbow?', answer: 'The rainbow appears between 9-11 AM on sunny days when sunlight hits the waterfall spray at the right angle. Visit in dry season for best chances.' },
    ],
    ['living-root-bridge-trek', 'meghalaya-adventure-package'],
    ['rainbow falls meghalaya', 'rainbow falls nongriat', 'rainbow waterfall trek', 'rainbow falls trek guide']
  ),
];

// ============================================================================
// CATEGORY 9: ACTIVITIES (20+ pages)
// ============================================================================

const activityPages: SEOPageData[] = [
  activity('waterfalls-in-meghalaya', 'Waterfalls in Meghalaya — 20 Most Beautiful Falls', 'Guide to 20 most beautiful waterfalls in Meghalaya. Nohkalikai, Elephant Falls, Krang Suri, Wei Sawdong, Seven Sisters & more.', 'Waterfalls in Meghalaya — 20 Most Beautiful', 'Meghalaya is India\'s waterfall capital with hundreds of cascading falls across the state. From India\'s tallest plunge waterfall to hidden swimming holes, here are the 20 most stunning waterfalls.',
    [
      { heading: 'Top 20 Waterfalls', content: 'Meghalaya\'s best waterfalls:', listItems: ['1. Nohkalikai Falls (340m) — India\'s tallest plunge', '2. Krang Suri Falls — Blue lagoon swimming', '3. Wei Sawdong Falls — Three-tiered beauty', '4. Elephant Falls — Shillong\'s iconic falls', '5. Seven Sisters Falls — Seven parallel streams', '6. Rainbow Falls — Trek to see the rainbow', '7. Noh Ka Likai (Upper tier)', '8. Dainthlen Falls — Legend of the snake', '9. Sweet Falls — Near Shillong city', '10. Spread Eagle Falls — Easy access'] },
    ],
    [
      { question: 'Which is the best waterfall in Meghalaya?', answer: 'Nohkalikai Falls is the most iconic, but Krang Suri Falls (for swimming) and Wei Sawdong Falls (for photography) are equally stunning experiences.' },
    ],
    ['nohkalikai-falls-guide', 'krang-suri-falls-guide', 'wei-sawdong-falls-guide'],
    ['waterfalls in meghalaya', 'meghalaya waterfalls', 'best waterfalls meghalaya', 'waterfall list meghalaya']
  ),

  activity('caves-in-meghalaya', 'Caves in Meghalaya — Explore Underground Wonders', 'Guide to caves in Meghalaya. Mawsmai Cave, Arwah Cave, Krem Mawmluh, Krem Liat Prah. Caving tours, difficulty, entry fees.', 'Caves in Meghalaya — Underground Wonders', 'Meghalaya has the longest cave system in South Asia with over 1,500 known caves. From easy walk-through caves to extreme caving adventures, here\'s your complete cave guide.',
    [
      { heading: 'Popular Caves', content: 'Accessible caves for tourists:', listItems: ['Mawsmai Cave — Illuminated, walk-through (easy)', 'Arwah Cave — Fossil cave with ancient formations', 'Krem Mawmluh — India\'s 4th longest cave', 'Krem Liat Prah — India\'s longest cave (31 km)', 'Siju Cave — Home to rare bats', 'Krem Dam — Underground river cave'] },
      { heading: 'Caving Adventure Tours', content: 'For serious cavers, XTSY organizes guided caving expeditions to less-explored caves with proper equipment and experienced local guides.' },
    ],
    [
      { question: 'Is Mawsmai Cave scary?', answer: 'Not at all! Mawsmai Cave is well-lit, has concrete pathways, and takes just 20-30 minutes to walk through. Very family-friendly.' },
    ],
    ['meghalaya-adventure-package', 'cherrapunji-travel-guide'],
    ['caves in meghalaya', 'meghalaya caves', 'mawsmai cave', 'caving meghalaya']
  ),

  activity('trekking-in-meghalaya', 'Trekking in Meghalaya — Best Trails & Treks 2026', 'Best trekking trails in Meghalaya. Nongriat root bridge, Laitlum, David Scott Trail, Mawryngkhang. Difficulty levels, guides & tips.', 'Trekking in Meghalaya — Best Trails & Treks', 'Meghalaya offers some of India\'s most unique trekking experiences — from living root bridge trails to bamboo walkways and canyon hikes. Here are the best treks for every fitness level.',
    [
      { heading: 'Best Treks by Difficulty', content: 'Treks for every level:', listItems: ['Easy: Laitlum Canyon trek (2 hours)', 'Easy: Mawphlang Sacred Forest (1 hour)', 'Moderate: Nongriat Root Bridge (6-8 hours round)', 'Moderate: David Scott Trail (16 km heritage path)', 'Hard: Mawryngkhang Bamboo Trail (extreme!)', 'Hard: Rainbow Falls extension (full day)'] },
    ],
    [
      { question: 'Do I need a guide for trekking in Meghalaya?', answer: 'For Nongriat and remote treks, a guide is recommended. For Laitlum and Mawphlang, the trails are well-marked and guides are optional.' },
    ],
    ['living-root-bridge-trek', 'meghalaya-adventure-package'],
    ['trekking in meghalaya', 'meghalaya treks', 'hiking meghalaya', 'best treks northeast india']
  ),

  activity('camping-in-meghalaya', 'Camping in Meghalaya — Best Campsites & Experiences', 'Best camping sites in Meghalaya. Shnongpdeng riverside, Mawphanlur lake, Nongriat forest. Camping packages, gear, tips & costs.', 'Camping in Meghalaya — Under the Stars', 'Meghalaya\'s diverse landscapes offer incredible camping experiences — from riverside camping at Shnongpdeng to lakeside camping at Mawphanlur and forest camping near Nongriat.',
    [
      { heading: 'Top Camping Sites', content: 'Best places to camp:', listItems: ['Shnongpdeng — Riverside camping on Umngot River', 'Mawphanlur — Lake-side camping', 'Nongriat — Forest camping near Root Bridges', 'Krang Suri — Waterfall camping', 'Laitlum — Canyon edge camping (organized by XTSY)'] },
      { heading: 'XTSY Camping Packages', content: 'We organize camping trips with all gear, guides, and meals included. Starting from ₹2,500/person.' },
    ],
    [
      { question: 'Do I need to carry camping gear?', answer: 'XTSY provides all camping gear — tents, sleeping bags, mats, and basic cooking equipment. Just carry personal essentials.' },
    ],
    ['shnongpdeng-camping-guide', 'meghalaya-adventure-package'],
    ['camping in meghalaya', 'camping meghalaya', 'best campsites meghalaya', 'riverside camping meghalaya']
  ),

  activity('kayaking-meghalaya', 'Kayaking in Meghalaya — Umiam Lake & Umngot River', 'Kayaking in Meghalaya. Umiam Lake kayaking near Shillong, Umngot River kayaking at Dawki. Packages, costs & booking info.', 'Kayaking in Meghalaya — Lake & River Adventures', 'Meghalaya offers exceptional kayaking on both calm lakes and crystal-clear rivers. From Umiam Lake\'s peaceful waters near Shillong to Shnongpdeng\'s adventure kayaking on the Umngot.',
    [
      { heading: 'Kayaking Locations', content: 'Where to kayak in Meghalaya:', listItems: ['Umiam Lake — Calm lake kayaking, 30 min from Shillong', 'Shnongpdeng — River kayaking on Umngot River', 'Dawki — Gentle river paddling', 'Organized by adventure operators with safety gear'] },
    ],
    [
      { question: 'Is kayaking safe in Meghalaya?', answer: 'Yes! Both Umiam Lake and Shnongpdeng have trained instructors and safety equipment. Life jackets are mandatory.' },
    ],
    ['meghalaya-adventure-package', 'shnongpdeng-camping-guide'],
    ['kayaking meghalaya', 'kayaking shillong', 'umiam lake kayaking', 'water sports meghalaya']
  ),
];

// ============================================================================
// CATEGORY 10: ITINERARIES (15+ pages)
// ============================================================================

const itineraryPages: SEOPageData[] = [
  itinerary('2-day-shillong-itinerary', '2-Day Shillong Itinerary — Perfect Weekend Plan', 'Best 2-day Shillong itinerary for a weekend trip. Day-by-day plan with Shillong Peak, Elephant Falls, Police Bazaar. Budget & timing tips.', '2-Day Shillong Itinerary — Weekend Getaway', 'Perfect for a quick weekend escape from Guwahati or surrounding cities. This 2-day itinerary covers Shillong\'s essential attractions with suggested timings and budget tips.',
    [
      { heading: 'Day-by-Day Plan', content: 'Your Shillong weekend:', listItems: ['Day 1: Arrive → Umiam Lake stop → Shillong Peak → Elephant Falls → Police Bazaar evening', 'Day 2: Ward\'s Lake → Don Bosco Museum → Laitumkhrah market → Departure'] },
      { heading: 'Budget Estimate', content: '₹3,000-5,000/person for 2 days including XTSY stay, food, and local transport.' },
    ],
    [
      { question: 'Is 2 days enough for Shillong?', answer: 'For Shillong city, yes. But to experience Meghalaya fully (Cherrapunji, Dawki), plan at least 5 days.' },
    ],
    ['meghalaya-tour-package-3-days', 'shillong-travel-guide'],
    ['2 day shillong itinerary', 'shillong weekend trip', 'shillong 2 days', 'short trip shillong']
  ),

  itinerary('7-day-meghalaya-itinerary', '7-Day Meghalaya Itinerary — Complete Trip Plan', 'Perfect 7-day Meghalaya itinerary. Shillong, Cherrapunji, Dawki, Nongriat, Mawlynnong. Day-by-day plan with costs & tips.', '7-Day Meghalaya Itinerary — The Complete Plan', 'The definitive 7-day Meghalaya itinerary covering every major destination. From Shillong\'s peaks to Cherrapunji\'s waterfalls, Nongriat\'s root bridges to Dawki\'s crystal river.',
    [
      { heading: 'Complete 7-Day Plan', content: 'Your perfect Meghalaya week:', listItems: ['Day 1: Arrive Shillong → Umiam Lake → Check in XTSY', 'Day 2: Shillong Peak → Elephant Falls → Laitlum Canyons', 'Day 3: Cherrapunji day — Nohkalikai, Mawsmai Cave, Seven Sisters', 'Day 4: Nongriat trek — Double Decker Root Bridge (stay overnight)', 'Day 5: Rainbow Falls → Return to Shillong → Rest', 'Day 6: Dawki → Shnongpdeng activities → Mawlynnong', 'Day 7: Local shopping → Departure'] },
      { heading: 'Estimated Budget', content: '₹15,000-25,000/person for 7 days (budget to comfort). Book XTSY for the best value accommodation.' },
    ],
    [
      { question: 'Is 7 days too long for Meghalaya?', answer: 'Not at all! 7 days lets you enjoy without rushing, include treks, and have rest days. It\'s the ideal duration for a comprehensive experience.' },
    ],
    ['meghalaya-tour-package-7-days', 'meghalaya-itinerary-planning'],
    ['7 day meghalaya itinerary', 'meghalaya 7 day plan', 'one week meghalaya', 'meghalaya week itinerary']
  ),

  itinerary('10-day-meghalaya-itinerary', '10-Day Meghalaya Itinerary: Route, Stays & Trek Tips | XTSY', 'Plan a 10-day Meghalaya itinerary: Shillong, Sohra, Nongriat, Dawki and Jowai. Overnight stops, trek preparation, transport and rainy-day alternatives.', '10-Day Meghalaya Itinerary — The Explorer\'s Route', 'Start in Shillong, trek to Nongriat, follow the Umngot River to Dawki and finish in the Jaintia Hills. This 10-day Meghalaya route makes room for slower travel rather than claiming to cover distant Garo Hills on the same loop. XTSY Travellers Hostel in New Shillong Township is the Shillong base, with trusted accommodation partners in Sohra and Shnonpedeng; book the other nights separately.',
    [
      { heading: 'Days 1–3: Shillong and Cherrapunji', content: 'Arrive via Guwahati, stop at Umiam Lake if daylight permits, then settle in at XTSY in New Shillong Township. Allow a full day for Shillong and Mawphlang Sacred Forest before continuing to Cherrapunji; check rain and visibility before choosing waterfall viewpoints.', listItems: ['Day 1: Guwahati to Shillong via Umiam Lake; overnight in Shillong', 'Day 2: Shillong viewpoints and Mawphlang Sacred Forest; overnight in Shillong', 'Day 3: Drive to Cherrapunji for Nohkalikai Falls and Mawsmai Cave; overnight near Cherrapunji'] },
      { heading: 'Days 4–6: Root bridges and the Umngot River', content: 'The Nongriat trail starts at Tyrna and has thousands of steps. Keep two days for the walk and recovery instead of squeezing Rainbow Falls and a long drive into one afternoon. Then travel onward to Dawki and Shnongpdeng; river activities depend on conditions and local operators.', listItems: ['Day 4: Trek from Tyrna to Nongriat; overnight near the root bridge', 'Day 5: Optional Rainbow Falls walk, then return toward Cherrapunji; overnight nearby', 'Day 6: Drive to Dawki and Shnongpdeng; optional river activities and a night at Shnonpedeng Riverside Camping by XTSY'] },
      { heading: 'Days 7–10: Jaintia Hills and return', content: 'Continue toward Jowai for Krang Suri Falls, choosing the order of stops with your driver rather than treating every attraction as a quick roadside visit. Keep Day 8 local to Jowai or use it as a weather buffer. Mawryngkhang is a separate detour toward Wahkhen, not a Jowai attraction; if you want that bamboo trail, rearrange the route with a local driver instead of adding it to an already full day. Return to Shillong before your departure day so a long road transfer does not put your flight at risk.', listItems: ['Day 7: Dawki to the Jaintia Hills with a Krang Suri stop if conditions allow; overnight near Jowai', 'Day 8: Flexible Jowai day, local sightseeing or weather buffer; overnight near Jowai', 'Day 9: Return to Shillong; rest and enjoy TAB Bistro at XTSY', 'Day 10: Check out of XTSY strictly by 11 AM; allow time to reach Guwahati for departure'] },
      { heading: 'Transport, stays and weather', content: 'Use Shillong as the arrival and departure base. Shared transport connects major towns, but a hired vehicle or locally arranged driver makes the Tyrna trailhead, Dawki and Jaintia Hills legs easier to coordinate. Book Nongriat stays separately in advance. With XTSY you can stay in New Shillong Township, Sohra and Shnonpedeng. Carry rain protection and grippy footwear, and ask local guides about trail access before setting out.' },
      { heading: 'Choose overnight stops before booking transport', content: 'The suggested nights are Shillong on Days 1 and 2, Sohra or Cherrapunji on Day 3, Nongriat on Day 4, Sohra again on Day 5, Dawki or Shnongpdeng on Day 6, the Jowai area on Days 7 and 8, and Shillong on Day 9. Sohra and Cherrapunji are names for the same destination, not two different overnight stops. Confirm each stay before finalising your vehicle: accommodation availability can change the order of the loop. In Nongriat, ask about bathrooms, meals and the walk from the trail to your accommodation. Do not assume a village homestay offers the same facilities as a town hotel. Take only a small overnight pack on the trek.' },
      { heading: 'Prepare for Nongriat without rushing the return', content: 'This is a steep stair-based trek, not a short level walk. Your pace, fitness, rain and rest stops determine how much of the day it takes. Start early, carry drinking water, a snack, sun and rain protection, and footwear with reliable grip. Ask locally whether the trail and bridges are open before descending from Tyrna. Rainbow Falls is an optional extra walk, not a required part of the itinerary; skip it if the return climb, fatigue or conditions make the day too demanding. If stairs are unsuitable for someone in your group, replace the trek with Sohra viewpoints and accessible stops chosen with your driver. Agree a pickup place and time at Tyrna and keep enough daylight for the climb out.' },
      { heading: 'Build a budget from confirmed quotes', content: 'Price the trip in separate parts: nine nights of accommodation, meals, the vehicle and driver, parking and entry charges, local guiding, and optional river activities. For a hired vehicle, ask whether the quote includes fuel, driver overnight expenses, waiting time and the entire loop rather than just a Shillong day trip. For shared transport, budget for additional local transfers to trailheads and remote stays. Do not treat a room rate as a full-package price or assume activities are included. Ask each accommodation about meal availability and payment arrangements before arrival, especially for village stays. Keep some cash for places where card payments or mobile connectivity are unreliable, without relying on a particular village having an ATM.' },
      { heading: 'Rainy-day alternatives and local etiquette', content: 'Waterfall views, river clarity and activity access change with weather; a photograph is not a guarantee of what you will see. If a trail is closed or a river operator advises against entering the water, use the flexible day or choose a town-based visit rather than trying another unsafe access point. Never swim solely because other visitors are doing so. Ask permission before photographing people, respect private land, and follow guides and village signs in sacred forests and community-managed sites. Carry litter back with you and avoid disturbing root bridges or vegetation. Check road and attraction access again the evening before each transfer, not just when you first book the trip.' },
      { heading: 'Plan arrival and departure around road uncertainty', content: 'Treat Guwahati transfers as travel days rather than guaranteed sightseeing days. Traffic, rain and stops can alter journey times, so confirm the pickup point and leave a buffer beyond the estimate from your driver. On arrival, visit Umiam Lake only if daylight and your onward plan allow. On departure, choose a flight or train that leaves enough time after checkout and the road transfer; for an early departure from Guwahati, consider spending the previous night there and shortening the final Shillong stay. Keep accommodation contacts and booking confirmations available offline. Before committing to the route, share arrival times, group size, trekking comfort and the number of nights with your host so the itinerary reflects your group rather than a fixed checklist.' },
    ],
    [
      { question: 'Is 10 days worth it for Meghalaya alone?', answer: 'Yes if you want time for the Nongriat trek, Dawki and Jaintia Hills without rushing between overnight stops. This route does not include Garo Hills; that western circuit needs additional travel time.' },
      { question: 'Can I do this route without my own vehicle?', answer: 'Shared transport reaches the main towns, but reaching trailheads and moving between Dawki and Jowai is simpler with a local driver. Check connections and current road conditions before booking each overnight stay.' },
      { question: 'Where should I stay during a 10-day Meghalaya trip?', answer: 'Use Shillong for arrival and departure, Sohra before and after Nongriat, a confirmed Nongriat stay for the trek, Dawki or Shnongpdeng for the river leg, and the Jowai area for the Jaintia Hills. With XTSY you can stay at the hostel in New Shillong Township, House of XTSY, Sohra and Shnonpedeng Riverside Camping; confirm the other overnight stops directly.' },
      { question: 'Can I skip the Nongriat trek?', answer: 'Yes. Replace the stair-based trek with additional Sohra sightseeing or a rest day, checking current access with your driver. Rainbow Falls is also optional; the route should match the fitness and comfort of everyone travelling.' },
      { question: 'Does this itinerary include a fixed package price?', answer: 'No. This is a planning guide, not a confirmed package offer. Request a quote covering your dates, room choices, transport, meals and activities, and check exclusions before paying.' },
    ],
    ['meghalaya-tour-package-7-days', 'meghalaya-itinerary-planning'],
    ['10 day meghalaya itinerary', 'meghalaya 10 days', 'extended meghalaya trip', 'off beat meghalaya']
  ),

  itinerary('shillong-weekend-trip', 'Shillong Weekend Trip — 2 Night 3 Day Plan', 'Plan a perfect Shillong weekend trip. Friday to Sunday itinerary. Attractions, food, nightlife. Budget ₹5,000-8,000.', 'Shillong Weekend Trip — Fri to Sun Plan', 'Escape to Shillong for the weekend! This Friday-to-Sunday itinerary maximizes your time with the best of Shillong including viewpoints, waterfalls, food, and music.',
    [
      { heading: 'Weekend Itinerary', content: 'Friday to Sunday plan:', listItems: ['Friday evening: Arrive → XTSY check-in → Police Bazaar dinner', 'Saturday: Full day — Shillong Peak → Elephant Falls → Laitlum → Bonfire', 'Sunday: Ward\'s Lake → Shopping → Departure by 3 PM'] },
    ],
    [
      { question: 'Can I reach Shillong from Guwahati for a weekend?', answer: 'Yes! It\'s just 2.5 hours by car. Leave Guwahati Friday evening, arrive by 8 PM. Leave Shillong Sunday 3 PM, reach Guwahati by 6 PM.' },
    ],
    ['2-day-shillong-itinerary', 'shillong-travel-guide'],
    ['shillong weekend trip', 'weekend getaway shillong', 'shillong short trip', 'friday to sunday shillong']
  ),
];

// ============================================================================
// COMBINE ALL PAGES
// ============================================================================

const BASE_SEO_PAGES: SEOPageData[] = [
  ...hostelPages,
  ...hotelPages,
  ...homestayPages,
  ...rentalPages,
  ...tourPages,
  ...guidePages,
  ...destinationPages,
  ...attractionPages,
  ...activityPages,
  ...itineraryPages,
];

import { filterHighQualityPages } from './seoQualityFilter';

import { FESTIVAL_SEO_PAGES } from './seoPagesFestivals';

// Raw set — every programmatic page we know about.
const RAW_SEO_PAGES_WITH_DUPES: SEOPageData[] = [
  ...PILLAR_PAGES,
  ...FESTIVAL_SEO_PAGES,
  ...DESTINATION_PAGES,
  ...BASE_SEO_PAGES,
  ...EXPANSION_SEO_PAGES,
  ...DINING_SPOKE_PAGES,
  ...diningInstitutionPages,
  ...DINING_SEO_PAGES,
  ...DINING_EXPANSION_SEO_PAGES,
  ...LAST_MINUTE_SEO_PAGES,
  ...ROUTE_SEO_PAGES,
  ...INTENT_STAY_SEO_PAGES,
  ...INSTITUTION_SEO_PAGES,
  ...ACTIVITY_SEO_PAGES,
  ...DURATION_ITINERARY_SEO_PAGES,
  ...GLOBAL_NE_SEO_PAGES,
  ...NE_EXPANSION_SEO_PAGES,
];

// De-duplicate by slug — the same slug must never be defined twice
// (causes duplicate-URL / self-cannibalisation in search). First
// definition wins; earlier collections (pillar/destination) take
// priority over auto-generated ones.
const dedupeBySlug = (pages: SEOPageData[]): SEOPageData[] => {
  const seen = new Set<string>();
  const out: SEOPageData[] = [];
  for (const p of pages) {
    if (seen.has(p.slug)) continue;
    seen.add(p.slug);
    out.push(p);
  }
  return out;
};

const RAW_SEO_PAGES: SEOPageData[] = dedupeBySlug(RAW_SEO_PAGES_WITH_DUPES);


// Public surface — quality-filtered to ~200 pages. Drops thin/duplicate
// clusters that risk Google "doorway page" classification and protects
// crawl budget. See src/data/seoQualityFilter.ts for the rules.
import { applySEOOverrides } from './seoPagesOverrides';
import { whyXTSYSection } from './brandFacts';
import { normalizeSEOPage } from './seoNormalize';
import { excludedFoodListing, removeExcludedCuisine } from './seoServiceCoverage';
import { isIndexableSEOSlug } from './seoIndexPolicy';
import { BOOKING_URL } from '@/data/booking';

// SERP-safe title clamp. Google truncates titles past ~60 chars, so any
// over-length title is intelligently shortened: keep the brand suffix
// (after " | "), drop the em/en-dash secondary descriptor, and only
// ellipsis-clamp as a last resort. Titles already ≤60 chars are untouched.
const clampTitle = (title: string): string => {
  if (title.length <= 60) return title;
  const parts = title.split(' | ');
  const brand = parts.length > 1 ? parts.pop()! : '';
  const head = parts.join(' | ');
  const shortHead = head.split(/\s[—–-]\s/)[0].trim();
  if (brand) {
    const withBrand = `${shortHead} | ${brand}`;
    if (withBrand.length <= 60) return withBrand;
    if (shortHead.length <= 60) return shortHead;
    return shortHead.slice(0, 59).trimEnd() + '…';
  }
  if (shortHead.length >= 30 && shortHead.length <= 60) return shortHead;
  return head.slice(0, 59).trimEnd() + '…';
};

// SERP-safe meta description clamp (≤160 chars). Prefers ending on a full
// sentence; otherwise trims to the last whole word. Descriptions ≤160 are
// left untouched.
const clampDesc = (desc: string): string => {
  if (desc.length <= 160) return desc;
  const window = desc.slice(0, 160);
  const lastStop = Math.max(window.lastIndexOf('. '), window.lastIndexOf('! '), window.lastIndexOf('? '));
  if (lastStop >= 110) return window.slice(0, lastStop + 1).trim();
  const lastSpace = window.lastIndexOf(' ', 157);
  return (lastSpace > 110 ? window.slice(0, lastSpace) : window.slice(0, 157)).trimEnd() + '…';
};

// Phase 2 brand-rewrite enforcer: every published page receives the
// canonical brand opener + Why-XTSY + About-Group sections. Idempotent —
// pages that already mention NEITA/270°/XTSY Ventures keep their
// intro untouched, and the trust sections are deduped by heading.
const enforceBrandFacts = (pages: SEOPageData[]): SEOPageData[] => {
  const why = whyXTSYSection();
  return pages.map(p => {
    const existing = new Set(p.sections.map(s => s.heading));
    const extras: SEOSection[] = [];
    if (!existing.has(why.heading)) extras.push(why);
    return { ...p, title: clampTitle(p.title), metaDescription: clampDesc(p.metaDescription), sections: [...p.sections, ...extras] };
  });
};

// Registry-level H1 de-duplication. Two pages occasionally resolve to the
// same H1 (e.g. a destination page and its "-guide" variant). Identical H1s
// across URLs dilute topical signals, so any later duplicate is given a
// slug-derived qualifier that keeps it human-readable and on-topic.
const dedupeH1 = (pages: SEOPageData[]): SEOPageData[] => {
  const seen = new Map<string, number>();
  const norm = (s: string) => (s || '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const titleCase = (s: string) => s.replace(/\b\w/g, c => c.toUpperCase());
  // A short qualifier inferred from the slug tail so duplicates read naturally.
  const qualifierFrom = (slug: string): string => {
    const tail = slug.split('-');
    if (tail.includes('guide')) return 'Visitor Guide';
    if (tail.includes('meghalaya')) return 'Meghalaya';
    if (tail.includes('shillong')) return 'Shillong';
    if (tail.includes('cherrapunji') || tail.includes('sohra')) return 'Cherrapunji';
    if (tail.includes('village')) return 'Village Guide';
    if (tail.includes('falls')) return 'Falls Guide';
    return titleCase(tail.slice(-2).join(' '));
  };
  return pages.map(p => {
    const key = norm(p.h1);
    if (!key) return p;
    const count = seen.get(key) ?? 0;
    seen.set(key, count + 1);
    if (count === 0) return p; // first occurrence keeps its H1
    const q = qualifierFrom(p.slug);
    const h1 = p.h1.includes(`(${q})`) ? p.h1 : `${p.h1} (${q})`;
    return { ...p, h1 };
  });
};

export const ALL_SEO_PAGES: SEOPageData[] = dedupeH1(
  enforceBrandFacts(
    applySEOOverrides([...filterHighQualityPages(RAW_SEO_PAGES.filter((p) => !isRemovedBeforeCaps(p.slug))).filter((p) => !isRemovedGuide(p.slug)), ...NE_ITINERARY_NEW_PAGES, ...NEW_SHILLONG_NEW_PAGES, ...NEPAL_BHUTAN_NEW_PAGES, ...TRENDING_NE_PAGES, ...TRENDING_NB_PAGES, ...INDIA_DISCOVERY_PAGES, ...HOSTEL_COMPARISON_PAGES, ...GLOBAL_DISCOVERY_PAGES, ...NORTHEAST_PLANNING_PAGES])
    // Patients' pages skip the brand lines added to travel guides.
  ).concat(MEDICAL_TRAVEL_PAGES).map((p) => ({ ...p, relatedSlugs: p.relatedSlugs.filter((s) => !isRemovedGuide(s)), sections: GUIDE_NEWS_SECTIONS[p.slug] ? [GUIDE_NEWS_SECTIONS[p.slug], ...p.sections] : p.sections })).map((page) => {
    if (page.category !== 'restaurants' && page.category !== 'food-dining') return normalizeSEOPage(page);
    const clean = (text: string) => removeExcludedCuisine(text);
    return normalizeSEOPage({
      ...page,
      metaDescription: clean(page.metaDescription) || 'TAB Bistro by XTSY offers multi-cuisine dining in New Shillong Township. View the menu and enquire about a table on WhatsApp.',
      intro: clean(page.intro),
      quickAnswer: page.quickAnswer ? clean(page.quickAnswer) : undefined,
      keywords: page.keywords.filter((keyword) => clean(keyword)),
      relatedSlugs: page.relatedSlugs.filter((slug) => !excludedFoodListing(slug)),
      sections: page.sections.map((section) => ({ ...section, content: clean(section.content), listItems: section.listItems?.filter((item) => clean(item)) })).filter((section) => clean(section.heading)),
      faqs: page.faqs.filter((faq) => clean(faq.question) && clean(faq.answer)).map((faq) => ({ ...faq, answer: clean(faq.answer) })),
    });
  })
);
export const RAW_SEO_PAGES_COUNT = RAW_SEO_PAGES.length;

// Helper to find a page by slug
export const findSEOPage = (slug: string): SEOPageData | undefined => {
  return ALL_SEO_PAGES.find(p => p.slug === slug);
};

// Get all slugs for sitemap generation
export const getAllSEOSlugs = (): string[] => {
  return ALL_SEO_PAGES.filter(p => isIndexableSEOSlug(p.slug, p)).map(p => p.slug);
};

// Get pages by category
export const getPagesByCategory = (category: SEOPageCategory): SEOPageData[] => {
  return ALL_SEO_PAGES.filter(p => p.category === category);
};

// Get related pages for internal linking
export const getRelatedPages = (slug: string): SEOPageData[] => {
  const page = findSEOPage(slug);
  if (!page) return [];
  return page.relatedSlugs
    .map(s => findSEOPage(s))
    .filter((p): p is SEOPageData => !!p);
};
