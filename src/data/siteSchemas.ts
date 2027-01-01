
import { TAB_BISTRO_GOOGLE, TAB_BISTRO_INSTAGRAM } from "./tabBistroLinks";
import { BISTRO_GOOGLE_RATING, GOOGLE_RATING } from './brandFacts';
import { priceRange } from './publicRates';
import { BISTRO_BREAKFAST, BISTRO_EVENING } from './tabBistroHours';
import { PAYMENT_ACCEPTED } from './pluxee';

/** Owner-confirmed Google Maps pin for the gate of XTSY Travellers Hostel. */
export const XTSY_MAPS_URL = 'https://maps.google.com/maps?cid=8608608996389917352';
/**
 * Sitewide JSON-LD entities, scoped per route.
 * WebSite + Organization stay in __root; Hostel is homepage-only and
 * Restaurant is /tab-bistro-only so the entity graph is unambiguous.
 */

export const HOSTEL_SCHEMA: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@type": "Hostel",
  "@id": "https://xtsy.one/#hostel",
  name: "XTSY Travellers Hostel",
  alternateName: ["XTSY Hostel", "XTSY Shillong", "XTSY Traveller's Hostel"],
  description:
    "Backpacker hostel in New Shillong Township, Shillong, Meghalaya (near IIM Shillong and NIFT Shillong): mixed dorms, a women-only dorm (currently sold out), King Room with Mountain Views, Experience by XTSY glass suite, TAB Bistro restaurant on site, pet-friendly (cats and birds; dogs by breed and size).",
  url: "https://xtsy.one",
  image: [
    "https://xtsy.one/img/o/xtsy-hostel-front-1280.webp",
    "https://xtsy.one/img/o/xtsy-property-images-6-1920.webp",
    "https://xtsy.one/img/o/xtsy-6-bed-mixed-dormitory-1-1280.webp",
  ],
  hasMap: XTSY_MAPS_URL,
  petsAllowed: true,
  smokingAllowed: true, // in private rooms only, never in dorms (owner, 21 Dec 2026)
  currenciesAccepted: "INR",
  paymentAccepted: PAYMENT_ACCEPTED,
  areaServed: ["Shillong", "Meghalaya", "Northeast India"],
  amenityFeature: ["Free Wi-Fi", "On-site restaurant (TAB Bistro)", "Women-only dorm", "Lockers", "Pet friendly", "Parking", "Co-working desks", "Tour desk"].map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
  containsPlace: { "@id": "https://xtsy.one/tab-bistro#restaurant" },
  sameAs: [
    "https://www.tripadvisor.com/Hotel_Review-g15012368-d33031050-Reviews-Xtsy_Travellers_Hostel-Mawdiangdiang_East_Khasi_Hills_District_Meghalaya.html",
    "https://www.hostelworld.com/hostels/p/333065/xtsy-travellers-hostel/",
    "https://www.expedia.com/Shillong-Hotels-XTSY-Travellers-Hostel.h118331713.Hotel-Information",
  ],
  logo: "https://xtsy.one/lovable-uploads/160f683c-a41c-41fd-8bdb-700d74a7e027.png",
  telephone: "+91-8837317070",
  priceRange: priceRange(),
  checkinTime: "12:00",
  checkoutTime: "11:00",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Mawdiangdiang Road, New Shillong Township",
    addressLocality: "Shillong",
    addressRegion: "Meghalaya",
    addressCountry: "IN",
    postalCode: "793018",
  },
  geo: { "@type": "GeoCoordinates", latitude: 25.6025457, longitude: 91.9448902 },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.7",
    ratingCount: String(GOOGLE_RATING.count),
    reviewCount: String(GOOGLE_RATING.count),
    bestRating: "5",
  },
};

export const RESTAURANT_SCHEMA: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "@id": "https://xtsy.one/tab-bistro#restaurant",
  name: "TAB Bistro by XTSY",
  url: "https://xtsy.one/tab-bistro",
  image: "https://xtsy.one/img/o/xtsy-tab-bistro-by-xtsy-1-1280.webp",
  servesCuisine: ["North Indian", "Tandoor", "Indo-Chinese", "Biryani", "South Indian", "Pasta", "Sandwiches", "Breakfast", "Cafe"],
  // The full priced menu is the Menu entity on the same page (tabBistroSchema.ts).
  hasMenu: "https://xtsy.one/tab-bistro#menu",
  hasMap: TAB_BISTRO_GOOGLE,
  sameAs: [TAB_BISTRO_GOOGLE, TAB_BISTRO_INSTAGRAM],
  priceRange: "₹₹",
  telephone: "+91-8837317070",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Mawdiangdiang Road, New Shillong Township",
    addressLocality: "Shillong",
    addressRegion: "Meghalaya",
    postalCode: "793018",
    addressCountry: "IN",
  },
  geo: { "@type": "GeoCoordinates", latitude: 25.6025457, longitude: 91.9448902 },
  // TAB Bistro's two daily service windows (tabBistroHours.ts); closed for walk-in lunch.
  openingHoursSpecification: [BISTRO_BREAKFAST, BISTRO_EVENING].map(({ opens, closes }) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens,
    closes,
  })),
  acceptsReservations: true,
  paymentAccepted: PAYMENT_ACCEPTED,
  aggregateRating: {
    "@type": "AggregateRating",
    // TAB Bistro's own Google listing, never the hostel's (brandFacts.ts).
    ratingValue: BISTRO_GOOGLE_RATING.value,
    reviewCount: String(BISTRO_GOOGLE_RATING.count),
    bestRating: "5",
  },
};
