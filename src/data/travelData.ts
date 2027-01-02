// ============================================
// Voyage by XTSY — Travel Data Module
// All tour packages, types, and constants
// ============================================

import { BIODIVERSITY_EXCLUSIONS, BIODIVERSITY_INCLUSIONS, COUPLE_EXCLUSIONS, COUPLE_INCLUSIONS, couplePrice, DOUBLE_DECKER_EXCLUSIONS, DOUBLE_DECKER_INCLUSIONS, ECOLOGICAL_EXCLUSIONS, ECOLOGICAL_INCLUSIONS, FROM_SHILLONG, jaintiaInclusions, JAINTIA_EXCLUSIONS, KHADDUM_EXCLUSIONS, KHADDUM_INCLUSIONS, PACKAGE_EXCLUSIONS, PACKAGE_INCLUSIONS, rupees } from './meghalayaRates';
import { tourItineraries } from "./tourItineraries";
import { isDroppedTourSlug } from "./removedPages";
import { indiaExpansionTours } from "./indiaExpansionTours";
import { withSouthPrice } from './southRates';
import { fromPrice, GROUP_LABEL, roomPrice, SOLO_LABEL, type TripId } from './tripPricing';
import { northeastExclusions, northeastInclusions } from './northeastLists';

// Image imports — Domestic
import meghalayaBiodiversityAuthenticImg from "@/assets/meghalaya-biodiversity-authentic.jpg";
import wildernessSurvivalImg from "@/assets/wilderness-survival-authentic.jpg";
import wariChoraAuthenticImg from "@/assets/wari-chora-authentic.jpg";
import himachalYogaRetreatImg from "@/assets/himachal-yoga-retreat.jpg";
import kremChympeCaveImg from "@/assets/krem-chympe-cave-expedition.jpg";
import dawkiCrystalClearImg from "@/assets/dawki-crystal-clear-authentic.jpg";
import doubleDeckerBridgeNewImg from "@/assets/double-decker-bridge-new.jpg";
import shillongCherryBlossomImg from "@/assets/shillong-cherry-blossom.jpg";
import krangSuriWaterfallImg from "@/assets/krang-suri-waterfall.jpg";
import phiPhiWaterfallMeghalayaImg from "@/assets/phi-phi-waterfall-meghalaya.jpg";
import moopunWaterfallImg from "@/assets/moopun-waterfall.jpg";
import assamTeaGardensImg from "@/assets/assam-tea-gardens-premium.jpg";
import arunachalCulturalFestivalImg from "@/assets/arunachal-cultural-festival.jpg";
import arunachalTribalImg from "@/assets/arunachal-tribal-premium.jpg";
import tripuraBambooHeritageImg from "@/assets/tripura-bamboo-heritage.jpg";
import mizoramBambooImg from "@/assets/mizoram-bamboo-premium.jpg";
import bumlaPassBikeExpeditionImg from "@/assets/bumla-pass-bike-expedition.jpg";
import motorcycleMountainRoadImg from "@/assets/motorcycle-mountain-road.jpg";
import tawangMonasteryMountainsImg from "@/assets/tawang-monastery-mountains.jpg";
import gurudongmarLakeImg from "@/assets/gurudongmar-lake-high-altitude-stock.jpg";
import manipurLoktakImg from "@/assets/manipur-loktak-premium.jpg";
import keralaBackwatersImg from "@/assets/kerala-backwaters-authentic.jpg";
import thekkadyWildlifeImg from "@/assets/thekkady-wildlife.jpg";
import pellingKanchenjungaImg from "@/assets/pelling-kanchenjunga.jpg";
import sikkimRhododendronImg from "@/assets/sikkim-rhododendrons-premium.jpg";
import nainitalLakeImg from "@/assets/nainital-lake-district.jpg";
import charDhamYatraImg from "@/assets/char-dham-yatra.jpg";
import kulluValleyAdventureImg from "@/assets/kullu-valley-adventure-stock.jpg";
import dharamshalaMcleodGanjImg from "@/assets/dharamshala-mcleod-ganj-stock.jpg";
import tamilNaduMeenakshiTempleImg from "@/assets/tamil-nadu-meenakshi-temple.jpg";
import tamilNaduKanchipuramTempleImg from "@/assets/tamil-nadu-kanchipuram-temple.jpg";
import tamilNaduBrihadeeswraUnescoImg from "@/assets/tamil-nadu-brihadeeswara-unesco.jpg";
import ootyKodaikanalImg from "@/assets/ooty-kodaikanal.jpg";
import nagalandHornbillImg from "@/assets/nagaland-hornbill-premium.jpg";
import kohimaWarImg from "@/assets/kohima-war-cemetery-premium.jpg";

/** Basic solo price (owner, 2 Jan 2027): dorm beds and a self-drive vehicle. */
const SOLO_INCLUSIONS = [
  'Royal Enfield for 5 days, self-drive; change it for a car or a private cab and the price follows',
  'Two nights at XTSY Travellers Hostel, New Shillong Township: a dorm bed, or a private room at the higher price',
  'One night in Cherrapunji: a private room, stay only',
  'One night by the river at Shnonpedeng: a tent to yourself',
  'The XTSY desk on WhatsApp 24/7 through the trip',
];
const SOLO_EXCLUSIONS = [
  'Meals; meal plans can be added on request',
  'Fuel, tolls, riding gear and any security deposit for the vehicle',
  'A local guide, quoted on request',
  'Entry tickets and boating',
  'Flights or trains to and from Guwahati',
  'Personal expenses and tips',
];

// ============================================
// Types
// ============================================

export interface ItineraryDay {
  day: string;
  title: string;
  route?: string;
  activities: string[];
  overnight?: string;
}

export interface TourPackage {
  id: number;
  title: string;
  description: string;
  duration: string;
  difficulty: "Easy" | "Moderate" | "Challenging";
  price: string;
  image: string;
  images?: string[];
  rating: number;
  category: "adventure" | "cultural" | "leisure" | "educational";
  location: string;
  highlights: string[];
  bestSeason: string;
  exclusive?: boolean;
  /** Optional on-page H1 when it must differ from the title (SEO: H1 ≠ <title>). */
  h1?: string;
  international?: boolean;
  visaInfo?: string;
  groupSize?: string;
  region?: string;
  itinerary?: ItineraryDay[];
  /** Optional package-specific inclusions; falls back to defaults on detail page. */
  inclusions?: string[];
  /** Optional package-specific exclusions; falls back to defaults on detail page. */
  exclusions?: string[];
  /** Optional package-specific FAQs; falls back to generated ones on detail page. */
  faqs?: { q: string; a: string }[];
  /** Fixed per-person price flag — disables currency multiplier on detail page. */
  fixedPrice?: boolean;
  /** The plan in tripPricing.ts this tour is priced from. */
  plan?: TripId | `south-${number}`;
  /** Price per person with private rooms; `price` is the basic one, with dorm beds. */
  roomPrice?: string;
  /** Where the dorm beds are, when it is not only Shillong; empty when every night has one. */
  dormWhere?: string;
  /** Couple trips: per-person price with Experience by XTSY on the Shillong nights. */
  suitePrice?: string;
  /** What suitePrice buys, when it is not Experience by XTSY on the Shillong nights. */
  suiteOption?: { name: string; nights: string; standard: string };
  /** What meals the price covers, when there are some. */
  mealsNote?: string;
  /** Priced with a self-drive vehicle, not a cab and driver (solo trips; owner, 2 Jan 2027). */
  ownTransport?: true;
  /** Where the tour starts and ends, when it is not Guwahati. */
  pickupDrop?: string;
}

export type TravelTheme = "all" | "adventure" | "cultural" | "leisure" | "educational";
export type TravelDestination = "all" | "india" | "international";
export type DurationRange = "all" | "short" | "medium" | "long";
export type BudgetRange = "all" | "budget" | "mid" | "premium";
export type SeasonFilter = "all" | "winter" | "spring" | "summer" | "monsoon";

export interface TravelFilters {
  destination: TravelDestination;
  theme: TravelTheme;
  duration: DurationRange;
  budget: BudgetRange;
  season: SeasonFilter;
}

// Merge itinerary data into any tour by ID
export const mergeItinerary = (tour: TourPackage): TourPackage => {
  const itinerary = tourItineraries[tour.id];
  return itinerary ? { ...tour, itinerary } : tour;
};

// ============================================
// XTSY Exclusive Tours
// ============================================

const _exclusiveTours: TourPackage[] = [
  {
    id: 203,
    title: "Northeast Ecological Immersion",
    description: "Eight slow days in Meghalaya's forests, wetlands and villages, from Mawphlang's sacred grove to Nongriat, Mawsynram and Kongthong. A private trip for your own group; the desk quotes a naturalist guide for your dates.",
    duration: "8 Days",
    difficulty: "Easy",
    plan: 'ecological',
      price: fromPrice('ecological'),
    roomPrice: roomPrice('ecological'),
    mealsNote: 'Dinner and breakfast in Nongriat; other meals on request',
    fixedPrice: true,
    inclusions: ECOLOGICAL_INCLUSIONS,
    exclusions: ECOLOGICAL_EXCLUSIONS,
    image: "/__l5e/assets-v1/91241911-20fb-4045-b5e9-9dee9e502947/xtsyvoyage-northeast-ecological-immersion.jpeg",
    rating: 4.7,
    category: "educational",
    location: "Northeast India",
    highlights: ["Mawphlang Sacred Forest", "Living root bridges at Nongriat", "High-rainfall forest around Mawsynram", "Kongthong, the whistling village", "Bamboo and gorge country at Wahkhen", "Umiam Lake wetlands"],
    bestSeason: "Oct-Mar",
    exclusive: true,
    groupSize: GROUP_LABEL
  },
  {
    id: 204,
    title: "Wari Chora — Hidden Gem of Meghalaya",
    description: "Two nights in Baghmara and a full day at Wari Chora in the Garo Hills: a jungle trek with a local guide and a wooden boat ride through the emerald canyon. Prices are seasonal, so ask the desk for your dates.",
    duration: "3 Days",
    difficulty: "Challenging",
    price: "On request",
    image: wariChoraAuthenticImg,
    rating: 4.7,
    category: "adventure",
    location: "Meghalaya",
    highlights: ["Wari Chora canyon", "Wooden boat ride through the gorge", "Jungle trek with a local guide", "Siju Cave visit", "Simsang River viewpoint", "Garo Hills drive"],
    bestSeason: "Oct-Mar",
    exclusive: true,
    groupSize: 'Quoted for your group'
  },
  {
    id: 201,
    title: "Meghalaya Biodiversity Research Expedition",
    description: "A private nature trip through Meghalaya: sacred forests, root bridges, caves, the Umngot River and the Jaintia Hills, with two nights in Guwahati. Specialist naturalist guides can be arranged and are quoted separately.",
    duration: "8 Nights / 9 Days",
    difficulty: "Moderate",
    plan: 'biodiversity',
      price: fromPrice('biodiversity'),
    roomPrice: roomPrice('biodiversity'),
    dormWhere: 'Shillong and Guwahati',
    fixedPrice: true,
    inclusions: BIODIVERSITY_INCLUSIONS,
    exclusions: BIODIVERSITY_EXCLUSIONS,
    image: meghalayaBiodiversityAuthenticImg,
    rating: 4.7,
    category: "educational",
    location: "Meghalaya",
    highlights: ["Mawphlang Sacred Forest", "Double Decker Root Bridge trek", "Mawsmai Cave and Nohkalikai Falls", "Umngot River at Dawki", "Jaintia Hills and Krang Suri Falls", "Birds, butterflies and orchids in season"],
    bestSeason: "Oct-Mar",
    exclusive: true,
    groupSize: GROUP_LABEL
  },
  {
    id: 202,
    title: "Wilderness Survival Camp (Winter)",
    description: "Master winter survival skills, nature navigation, and sustainable living in pristine Northeast wilderness.",
    duration: "5 Days",
    difficulty: "Challenging",
    price: "₹28,699",
    image: wildernessSurvivalImg,
    rating: 4.7,
    category: "adventure",
    location: "Northeast India",
    highlights: ["Winter Survival Training", "Wilderness Navigation", "Natural Shelter Building", "Foraging & Wild Edibles", "Water Purification Techniques", "Fire Making Mastery", "Leave No Trace Ethics"],
    bestSeason: "Oct-Mar",
    exclusive: true,
    groupSize: "4-8 people"
  },
  {
    id: 206,
    title: "Khaddum Expedition — Krem Chympe",
    description: "Four days from Guwahati to Krem Chympe cave near Khaddum village, with cave boating and Moopun Falls. The price includes the guide, entry, life jackets and a safari from Khaddum village to the halfway point, with about 30 minutes on foot after that. A safari the full way costs ₹4,000 for a group of 4 instead of ₹2,500; caving still needs the trek and the guide.",
    duration: "3 Nights / 4 Days",
    difficulty: "Challenging",
    plan: 'khaddum',
      price: fromPrice('khaddum'),
      roomPrice: roomPrice('khaddum'),
      fixedPrice: true,
      inclusions: KHADDUM_INCLUSIONS,
      exclusions: KHADDUM_EXCLUSIONS,
    image: kremChympeCaveImg,
    rating: 4.7,
    category: "adventure",
    location: "Meghalaya",
    highlights: ["Krem Chympe Cave Exploration", "Underground River & Cave Boating", "Stalactite & Stalagmite Photography", "Moopun Falls Trek & Swimming", "Local cave guide and safari included", "Jaintia Hills Scenic Drive"],
    bestSeason: "Oct-Mar",
    exclusive: true,
    groupSize: GROUP_LABEL
  },
  {
    id: 205,
    title: "Himachal Yoga Retreat Program",
    description: "Transformative yoga and meditation retreat in Dharamkot, Dharamshala — daily asana, pranayama, Tushita meditation, Kareri village trek, and Himalayan immersion.",
    duration: "6 Days",
    difficulty: "Easy",
    price: "₹45,899",
    image: "/__l5e/assets-v1/0c7e1c39-db98-4e5d-893c-2f87e0506ca2/xtsyvoyage-sikkim-cover-image.jpeg",
    rating: 4.7,
    category: "cultural",
    location: "Himachal Pradesh",
    highlights: ["Daily Hatha & Ashtanga Yoga", "Tushita Meditation Centre Visit", "Kareri Village Nature Trek", "Pranayama & Breathwork", "Naddi Village Dhauladhar Views", "McLeod Ganj & Dalai Lama Temple", "Organic Sattvic Cuisine"],
    bestSeason: "Oct-Mar",
    exclusive: true,
    groupSize: "8-14 people"
  },
];

export const exclusiveTours = _exclusiveTours.map(mergeItinerary);

// ============================================
// Northeast India Tours
// ============================================

export const northeastTours: Record<string, TourPackage[]> = {
  "Meghalaya": [
    {
      id: 4,
      title: "Dawki Crystal Waters Winter Escape",
      description: "Three days at Dawki in the dry months, when the Umngot runs clear enough to see the riverbed from the boats: the boat ride, the old suspension bridge, the Tamabil border, and a night by the river at Shnonpedeng.",
      duration: "3 Days",
      difficulty: "Easy",
    plan: '3d-dawki',
      price: fromPrice('3d-dawki'),
      roomPrice: roomPrice('3d-dawki'),
      fixedPrice: true,
      inclusions: PACKAGE_INCLUSIONS,
      exclusions: PACKAGE_EXCLUSIONS,
      image: dawkiCrystalClearImg,
      rating: 4.7,
      category: "leisure",
      location: "Meghalaya",
      highlights: ["Transparent River Boating", "Indo-Bangladesh Border Views", "Winter Photography", "Local Khasi Cuisine", "Riverside Camping"],
      bestSeason: "Oct-Mar",
      groupSize: GROUP_LABEL
    },
    {
      id: 1,
      title: "Double Decker Root Bridge & Cherrapunji",
      description: "Five days from Guwahati with a night in Nongriat, beside the double-decker living root bridge, plus Cherrapunji, Dawki and Shillong. The guide, and dinner and breakfast in Nongriat, are in the price.",
      duration: "4 Nights / 5 Days",
      difficulty: "Moderate",
    plan: 'double-decker',
      price: fromPrice('double-decker'),
      roomPrice: roomPrice('double-decker'),
      mealsNote: 'Dinner and breakfast in Nongriat; other meals on request',
      fixedPrice: true,
      inclusions: DOUBLE_DECKER_INCLUSIONS,
      exclusions: DOUBLE_DECKER_EXCLUSIONS,
      image: "/__l5e/assets-v1/9600c514-c11c-4166-8a2c-6cc2fc724ba8/xtsyvoyage-nongriat-double-decker-root-bridge.jpeg",
      rating: 4.7,
      category: "adventure",
      location: "Meghalaya",
      groupSize: GROUP_LABEL,
      highlights: ["Double Decker Root Bridge Trek", "Rainbow Falls Swim", "Night in Nongriat with dinner and breakfast", "Guide included, down and back up", "Dawki and the Umngot River"],
      bestSeason: "Oct-Mar"
    },
    {
      id: 5,
      title: "Shillong Winter Cultural Sojourn",
      description: "Immerse in the Scotland of East during crisp winter months — explore colonial heritage, vibrant markets, and traditional Khasi culture.",
      duration: "2 Nights / 3 Days",
      difficulty: "Easy",
    plan: '3d',
      price: fromPrice('3d'),
      roomPrice: roomPrice('3d'),
      fixedPrice: true,
      inclusions: PACKAGE_INCLUSIONS,
      exclusions: PACKAGE_EXCLUSIONS,
      image: shillongCherryBlossomImg,
      rating: 4.7,
      category: "cultural",
      location: "Meghalaya",
      groupSize: GROUP_LABEL,
      highlights: ["Air Force Museum", "Shillong Golf Course", "Don Bosco Centre for Indigenous Cultures", "Cathedral of Mary Help", "Ward's Lake & Lady Hydari Park", "Elephant Falls", "Police Bazaar & Live Music"],
      bestSeason: "Oct-Mar"
    },
    {
      id: 6,
      title: "Krang Suri Waterfall Budget Getaway",
      description: "Two days in the Jaintia Hills from Shillong: Krang Suri's turquoise pools, a night in Jowai, and a second, quieter visit in the morning.",
      duration: "1 Night / 2 Days",
      difficulty: "Easy",
      plan: 'krang-suri',
      price: fromPrice('krang-suri'),
      fixedPrice: true,
      inclusions: jaintiaInclusions(false),
      exclusions: JAINTIA_EXCLUSIONS,
      pickupDrop: FROM_SHILLONG,
      image: "/__l5e/assets-v1/c165eeb5-e62b-423f-81fe-87ef82495b73/xtsyvoyage-krang-shuri-waterfall.jpeg",
      rating: 4.7,
      category: "leisure",
      location: "Meghalaya",
      groupSize: GROUP_LABEL,
      highlights: ["Crystal Clear Turquoise Pools", "Natural Swimming Experience", "Scenic Jungle Trek", "Photography Paradise", "Night in Jowai", "Starts and ends in Shillong"],
      bestSeason: "Oct-Mar"
    },
    {
      id: 7,
      title: "Phe Phe & Moopun Waterfalls Adventure",
      description: "Three days from Shillong to two Jaintia Hills waterfalls, Moopun and Phe Phe, with a night in Shillong and a night in Jowai.",
      duration: "2 Nights / 3 Days",
      difficulty: "Moderate",
    plan: 'phe-phe',
      price: fromPrice('phe-phe'),
      roomPrice: roomPrice('phe-phe'),
      fixedPrice: true,
      inclusions: jaintiaInclusions(true),
      exclusions: JAINTIA_EXCLUSIONS,
      pickupDrop: FROM_SHILLONG,
      image: phiPhiWaterfallMeghalayaImg,
      images: [phiPhiWaterfallMeghalayaImg, moopunWaterfallImg],
      rating: 4.7,
      category: "adventure",
      location: "Meghalaya",
      groupSize: GROUP_LABEL,
      highlights: ["Phe Phe Falls Trek", "Moopun Waterfall Swim", "Hidden Cascade Exploration", "Jungle Trail Adventures", "Night in Jowai", "Starts and ends in Shillong"],
      bestSeason: "Oct-Mar"
    },
    {
      id: 8,
      title: "Meghalaya Waterfalls Budget Circuit",
      description: "Three days from Shillong covering Krang Suri, Moopun and Phe Phe falls, with both nights in Jowai.",
      duration: "2 Nights / 3 Days",
      difficulty: "Easy",
    plan: 'waterfalls',
      price: fromPrice('waterfalls'),
      fixedPrice: true,
      inclusions: jaintiaInclusions(false),
      exclusions: JAINTIA_EXCLUSIONS,
      pickupDrop: FROM_SHILLONG,
      image: moopunWaterfallImg,
      rating: 4.7,
      category: "leisure",
      location: "Meghalaya",
      groupSize: GROUP_LABEL,
      highlights: ["Multiple Waterfall Visits", "Natural Swimming Pools", "Two nights in Jowai", "Starts and ends in Shillong", "Nature Photography"],
      bestSeason: "Oct-Mar"
    },
  ],
  "Arunachal Pradesh": [
    {
      id: 21,
      title: "Arunachal Winter Cultural Festival",
      description: "Immerse in vibrant tribal traditions during peak festival season with traditional dances, crafts, and mountain vistas.",
      duration: "6 Days",
      difficulty: "Moderate",
      plan: 'arunachal-festival',
      price: fromPrice('arunachal-festival'),
      roomPrice: roomPrice('arunachal-festival'),
      dormWhere: '',
      fixedPrice: true,
      groupSize: GROUP_LABEL,
      inclusions: northeastInclusions('Arunachal Pradesh'),
      exclusions: northeastExclusions('Arunachal Pradesh'),
      image: "/__l5e/assets-v1/e9ab2cad-6070-4063-bec2-f5c05f5669bb/xtsyvoyage-seven-sister-waterfalls.jpeg",
      images: ["/__l5e/assets-v1/e9ab2cad-6070-4063-bec2-f5c05f5669bb/xtsyvoyage-seven-sister-waterfalls.jpeg", arunachalTribalImg],
      rating: 4.7,
      category: "cultural",
      location: "Arunachal Pradesh",
      highlights: ["Tribal Dance Performances", "Traditional Craft Markets", "Mountain Monastery Visits", "Local Cuisine Workshops", "Cultural Immersion Programs", "Sunrise Valley Views"],
      bestSeason: "Oct-Mar"
    },
    {
      id: 29,
      title: "Tawang Monastery Exploration",
      description: "Discover the spiritual heart of Arunachal Pradesh — ancient monasteries, Bumla Pass at the India-China border, Sela Pass at 13,700 ft, and Monpa tribal culture.",
      duration: "6 Days",
      difficulty: "Moderate",
      plan: 'tawang-6d',
      price: fromPrice('tawang-6d'),
      roomPrice: roomPrice('tawang-6d'),
      dormWhere: '',
      fixedPrice: true,
      groupSize: GROUP_LABEL,
      inclusions: northeastInclusions('Tawang'),
      exclusions: northeastExclusions('Tawang'),
      image: "/__l5e/assets-v1/7c3e89c9-cddc-4c6a-894d-fdc3baf45b1a/xtsyvoyage-arunachal-pradesh-cover-image.jpeg",
      rating: 4.7,
      category: "cultural",
      location: "Arunachal Pradesh",
      highlights: ["Tawang Monastery — India's Largest", "Bumla Pass — India-China Border (15,200 ft)", "Sela Pass Crossing (13,700 ft)", "Nuranang Waterfall (100m)", "Madhuri Lake (Sangetsar Tso)", "Dirang Hot Springs", "Monpa Tribal Culture & Weaving"],
      bestSeason: "Mar-Oct"
    },
    {
      id: 28,
      title: "Bumla Pass Bike Expedition",
      description: "Epic motorcycle journey to the Indo-China border at 15,200 feet — conquer high-altitude mountain passes through breathtaking Himalayan landscapes.",
      duration: "8 Days",
      difficulty: "Challenging",
    plan: 'arunachal-bike',
    price: fromPrice('arunachal-bike'),
    roomPrice: roomPrice('arunachal-bike'),
    dormWhere: '',
    fixedPrice: true,
    groupSize: 'Price per rider',
    inclusions: northeastInclusions('Arunachal bike'),
    exclusions: northeastExclusions('Arunachal bike'),
      image: "/__l5e/assets-v1/d38fd978-2e2b-4f92-bd70-3e1dcc6f44c8/xtsyvoyage-bumla-pass-bike-expedition.jpeg",
      images: ["/__l5e/assets-v1/d38fd978-2e2b-4f92-bd70-3e1dcc6f44c8/xtsyvoyage-bumla-pass-bike-expedition.jpeg", motorcycleMountainRoadImg],
      rating: 4.7,
      category: "adventure",
      location: "Arunachal Pradesh",
      highlights: ["Ride to Bumla Pass 15,200 ft", "Tawang Monastery Visit", "Sela Pass Crossing", "Indo-China Border Experience", "High Altitude Biking", "Mountain Valley Exploration"],
      bestSeason: "Apr-Oct"
    },
  ],
  "Assam": [
    {
      id: 22,
      title: "Assam Wildlife & Tea Heritage",
      description: "Winter wildlife safaris in Kaziranga followed by aromatic tea garden tours — perfect weather for rhino spotting.",
      duration: "6 Days",
      difficulty: "Easy",
      plan: 'assam-6d',
      price: fromPrice('assam-6d'),
      roomPrice: roomPrice('assam-6d'),
      dormWhere: '',
      fixedPrice: true,
      groupSize: GROUP_LABEL,
      mealsNote: 'Breakfast in Kaziranga; other meals on request',
      inclusions: northeastInclusions('Assam'),
      exclusions: northeastExclusions('Assam'),
      image: assamTeaGardensImg,
      rating: 4.7,
      category: "leisure",
      location: "Assam",
      highlights: ["Two Private Jeep Safaris", "One-Horned Rhino Encounters", "Tea Estate Tours", "Tea Tasting Sessions", "River Island Majuli", "Kamakhya Temple"],
      bestSeason: "Oct-Mar"
    },
  ],
  "Nagaland": [
    {
      id: 23,
      title: "Nagaland Dzukou Valley & Kohima Heritage",
      description: "Trek through the Valley of Flowers of the East and explore Kohima's WWII heritage and vibrant Naga tribal culture.",
      duration: "5 Days",
      difficulty: "Moderate",
      plan: 'nagaland-5d',
      price: fromPrice('nagaland-5d'),
      roomPrice: roomPrice('nagaland-5d'),
      dormWhere: '',
      fixedPrice: true,
      groupSize: GROUP_LABEL,
      inclusions: northeastInclusions('Nagaland'),
      exclusions: northeastExclusions('Nagaland'),
      image: "/__l5e/assets-v1/6b08b14a-b9e7-40cc-a1af-966f16e43a5c/xtsyvoyage-nagaland-cover-image.jpeg",
      rating: 4.7,
      category: "adventure",
      location: "Nagaland",
      highlights: ["Dzukou Valley Trek", "Kohima War Cemetery", "Naga Tribal Villages", "Traditional Cuisine", "Handicraft Markets", "Tribal Dance Performances"],
      bestSeason: "Oct-Mar"
    },
    {
      id: 230,
      title: "Kohima WWII Heritage & Tribal Culture",
      description: "Walk through history at the pivotal WWII battleground and explore the resilient tribal heritage of the Naga people.",
      duration: "4 Days",
      difficulty: "Easy",
      plan: 'kohima-4d',
      price: fromPrice('kohima-4d'),
      roomPrice: roomPrice('kohima-4d'),
      dormWhere: '',
      fixedPrice: true,
      groupSize: GROUP_LABEL,
      inclusions: northeastInclusions('Nagaland'),
      exclusions: northeastExclusions('Nagaland'),
      image: "/__l5e/assets-v1/6b08b14a-b9e7-40cc-a1af-966f16e43a5c/xtsyvoyage-nagaland-cover-image.jpeg",
      rating: 4.7,
      category: "cultural",
      location: "Nagaland",
      highlights: ["Kohima War Cemetery", "State Museum", "Naga Heritage Village", "Traditional Morung Houses", "Local Naga Cuisine", "Handicraft Shopping"],
      bestSeason: "Oct-Mar"
    },
  ],
  "Manipur": [
    {
      id: 24,
      title: "Manipur Loktak Lake Winter Discovery",
      description: "Explore the world's only floating national park during ideal winter conditions — witness dancing deer and floating villages.",
      duration: "4 Days",
      difficulty: "Easy",
    price: "₹24,099",
      image: "/__l5e/assets-v1/360f213d-18c1-4dfc-a77b-5a4343e2de65/xtsyvoyage-umiam-lake.jpeg",
      rating: 4.7,
      category: "leisure",
      location: "Manipur",
      highlights: ["Keibul Lamjao Park Safari", "Sangai Deer Spotting", "Floating Village Visits", "Phumdi Island Exploration", "Traditional Boat Rides", "Ima Keithel Market"],
      bestSeason: "Oct-Mar"
    },
  ],
  "Tripura": [
    {
      id: 26,
      title: "Tripura Heritage & Craft Trail",
      description: "Winter journey through ancient palaces and bamboo craft villages — discover sustainable tribal artisan traditions.",
      duration: "4 Days",
      difficulty: "Moderate",
    price: "₹26,399",
      image: tripuraBambooHeritageImg,
      images: [tripuraBambooHeritageImg, mizoramBambooImg],
      rating: 4.7,
      category: "cultural",
      location: "Tripura",
      highlights: ["Ujjayanta Palace Tour", "Bamboo Craft Workshops", "Tribal Heritage Museums", "Neermahal Water Palace", "Handicraft Village Visits", "Traditional Weaving Demos"],
      bestSeason: "Oct-Mar"
    },
  ],
  "Sikkim": [
    {
      id: 53,
      title: "Pelling Kanchenjunga Winter Views",
      description: "Crystal-clear winter skies reveal stunning Kanchenjunga vistas — perfect season for Himalayan photography and monastery tours.",
      duration: "4 Days",
      difficulty: "Easy",
      plan: 'sikkim-4d',
      price: fromPrice('sikkim-4d'),
      roomPrice: roomPrice('sikkim-4d'),
      dormWhere: '',
      fixedPrice: true,
      groupSize: GROUP_LABEL,
      inclusions: northeastInclusions('Sikkim'),
      exclusions: northeastExclusions('Sikkim'),
      image: "/__l5e/assets-v1/0c7e1c39-db98-4e5d-893c-2f87e0506ca2/xtsyvoyage-sikkim-cover-image.jpeg",
      rating: 4.7,
      category: "leisure",
      location: "Sikkim",
      highlights: ["Kanchenjunga Sunrise", "Buddhist Monasteries", "Sky Walk Glass Bridge", "Khecheopalri Sacred Lake", "Waterfall Hikes", "Traditional Sikkimese Cuisine"],
      bestSeason: "Oct-Mar"
    },
    {
      id: 55,
      title: "North Sikkim Winter Expedition",
      description: "Adventure through snow-kissed valleys and pristine winter landscapes — challenging high-altitude exploration.",
      duration: "7 Days",
      difficulty: "Challenging",
      plan: 'sikkim-7d',
      price: fromPrice('sikkim-7d'),
      roomPrice: roomPrice('sikkim-7d'),
      dormWhere: '',
      fixedPrice: true,
      groupSize: GROUP_LABEL,
      inclusions: northeastInclusions('Sikkim'),
      exclusions: northeastExclusions('Sikkim'),
      image: gurudongmarLakeImg,
      rating: 4.7,
      category: "adventure",
      location: "Sikkim",
      highlights: ["Gurudongmar Sacred Lake", "Yumthang Valley Flowers", "Zero Point Snow", "Lachung Monastery", "Hot Spring Therapy", "High Altitude Acclimatization"],
      bestSeason: "Oct-Mar"
    },
    {
      id: 52,
      title: "Sikkim Peaceful Winter Retreat",
      description: "Tranquil monastery stays and gentle valley walks during peaceful winter months — spiritual rejuvenation in the Himalayas.",
      duration: "4 Days",
      difficulty: "Moderate",
      plan: 'sikkim-4d',
      price: fromPrice('sikkim-4d'),
      roomPrice: roomPrice('sikkim-4d'),
      dormWhere: '',
      fixedPrice: true,
      groupSize: GROUP_LABEL,
      inclusions: northeastInclusions('Sikkim'),
      exclusions: northeastExclusions('Sikkim'),
      image: "/__l5e/assets-v1/0c7e1c39-db98-4e5d-893c-2f87e0506ca2/xtsyvoyage-sikkim-cover-image.jpeg",
      rating: 4.7,
      category: "leisure",
      location: "Sikkim",
      highlights: ["Rumtek Monastery", "Nature Valley Walks", "Mountain Panoramas", "Buddhist Meditation", "Local Homestays", "Organic Farm Visits"],
      bestSeason: "Oct-Mar"
    },
  ],
};

// ============================================
// Indian Himalayas & Heartland Tours
// ============================================

export const heartlandTours: Record<string, TourPackage[]> = {
  "Himachal Pradesh": [
    {
      id: 64,
      title: "Kullu Valley Winter Adventure",
      description: "Mild winter adventures with paragliding, river walks, and orchard tours — perfect blend of thrill and scenic beauty.",
      duration: "4 Days",
      difficulty: "Moderate",
    price: "₹30,999",
      image: kulluValleyAdventureImg,
      rating: 4.7,
      category: "adventure",
      location: "Himachal Pradesh",
      highlights: ["Winter Paragliding", "Beas River Walks", "Apple Orchard Visits", "Hot Spring Therapy", "Kasol Village Cafes", "Mountain Biking Trails"],
      bestSeason: "Oct-Mar"
    },
    {
      id: 63,
      title: "Dharamshala McLeod Ganj Winter",
      description: "Experience Tibetan culture and peaceful mountain life during crisp winter months — meditation and trekking combined.",
      duration: "5 Days",
      difficulty: "Moderate",
    price: "₹36,699",
      image: "/__l5e/assets-v1/b93637a6-a370-4fc0-979f-c3dd0af7e2a1/xtsyvoyage-himachal-yoga-retreat-program.jpeg",
      rating: 4.7,
      category: "cultural",
      location: "Himachal Pradesh",
      highlights: ["Dalai Lama Temple Complex", "Tibetan Cultural Institute", "Triund Winter Trek", "Bhagsu Waterfall", "Norbulingka Monastery", "Tibetan Cuisine Workshops"],
      bestSeason: "Oct-Mar"
    },
  ],
  "Uttarakhand": [
    {
      id: 33,
      title: "Nainital Winter Lake Serenity",
      description: "Peaceful winter escape to pristine mountain lakes — colonial charm meets Kumaon hills beauty in perfect weather.",
      duration: "4 Days",
      difficulty: "Easy",
    price: "₹28,699",
      image: nainitalLakeImg,
      rating: 4.7,
      category: "leisure",
      location: "Uttarakhand",
      highlights: ["Naini Lake Boating", "Snow View Ropeway", "Mall Road Shopping", "Naina Devi Temple", "Eco Cave Gardens", "Winter Birdwatching"],
      bestSeason: "Oct-Mar"
    },
    {
      id: 31,
      title: "Char Dham Winter Pilgrimage Prep",
      description: "Pre-season sacred sites exploration and winter yoga retreats — spiritual preparation in Himalayan foothills.",
      duration: "8 Days",
      difficulty: "Moderate",
    price: "₹53,999",
      image: charDhamYatraImg,
      rating: 4.7,
      category: "cultural",
      location: "Uttarakhand",
      highlights: ["Rishikesh Yoga Ashrams", "Haridwar Ganga Aarti", "Temple Circuit Tours", "Spiritual Discourses", "Meditation Retreats", "Himalayan Views"],
      bestSeason: "Oct-Mar"
    },
  ],
  "Tamil Nadu": [
    {
      id: 81,
      title: "Grand Tamil Nadu Temple Circuit — Premium Heritage",
      description: "Ten days through Tamil Nadu's great temples: Kanchipuram, Mahabalipuram, Chidambaram, Thanjavur, Srirangam, Madurai and Rameswaram.",
      duration: "10 Days",
      difficulty: "Moderate",
    price: "₹60,899",
      image: "/__l5e/assets-v1/3da9920c-c410-4511-aaa0-414c6bc6cbcc/xtsyvoyage-dravidian-architecture-masterclass.jpeg",
      rating: 4.7,
      category: "cultural",
      location: "Tamil Nadu",
      highlights: ["Meenakshi Temple Madurai", "Brihadeeswara Temple Thanjavur", "Rameswaram", "Shore Temple Mahabalipuram", "Srirangam", "Pondicherry stop"],
      bestSeason: "Oct-Mar"
    },
    {
      id: 82,
      title: "Sacred Temples of South India — 9 Day Spiritual Journey",
      h1: "A 9-Day Spiritual Journey Through South India's Sacred Temples",
      description: "Nine days across South India's sacred temples: Tirupati, Kanchipuram, Mahabalipuram, Chidambaram, Thanjavur, Kumbakonam, Madurai and Rameswaram.",
      duration: "9 Days",
      difficulty: "Easy",
    price: "₹53,999",
      image: "/__l5e/assets-v1/7f13bec0-f4d9-43e3-9b1b-ed856f31075c/xtsyvoyage-bhutan-mindful-kingdom-journey.jpeg",
      rating: 4.7,
      category: "cultural",
      location: "Tamil Nadu",
      highlights: ["Tirupati Venkateswara Temple", "Kanchipuram temples", "Mahabalipuram Shore Temple", "Brihadeeswara Temple Thanjavur", "Meenakshi Temple Madurai", "Rameswaram"],
      bestSeason: "Oct-Mar"
    },
    {
      id: 84,
      title: "Dravidian Architecture Masterclass",
      description: "Ten days following Tamil temple architecture from the Pallavas to the Pandyas. A specialist architecture guide can be arranged and is quoted separately.",
      duration: "10 Days",
      difficulty: "Moderate",
    price: "₹54,999",
      image: "/__l5e/assets-v1/3da9920c-c410-4511-aaa0-414c6bc6cbcc/xtsyvoyage-dravidian-architecture-masterclass.jpeg",
      rating: 4.7,
      category: "educational",
      location: "Tamil Nadu",
      highlights: ["UNESCO World Heritage temples", "Mahabalipuram rock-cut monuments", "Kanchipuram Pallava temples", "Thanjavur, Darasuram and Gangaikonda Cholapuram", "Madurai gopurams", "Specialist guide on request"],
      bestSeason: "Oct-Mar"
    },
    {
      id: 83,
      title: "Kodaikanal Winter Hill Retreat",
      description: "Three days in Kodaikanal from Madurai: the lake, Coaker's Walk, Pillar Rocks and the pine forests of the Palani hills.",
      duration: "3 Days",
      difficulty: "Easy",
    price: "₹20,999",
      image: "/__l5e/assets-v1/3da9920c-c410-4511-aaa0-414c6bc6cbcc/xtsyvoyage-dravidian-architecture-masterclass.jpeg",
      rating: 4.7,
      category: "leisure",
      location: "Tamil Nadu",
      highlights: ["Kodai Lake", "Coaker's Walk", "Bryant Park", "Pillar Rocks", "Pine forest", "Homemade chocolate shops"],
      bestSeason: "Oct-Mar"
    },
  ],
  "Kerala": [
    {
      id: 71,
      title: "Kerala Winter Backwaters Paradise",
      description: "Five days from Kochi: Fort Kochi, a private houseboat night at Alleppey, the Kumarakom backwaters and Munnar's tea hills.",
      duration: "5 Days",
      difficulty: "Easy",
    price: "₹28,999",
      image: "/__l5e/assets-v1/3da9920c-c410-4511-aaa0-414c6bc6cbcc/xtsyvoyage-dravidian-architecture-masterclass.jpeg",
      rating: 4.7,
      category: "leisure",
      location: "Kerala",
      highlights: ["Private houseboat night at Alleppey", "Fort Kochi walk", "Kumarakom Bird Sanctuary", "Munnar tea hills", "Vembanad Lake sunset", "Village canals"],
      bestSeason: "Oct-Mar"
    },
    {
      id: 73,
      title: "Thekkady Wildlife & Spice Winter",
      description: "Three days in Thekkady: Periyar Lake, spice gardens and forest walks in the cardamom hills. Boat rides and guided walks are booked for you and paid for separately.",
      duration: "3 Days",
      difficulty: "Easy",
    price: "₹22,899",
      image: "/__l5e/assets-v1/91241911-20fb-4045-b5e9-9dee9e502947/xtsyvoyage-northeast-ecological-immersion.jpeg",
      rating: 4.7,
      category: "leisure",
      location: "Kerala",
      highlights: ["Periyar Lake", "Spice plantation walk", "Cardamom and pepper trails", "Forest walks, on request", "Spice market"],
      bestSeason: "Oct-Mar"
    },
  ],
};

// ============================================
// International Tours (NEW)
// ============================================

export const internationalTours: Record<string, TourPackage[]> = {
  "Southeast Asia": [
    {
      id: 301,
      title: "Vietnam Discovery Trail",
      description: "From Hanoi's ancient quarters to Ha Long Bay's limestone karsts and Hoi An's lantern-lit streets — a curated journey through Vietnam's cultural heartbeat.",
      duration: "10 Days",
      difficulty: "Easy",
      price: "₹86,199",
      image: "https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=800&q=80",
      rating: 4.7,
      category: "cultural",
      location: "Vietnam",
      highlights: ["Hanoi Old Quarter Walking Tour", "Ha Long Bay Overnight Cruise", "Hoi An Lantern Festival", "Vietnamese Cooking Class", "Cu Chi Tunnels History", "Mekong Delta Exploration"],
      bestSeason: "Oct-Apr",
      international: true,
      visaInfo: "E-Visa Available",
      groupSize: "8-14 people",
      region: "Southeast Asia"
    },
    {
      id: 302,
      title: "Thailand Nature & Culture Escape",
      description: "Beyond the beaches — explore Chiang Mai's temple trails, Krabi's emerald pools, and authentic Thai village life curated the XTSY way.",
      duration: "8 Days",
      difficulty: "Easy",
      price: "₹74,699",
      image: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800&q=80",
      rating: 4.7,
      category: "cultural",
      location: "Thailand",
      highlights: ["Chiang Mai Temple Circuit", "Doi Inthanon National Park", "Krabi Emerald Pool Trek", "Thai Cooking School", "Elephant Sanctuary Visit", "Night Bazaar Culture"],
      bestSeason: "Nov-Mar",
      international: true,
      visaInfo: "Visa-Free for Indians (60 days)",
      groupSize: "8-15 people",
      region: "Southeast Asia"
    },
    {
      id: 303,
      title: "Bali Wellness & Culture Retreat",
      description: "Yoga at sunrise over rice terraces, temple ceremonies, and holistic wellness — Bali as it was meant to be experienced, not as a party island.",
      duration: "7 Days",
      difficulty: "Easy",
      price: "₹68,899",
      image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80",
      rating: 4.7,
      category: "leisure",
      location: "Bali, Indonesia",
      highlights: ["Ubud Rice Terrace Yoga", "Tirta Empul Water Temple", "Traditional Balinese Healing", "Tegallalang Rice Terraces", "Mount Batur Sunrise Trek", "Artisan Village Workshops"],
      bestSeason: "Apr-Oct",
      international: true,
      visaInfo: "Visa on Arrival",
      groupSize: "8-12 people",
      region: "Southeast Asia"
    },
  ],
  "South Asia & Near Abroad": [
    {
      id: 304,
      title: "Nepal Himalayan Culture & Trek Lite",
      description: "Kathmandu's living heritage meets Pokhara's serene lakeside — gentle treks with Annapurna views without the extreme altitude.",
      duration: "7 Days",
      difficulty: "Moderate",
      price: "₹43,599",
      image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&q=80",
      rating: 4.7,
      category: "adventure",
      location: "Nepal",
      highlights: ["Kathmandu Durbar Square", "Swayambhunath Stupa", "Pokhara Lakeside", "Poon Hill Sunrise Trek", "Annapurna South and Machapuchare Views", "Nepali Thali Experience"],
      bestSeason: "Oct-Apr",
      international: true,
      visaInfo: "No visa for Indians (passport or Voter ID); visa on arrival for most other nationalities",
      groupSize: "Your own group of 6 to 12",
      region: "South Asia"
    },
    {
      id: 305,
      title: "Bhutan Mindful Kingdom Journey",
      description: "The last Shangri-La — Paro's Tiger's Nest, Thimphu's fortress monasteries, and Punakha's river valleys in the world's happiest country.",
      duration: "6 Days",
      difficulty: "Moderate",
      price: "₹97,699",
      image: "/__l5e/assets-v1/7f13bec0-f4d9-43e3-9b1b-ed856f31075c/xtsyvoyage-bhutan-mindful-kingdom-journey.jpeg",
      rating: 4.7,
      category: "cultural",
      location: "Bhutan",
      highlights: ["Tiger's Nest Monastery Trek", "Thimphu Dzong Fortress", "Punakha Valley Exploration", "Bhutanese Archery Session", "Prayer Flag Planting", "Farm-to-Table Bhutanese Cuisine"],
      bestSeason: "Mar-May, Sep-Nov",
      international: true,
      visaInfo: "No visa for Indians: entry permit and SDF ₹1,200/night; others need a visa through a licensed operator",
      groupSize: "Your own group of 6 to 10",
      region: "South Asia"
    },
    {
      id: 306,
      title: "Sri Lanka Heritage & Wildlife Loop",
      description: "Ancient kingdoms, leopard safaris, and misty tea hills — Sri Lanka's extraordinary diversity compressed into one curated loop.",
      duration: "8 Days",
      difficulty: "Easy",
      price: "₹65,499",
      image: "/__l5e/assets-v1/91241911-20fb-4045-b5e9-9dee9e502947/xtsyvoyage-northeast-ecological-immersion.jpeg",
      rating: 4.7,
      category: "cultural",
      location: "Sri Lanka",
      highlights: ["Sigiriya Rock Fortress", "Yala National Park Safari", "Nuwara Eliya Tea Trails", "Temple of the Tooth", "Galle Fort Heritage Walk", "Train Through Hill Country"],
      bestSeason: "Dec-Apr",
      international: true,
      visaInfo: "E-Visa Available",
      groupSize: "8-14 people",
      region: "South Asia"
    },
  ],
  "Experiential International": [
    {
      id: 307,
      title: "Turkey History & Landscape Route",
      description: "Istanbul's Byzantine grandeur meets Cappadocia's surreal balloon-dotted skies — a journey through millennia of civilisation.",
      duration: "9 Days",
      difficulty: "Easy",
      price: "₹1,12,599",
      image: "https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?w=800&q=80",
      rating: 4.7,
      category: "cultural",
      location: "Turkey",
      highlights: ["Hagia Sophia & Blue Mosque", "Cappadocia Hot Air Balloon", "Underground City Exploration", "Bosphorus Cruise", "Turkish Hammam Experience", "Grand Bazaar Heritage Walk"],
      bestSeason: "Apr-Jun, Sep-Nov",
      international: true,
      visaInfo: "E-Visa Available",
      groupSize: "8-14 people",
      region: "Europe & Beyond"
    },
    {
      id: 308,
      title: "Morocco Culture & Desert Caravan",
      description: "Marrakech's medina maze, Atlas Mountain villages, and a night under Saharan stars — North Africa's most immersive experience.",
      duration: "8 Days",
      difficulty: "Moderate",
      price: "₹1,03,399",
      image: "https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?w=800&q=80",
      rating: 4.7,
      category: "adventure",
      location: "Morocco",
      highlights: ["Marrakech Medina & Souks", "Atlas Mountain Trek", "Sahara Desert Camp Night", "Camel Caravan Experience", "Fes Tanneries Visit", "Moroccan Cooking Class"],
      bestSeason: "Mar-May, Sep-Nov",
      international: true,
      visaInfo: "Visa-Free for Indians (90 days)",
      groupSize: "8-12 people",
      region: "Africa"
    },
    {
      id: 309,
      title: "Georgia Wine & Mountains Trail",
      description: "Europe's most surprising destination — ancient winemaking traditions, Caucasus mountain villages, and Tbilisi's eclectic charm.",
      duration: "7 Days",
      difficulty: "Easy",
      price: "₹80,399",
      image: "https://images.unsplash.com/photo-1565008576549-57569a49371d?w=800&q=80",
      rating: 4.7,
      category: "cultural",
      location: "Georgia",
      highlights: ["Tbilisi Old Town Walking", "Kakheti Wine Region", "Kazbegi Mountain Views", "Georgian Supra Feast", "Cave Monastery Visit", "Natural Hot Springs"],
      bestSeason: "May-Oct",
      international: true,
      visaInfo: "E-Visa Available",
      groupSize: "8-14 people",
      region: "Europe & Beyond"
    },
  ],
};

// ============================================
// Couple Luxury Packages (Experience by XTSY stay)
// ============================================

const _coupleLuxuryTours: TourPackage[] = [
  {
    id: 601,
    title: "Romantic Meghalaya Escape",
    description: "Six private days for two: Shillong, the Cherrapunji waterfalls, Mawlynnong, a riverside tent by the Umngot and a last night in Guwahati. Stay in a private room, or choose Experience by XTSY for the Shillong nights.",
    duration: "5 Nights / 6 Days",
    difficulty: "Easy",
    price: rupees(couplePrice('6d-escape').room / 2),
    suitePrice: rupees(couplePrice('6d-escape').suite / 2),
    fixedPrice: true,
    inclusions: COUPLE_INCLUSIONS,
    exclusions: COUPLE_EXCLUSIONS,
    // The reviewed couple photo shown on the card; the old night-sky suite image implied a starry view (photo audit, 4 Dec 2026).
    image: "/img/pl/couple-meghalaya-1-1280.webp",
    rating: 4.7,
    category: "leisure",
    location: "Meghalaya",
    highlights: ["Private room or Experience by XTSY in Shillong", "Cherrapunji Waterfalls & Garden of Caves", "Mawlynnong & Living Root Bridge", "Riverside tent for two by the Umngot", "Kamakhya Temple in Guwahati", "Candlelight dinner on request"],
    bestSeason: "Oct-Mar",
    exclusive: true,
    groupSize: "2 people (Couples only)"
  },
  {
    id: 602,
    title: "Meghalaya Honeymoon Cloud Retreat",
    description: "Five private days for two, with all four nights in Shillong and day trips to Dawki and Cherrapunji. Stay in a private room, or choose Experience by XTSY, the panoramic glass suite.",
    duration: "4 Nights / 5 Days",
    difficulty: "Easy",
    price: rupees(couplePrice('5d').room / 2),
    suitePrice: rupees(couplePrice('5d').suite / 2),
    fixedPrice: true,
    inclusions: COUPLE_INCLUSIONS,
    exclusions: COUPLE_EXCLUSIONS,
    image: "/__l5e/assets-v1/60345ea5-fa2a-4808-a494-1b8b1261d0bb/xtsyvoyage-meghalaya-cover-image.jpeg",
    rating: 4.7,
    category: "leisure",
    location: "Meghalaya",
    highlights: ["Four nights in Shillong", "Private room or Experience by XTSY", "Dawki day trip", "Cherrapunji waterfalls day trip", "Shillong city and Laitlum", "Candlelight dinner and photography on request"],
    bestSeason: "Oct-Mar",
    exclusive: true,
    groupSize: "2 people (Couples only)"
  },
  {
    id: 603,
    title: "Meghalaya Adventure Couple Circuit",
    description: "Seven private days for two who like to walk: the double-decker root bridge trek, Mawsmai Cave, a riverside tent and the Jaintia Hills waterfalls. Stay in a private room in Shillong, or choose Experience by XTSY.",
    duration: "6 Nights / 7 Days",
    difficulty: "Moderate",
    price: rupees(couplePrice('7d').room / 2),
    suitePrice: rupees(couplePrice('7d').suite / 2),
    fixedPrice: true,
    inclusions: COUPLE_INCLUSIONS,
    exclusions: COUPLE_EXCLUSIONS,
    image: "/__l5e/assets-v1/9600c514-c11c-4166-8a2c-6cc2fc724ba8/xtsyvoyage-nongriat-double-decker-root-bridge.jpeg",
    rating: 4.7,
    category: "adventure",
    location: "Meghalaya",
    highlights: ["Private room or Experience by XTSY in Shillong", "Double Decker Root Bridge Trek", "Riverside tent for two by the Umngot", "Mawsmai Cave", "Phe Phe and Krang Suri Falls", "Bonfire Night at the Hostel"],
    bestSeason: "Oct-Mar",
    exclusive: true,
    groupSize: "2 people (Couples only)"
  },
];

export const coupleLuxuryTours = _coupleLuxuryTours.map(mergeItinerary);

// ============================================
// Solo Traveller & Bike Tours
// ============================================

const _soloAndBikeTours: TourPackage[] = [
  {
    id: 701,
    title: "XTSY Solo Traveller Pass — Meghalaya",
    description: "A 5-day Meghalaya trip planned for one traveller: nights at XTSY Travellers Hostel in New Shillong (a mixed dorm bed or a private room) and stays from XTSY's accommodation network further out, a self-drive Royal Enfield for the route, and the XTSY desk on WhatsApp 24/7.",
    duration: "5 Days",
    difficulty: "Easy",
    plan: 'solo-5d',
    price: fromPrice('solo-5d'),
    roomPrice: roomPrice('solo-5d'),
    fixedPrice: true,
    image: dawkiCrystalClearImg,
    rating: 4.7,
    category: "adventure",
    location: "Meghalaya",
    highlights: ["XTSY Travellers Hostel base in New Shillong", "Stays from XTSY's accommodation network", "Self-drive Royal Enfield, car or cab", "24/7 WhatsApp Support", "Dorm Bed or Private Room", "Bonfire Evenings with Other Travellers"],
    bestSeason: "Oct-Mar",
    groupSize: SOLO_LABEL,
    ownTransport: true,
    inclusions: SOLO_INCLUSIONS,
    exclusions: SOLO_EXCLUSIONS,
    faqs: [
      { q: "Is the Solo Traveller Pass a group tour?", a: "No. It is planned for one traveller and runs on your dates. You can meet other travellers at the hostel and around the nightly bonfire, but you are not tied to a group." },
      { q: "Where do I stay?", a: "In New Shillong at XTSY Travellers Hostel, in a dorm bed or a private room. Nights further out, for example near Cherrapunji or Dawki, are in stays from XTSY's accommodation network, arranged by the desk." },
      { q: "Is Meghalaya safe for solo and women travellers?", a: "Meghalaya is one of the easier Northeast states to travel alone, and the XTSY desk stays on WhatsApp through the trip. Use registered cabs, carry cash for villages, and avoid the root-bridge and canyon trails after dark." },
      { q: "Do I need a permit?", a: "No Inner Line Permit is needed for Meghalaya. Foreign nationals should carry passport copies for the Dawki border area." },
      { q: "When is the best time to go?", a: "October to March for clear skies and clear water at Dawki. The monsoon (June to September) fills the waterfalls but makes trails slippery." },
    ],
  },
  {
    id: 702,
    title: "NE India Solo Bike Circuit — Meghalaya",
    description: "A 6-day Royal Enfield ride through Meghalaya, planned around one rider. The price covers the motorcycle and your stays; riding gear and a back-up vehicle can be added.",
    duration: "6 Days",
    difficulty: "Challenging",
    plan: 'meghalaya-bike',
    price: fromPrice('meghalaya-bike'),
    roomPrice: roomPrice('meghalaya-bike'),
    dormWhere: 'Shillong',
    fixedPrice: true,
    groupSize: 'Price per rider',
    inclusions: northeastInclusions('Meghalaya bike'),
    exclusions: northeastExclusions('Meghalaya bike'),
    image: bumlaPassBikeExpeditionImg,
    rating: 4.7,
    category: "adventure",
    location: "Meghalaya",
    highlights: ["Royal Enfield through the Khasi Hills", "Route planned day by day", "Back-up vehicle on request", "Scenic highway stops", "Evenings by the bonfire in New Shillong"],
    bestSeason: "Oct-Mar",
  },
  {
    id: 703,
    title: "Arunachal Bike Expedition — Solo Friendly",
    description: "A motorcycle journey through Arunachal over Sela Pass to Tawang and Bumla Pass, planned for solo riders. The price covers the motorcycle and your stays; riding gear and a back-up vehicle can be added.",
    duration: "8 Days",
    difficulty: "Challenging",
    plan: 'arunachal-bike',
    price: fromPrice('arunachal-bike'),
    roomPrice: roomPrice('arunachal-bike'),
    dormWhere: '',
    fixedPrice: true,
    groupSize: 'Price per rider',
    inclusions: northeastInclusions('Arunachal bike'),
    exclusions: northeastExclusions('Arunachal bike'),
    image: "/__l5e/assets-v1/d38fd978-2e2b-4f92-bd70-3e1dcc6f44c8/xtsyvoyage-bumla-pass-bike-expedition.jpeg",
    rating: 4.7,
    category: "adventure",
    location: "Arunachal Pradesh",
    highlights: ["Sela Pass 13,700 ft Crossing", "Tawang Monastery Visit", "Bumla Pass Border Ride", "Back-up vehicle on request", "Route planned for solo riders", "Royal Enfield roads"],
    bestSeason: "Apr-Oct",
  },
  {
    id: 704,
    title: "Solo Female Traveller — NE Cultural Trail",
    description: "A 5-day cultural trip planned for one woman travelling alone: nights at XTSY Travellers Hostel in New Shillong (mixed dorm or a private room) and stays from XTSY's accommodation network further out, a self-drive Royal Enfield for the route, a woman guide on request where one can be arranged, and the XTSY desk on WhatsApp 24/7.",
    duration: "5 Days",
    difficulty: "Easy",
    plan: 'solo-5d',
    price: fromPrice('solo-5d'),
    roomPrice: roomPrice('solo-5d'),
    fixedPrice: true,
    image: "/__l5e/assets-v1/b9108ec6-9694-454d-a8b0-1a63e16f8520/xtsyvoyage-arunachal-winter-cultural-festival.jpeg",
    rating: 4.7,
    category: "cultural",
    location: "Northeast India",
    highlights: ["Dorm Bed or Private Room at XTSY", "Stays from XTSY's Accommodation Network", "Woman Guide on Request", "Cultural Workshop Access", "24/7 WhatsApp Support", "Bonfire Evenings with Other Travellers"],
    bestSeason: "Oct-Mar",
    groupSize: SOLO_LABEL,
    ownTransport: true,
    inclusions: SOLO_INCLUSIONS,
    exclusions: SOLO_EXCLUSIONS
  },
];

export const soloAndBikeTours = _soloAndBikeTours.map(mergeItinerary);

// ============================================
// RE Himalayan Expedition (Premium)
// ============================================

import reHimalayanNepalExpedition from "@/assets/re-himalayan-expedition-cover.jpg";

export const reHimalayanExpedition: TourPackage = {
  id: 500,
  title: "Tri-Nation Himalayan Motorbike Expedition",
  description: "A 12–15 day Royal Enfield ride through Arunachal Pradesh and Nagaland, with border sightseeing at Bumla Pass on the India–China border and at the Bhutan gate in Samdrup Jongkhar. Sela Pass, Tawang, Kohima and Khonoma on one ride.",
  duration: "12-15 Days",
  difficulty: "Challenging",
  price: "₹1,83,899",
  image: reHimalayanNepalExpedition,
  rating: 4.7,
  category: "adventure",
  location: "Arunachal Pradesh, Nagaland",
  highlights: ["Royal Enfield Himalayan Bike", "Sela Pass 13,700 ft", "Bumla Pass on the India–China border", "Bhutan border gate at Samdrup Jongkhar", "Tawang Monastery", "Kohima and Khonoma, Nagaland"],
  bestSeason: "Oct-Mar",
  exclusive: true,
  groupSize: "Your own group of 6 to 10 riders",
  inclusions: [
    "Royal Enfield Himalayan for the full ride",
    "Riding gear: helmet, jacket, gloves and knee guards",
    "Back-up vehicle for luggage, with a mechanic and spares",
    "Hotels on twin sharing through the route",
    "Breakfast and dinner on riding days",
    "Help with the Arunachal and Nagaland Inner Line Permits and the Bumla Pass clearance",
    "Road captain and the XTSY desk on WhatsApp throughout",
  ],
  exclusions: [
    "Flights or trains to Guwahati and back",
    "Fuel (planned and shared at cost unless agreed otherwise)",
    "Permit fees and any vehicle taxi to Bumla if the Army asks for one",
    "Lunches, drinks and personal expenses",
    "Damage to the motorcycle, and travel and medical insurance",
  ],
  faqs: [
    { q: "Which countries does the ride cover?", a: "The ride stays in India, through Assam, Arunachal Pradesh and Nagaland. The three nations are the borders you see: China at Bumla Pass above Tawang, and Bhutan at the border gate in Samdrup Jongkhar. Crossing into Bhutan is not part of the ride." },
    { q: "How experienced do I need to be?", a: "You should be comfortable riding a 400–450 cc motorcycle for 6–8 hours a day on mountain roads with hairpins and broken stretches, including Sela Pass at about 13,700 ft. This is not a first long ride." },
    { q: "Which permits do Indian riders need?", a: "An Inner Line Permit for Arunachal Pradesh and another for Nagaland. Bumla Pass needs a separate clearance from the Deputy Commissioner's office in Tawang and the Indian Army, arranged in Tawang the day before. Carry your driving licence, ID and the bike's RC, insurance and PUC. Rules change, so the desk confirms each one before the ride." },
    { q: "Can foreign nationals join?", a: "Foreign nationals need a Protected Area Permit for Arunachal Pradesh and Nagaland. Bumla Pass clearance may not be available to foreign nationals, so tell the desk your nationality when you enquire." },
    { q: "Is Bumla Pass always open?", a: "No. Bumla is at about 15,000 ft and the Army can close it for snow, weather or other reasons, sometimes at short notice. If it is closed on the day, the plan switches to other sights around Tawang." },
    { q: "When does it run?", a: "October to March, when skies are clearest. Snow can close Sela or Bumla in mid-winter, so the order of days is fixed with the desk close to the date." },
  ],
};

// ============================================
// Filter Utilities
// ============================================

const NORTHEAST_LOCATIONS = ['Northeast India', 'Arunachal Pradesh', 'Assam', 'Nagaland', 'Manipur', 'Tripura', 'Mizoram', 'Sikkim'];
/** The expansion regions, in the order the owner wants them shown after the Northeast. */
const EXPANSION_LOCATIONS = ['Kerala', 'Himachal Pradesh', 'Tamil Nadu'];

/**
 * Listing order everywhere tours are shown: Meghalaya first, then the rest of the Northeast,
 * then Kerala, Himachal & Spiti and Tamil Nadu (temple circuits last within them), then other
 * Indian states, then international. The sort is stable, so each group keeps its own order.
 */
/** Pilgrimage-style temple circuits (not tours that merely visit a temple). */
export const isTempleCircuit = (t: Pick<TourPackage, 'title'>): boolean =>
  /temple (trail|circuit)|temples of|sthalam|navagraha|chola temples|char dham/i.test(t.title);

const tourRank = (t: TourPackage): number => {
  if (t.location === 'Meghalaya') return 0;
  if (NORTHEAST_LOCATIONS.includes(t.location)) return 1;
  const e = EXPANSION_LOCATIONS.indexOf(t.location);
  if (e >= 0) return 2 + e * 0.1 + (isTempleCircuit(t) ? 0.05 : 0);
  if (t.international || /,/.test(t.location)) return 4;
  return 3;
};

export const sortToursForDisplay = (tours: TourPackage[]): TourPackage[] =>
  tours.map((t, i) => ({ t, i })).sort((a, b) => tourRank(a.t) - tourRank(b.t) || a.i - b.i).map(({ t }) => t);

export const getAllTours = (): TourPackage[] => {
  const northeast = Object.values(northeastTours).flat().map(mergeItinerary);
  const heartland = Object.values(heartlandTours).flat().map(mergeItinerary).map(withSouthPrice);
  const international = Object.values(internationalTours).flat().map(mergeItinerary);
  const expansion = indiaExpansionTours.map(mergeItinerary);
  // Owner, 10 Dec 2026: out-of-region tours dropped (removedPages.ts); their addresses 301.
  return sortToursForDisplay([...exclusiveTours, ...coupleLuxuryTours, ...soloAndBikeTours, ...northeast, ...expansion, ...heartland, ...international, mergeItinerary(reHimalayanExpedition)].filter((t) => !isDroppedTourSlug(t.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''))));
};

export const filterTours = (tours: TourPackage[], filters: TravelFilters): TourPackage[] => {
  return tours.filter(tour => {
    if (filters.destination === "india" && tour.international) return false;
    if (filters.destination === "international" && !tour.international) return false;
    if (filters.theme !== "all" && tour.category !== filters.theme) return false;

    if (filters.duration !== "all") {
      const days = parseInt(/(\d+)\s*days?/i.exec(tour.duration)?.[1] ?? tour.duration);
      if (filters.duration === "short" && days > 3) return false;
      if (filters.duration === "medium" && (days < 4 || days > 7)) return false;
      if (filters.duration === "long" && days < 8) return false;
    }

    if (filters.budget !== "all") {
      const price = parseInt(tour.price.replace(/[^\d]/g, ''));
      if (filters.budget === "budget" && price > 20000) return false;
      if (filters.budget === "mid" && (price < 20000 || price > 50000)) return false;
      if (filters.budget === "premium" && price < 50000) return false;
    }

    if (filters.season !== "all") {
      const season = tour.bestSeason.toLowerCase();
      if (filters.season === "winter" && !season.includes("oct") && !season.includes("nov") && !season.includes("dec") && !season.includes("jan") && !season.includes("feb") && !season.includes("mar")) return false;
      if (filters.season === "summer" && !season.includes("apr") && !season.includes("may")) return false;
      if (filters.season === "monsoon" && !season.includes("jun") && !season.includes("jul") && !season.includes("aug") && !season.includes("sep")) return false;
      if (filters.season === "spring" && !season.includes("mar") && !season.includes("apr")) return false;
    }

    return true;
  });
};
