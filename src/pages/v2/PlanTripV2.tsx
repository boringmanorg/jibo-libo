/**
 * /tours/plan-trip-with-ai — trip planning with the XTSY desk on WhatsApp (the AI assistant was
 * removed on 3 Dec 2026; the address stays for existing links), with the facts answer engines need
 * (how far places are, where to stay) in plain HTML.
 */
import SEOHead from '@/components/SEOHead';
import { HeroSplit } from '@/components/v2/RouteHeroCard';
import { Link } from '@/lib/router-compat';
import { PageShell, FaqList, PAD, Btn } from '@/components/v2/blocks';
import { waLink } from '@/components/v2/primitives';
import { PLACE_BY_ID } from '@/lib/travel/places';
import { fromXtsy } from '@/lib/travel/routing';
import { fmtH } from '@/lib/travel/planner';

import { planTripFaqs } from './planTripData';

const DISTANCES = ['umiam', 'laitlum', 'nohkalikai', 'nongriat', 'mawlynnong', 'dawki', 'krang-suri', 'wari-chora', 'kaziranga', 'tawang', 'kohima', 'gangtok'];

export default function PlanTripV2() {
  const rows = DISTANCES.map((id) => ({ p: PLACE_BY_ID[id], leg: fromXtsy(id) }));
  const faqs = planTripFaqs();
  return (
    <>
      <SEOHead
        title="Plan a Meghalaya & Northeast India Trip | XTSY"
        description="Plan a trip to Shillong, Meghalaya and Northeast India with the XTSY desk: day-by-day plans with real drive times, realistic overnight stays and XTSY Travellers Hostel in New Shillong as your base."
        keywords="meghalaya trip planner, shillong itinerary, northeast india itinerary planner, wari chora how to reach, dawki day trip"
        canonicalUrl="https://xtsy.one/tours/plan-trip-with-ai"
      />
      <PageShell bar={false} cta={{ title: 'Ready to plan?', sub: 'The XTSY desk plans trips on WhatsApp every day, 24/7.' }}>
        <section className={`${PAD} flex flex-col gap-8 py-10 lg:py-14`}>
          <HeroSplit>
          <div className="flex flex-col gap-5">
            <div className="xt-in xt-eyebrow text-[15px] sm:text-[18px]">Free · real drive times · one contact</div>
            <h1 className="xt-in xt-d1 xt-display m-0 text-[60px] leading-[0.88] sm:text-[88px]">Plan a trip</h1>
            <p className="xt-in xt-d2 m-0 max-w-[560px] text-[17px] leading-relaxed text-xt-mute">Text the XTSY desk the way you’d text a friend: “6 days, Dawki and Cherrapunji, 4 of us in March”. We build a day-by-day plan, keep far-off places realistic and arrange stays, transport and guides.</p>
          </div>
          </HeroSplit>
          <div className="flex flex-col justify-center gap-4 rounded-[28px] bg-xt-ink p-8 text-xt-paper">
            <ul className="m-0 flex list-none flex-col gap-2 p-0 text-[16px] font-bold">
              <li>✓ Knows Meghalaya and all eight Northeast states</li>
              <li>✓ Never squeezes a 10-hour drive into a day trip</li>
              <li>✓ One contact for stays, cabs and guides</li>
            </ul>
            <div className="flex flex-wrap gap-3">
              <Btn to={waLink('Hi XTSY! Please help me plan a trip. Dates: … Travellers: … Places: …')}>Plan on WhatsApp</Btn>
              <Btn to="/tours" kind="outline-light">Tour packages</Btn>
            </div>
          </div>
        </section>

        <section className={`${PAD} flex flex-col gap-6 pb-14`}>
          <h2 className="xt-display m-0 text-[40px] leading-none sm:text-[52px]">How far is it from XTSY?</h2>
          <p className="m-0 max-w-[760px] text-[16px] leading-relaxed text-xt-mute">Typical road times from XTSY Travellers Hostel in New Shillong Township. Anything over about three hours each way needs a night nearby, which the XTSY desk books with trusted partners.</p>
          <div className="overflow-hidden rounded-[24px] bg-white">
            {rows.map(({ p, leg }) => (
              <div key={p.id} className="grid grid-cols-[1.4fr_1fr_1fr] gap-3 border-t border-xt-cream px-5 py-3.5 text-[15px] first:border-t-0 sm:px-7">
                <span className="font-extrabold">{p.name}</span>
                <span>~{fmtH(leg.hours)} · {leg.km} km</span>
                <span className={leg.hours <= 3 ? 'font-bold text-xt-pine' : 'font-bold text-xt-crimson'}>{leg.hours <= 3 ? 'Day trip from XTSY' : 'Stay nearby'}</span>
              </div>
            ))}
          </div>
          <p className="m-0 text-[13px] text-xt-mute">Estimates for planning; hill roads and weather change times. See <Link to="/tours" className="font-bold text-xt-crimson">tour packages</Link> or <Link to="/stays/best-hostel-in-shillong" className="font-bold text-xt-crimson">where to stay in Shillong</Link>.</p>
        </section>

        {/* schema={false}: planTripSchema() in planTripData.ts already emits the FAQPage.
            FaqList defaults to schema=true, so leaving it on put two identical
            FAQPage blocks on the page, which is a structured-data error. */}
        <FaqList faqs={faqs} title="Planning questions" schema={false} />
      </PageShell>
    </>
  );
}
