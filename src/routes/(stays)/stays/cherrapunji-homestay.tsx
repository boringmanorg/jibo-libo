import { createFileRoute } from '@tanstack/react-router';
import { Breadcrumbs, Btn, PageShell, PAD, Section, H2, FaqList } from '@/components/v2/blocks';
import { Photo, waLink } from '@/components/v2/primitives';
import { inr } from '@/components/v2/pricing';
import { CHERRAPUNJI_HOMESTAY as STAY, CHERRAPUNJI_AVAILABILITY_MESSAGE, SOHRA_SEARCH, SOHRA_FAQS } from '@/data/cherrapunjiHomestay';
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
      dateModified: '2026-12-21', citation: SOHRA_SEARCH.source.url,
      mainEntity: { '@id': `https://xtsy.one${SOHRA_SEARCH.path}#stay` },
    }, {
      '@context': 'https://schema.org', '@type': 'LodgingBusiness',
      '@id': `https://xtsy.one${SOHRA_SEARCH.path}#stay`, url: `https://xtsy.one${SOHRA_SEARCH.path}`,
      sameAs: [SOHRA_SEARCH.listingUrl],
      name: STAY.name, description: SOHRA_SEARCH.description, telephone: '+918837317070',
      image: STAY.photos.map((photo) => photo.src),
      address: { '@type': 'PostalAddress', addressLocality: 'Sohra (Cherrapunji)', addressRegion: 'Meghalaya', addressCountry: 'IN' },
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
          <h1 className="xt-display m-0 text-[48px] leading-none sm:text-[64px]">{STAY.name}</h1>
          <p className="m-0 text-[17px] leading-relaxed text-xt-mute">{STAY.location}. A wood-panelled room for {STAY.guests}, with a double bed and space to unwind.</p>
          <div className="grid gap-3 rounded-2xl bg-white p-5">
            {STAY.plans.map((plan) => <div key={plan.name} className="flex flex-wrap items-baseline justify-between gap-2"><span className="font-bold">{plan.name}</span><span className="text-[22px] font-extrabold text-xt-crimson">{inr(plan.price)} <span className="text-[14px] font-semibold text-xt-mute">/ night · {STAY.guests} guests</span></span></div>)}
          </div>
          <h2 className="m-0 text-[22px] font-extrabold">Room amenities</h2>
          <ul className="m-0 grid list-inside grid-cols-2 gap-2 p-0 text-[15px]">{STAY.amenities.map((amenity) => <li key={amenity}>{amenity}</li>)}</ul>
          <p className="m-0 font-bold">{STAY.advancePercent}% advance payment required for booking.</p>
          <p className="m-0 text-[15px] leading-relaxed text-xt-mute">The desk confirms availability on WhatsApp. This homestay does not have online booking or live availability; only XTSY Travellers Hostel uses the booking engine.</p>
          <Btn to={waLink(CHERRAPUNJI_AVAILABILITY_MESSAGE)} className="h-auto min-h-12 whitespace-normal py-3 text-center">Check availability on WhatsApp</Btn>
          <Btn to={SOHRA_SEARCH.listingUrl} kind="outline" className="h-auto min-h-12 whitespace-normal py-3">Find House of XTSY 1011 on Airbnb</Btn>
          <p className="m-0 text-[14px] leading-relaxed text-xt-mute">Airbnb is a separate listing with its own booking terms. The rates above apply to enquiries with the XTSY desk; confirm availability on WhatsApp.</p>
          <Btn to="/stays" kind="outline" className="h-12">All stays</Btn>
        </div>
        <div className="flex min-w-0 flex-col gap-4" aria-label="Cherrapunji room photos">
          <Photo eager src={STAY.photos[1].src} alt={STAY.photos[1].alt} className="aspect-[4/3] rounded-3xl" />
          <div className="grid gap-4 sm:grid-cols-2">
            {STAY.photos.filter((_, index) => index !== 1).map((photo) => <Photo key={photo.src} src={photo.src} alt={photo.alt} className="aspect-[4/3] rounded-2xl" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" />)}
          </div>
        </div>
      </section>
      <Section id="sohra-planning">
        <H2 eyebrow="Before you travel">Plan your Sohra stay</H2>
        <p className="text-[17px] leading-relaxed text-xt-mute">{SOHRA_SEARCH.planning}</p>
        <p className="text-[15px] leading-relaxed"><a className="inline-flex min-h-12 items-center font-bold underline" href={SOHRA_SEARCH.source.url} target="_blank" rel="noopener noreferrer">{SOHRA_SEARCH.source.label}</a>. This source describes Sohra, not an endorsement or listing of the homestay. Room details, rates and photographs are supplied by XTSY.</p>
        <Btn to="/stays/campsite-dawki" kind="outline" className="h-auto min-h-12 whitespace-normal py-3">Explore Shnonpedeng riverside camping</Btn>
      </Section>
      <FaqList faqs={SOHRA_FAQS} schema={false} title="Sohra homestay booking questions" />
    </PageShell>
  );
}
