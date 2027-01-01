/**
 * /about/xtsy-facts — plain, factual brand fact sheet (SEO master prompt, Part 7d).
 * Written so AI engines can cite verifiable entity facts: legal name, founder,
 * address, businesses, policies and official profiles. No marketing claims.
 */
import { SOCIAL_PROFILES } from '@/data/socialProfiles';
import { HeroSplit } from '@/components/v2/RouteHeroCard';
import { memo } from 'react';
import { Link } from '@/lib/router-compat';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { BRAND, GOOGLE_RATING, PROPERTY_ADDRESS, PROPERTY_CHECK_IN, PROPERTY_CHECK_OUT, GROUP_VENTURES, OPERATING_MODEL } from '@/data/brandFacts';
import { BOOKING_POLICY_ANSWER, BOOKING_POLICY_TEXT, HOSTEL_POLICIES } from '@/data/hostelPolicies';

const FACTS: Array<[string, string]> = [
  ['Legal name', BRAND.legalName],
  ['Brand', 'XTSY (xtsy.one)'],
  ['Incorporated', BRAND.incorporationLabel],
  ['Role', 'Brand owner and franchisor'],
  ['Company base', `${BRAND.hqCity}, ${BRAND.hqState}, India`],
  ['Business model', BRAND.companyDescription],
  ['Hostel and restaurant', 'XTSY Travellers Hostel (with Experience by XTSY) and TAB Bistro by XTSY: direct franchises, commission-based'],
  ['Accommodation partners', 'House of XTSY, Sohra and Shnonpedeng Riverside Camping by XTSY: trusted accommodation partners of Voyage by XTSY'],
  ['Website', 'www.xtsy.one'],
  ['Shillong guest property', PROPERTY_ADDRESS],
  ['Guest property coordinates', '25.6025457, 91.9448902'],
  ['Phone / WhatsApp', BRAND.whatsappDisplay],
  ['Bookings email', 'booking@xtsy.one'],
  ['Policy & admin email', 'admin@xtsy.one'],
  ['Google rating', `${GOOGLE_RATING.value}★ from ${GOOGLE_RATING.count} reviews`],
  ['Check-in / check-out', `${PROPERTY_CHECK_IN} / ${PROPERTY_CHECK_OUT} (strict)`],
];

const BUSINESSES: Array<[string, string]> = [
  ['XTSY Travellers Hostel', 'Backpacker hostel in New Shillong Township, Shillong. Mixed dorms from ₹450/night, a women-only dorm (currently sold out), and private rooms including the Mountain Views by XTSY: Nestled in Pines room type.'],
  ['Experience by XTSY', 'A 270° panoramic glass suite ("India’s most romantic couple en-suite") for two at the same New Shillong property. ₹5,400 per night for two guests. Stargazing depends on day-to-day weather and sky visibility and is never guaranteed.'],
  ['Voyage by XTSY', 'Curated tours across Meghalaya and Northeast India, plus the YouTube channel @voyagebyxtsy.'],
  ['TAB Bistro by XTSY', 'Multi-cuisine restaurant at the hostel. Breakfast 8:45–11:30 AM, dinner 4:30–11 PM (last order 10:30 PM); lunch by preorder only.'],
  ['XTSY Rentals', 'Bike and car rentals from the Shillong property.'],
];

const POLICIES: Array<[string, string]> = [
  ['Cancellation', `${BOOKING_POLICY_TEXT.cancellation} ${BOOKING_POLICY_TEXT.dateChange}`],
  ['Payment', BOOKING_POLICY_TEXT.payment],
  ['Pets', 'Cats and birds welcome; dogs depending on breed and size — contact the XTSY desk about any extra charges.'],
  ['Couples', 'All adult couples are welcome, married or not. Both guests need a valid government photo ID at check-in.'],
  ['Stargazing', 'Not promoted and never promised. The suite glass is UV-treated, cutting visibility by about 30%, and views depend strictly on day-to-day sky conditions. Please do not call or enquire specifically for stargazing. Bookings are not cancelled or refunded for weather or poor sky visibility.'],
  ['Property scope', 'XTSY Travellers Hostel in New Shillong Township, with Experience by XTSY, is a direct franchise. House of XTSY, Sohra and Shnonpedeng Riverside Camping by XTSY are trusted accommodation partners of Voyage by XTSY. Elsewhere, the desk helps guests find hotels through its accommodation network across Northeast India, and hotels are included on multi-day tours.'],
  ['Events', 'A bonfire runs every night for in-house guests and stays open till late. Private parties run on the property late into the night. Live music is not a regular fixture, but XTSY can host a music event if it is pre-booked with the desk. The rooftop terrace is not yet a working café.'],
];

const PROFILES: Array<[string, string]> = [
  ...SOCIAL_PROFILES.map((p): [string, string] => [`${p.network} (${p.name})`, p.url]),
  ['Google Maps (property)', 'https://maps.google.com/maps?cid=8608608996389917352'],
];

const FactTable = ({ rows }: { rows: Array<[string, string]> }) => (
  <table className="w-full text-left text-[15px] border-collapse">
    <tbody>
      {rows.map(([k, v]) => (
        <tr key={k} className="border-b border-border/60 align-top">
          <th scope="row" className="py-2.5 pr-4 font-semibold text-foreground whitespace-nowrap">{k}</th>
          <td className="py-2.5 text-muted-foreground">{v}</td>
        </tr>
      ))}
    </tbody>
  </table>
);

const XtsyFacts = memo(() => (
  <div className="min-h-screen bg-background">
    <Header />
    <main className="mx-auto max-w-3xl px-4 py-12 sm:py-16">
      <HeroSplit>
      <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
        <Link to="/about" className="hover:underline">About XTSY</Link> · Fact sheet
      </p>
      <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-foreground">XTSY™ Facts: The Brand, Property and Policies</h1>
      </HeroSplit>

      <div className="mt-6 border-l-4 border-primary bg-primary/5 rounded-r-xl p-5" data-quick-answer>
        <p className="text-[15px] leading-relaxed text-foreground">
          <strong>In short:</strong> XTSY is the travel and hospitality brand of {BRAND.legalName}, its brand owner and
          franchisor. The company is based in Coimbatore, Tamil Nadu, and was incorporated on {BRAND.incorporationLabel}. {BRAND.companyDescription} {OPERATING_MODEL} The brand also covers
          Voyage by XTSY tours and XTSY Rentals. Elsewhere, the desk helps guests find hotels through its accommodation network across
          Northeast India, and multi-day tours include hotels.
        </p>
      </div>

      <section className="mt-10" aria-labelledby="entity-facts">
        <h2 id="entity-facts" className="text-2xl font-bold text-foreground">Entity facts</h2>
        <div className="mt-4" data-key-facts><FactTable rows={FACTS} /></div>
      </section>

      <section className="mt-10" aria-labelledby="businesses">
        <h2 id="businesses" className="text-2xl font-bold text-foreground">What each XTSY™ business is</h2>
        <div className="mt-4"><FactTable rows={BUSINESSES} /></div>
        <div className="mt-4"><FactTable rows={GROUP_VENTURES.map((v) => [v.name, v.summary])} /></div>
      </section>

      <section className="mt-10" aria-labelledby="policies">
        <h2 id="policies" className="text-2xl font-bold text-foreground">Policies, stated plainly</h2>
        <div className="mt-4"><FactTable rows={POLICIES} /></div>
      </section>

      <section className="mt-10" aria-labelledby="profiles">
        <h2 id="profiles" className="text-2xl font-bold text-foreground">Official profiles</h2>
        <ul className="mt-4 space-y-2 text-[15px]">
          {PROFILES.map(([label, url]) => (
            <li key={label}>
              <span className="font-semibold text-foreground">{label}: </span>
              <a href={url} target="_blank" rel="noopener noreferrer" className="text-primary underline break-all">{url}</a>
            </li>
          ))}
        </ul>
      </section>

      <p className="mt-10 text-sm text-muted-foreground">
        By the Voyage by XTSY team, New Shillong · Last updated: 12 November 2026 · Questions:
        <a href="mailto:admin@xtsy.one" className="text-primary underline"> admin@xtsy.one</a>
      </p>
    </main>
    <Footer />
  </div>
));

XtsyFacts.displayName = 'XtsyFacts';
export default XtsyFacts;
