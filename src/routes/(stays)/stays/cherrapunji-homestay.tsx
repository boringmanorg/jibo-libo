import { tm } from '@/lib/tm';
import { PageCover } from '@/components/v2/RouteHeroCard';
import { createFileRoute } from '@tanstack/react-router';
import { Breadcrumbs, Btn, PageShell, PAD, Section, H2, FaqList } from '@/components/v2/blocks';
import { Photo, waLink } from '@/components/v2/primitives';
import { inr } from '@/components/v2/pricing';
import { CHERRAPUNJI_HOMESTAY as STAY, CHERRAPUNJI_AVAILABILITY_MESSAGE, SOHRA_SEARCH, SOHRA_FAQS, SOHRA_GUIDE, SOHRA_HOUSE_RULES } from '@/data/cherrapunjiHomestay';
import { buildRouteHead } from '@/lib/seo-head';

export const Route = createFileRoute('/(stays)/stays/cherrapunji-homestay')({
  head: () => buildRouteHead({
    path: SOHRA_SEARCH.path,
    title: SOHRA_SEARCH.title,
    description: SOHRA_SEARCH.description,
    jsonLd: [{
      '@context': 'https://schema.org', '@type': 'WebPage',
      '@id': `https://xtsy.one${SOHRA_SEARCH.path}#webpage`, url: `https://xtsy.one${SOHRA_SEARCH.path}`,
      name: SOHRA_SEARCH.title, description: SOHRA_SEARCH.description,
      dateModified: '2026-12-22', citation: SOHRA_SEARCH.source.url,
      mainEntity: { '@id': `https://xtsy.one${SOHRA_SEARCH.path}#stay` },
    }, {
      '@context': 'https://schema.org', '@type': 'LodgingBusiness',
      '@id': `https://xtsy.one${SOHRA_SEARCH.path}#stay`, url: `https://xtsy.one${SOHRA_SEARCH.path}`,
      sameAs: [SOHRA_SEARCH.listingUrl],
      name: STAY.name, description: SOHRA_SEARCH.description, telephone: '+918837317070',
      image: STAY.photos.map((photo) => photo.src),
      address: { '@type': 'PostalAddress', addressLocality: 'Sohra (Cherrapunji)', addressRegion: 'Meghalaya', addressCountry: 'IN' },
      checkinTime: '12:00', checkoutTime: '11:00', petsAllowed: true,
      numberOfRooms: STAY.bedrooms,
      amenityFeature: ['Private bathroom', 'Wi-Fi', 'Free parking', 'Breakfast plan'].map((name) => ({ '@type': 'LocationFeatureSpecification', name, value: true })),
      priceRange: STAY.plans.map((plan) => `₹${plan.price.toLocaleString('en-IN')}`).join('–'),
    }, {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: SOHRA_FAQS.map((faq) => ({ '@type': 'Question', name: faq.q, acceptedAnswer: { '@type': 'Answer', text: faq.a } })),
    }],
    image: STAY.photos[1].src,
  }),
  component: CherrapunjiRooms,
});

function CherrapunjiRooms() {
  return (
    <PageShell cta={false} bar={false}>
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Stays', to: '/stays' }, { label: STAY.name }]} />
      <section className={`${PAD} grid gap-8 py-10 lg:grid-cols-2`}>
        <div className="flex min-w-0 flex-col gap-4">
          <span className="xt-eyebrow text-xt-crimson">Cherrapunji homestay · See the rooms</span>
          <h1 className="xt-display m-0 text-[48px] leading-none sm:text-[64px]">{tm(STAY.name)}</h1>
          <p className="m-0 text-[17px] leading-relaxed text-xt-mute">{STAY.location}. A wood-panelled room for {STAY.guests}, with a double bed and space to unwind.</p>
          <div className="grid gap-3 rounded-2xl bg-white p-5">
            {STAY.plans.map((plan) => <div key={plan.name} className="flex flex-wrap items-baseline justify-between gap-2"><span className="font-bold">{plan.name}</span><span className="text-[22px] font-extrabold text-xt-crimson">{inr(plan.price)} <span className="text-[14px] font-semibold text-xt-mute">/ night · {STAY.guests} guests</span></span></div>)}
          </div>
          <h2 className="m-0 text-[22px] font-extrabold">Room amenities</h2>
          <ul className="m-0 grid list-inside grid-cols-2 gap-2 p-0 text-[15px]">{STAY.amenities.map((amenity) => <li key={amenity}>{amenity}</li>)}</ul>
          <p className="m-0 font-bold">{STAY.advancePercent}% advance payment required for booking.</p>
          <p className="m-0 text-[15px] leading-relaxed text-xt-mute">The desk confirms availability on WhatsApp. This homestay does not have online booking or live availability; only XTSY Travellers Hostel uses the booking engine.</p>
          <Btn to={waLink(CHERRAPUNJI_AVAILABILITY_MESSAGE)} className="h-auto min-h-12 whitespace-normal py-3 text-center">Check availability on WhatsApp</Btn>
          <Btn to={SOHRA_SEARCH.listingUrl} kind="outline" className="h-auto min-h-12 whitespace-normal py-3">Find House of XTSY, Sohra on Airbnb</Btn>
          <p className="m-0 text-[14px] leading-relaxed text-xt-mute">Airbnb is a separate listing with its own booking terms. The rates above apply to enquiries with the XTSY desk; confirm availability on WhatsApp.</p>
          <Btn to="/stays" kind="outline" className="h-12">All stays</Btn>
        </div>
        <div className="flex min-w-0 flex-col gap-4" aria-label="Cherrapunji room photos">
          <PageCover className="aspect-[4/3]" />
          <div className="grid gap-4 sm:grid-cols-2">
            {[STAY.photos[1], ...STAY.photos.filter((_, index) => index !== 1)].map((photo) => <Photo key={photo.src} src={photo.src} alt={photo.alt} className="aspect-[4/3] rounded-2xl" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" />)}
          </div>
        </div>
      </section>
      <Section id="sohra-house">
        <H2 eyebrow="The house">Three bedrooms, each with its own bathroom</H2>
        <ul className="m-0 grid gap-3 p-0 text-[17px] leading-relaxed sm:grid-cols-2">{SOHRA_GUIDE.house.map((line) => <li key={line} className="list-none rounded-2xl bg-white p-5">{line}</li>)}</ul>
        <h3 className="m-0 text-[22px] font-extrabold">House rules</h3>
        <dl className="m-0 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{SOHRA_HOUSE_RULES.map((rule) => <div key={rule.label} className="rounded-2xl bg-white p-5"><dt className="text-[14px] font-bold text-xt-mute">{rule.label}</dt><dd className="m-0 mt-1 text-[17px] font-bold">{rule.value}</dd></div>)}</dl>
      </Section>
      <Section id="sohra-planning">
        <H2 eyebrow="Before you travel">Plan your Sohra stay</H2>
        <p className="m-0 text-[17px] leading-relaxed text-xt-mute">{SOHRA_SEARCH.planning}</p>
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="flex flex-col gap-3">
            <h3 className="m-0 text-[22px] font-extrabold">Getting there</h3>
            <ul className="m-0 flex flex-col gap-2 pl-5 text-[16px] leading-relaxed">{SOHRA_GUIDE.gettingThere.map((line) => <li key={line}>{line}</li>)}</ul>
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="m-0 text-[22px] font-extrabold">Weather and what to pack</h3>
            <ul className="m-0 flex flex-col gap-2 pl-5 text-[16px] leading-relaxed">{SOHRA_GUIDE.weather.map((line) => <li key={line}>{line}</li>)}</ul>
          </div>
        </div>
      </Section>
      <Section id="sohra-nearby">
        <H2 eyebrow="Around the house">What to see near Sohra</H2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SOHRA_GUIDE.sights.map((sight) => <div key={sight.name} className="flex flex-col gap-2 rounded-2xl bg-white p-5"><h3 className="m-0 text-[19px] font-extrabold"><a href={sight.to} className="underline underline-offset-4">{sight.name}</a></h3><p className="m-0 text-[15px] leading-relaxed text-xt-mute">{sight.note}</p></div>)}
        </div>
        <p className="m-0 text-[15px] leading-relaxed text-xt-mute">Sources: {SOHRA_GUIDE.sources.map((src, i) => <span key={src.url}>{i > 0 && '; '}<a className="font-bold underline" href={src.url} target="_blank" rel="noopener noreferrer">{src.label}</a></span>)}. These describe Sohra, not the house; room details, rates and photographs are supplied by XTSY.</p>
        <div className="flex flex-wrap gap-3">
          <Btn to="/destinations/meghalaya/cherrapunji" kind="outline" className="h-auto min-h-12 whitespace-normal py-3">Cherrapunji travel guide</Btn>
          <Btn to="/stays/campsite-dawki" kind="outline" className="h-auto min-h-12 whitespace-normal py-3">Explore Shnonpedeng riverside camping</Btn>
        </div>
      </Section>
      <FaqList faqs={SOHRA_FAQS} schema={false} title="House of XTSY, Sohra: booking questions" />
    </PageShell>
  );
}
