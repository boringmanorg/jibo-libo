/** /tours/destination-wedding-nongjrong and /tours/destination-wedding-dawki. */
import { tm } from '@/lib/tm';
import { Helmet } from '@/lib/seo/helmet';
import { cn } from '@/lib/utils';
import { Breadcrumbs, Btn, FaqList, H2, PAD, PageShell, Section } from '@/components/v2/blocks';
import { EnquiryForm } from '@/components/v2/EnquiryForm';
import { Photo, PhotoCaption } from '@/components/v2/primitives';
import { weddingWa, WeddingDay, WeddingFilm, WeddingHero, WeddingIncluded, WeddingPlaceCards, WeddingPrices, WeddingSuite } from '@/components/v2/weddings';
import { WEDDING_HUB, weddingPlace, type WeddingPlace } from '@/data/weddings';

export default function WeddingPlacePage({ slug }: { slug: WeddingPlace['slug'] }) {
  const p = weddingPlace(slug);
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `Destination wedding at ${p.place}, Meghalaya`,
    serviceType: 'Destination wedding planning',
    url: `https://xtsy.one${p.path}`,
    areaServed: { '@type': 'Place', name: `${p.place}, Meghalaya` },
    provider: { '@type': 'Organization', name: 'XTSY', url: 'https://xtsy.one', telephone: '+918837317070' },
  };
  return (
    <>
      <Helmet><script type="application/ld+json">{JSON.stringify(ld)}</script></Helmet>
      <PageShell bar={{ label: 'Get a quote', to: weddingWa(p.place), note: `${p.place} wedding` }} cta={{ title: 'Let’s write yours.', sub: 'Share your dates and guest count on WhatsApp and we’ll send a first plan.' }}>
        <WeddingHero painting={p.painting} concept={`${p.place} wedding, Meghalaya`} title={p.concept} text={p.answer}>
          <Btn to="#enquire">Plan your wedding</Btn><Btn to={weddingWa(p.place)} kind="outline-light">WhatsApp us</Btn>
        </WeddingHero>
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Meghalaya weddings', to: WEDDING_HUB }, { label: p.place }]} />

        <section className={cn(PAD, 'grid items-start gap-10 py-16 lg:grid-cols-[1.3fr_1fr] lg:gap-20 lg:py-24')}>
          <div className="xt-reveal flex flex-col gap-6">
            <h2 className="xt-display m-0 text-[48px] leading-[0.94] sm:text-[76px]">{tm(p.story.title)}</h2>
            <p className="m-0 max-w-[640px] text-[19px] leading-relaxed text-xt-mute sm:text-[21px]">{p.story.text}</p>
          </div>
          <dl className="xt-reveal m-0">
            {p.facts.map((f) => (
              <div key={f.l} className="flex flex-col gap-1 border-b border-xt-line py-4 first:pt-0">
                <dt className="text-[15px] font-bold text-xt-mute">{f.l}</dt>
                <dd className="m-0 text-[21px] font-extrabold">{f.v}</dd>
              </div>
            ))}
          </dl>
        </section>

        <div className={cn(PAD, 'grid gap-4', p.photos.length > 0 && 'sm:grid-cols-2 lg:grid-cols-4')}>
          {[p.hero, ...p.photos].map((x) => (
            <figure key={x.src} className="m-0 flex flex-col gap-1.5">
              <Photo src={x.src} alt={x.alt} position={x.position} tone="pine" sizes={p.photos.length ? '(max-width: 640px) 100vw, 25vw' : '92vw'} className={cn('xt-reveal rounded-[24px]', p.photos.length ? 'aspect-[4/5]' : 'aspect-[4/3] sm:aspect-[21/9]')} />
              <PhotoCaption src={x.src} />
            </figure>
          ))}
        </div>

        <WeddingDay place={p.place} day={p.day} />
        <WeddingFilm title={p.film.title} text={p.film.text} />
        <WeddingSuite />

        <Section>
          <H2>Good to know before you choose {p.place}</H2>
          <div className="grid gap-x-12 gap-y-9 sm:grid-cols-2">
            {p.plan.map((x) => (
              <div key={x.t} className="xt-reveal flex flex-col gap-2">
                <h3 className="m-0 text-[21px] font-extrabold leading-tight">{tm(x.t)}</h3>
                <p className="m-0 max-w-[560px] text-[16px] leading-relaxed text-xt-mute">{x.d}</p>
              </div>
            ))}
          </div>
        </Section>

        <WeddingIncluded />
        <WeddingPrices />
        <section className={cn(PAD, 'pb-16')}>
          <EnquiryForm title={`Plan your ${p.place} wedding`} packageTitle={`Destination wedding, ${p.place}`} category="wedding" location={`${p.place}, Meghalaya`} typeLabel="SIZE" types={['Elopement, 2–15 guests', 'Small wedding, 30–50 guests', 'Multi-day, 50–100 guests', 'Not sure yet']} defaultTravellers={20} travellersLabel="GUESTS" />
        </section>
        <FaqList faqs={p.faqs} />
        <Section className="bg-xt-cream">
          <H2>Prefer {slug === 'dawki' ? 'the hills' : 'the river'}?</H2>
          <WeddingPlaceCards except={slug} />
          <div className="flex flex-wrap gap-3"><Btn to={WEDDING_HUB} kind="outline">All Meghalaya weddings</Btn><Btn to="/tours/destination-wedding-shillong" kind="outline">Weddings in New Shillong</Btn></div>
        </Section>
      </PageShell>
    </>
  );
}
