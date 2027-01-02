/**
 * Last-Minute / Same-Day SEO Pages
 * High-intent programmatic pages targeting immediate booking queries
 */
import type { SEOPageData } from './seoPages';
import { publicRate } from './publicRates';
const inr = (id: string) => `₹${publicRate(id).toLocaleString('en-IN')}`;
import { BOOKING_POLICY_ANSWER, BOOKING_POLICY_TEXT, HOSTEL_POLICIES } from '@/data/hostelPolicies';
import { BOOKING_URL } from '@/data/booking';

const today = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

export const LAST_MINUTE_SEO_PAGES: SEOPageData[] = [
  {
    slug: 'hostels-in-shillong-today',
    category: 'hostels',
    title: `Hostels in Shillong Available Today (${today}) | Book Now`,
    metaDescription: `Find hostels available in Shillong today. Dorm beds from ${inr('8-bed-mixed-dorm')}/night, private rooms from ${inr('king-double-room')}. The desk confirms availability on WhatsApp at XTSY.`,
    h1: `Hostels Available in Shillong Today`,
    intro: `Looking for a hostel in Shillong right now? Send your dates and the XTSY desk confirms on WhatsApp whether a bed or room is free tonight. From budget dorm beds starting at ${inr('8-bed-mixed-dorm')}/night to private king rooms at ${inr('king-double-room')}/night.`,
    sections: [
      {
        heading: 'Available Right Now',
        content: `We confirm availability for tonight on WhatsApp, usually within minutes. Don't miss out — beds fill up fast, especially on weekends and during festivals. Book directly with the desk.`,
        listItems: [
          `8-Bed Mixed Dorm — ${inr('8-bed-mixed-dorm')}/night (8 beds)`,
          `6-Bed Standard Dorm, no lockers — ${inr('6-bed-standard-dorm')}/night (14 beds)`,
          `6-Bed Mixed Dorm — ${inr('6-bed-mixed-dorm')}/night (18 beds)`,
          `4-Bed Female Deluxe Dorm — ${inr('4-bed-female-only-dorm')}/night`,
          `King Room with Mountain View — ${inr('king-double-room')}/night (2 rooms)`,
          `Triple Room — ${inr('triple-room')}/night (1 room)`,
          `Experience by XTSY — ${inr('xtsy-270')}/night (1 suite)`,
        ],
      },
      {
        heading: 'Why Book Direct with XTSY?',
        content: `Booking directly through xtsy.one guarantees you the lowest price, instant confirmation via WhatsApp, and no hidden fees. Unlike OTAs, we don't charge commission — savings we pass directly to you.`,
        listItems: [
          'Direct desk support on WhatsApp',
          'Instant WhatsApp confirmation',
          `${BOOKING_POLICY_TEXT.payment} Non-refundable; bookings made within ${HOSTEL_POLICIES.modificationCutoffDays} days of check-in cannot be changed`,
          'Availability confirmed by the desk before you pay',
        ],
      },
      {
        heading: 'Getting to XTSY from Guwahati',
        content: `XTSY is on Mawdiangdiang Road, New Shillong Township, Shillong — a road trip up from Guwahati Airport. Shared taxis run every 30 minutes from ISBT Guwahati. We can also arrange private airport transfers for guests.`,
      },
    ],
    faqs: [
      { question: 'Can I book a hostel in Shillong for tonight?', answer: "Yes, if a bed is free. Tap Book now on xtsy.one to see live availability and the full price for your dates, and book there. Arrive before the gate closes at 11:30 PM." },
      { question: 'What is the best budget-friendly hostel bed in Shillong today?', answer: `The most affordable option is our 8-Bed Mixed Dormitory at ${inr('8-bed-mixed-dorm')}/night. It includes Wi-Fi, hot water, locker storage, and access to all common areas.` },
      { question: 'Is walk-in available at XTSY?', answer: 'Walk-ins are welcome subject to availability. However, we recommend booking online to guarantee your spot, especially during peak season.' },
    ],
    schemaType: 'Hostel',
    relatedSlugs: ['shillong-last-minute-stays', 'shillong-stay-tonight', 'best-hostel-in-shillong', 'budget-hostel-shillong'],
    ctaText: 'Book Now for Tonight',
    ctaLink: BOOKING_URL,
    keywords: ['hostels in shillong today', 'shillong hostel available now', 'hostel booking shillong tonight', 'last minute hostel shillong'],
  },
  {
    slug: 'shillong-last-minute-stays',
    category: 'accommodation',
    title: `Last Minute Stays in Shillong — Available Now (${today})`,
    metaDescription: `Need a last-minute stay in Shillong? Rooms and dorms from ${inr('8-bed-mixed-dorm')}/night at XTSY Travellers Hostel; the desk confirms availability on WhatsApp.`,
    h1: 'Last Minute Stays in Shillong',
    intro: `Spontaneous trip to Shillong? We've got you covered. XTSY Travellers Hostel takes same-day enquiries. Send your dates and the desk confirms on WhatsApp what is free tonight.`,
    sections: [
      {
        heading: 'Book in 30 Seconds',
        content: `Our streamlined booking process gets you confirmed in moments. Select your dates, choose your room, enter basic details — done. Confirmation arrives on WhatsApp instantly.`,
      },
      {
        heading: 'Tonight\'s Best Deals',
        content: `Last-minute travellers can book our current published rates. Dorm beds start at ${inr('8-bed-mixed-dorm')}/night, and private rooms with king beds are available from ${inr('king-double-room')}/night.`,
        listItems: [
          `Dorm beds from ${inr('8-bed-mixed-dorm')}/night`,
          `Private rooms from ${inr('king-double-room')}/night`,
          `Luxury Experience by XTSY from ${inr('xtsy-270')}/night`,
          'The price shown is the full price; no GST is added',
        ],
      },
      {
        heading: 'What\'s Nearby',
        content: `XTSY is on Mawdiangdiang Road in New Shillong Township, near NIFT Shillong, IIM Shillong and NEIGRIHMS. TAB Bistro is on site, and Police Bazaar is a cab ride away.`,
      },
    ],
    faqs: [
      { question: 'Can I get a room in Shillong at the last minute?', answer: 'Yes, XTSY accepts same-day bookings. Pick your dates on the XTSY booking page to see what is free right now.' },
      { question: 'Do I need to pay in advance for last-minute booking?', answer: `${BOOKING_POLICY_TEXT.payment} Last-minute bookings (within ${HOSTEL_POLICIES.modificationCutoffDays} days of check-in) are non-refundable and cannot be changed.` },
    ],
    schemaType: 'LodgingBusiness',
    relatedSlugs: ['hostels-in-shillong-today', 'shillong-stay-tonight', 'hotels-in-shillong-available-now', 'meghalaya-trip-today'],
    ctaText: 'Check Availability Now',
    ctaLink: BOOKING_URL,
    keywords: ['last minute stays shillong', 'shillong accommodation tonight', 'emergency stay shillong', 'same day hotel shillong'],
  },
  {
    slug: 'meghalaya-trip-today',
    category: 'travel-guides',
    title: `Start Your Meghalaya Trip Today — Stays & Tours Available Now`,
    metaDescription: `Planning a spontaneous Meghalaya trip? Stays available from ${inr('8-bed-mixed-dorm')}/night and curated tour packages ready to start today. Book accommodation and adventures instantly.`,
    h1: 'Spontaneous Meghalaya Trip? Stays & Tours Are Ready',
    intro: `The best trips are the ones you don't overthink. Meghalaya is calling — and stays, tours, and adventures are available right now. Whether you're already in Guwahati or planning from Delhi, we'll help you start exploring today.`,
    sections: [
      {
        heading: 'Quick Meghalaya Itinerary',
        content: `Here's a spontaneous 3-day plan you can start today:`,
        listItems: [
          'Day 1 — Arrive in Shillong, explore Police Bazaar & Ward\'s Lake, stay at XTSY',
          'Day 2 — Day trip to Cherrapunjee: Living Root Bridges, Nohkalikai Falls, Seven Sisters Falls',
          'Day 3 — Dawki River crystal clear waters, Mawlynnong (Asia\'s cleanest village), return to Shillong',
        ],
      },
      {
        heading: 'Book Stay + Tour Together',
        content: `Combine your accommodation with one of our 30+ curated tour packages. From Living Root Bridge treks to Dawki river expeditions — we handle logistics so you focus on experiences.`,
      },
      {
        heading: 'Getting Here Fast',
        content: `Fly to Guwahati (GAU) — multiple daily flights from Delhi, Mumbai, Kolkata, Bangalore. From Guwahati, Shillong is just 2.5 hours by road. We arrange airport pickups.`,
      },
    ],
    faqs: [
      { question: 'Can I start a Meghalaya trip today?', answer: 'Absolutely! Accommodation is available for tonight and tour packages can start as early as tomorrow morning. Book your stay now and plan activities on arrival.' },
      { question: 'What\'s the best quick trip to Meghalaya?', answer: 'A 3-day itinerary covering Shillong, Cherrapunjee, and Dawki is perfect for a quick getaway. You\'ll experience the best of Meghalaya — waterfalls, living root bridges, and crystal clear rivers.' },
    ],
    schemaType: 'TouristTrip',
    relatedSlugs: ['hostels-in-shillong-today', 'shillong-last-minute-stays', '3-day-meghalaya-itinerary', 'meghalaya-tour-packages'],
    ctaText: 'Book Stay & Start Exploring',
    ctaLink: BOOKING_URL,
    keywords: ['meghalaya trip today', 'spontaneous meghalaya trip', 'start meghalaya trip now', 'quick meghalaya getaway'],
  },
  {
    slug: 'hotels-in-shillong-available-now',
    category: 'hotels',
    title: `Hotels in Shillong Available Now (${today}) — Instant Booking`,
    metaDescription: `Hotels and rooms in Shillong available right now. Private rooms from ${inr('king-double-room')}/night, suites from ${inr('xtsy-270')}. The desk confirms availability on WhatsApp.`,
    h1: 'Hotels & Rooms in Shillong Available Now',
    intro: `Need a hotel room in Shillong right now? Send your dates and the XTSY desk confirms on WhatsApp which private rooms and suites are free.`,
    sections: [
      {
        heading: 'Private Rooms Available Today',
        content: `Our private rooms offer hotel-grade comfort at hostel-friendly prices. Every room includes stable business internet, hot water, daily housekeeping, and mountain views.`,
        listItems: [
          `King Room with Mountain View — ${inr('king-double-room')}/night (fits 2 guests)`,
          `Experience by XTSY — ${inr('xtsy-270')}/night (luxury experience)`,
        ],
      },
      {
        heading: 'Budget-Friendly Alternatives',
        content: `If private rooms are fully booked, our dormitories offer comfortable beds with all essential amenities starting from ${inr('8-bed-mixed-dorm')}/night. Perfect for solo travellers and backpackers.`,
      },
      {
        heading: 'Location & Accessibility',
        content: `Located on Mawdiangdiang Road, New Shillong Township, near NIFT Shillong and IIM Shillong. Police Bazaar, Ward's Lake and Shillong Peak are short cab rides away.`,
      },
    ],
    faqs: [
      { question: 'Are there hotels available in Shillong right now?', answer: "Check live availability at XTSY Travellers Hostel: tap Book now on xtsy.one and pick today. Arrive before the gate closes at 11:30 PM." },
      { question: 'What\'s the best budget-friendly private room in Shillong tonight?', answer: `Our King Room with Mountain View starts at ${inr('king-double-room')}/night for two guests. This includes Wi-Fi, hot water, and housekeeping; breakfast is available à la carte.` },
    ],
    schemaType: 'Hotel',
    relatedSlugs: ['shillong-last-minute-stays', 'hostels-in-shillong-today', 'shillong-stay-tonight', 'hotels-in-shillong'],
    ctaText: 'Book a Room Now',
    ctaLink: BOOKING_URL,
    keywords: ['hotels in shillong available now', 'shillong hotel tonight', 'shillong room available today', 'instant hotel booking shillong'],
  },
  {
    slug: 'shillong-stay-tonight',
    category: 'accommodation',
    title: `Stay in Shillong Tonight — Rooms & Beds Available (${today})`,
    metaDescription: `Need a place to stay in Shillong tonight? Beds from ${inr('8-bed-mixed-dorm')}, rooms from ${inr('king-double-room')}. Availability confirmed on WhatsApp at XTSY Hostel.`,
    h1: 'Stay in Shillong Tonight',
    intro: `It's not too late to find the perfect stay in Shillong. Whether you need a budget dorm bed or a luxury glass suite with panoramic mountain views, we have options available right now. Book in 30 seconds, get confirmed on WhatsApp.`,
    sections: [
      {
        heading: 'What\'s Available Tonight',
        content: `We confirm what is free on WhatsApp before you pay. Here's what you can book right now:`,
        listItems: [
          `8-Bed Mixed Dorm — From ${inr('8-bed-mixed-dorm')}/night (best value)`,
          `6-Bed Mixed Dorm — From ${inr('6-bed-mixed-dorm')}/night (recommended)`,
          `4-Bed Female Dorm — From ${inr('4-bed-female-only-dorm')}/night (women only)`,
          `King Room with Mountain View — From ${inr('king-double-room')}/night (couples)`,
          `Experience by XTSY — From ${inr('xtsy-270')}/night (luxury)`,
        ],
      },
      {
        heading: 'Check-In Process',
        content: `Standard check-in is at 12:00 PM and check-out is strictly at 11:00 AM. The gate closes at 11:30 PM and opens at 9 AM, so please arrive before 11:30 PM and tell us your arrival time on WhatsApp.`,
      },
      {
        heading: 'Guest Reviews',
        content: `Rated 4.7/5 from 274 Google reviews. Guests love our rooftop views, clean facilities, and friendly staff.`,
      },
    ],
    faqs: [
      { question: 'Can I check in tonight?', answer: 'Yes, subject to availability. Standard check-in is 12 PM; the gate closes at 11:30 PM, so please arrive before then. Check-out is strictly 11 AM.' },
      { question: 'Is there a minimum stay requirement?', answer: 'No minimum stay — you can book for just one night. Many guests book for tonight and extend their stay if they love it (most do!).' },
    ],
    schemaType: 'LodgingBusiness',
    relatedSlugs: ['hostels-in-shillong-today', 'shillong-last-minute-stays', 'hotels-in-shillong-available-now', 'meghalaya-trip-today'],
    ctaText: 'Book Tonight',
    ctaLink: BOOKING_URL,
    keywords: ['stay in shillong tonight', 'shillong tonight accommodation', 'where to stay shillong today', 'shillong bed tonight'],
  },
];
