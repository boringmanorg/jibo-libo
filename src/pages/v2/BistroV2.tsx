/**
 * /tab-bistro — TAB Bistro by XTSY, in the look of the printed menu (January 2027): its cover, its
 * illustrations and the full menu with veg, egg and non-veg marks.
 */
import { PhotoRow } from '@/components/v2/PhotoRow';
import { tm } from '@/lib/tm';
import { RealPhotosButton } from '@/components/v2/RealPhotosButton';
import { Reviews as ReviewShowcase } from '@/components/v2/home/HomeReviews';
import { Helmet } from '@/lib/seo/helmet';
import SEOHead from '@/components/SEOHead';
import { Link } from '@/lib/router-compat';
import { TAB_BISTRO_FAQ_SCHEMA } from '@/data/tabBistroFaqs';
import { useRestaurantReviews } from '@/hooks/useRestaurantReviews';
import { featuredBistroReviews } from '@/data/featuredGoogleReviews';
import { buildMenuSchema } from '@/data/tabBistroSchema';
import { IMG, first } from '@/data/v2Images';
import { PageShell, PageHero, Btn, Section, H2, PAD } from '@/components/v2/blocks';
import { Photo, Marquee, Eyebrow, waLink } from '@/components/v2/primitives';
import { TableBookingForm } from '@/components/v2/TableBookingForm';
import { DineInOffer } from '@/components/v2/DineInOffer';
import { DINE_IN_DISCOUNT } from '@/data/tabBistroOffer';
import { LiveTables } from '@/components/v2/LiveTables';
import { BISTRO_BREAKFAST, BISTRO_BREAKFAST_LAST_ORDER, BISTRO_EVENING, BISTRO_HOURS_SENTENCE, BISTRO_HOURS_SHORT, BISTRO_LAST_ORDER, BISTRO_LUNCH_DETAILS } from '@/data/tabBistroHours';
import { BistroArt } from '@/components/v2/bistro/BistroArt';
import { BistroMenu } from '@/components/v2/bistro/BistroMenu';
import { BistroThanks } from '@/components/v2/bistro/BistroThanks';
import { BOOKING_URL } from '@/data/booking';

const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=TAB+Bistro+by+XTSY+Mawdiangdiang+New+Shillong+Township';

export default function BistroV2() {
  const { reviews } = useRestaurantReviews();
  // One Restaurant entity only: the route head's RESTAURANT_SCHEMA (siteSchemas.ts). A second block here
  // used to repeat it with hostel-stay reviews, which do not describe the restaurant.
  // Best Google reviews pin first; approved diner reviews fill the rest.
  const topReviews = [
    ...featuredBistroReviews.map((r) => ({
      key: `google-${r.name}`,
      name: r.name,
      rating: r.rating as number,
      comment: r.comment,
      date: r.date,
      tag: 'Google' as string | undefined,
    })),
    ...reviews
      .filter((r) => r.rating >= 4 && r.comment.length > 30 && !featuredBistroReviews.some((f) => f.name === r.name))
      .map((r) => ({ key: r.id, name: r.name, rating: r.rating, comment: r.comment, date: r.date, tag: undefined as string | undefined })),
  ].slice(0, 3);
  const reserve = waLink('Hi TAB Bistro! I’d like to reserve a table. Date/time: … People: …', 'tab-bistro');

  return (
    <>
      <SEOHead
        structuredDataOnly
        title="TAB Bistro New Shillong: Tandoor, Biryani & Indo-Chinese"
        description="Browse TAB Bistro’s menu in New Shillong Township: breakfast, sandwiches, biryani, tandoori and Indo-Chinese. Request a breakfast or dinner table; lunch by confirmed preorder only."
        canonicalUrl="https://xtsy.one/tab-bistro"
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(TAB_BISTRO_FAQ_SCHEMA)}</script>
        <script type="application/ld+json">{JSON.stringify(buildMenuSchema())}</script>
      </Helmet>
      <PageShell bar={{ label: 'Book a table', to: '#book-a-table', note: `${DINE_IN_DISCOUNT}% off dine-in · ${BISTRO_HOURS_SHORT}` }} cta={{ title: 'Hungry? Dinner runs till 11 PM.', sub: 'Book a table online or order on WhatsApp. Staying at XTSY? Breakfast is a short walk away.', bookTo: BOOKING_URL, bookLabel: 'Stay at XTSY' }}>
        <PageHero
          size="md"
          bg="#F7E2B5"
          fg="#2B1608"
          muted="#4A3322"
          eyebrowColor="#A31F28"
          eyebrow="Flavour. Food. Fusion."
          title="TAB Bistro by XTSY"
          text={
            <>
              <p className="m-0">Looking for restaurants in Shillong? TAB Bistro by XTSY is in the pines of New Shillong Township: dosa, parathas, sandwiches and Maggi in the morning; South Indian, Indian, biryani, Chinese, tandoori and pasta in the evening; coffee and shakes in both.</p>
              <dl className="m-0 mt-6 grid grid-cols-1 gap-x-6 gap-y-3 text-[16px] text-[#2B1608] sm:grid-cols-3">
                {[
                  ['Breakfast', BISTRO_BREAKFAST.label, `Last order ${BISTRO_BREAKFAST_LAST_ORDER.label}`],
                  ['Lunch', 'By pre-order only', ''],
                  ['Dinner', BISTRO_EVENING.label, `Last order ${BISTRO_LAST_ORDER.label}`],
                ].map(([name, time, last]) => (
                  <div key={name} className="border-l-4 border-[#B3262E] pl-3">
                    <dt className="font-display text-[22px] leading-none tracking-[0.03em] text-[#A31F28]">{name}</dt>
                    <dd className="m-0 mt-1 font-extrabold leading-snug">{time}{last && <span className="block text-[14px] font-semibold">{last}</span>}</dd>
                  </div>
                ))}
              </dl>
            </>
          }
          actions={<><Btn to="#book-a-table">Book a table</Btn><Btn to="#menu" kind="outline">View the menu</Btn><Btn to={reserve} kind="outline">WhatsApp us</Btn></>}
          media={<figure className="m-0 flex flex-col"><Photo src={IMG.bistro[0]} alt="A table under the lit TAB Bistro sign" eager tone="sand" sizes="(min-width: 1024px) 45vw, 100vw" className="aspect-[4/3] rounded-[32px]" /><span className="flex flex-wrap items-center justify-between gap-2 pt-3"><PhotoRow className="p-0" /><RealPhotosButton /></span></figure>}
        />
        <Marquee className="bg-[#B3262E] text-[#FFFDF6]" markFill="#FFC21A" words={['Breakfast', 'Sandwiches', 'Coffee & shakes', 'South Indian', 'Indian', 'Biryani', 'Chinese', 'Tandoori', 'Pasta']} />
        <div className={`${PAD} pt-10`}><DineInOffer /></div>

        <Section id="menu" className="mt-10 bg-[#F7E2B5]">
          <H2>The menu</H2>
          <BistroMenu />
        </Section>

        <Section id="book-a-table" className="scroll-mt-24">
          <LiveTables />
          <TableBookingForm />
        </Section>

        <Section className="pt-0">
          <H2 eyebrow="Restaurants in Shillong">Plan a meal at TAB Bistro</H2>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="flex flex-col gap-3">
              <BistroArt name="puri-sabji" decorative sizes="180px" className="h-[150px] w-auto self-start object-contain" />
              <h3 className="m-0 text-[22px] font-extrabold">Breakfast in New Shillong</h3>
              <p className="m-0 text-[16px] leading-relaxed text-xt-mute">Breakfast is served daily, {BISTRO_BREAKFAST.label}, last order {BISTRO_BREAKFAST_LAST_ORDER.label}. Dosa, parathas, omelettes, sandwiches and Maggi are made in this window only. View the menu above and send your date, time and group size through the table form.</p>
              <Btn to="#menu" kind="outline">Browse the menu</Btn>
            </div>
            <div className="flex flex-col gap-3">
              <BistroArt name="tikka-plate" decorative sizes="180px" className="h-[150px] w-auto self-start object-contain" />
              <h3 className="m-0 text-[22px] font-extrabold">Evening &amp; dinner</h3>
              <p className="m-0 text-[16px] leading-relaxed text-xt-mute">Join us {BISTRO_EVENING.label} for biryani, curries, Chinese, pasta and tandoori among the pines, last order {BISTRO_LAST_ORDER.label}. Table requests go to the team on WhatsApp for confirmation.</p>
              <Btn to="#book-a-table" kind="outline">Book a table</Btn>
            </div>
            <div className="flex flex-col gap-3">
              <BistroArt name="south-indian" decorative sizes="180px" className="h-[150px] w-auto self-start object-contain" />
              <h3 className="m-0 text-[22px] font-extrabold">Lunch — preorder only</h3>
              <p className="m-0 text-[16px] leading-relaxed text-xt-mute">{BISTRO_LUNCH_DETAILS} Choose “Lunch — preorder only” in the form and share your order; the team confirms availability and price on WhatsApp.</p>
              <Btn to="#book-a-table" kind="outline">Request a lunch preorder</Btn>
            </div>
          </div>
          <p className="m-0 max-w-3xl text-[17px] leading-relaxed">Planning more than a meal? Explore our <Link to="/tab-bistro/catering" className="font-bold text-xt-crimson underline underline-offset-4">catering and bulk orders</Link> for an event, or compare <Link to="/stays/best-hostel-in-shillong" className="font-bold text-xt-crimson underline underline-offset-4">XTSY stays in New Shillong Township</Link> and <Link to="/destinations/meghalaya/shillong" className="font-bold text-xt-crimson underline underline-offset-4">places to visit in Shillong</Link> for your trip.</p>
        </Section>


        <section className={`${PAD} grid items-stretch gap-6 pb-20 lg:grid-cols-2`}>
          <Photo src={first(IMG.bistro)} alt="TAB Bistro by XTSY" tone="sand" className="min-h-[320px] rounded-[32px]" />
          <ul className="m-0 flex list-none flex-col justify-center gap-6 rounded-[32px] bg-[#0B5A34] p-8 text-[#FFFDF6] sm:p-10">
            {[
              { t: 'In the pines', d: 'Tables among the trees of New Shillong, a few steps from the hostel.', a: 'latte' as const },
              { t: 'Laptop-friendly', d: 'Wi-Fi and plugs for remote workers during breakfast and dinner service.', a: 'cold-coffee' as const },
              { t: 'Rooftop deck soon', d: 'A dining deck with panoramic views is on the way.', a: 'fresh-lime' as const },
            ].map((y) => (
              <li key={y.t} className="flex items-center gap-5">
                <BistroArt name={y.a} decorative sizes="96px" className="h-auto w-[84px] shrink-0" />
                <div>
                  <h3 className="xt-display m-0 text-[32px] font-normal leading-none">{tm(y.t)}</h3>
                  <p className="m-0 mt-1.5 text-[16px] leading-normal text-[#DCEBDF]">{y.d}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className={`${PAD} pb-20`}>
          <div className="grid items-center gap-10 rounded-[32px] bg-[#24120D] p-8 text-xt-paper sm:p-14 lg:grid-cols-2">
            <div className="xt-reveal flex flex-col gap-4">
              <Eyebrow light>Catering &amp; events</Eyebrow>
              <h2 className="xt-display m-0 text-[44px] leading-[0.95] sm:text-[64px]">Weddings, offices and big birthdays</h2>
              <p className="m-0 text-[17px] leading-relaxed text-xt-fog">Custom menus cooked by the TAB Bistro kitchen and served wherever you need us.</p>
              <div className="flex flex-wrap gap-3">
                <Btn to="/tab-bistro/catering">Plan an event</Btn>
                <Btn to="/tours/destination-wedding-shillong" kind="outline-light">Wedding catering</Btn>
              </div>
            </div>
            <BistroArt name="catering-spread" sizes="(min-width: 1024px) 45vw, 90vw" className="xt-reveal h-auto w-full" />
          </div>
        </section>

        <ReviewShowcase bistro match={/food|tandoori|chicken|dinner|breakfast|bistro|meal|tasty|delicious|cafe|restaurant|cook|chef/i} badge="Diners say" title="What diners say about TAB Bistro" description="Food reviews from TAB Bistro by XTSY and XTSY Travellers Hostel guests on Google, word for word." />

        <section className={`${PAD} grid gap-6 md:grid-cols-2`}>
          <div className="xt-reveal flex flex-col gap-3.5 rounded-3xl bg-white p-8 sm:p-10">
            <h2 className="xt-display m-0 text-[44px] leading-none sm:text-[48px]">Find us</h2>
            <p className="m-0 text-[17px] leading-relaxed">Mawdiangdiang Road, New Shillong Township, Shillong, Meghalaya – 793018 (at XTSY Travellers Hostel)</p>
            <p className="m-0 text-[17px]">{BISTRO_HOURS_SENTENCE}</p>
            <p className="m-0 text-[17px]"><a href="tel:+918837317070" className="font-bold text-xt-crimson">+91 88373 17070</a></p>
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="text-[15px] font-extrabold text-xt-crimson">Get directions →</a>
          </div>
          <div className="xt-reveal flex flex-col justify-center gap-3 rounded-3xl bg-xt-cream p-8 sm:p-10">
            <h2 className="xt-display m-0 text-[36px] leading-none">More from the kitchen</h2>
            <Link to="/tab-bistro/catering" className="text-[16px] font-extrabold hover:text-xt-crimson">Catering & bulk orders →</Link>
            <Link to="/tab-bistro" className="text-[16px] font-extrabold hover:text-xt-crimson">Restaurant in Shillong guide →</Link>
            <Link to="/tours/destination-wedding-shillong" className="text-[16px] font-extrabold hover:text-xt-crimson">Destination weddings →</Link>
          </div>
        </section>

        <div className={`${PAD} pt-10`}><BistroThanks /></div>

        {/* The dine-in questions render in the shared “People also ask” block (rankedPageQuestions.ts). */}
      </PageShell>
    </>
  );
}
