/**
 * /stays/workation — Workation (redesign). Plan prices are the same as the
 * previous page (₹5,400 / ₹22,999 / ₹64,999).
 */
import { tm } from '@/lib/tm';
import { longStayAnswer } from '@/data/publicRates';
import { HostelPhotos } from '@/components/v2/HostelPhotos';
import { PageCover } from '@/components/v2/RouteHeroCard';
import SEOHead from '@/components/SEOHead';
import { WORKATION_PLANS as PLANS } from '@/data/workationPlans';
import { Reviews as ReviewShowcase } from '@/components/v2/home/HomeReviews';
import { PageShell, PageHero, Btn, Section, H2, PriceCards, StatRow, FaqList, PAD } from '@/components/v2/blocks';
import { LiveDot, waLink } from '@/components/v2/primitives';
import { menuSections } from '@/data/tabBistroMenu';
import { BistroArt } from '@/components/v2/bistro/BistroArt';
import { DietMark } from '@/components/v2/bistro/BistroMenu';
import { BISTRO_BREAKFAST } from '@/data/tabBistroHours';

const rupee = (n: number) => `₹${n.toLocaleString('en-IN')}`;
/** The TAB Bistro breakfast menu, straight from the menu data so prices never drift. */
const BREAKFAST_MENU = menuSections.filter((s) => s.serving === 'morning').flatMap((s) => s.categories);

const FAQS = [
  { q: 'What is the internet like?', a: 'Stable business internet across the property. Power backup covers the restaurant area only, so work from TAB Bistro during a power cut.' },
  { q: 'How’s the weather for working?', a: 'Around 15–25°C most of the year. Monsoon (June–September) brings heavy rain, but the workspaces are covered and powered.' },
  { q: 'Does food delivery work there?', a: 'Swiggy and Zomato deliver, and TAB Bistro by XTSY is on site for meals and coffee.' },
  { q: 'Can I stay long without a workation plan?', a: longStayAnswer() },
  { q: 'Can I explore on weekends?', a: 'Yes. The XTSY desk plans weekend trips to Cherrapunji, Dawki and Mawlynnong, and your things stay safe at the hostel.' },
];

export default function WorkationV2() {
  const wa = (plan?: string) => waLink(`Hi XTSY! I'm interested in the ${plan ?? ''} workation plan. My dates: `);
  return (
    <>
      <SEOHead
        title="Work From Shillong — Remote Work & Digital Nomad Hostel | XTSY"
        description="Work remotely from XTSY in New Shillong Township: stable business internet, co-working desks, weekly and monthly plans with breakfast."
        keywords="workation Shillong, work from Shillong, digital nomad hostel Meghalaya, co-working space Shillong, remote work India, work from mountain"
        canonicalUrl="https://xtsy.one/stays/workation"
      />
      <PageShell cta={{ title: 'Your next sprint, from Shillong.', sub: 'Tell us your dates on WhatsApp and we’ll hold a desk and a bed for you.' }}>
        <PageHero
          bg="#E4E7EE"
          eyebrow={<span className="flex items-center gap-2.5"><LiveDot />Workation · stable business internet</span>}
          title="Work from the pines."
          text="Stable business internet, a real workspace and breakfast every morning. Shillong stays around 15–25°C most of the year, so the only thing running hot is your laptop."
          actions={<><Btn to="#plans">See plans</Btn><Btn to={wa()} kind="outline">Ask about dates</Btn></>}
          media={<PageCover />}
        />
        <HostelPhotos />

        <section className={`${PAD} pt-16`}>
          <StatRow stats={[{ v: 'Stable', l: 'Business internet' }, { v: 'Free', l: 'Parking' }, { v: '15–25°C', l: 'Most of the year' }, { v: '4.7', l: 'Google rating' }]} />
        </section>

        <Section id="plans">
          <H2 eyebrow="Plans">Stay a week. Or a season.</H2>
          <PriceCards
            cards={PLANS.map((p) => ({
              t: p.t,
              price: rupee(p.total),
              per: `${p.nights} nights · ${rupee(Math.round(p.total / p.nights))} a day`,
              inc: p.inc,
              hot: p.hot,
              badge: p.hot ? 'MOST POPULAR' : undefined,
              cta: <Btn to={wa(p.t.toLowerCase())} kind={p.hot ? 'primary' : 'outline'} className="w-full">Book {p.t}</Btn>,
            }))}
          />
        </Section>

        <Section id="breakfast">
          <H2 eyebrow="Breakfast at TAB Bistro">Breakfast is on the plan.</H2>
          <p className="m-0 mb-8 max-w-[720px] text-[17px] leading-relaxed text-xt-mute">
            Weekly and monthly plans include breakfast every morning at TAB Bistro, served {BISTRO_BREAKFAST.label}. You choose from the bistro’s breakfast menu; the prices shown are its menu prices. The quarterly plan is room only, and breakfast there is ordered from the same menu.
          </p>
          <div className="mb-8 flex flex-wrap items-center justify-center gap-6 rounded-[28px] lg:justify-between bg-[#FFC21A] px-6 py-5 sm:px-10">
            {(['dosa', 'masala-omelette', 'aloo-paratha', 'sandwiches', 'maggi'] as const).map((n) => <BistroArt key={n} name={n} sizes="170px" className="h-[96px] w-auto object-contain sm:h-[130px]" />)}
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {BREAKFAST_MENU.map((c) => (
              <div key={c.title} className="rounded-[28px] bg-white p-7 sm:p-8">
                <h3 className="m-0 mb-4 text-[20px] font-extrabold">{tm(c.title)}</h3>
                <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
                  {c.items.map((i) => (
                    <li key={i.name} className="flex items-baseline justify-between gap-4 text-[16px]">
                      <span className="flex items-start gap-2"><DietMark diet={i.diet} />{i.name}</span>
                      <span className="shrink-0 font-bold tabular-nums">{i.price}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <section className={`${PAD} grid gap-6 pb-16 md:grid-cols-2`}>
          {[
            { t: 'The workspace', bg: '#DFE8E4', items: ['Dedicated co-working', 'Mountain-view desks', 'Quiet and team zones', 'Printing and scanning'] },
            { t: 'Life around work', bg: '#E4E7EE', items: ['Daily housekeeping', 'Laundry service', 'Secure lockers', 'Reception from 9 AM to 11:30 PM'] },
          ].map((b) => (
            <div key={b.t} className="xt-reveal flex flex-col gap-5 rounded-[28px] p-8 sm:p-10" style={{ background: b.bg }}>
              <h2 className="xt-display m-0 text-[40px] leading-none sm:text-[48px]">{tm(b.t)}</h2>
              <ul className="m-0 grid list-none grid-cols-1 gap-x-5 gap-y-3 p-0 sm:grid-cols-2">
                {b.items.map((x) => <li key={x} className="text-[16px] font-bold">{x}</li>)}
              </ul>
            </div>
          ))}
        </section>

        <ReviewShowcase match={/wi-?fi|work|laptop|internet|month|long stay|desk|calm|peaceful|quiet/i} badge="Workation reviews" title="Working from the pines" description="What guests say about Wi-Fi, quiet corners and long stays, word for word from Google reviews of XTSY Travellers Hostel." />
        <FaqList faqs={FAQS} />
      </PageShell>
    </>
  );
}
