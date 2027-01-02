/**
 * /tours/xtsy-rentals — car & bike rentals from Shillong. Fleet and rates: src/data/rentalFleet.ts.
 */
import { tm } from '@/lib/tm';
import { PageCover } from '@/components/v2/RouteHeroCard';
import { useState } from 'react';
import { Helmet } from '@/lib/seo/helmet';
import SEOHead from '@/components/SEOHead';
import { inr } from '@/components/v2/pricing';
import { PageShell, PageHero, Btn, Section, H2, FeatureCards, FaqList } from '@/components/v2/blocks';
import { Photo, PhotoCaption, waLink } from '@/components/v2/primitives';
import { SITE_PHOTOS } from '@/data/sitePhotos';

/** The model's photo (reviewed, credited) — a representative photo of the model, not the exact vehicle. */
const vehiclePhoto = (v: Vehicle) => {
  const p = v.photo ? SITE_PHOTOS[v.photo] : undefined;
  return p ? p.srcs.find(([w]) => w >= 828)?.[1] ?? p.srcs[p.srcs.length - 1][1] : undefined;
};

import { BIKES, CARS, CAR_FROM, BIKE_FROM, SCOOTY_RATE, type Vehicle } from '@/data/rentalFleet';
import { RENTAL_TERMS, RENTAL_PICKUP_POINTS } from '@/data/rentalTerms';

const FAQS = [
  { q: 'What documents are required for renting?', a: 'Valid driving license, government ID proof (Aadhaar/Passport) and, if the front desk asks, a refundable ₹5,000 security deposit. It depends on your group size; small groups of 6 to 8 usually do not pay one. For bikes, a motorcycle endorsement on your license is required.' },
  { q: 'What is the fuel policy?', a: "Vehicles are provided with a full tank. Please return with a full tank or we'll charge ₹150/litre above market price." },
  { q: 'Is a driver available?', a: 'Yes! We provide experienced local drivers at ₹800-1200/day extra depending on the vehicle. They know all the scenic routes and hidden spots.' },
  { q: 'Where can I use the rental?', a: 'Rental coverage is Assam and Meghalaya, including Guwahati and Shillong. Confirm your pickup point, route and interstate permissions with the desk before booking.' },
  { q: 'What is the cancellation policy?', a: 'The booking amount is non-refundable — there is no free cancellation. You can change the pickup date once, subject to availability. No refund for no-shows. If you paid a security deposit, it is refunded when the vehicle is returned.' },
  { q: 'Where do I pick up and drop the vehicle?', a: `${RENTAL_TERMS.pickup} ${RENTAL_TERMS.otherAreas}` },
  { q: 'Is there a kilometre limit?', a: `No. There is no kilometre limit on any vehicle; fuel is extra.` },
  { q: 'Who owns the vehicles?', a: RENTAL_TERMS.supplier },
  { q: 'Who can rent a vehicle?', a: RENTAL_TERMS.driverAge },
  { q: 'Who pays for damage?', a: `${RENTAL_TERMS.damage} Check the vehicle with the desk at pickup and note any existing marks.` },
  { q: 'Is there a minimum rental period?', a: 'Minimum rental is 1 day (24 hours). Weekly and monthly discounts available - contact us for special rates.' },
];

// Caravans and the Urbania are quoted per trip: the rate depends on route,
// nights and whether a driver is included, so there is no honest per-day figure
// to publish. They are listed here with an enquiry CTA rather than left off the
// site, because people search for both by name.
const CARAVANS: Vehicle[] = [
  { name: 'Caravan Sprinter', price: 18000, tag: 'Overland Camper', specs: ['Sleeps 2–4', 'Kitchenette', 'Driver included'], badge: 'New' },
];

// Owner, 5 Dec 2026: the Urbania is on enquiry; non-AC travellers added (seats + driver).
const URBANIA: Vehicle[] = [
  { name: 'Force Urbania (AC)', tag: 'Luxury Van', specs: ['17 seats', 'Pushback seats', 'Driver included'], badge: 'Groups', note: 'On enquiry' },
  { name: 'Traveller 12+D (non-AC)', tag: 'Tempo traveller', specs: ['12 seats + driver', 'Non-AC', 'Driver included'], note: 'On enquiry', photo: 'in-van-traveller' },
  { name: 'Traveller 17+D (non-AC)', tag: 'Tempo traveller', specs: ['17 seats + driver', 'Non-AC', 'Driver included'], note: 'On enquiry', photo: 'in-van-traveller' },
  { name: 'Traveller 25+D (non-AC)', tag: 'Tempo traveller', specs: ['25 seats + driver', 'Non-AC', 'Driver included'], note: 'On enquiry', photo: 'in-van-traveller' },
];

const bookText = (v: Vehicle) =>
  `Hi! I'd like to rent:\n\nVehicle: ${v.name}\n` +
  (v.price ? `Rate: ${inr(v.price)}/day\n` : `Rate: on request\n`) +
  `Dates: [Please specify]\nPickup: ${RENTAL_PICKUP_POINTS} (or tell us your area)\n\nPlease confirm availability.`;

export default function RentalsV2() {
  const [tab, setTab] = useState<'cars' | 'bikes' | 'caravan' | 'urbania'>('cars');
  const FLEETS = { cars: CARS, bikes: BIKES, caravan: CARAVANS, urbania: URBANIA } as const;
  const TAB_LABELS = { cars: 'Cars', bikes: 'Bikes & scooty', caravan: 'Caravan', urbania: 'Vans' } as const;
  const list = FLEETS[tab];
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'AutoRental',
    name: 'XTSY Rentals',
    url: 'https://xtsy.one/xtsy-rentals',
    telephone: '+918837317070',
    areaServed: [{ '@type': 'State', name: 'Assam' }, { '@type': 'State', name: 'Meghalaya' }],
    priceRange: `${inr(SCOOTY_RATE.day)} - ₹18,000 per day`,
    address: { '@type': 'PostalAddress', streetAddress: 'Mawdiangdiang Road, New Shillong Township', addressLocality: 'Shillong', addressRegion: 'Meghalaya', postalCode: '793018', addressCountry: 'IN' },
  };
  return (
    <>
      <SEOHead
        title="Assam & Meghalaya Car, Bike & Urbania Rentals | XTSY"
        description="Browse self-drive cars, Royal Enfield bikes, a TVS NTorq scooty in Shillong, a caravan, Force Urbania and tempo travellers for Assam and Meghalaya. Compare daily rates and confirm availability on WhatsApp."
        keywords="self drive car shillong, bike rental shillong, scooty rental shillong, caravan rental shillong, urbania rental shillong, tempo traveller shillong, royal enfield rental meghalaya, car rental shillong"
        canonicalUrl="https://xtsy.one/xtsy-rentals"
      />
      <Helmet><script type="application/ld+json">{JSON.stringify(ld)}</script></Helmet>
      <PageShell bar={{ label: 'Get a quote', to: waLink('Hi XTSY! I want to rent a vehicle. Dates: …', 'xtsy-rentals'), note: 'Cars · Bikes · Scooty · Caravan · Vans' }} cta={{ title: 'Keys, route, go.', sub: 'Tell us the vehicle and your dates on WhatsApp. We’ll confirm availability.', bookTo: '/expeditions', bookLabel: 'See expedition routes' }}>
        <PageHero
          bg="#1F2230"
          fg="#F5EFE6"
          muted="#C9CDD8"
          eyebrowColor="#E07A8B"
          eyebrow="XTSY Rentals · Self-drive cars, bikes, scooty, caravan, Urbania & travellers"
          title="XTSY Rentals — Assam & Meghalaya."
          text={`Self-drive cars from ${inr(CAR_FROM)} a day with no kilometre limit (petrol; Innova Crysta diesel), Royal Enfields from ${inr(BIKE_FROM)}, a TVS NTorq scooty in Shillong at ${inr(SCOOTY_RATE.day)} a day (${inr(SCOOTY_RATE.twoDays)} for 2 days), a 17-seat Force Urbania and 12-, 17- and 25-seat non-AC travellers on enquiry, and a caravan from ${inr(18000)}. Free pickup and drop at ${RENTAL_PICKUP_POINTS}; Shillong, Silchar and other areas are charged. 24/7 roadside support, driver on request. Damage during the rental is borne by the guest.`}
          actions={<><Btn to="#fleet">See the fleet</Btn><Btn to={waLink('Hi XTSY! I want to rent a vehicle. Dates: …', 'xtsy-rentals')} kind="outline-light">Ask on WhatsApp</Btn></>}
          media={<PageCover captionColor="text-white/80" />}
        />

        <Section id="fleet">
          <H2 eyebrow="Per day · no km limit · fuel extra · free pickup in Guwahati">The fleet</H2>
          <div role="tablist" aria-label="Vehicle type" className="grid grid-cols-2 gap-2 sm:flex">
            {(['cars', 'bikes', 'caravan', 'urbania'] as const).map((t) => (
              <button key={t} type="button" role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={`xt-chip h-[55px] min-w-0 whitespace-nowrap rounded-full border-[1.5px] px-4 text-[15px] sm:px-6 font-extrabold ${tab === t ? 'border-xt-slate bg-xt-slate text-xt-paper' : 'border-xt-stone text-xt-ink'}`}>
                {`${TAB_LABELS[t]} · ${FLEETS[t].length}`}
              </button>
            ))}
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((v) => (
              <article key={v.name} className="xt-reveal xt-lift relative flex flex-col gap-3 rounded-3xl bg-white p-7">
                {vehiclePhoto(v) && (
                  <figure className="-mx-7 -mt-7 mb-1 flex flex-col gap-1">
                    <Photo src={vehiclePhoto(v)} alt={`${v.name} (photo of the model)`} tone="sand" sizes="(max-width: 640px) 100vw, 33vw" className="aspect-[4/3] rounded-t-3xl" />
                    <PhotoCaption src={vehiclePhoto(v)} className="px-7 text-[11px]" />
                  </figure>
                )}
                {v.badge && <span className="absolute right-5 top-5 z-10 rounded-full bg-xt-blush px-3 py-1 text-[12px] font-extrabold text-xt-crimson-dark">{v.badge}</span>}
                <span className="text-[13px] font-extrabold uppercase tracking-wider text-xt-mute">{v.tag}</span>
                <h3 className="m-0 text-[24px] font-extrabold leading-tight">{tm(v.name)}</h3>
                <div className="flex flex-wrap gap-1.5">{v.specs.map((s) => <span key={s} className="rounded-full bg-xt-sand px-3 py-1 text-[13px] font-bold">{s}</span>)}</div>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3">
                  {v.price ? (
                    <span className="text-[22px] font-extrabold">{inr(v.price)}<span className="text-[13px] font-semibold text-xt-mute">/day</span></span>
                  ) : (
                    <span className="text-[17px] font-extrabold leading-tight">{v.note ?? 'On request'}</span>
                  )}
                  <Btn to={waLink(bookText(v), 'xtsy-rentals')} className="h-[55px] shrink-0 px-5 text-[14px]">{v.price ? 'Book on WhatsApp' : 'Get a quote'}</Btn>
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section className="bg-xt-cream">
          <H2 eyebrow="Every rental">Included</H2>
          <FeatureCards items={[
            { art: 'map', t: 'Free pickup in Guwahati', d: `At ${RENTAL_PICKUP_POINTS}. Shillong, Silchar and other areas are charged.` },
            { art: 'road', t: 'No km limit', d: 'Drive as far as the trip takes you; fuel is extra.' },
            { art: 'wrench', t: '24/7 support', d: 'Round-the-clock roadside assistance.' },
            { art: 'car', t: 'Driver available', d: 'Experienced local drivers on request.' },
          ]} />
        </Section>

        <FaqList faqs={FAQS} />
      </PageShell>
    </>
  );
}
