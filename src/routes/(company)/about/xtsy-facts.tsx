import { createFileRoute } from "@tanstack/react-router";
import XtsyFacts from "@/pages/XtsyFacts";
import { buildRouteHead } from "@/lib/seo-head";
import { BRAND } from '@/data/brandFacts';

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': 'https://xtsy.one/about/xtsy-facts#organization',
  name: 'XTSY',
  legalName: 'XTSY Ventures Private Limited',
  foundingDate: BRAND.incorporationDate,
  description: BRAND.companyDescription,
  url: 'https://xtsy.one',
  logo: 'https://xtsy.one/xtsy-color-logo.png',
  founder: { '@type': 'Person', name: 'Dhayanidhi Amrudheen D' },
  address: {
    '@type': 'PostalAddress',
    addressLocality: BRAND.hqCity,
    addressRegion: BRAND.hqState,
    addressCountry: 'IN',
  },
  location: {
    '@type': 'Place', name: 'XTSY, New Shillong Township',
    geo: { '@type': 'GeoCoordinates', latitude: 25.6025457, longitude: 91.9448902 },
  },
  contactPoint: [
    { '@type': 'ContactPoint', contactType: 'reservations', email: 'booking@xtsy.one', telephone: '+91-8837317070' },
    { '@type': 'ContactPoint', contactType: 'customer support', email: 'admin@xtsy.one' },
  ],
  sameAs: [
    BRAND.coreDomains[1],
    'https://www.youtube.com/@XTSY_Voyage',
    'https://www.instagram.com/xtsy.one',
    'https://maps.google.com/maps?cid=8608608996389917352',
  ],
  subOrganization: [
    { '@type': 'LodgingBusiness', name: 'XTSY Travellers Hostel', url: 'https://xtsy.one/best-hostel-in-shillong' },
    { '@type': 'Restaurant', name: 'TAB Bistro by XTSY', url: 'https://xtsy.one/tab-bistro' },
    { '@type': 'TravelAgency', name: 'Voyage by XTSY', url: 'https://xtsy.one/tours' },
  ],
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://xtsy.one/' },
    { '@type': 'ListItem', position: 2, name: 'About', item: 'https://xtsy.one/about' },
    { '@type': 'ListItem', position: 3, name: 'XTSY Facts', item: 'https://xtsy.one/about/xtsy-facts' },
  ],
};

export const Route = createFileRoute("/(company)/about/xtsy-facts")({
  head: () =>
    buildRouteHead({
      path: "/about/xtsy-facts",
      title: "XTSY Facts: Legal Name, Founder, Address & Policies | XTSY",
      description:
        "XTSY Ventures Private Limited: Coimbatore startup incorporated 29 September 2026, hospitality franchises, tourism and SaaS development for Indian businesses.",
      keywords: "XTSY facts, XTSY Ventures Private Limited, who owns XTSY, XTSY Shillong address, XTSY founder",
      jsonLd: [organizationSchema, breadcrumbSchema],
    }),
  component: XtsyFacts,
});
