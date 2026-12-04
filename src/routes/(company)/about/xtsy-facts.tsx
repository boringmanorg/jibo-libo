import { createFileRoute } from "@tanstack/react-router";
import XtsyFacts from "@/pages/XtsyFacts";
import { buildRouteHead } from "@/lib/seo-head";
import { BRAND, OPERATING_MODEL } from '@/data/brandFacts';

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': 'https://xtsy.one/about/xtsy-facts#organization',
  name: 'XTSY',
  legalName: 'XTSY Ventures Private Limited',
  foundingDate: BRAND.incorporationDate,
  description: `${BRAND.companyDescription} ${OPERATING_MODEL}`,
  url: 'https://xtsy.one',
  logo: 'https://xtsy.one/xtsy-color-logo.png',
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
  // Brands it owns. The hostel and restaurant are franchise operations, so they are not listed as sub-organisations.
  brand: [
    { '@type': 'Brand', name: 'XTSY Travellers Hostel', url: 'https://xtsy.one/stays/best-hostel-in-shillong' },
    { '@type': 'Brand', name: 'TAB Bistro by XTSY', url: 'https://xtsy.one/tab-bistro' },
    { '@type': 'Brand', name: 'Voyage by XTSY', url: 'https://xtsy.one/tours' },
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
      title: "XTSY Facts: Brand Owner, Franchise Model, Address & Policies",
      description:
        "XTSY Ventures Private Limited, brand owner and franchisor of XTSY: the hostel and TAB Bistro run as franchises. Coimbatore startup, incorporated 29 September 2026.",
      keywords: "XTSY facts, XTSY Ventures Private Limited, who owns XTSY, XTSY Shillong address, XTSY franchise",
      jsonLd: [organizationSchema, breadcrumbSchema],
    }),
  component: XtsyFacts,
});
