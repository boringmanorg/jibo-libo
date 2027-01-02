/** /tours/destination-wedding-meghalaya: the main page for XTSY Destination Weddings. */
import { tm } from '@/lib/tm';
import { Helmet } from '@/lib/seo/helmet';
import { Link } from '@/lib/router-compat';
import { Breadcrumbs, Btn, FaqList, H2, PAD, PageShell, Section } from '@/components/v2/blocks';
import { EnquiryForm } from '@/components/v2/EnquiryForm';
import { weddingWa, WeddingFilm, WeddingHero, WeddingIncluded, WeddingPlaceCards, WeddingPrices, WeddingSuite } from '@/components/v2/weddings';
import { MEGHALAYA_WEDDING_FAQS, WEDDING_HUB, WEDDING_PLACES } from '@/data/weddings';

const WHY = [
  { t: 'Places no hall can copy', d: 'A ridge above the clouds and a river you can see through, both within about 3 hours of Shillong.' },
  { t: 'Cool, dry wedding months', d: 'October to April is mild and mostly dry, when much of India is planning its weddings.' },
  { t: 'Easy for guests', d: 'Fly or take a train to Guwahati, then 3 to 4 hours by road. Indian guests need no Inner Line Permit.' },
  { t: 'Villages that welcome you', d: 'XTSY is based here and works with village communities across Meghalaya, so local people are part of the day.' },
];
const SEASONS = [
  { m: 'October', n: 'The rains end and the hills are green' },
  { m: 'November', n: 'Cherry blossom in Shillong; clear water at Dawki; clouds at Nongjrong' },
  { m: 'December to February', n: 'The best chance of a sea of clouds; cold mornings, so plan warm layers' },
  { m: 'March and April', n: 'Warmer days, with the river still clear' },
  { m: 'May to September', n: 'Rain. We plan indoor or covered weddings only' },
];

export default function WeddingsMeghalaya() {
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Destination weddings in Meghalaya',
    serviceType: 'Destination wedding planning',
    url: `https://xtsy.one${WEDDING_HUB}`,
    areaServed: ['Meghalaya', ...WEDDING_PLACES.map((p) => `${p.place}, Meghalaya`), 'Shillong'].map((name) => ({ '@type': 'Place', name })),
    provider: { '@type': 'Organization', name: 'XTSY', url: 'https://xtsy.one', telephone: '+918837317070' },
    offers: { '@type': 'Offer', priceCurrency: 'INR', priceSpecification: { '@type': 'PriceSpecification', minPrice: 600000, priceCurrency: 'INR' } },
  };
  return (
    <>
      <Helmet><script type="application/ld+json">{JSON.stringify(ld)}</script></Helmet>
      <PageShell bar={{ label: 'Get a quote', to: weddingWa(), note: 'Meghalaya weddings' }} cta={{ title: 'Tell us your story.', sub: 'Share your dates and guest count on WhatsApp and we’ll send a first plan.' }}>
        <WeddingHero photo="couple-laitlum" place="Laitlum, Meghalaya." position="50% 78%" concept="XTSY Destination Weddings" title="Get married in Meghalaya" text="XTSY plans small destination weddings in Meghalaya: at sunrise above the clouds in Nongjrong, by the clear river at Dawki, or among the pines in New Shillong. Weddings start from ₹6 lakh.">
          <Btn to="#enquire">Plan your wedding</Btn><Btn to={weddingWa()} kind="outline-light">WhatsApp us</Btn>
        </WeddingHero>
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Tours', to: '/tours' }, { label: 'Meghalaya weddings' }]} />

        <Section>
          <H2>Two weddings only Meghalaya can give you</H2>
          <WeddingPlaceCards />
          <p className="m-0 max-w-[820px] text-[17px] leading-relaxed">Want everyone in one place? <Link to="/tours/destination-wedding-shillong" className="font-bold text-xt-crimson underline underline-offset-4">Celebrate at XTSY in New Shillong</Link>, with rooms, catering and the couple’s suite on one property. The photos show the places themselves, not past weddings.</p>
        </Section>

        <section className={`${PAD} grid gap-10 bg-xt-cream py-16 lg:grid-cols-[1fr_1.4fr] lg:gap-16 lg:py-24`}>
          <h2 className="xt-reveal xt-display m-0 text-[48px] leading-[0.94] sm:text-[72px]">Why couples choose Meghalaya</h2>
          <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {WHY.map((w) => (
              <div key={w.t} className="xt-reveal flex flex-col gap-2">
                <h3 className="m-0 text-[21px] font-extrabold leading-tight">{tm(w.t)}</h3>
                <p className="m-0 text-[16px] leading-relaxed text-xt-mute">{w.d}</p>
              </div>
            ))}
          </div>
        </section>

        <WeddingFilm title="A wedding to remember" text="We can turn your day into a 30-minute film of your story, from the first arrival to the last song." />
        <WeddingSuite />

        <Section>
          <H2>When to marry in Meghalaya</H2>
          <dl className="m-0 max-w-[1000px]">
            {SEASONS.map((s) => (
              <div key={s.m} className="grid gap-1 border-b border-xt-line py-5 sm:grid-cols-[260px_1fr] sm:gap-8">
                <dt className="text-[20px] font-extrabold">{s.m}</dt>
                <dd className="m-0 text-[17px] leading-relaxed text-xt-mute">{s.n}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <WeddingIncluded />
        <WeddingPrices />

        <section className={`${PAD} pb-16`}>
          <EnquiryForm title="Plan your Meghalaya wedding" packageTitle="Destination wedding, Meghalaya" category="wedding" location="Meghalaya" typeLabel="PLACE" types={['Nongjrong, above the clouds', 'Dawki, by the river', 'New Shillong', 'Not sure yet']} defaultTravellers={40} travellersLabel="GUESTS" />
        </section>
        <FaqList faqs={MEGHALAYA_WEDDING_FAQS} />
      </PageShell>
    </>
  );
}
