import { tm } from '@/lib/tm';
import { CoverPhoto, GUIDE_COVER_SIZES } from '@/components/v2/CoverPhoto';
import { guidePath } from '@/lib/guidePath';
import { WaAnchor } from '@/components/WaAnchor';
/**
 * /$slug — the ~530 programmatic SEO pages in the 2026 design.
 *
 * Structure is built for search and answer engines:
 *  1. H1 + answer-first "Quick answer" (speakable) + key facts table
 *  2. The page's own sections and FAQs (same text as the JSON-LD, which the
 *     route head() renders server-side)
 *  3. XTSY-first stay block, "Plan it on WhatsApp", and — for travel pages —
 *     a "Go further in Northeast India" block
 *  4. Dense, relevant internal links (hub, wheel, same-category, related)
 */
import { getRouteApi } from '@tanstack/react-router';
import { Link } from '@/lib/router-compat';
import NotFound from '@/pages/NotFound';
import StayEatExplore from '@/components/seo/StayEatExplore';
import TopicalClusterNav from '@/components/seo/TopicalClusterNav';
// Page data arrives from the route loader (server function), so no guide text is bundled here.
const route = getRouteApi('/(guides)/guides/$slug');
import { inr, lowestDormPrice, roomPrice } from '@/components/v2/pricing';
import { PageShell, Breadcrumbs, PAD } from '@/components/v2/blocks';
import { PhotoCaption, waLink } from '@/components/v2/primitives';
import { avifSrcSet } from '@/data/cdnImages';
import { rankedQuestionsFor } from '@/data/rankedPageQuestions';
import { QuickFactsBar, TransitTable, RouteCalculator } from '@/components/v2/GuideTransit';
import { BOOKING_URL } from '@/data/booking';
import { GUWAHATI_TEZPUR } from '@/data/guwahatiTezpurReference';
import { BistroStrip } from '@/components/v2/bistro/BistroStrip';
import { DineInOffer } from '@/components/v2/DineInOffer';

const NE_STATES = [
  { to: '/destinations/meghalaya', t: 'Meghalaya', d: 'Root bridges, Dawki, Cherrapunji — base yourself at XTSY.' },
  { to: '/destinations/assam', t: 'Assam', d: 'Kaziranga rhinos, Majuli island, Brahmaputra sunsets.' },
  { to: '/destinations/arunachal-pradesh', t: 'Arunachal', d: 'Tawang monastery, Sela Pass, Ziro valley.' },
  { to: '/destinations/nagaland', t: 'Nagaland', d: 'Hornbill Festival, Kohima, Dzukou valley.' },
  { to: '/tours?group=northeast', t: 'Sikkim', d: 'Gangtok, Tsomgo lake, Kanchenjunga views.' },
  { to: '/tours', t: 'Beyond', d: 'Bhutan, Nepal and pan-India trips.' },
];

function Faq({ q, a }: { q: string; a: string }) {
  // Native disclosure: answers stay in the HTML for crawlers and open without JavaScript.
  return (
    <details className="group rounded-[18px] bg-white">
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-left text-[16px] font-extrabold text-xt-ink [&::-webkit-details-marker]:hidden">
        <span>{q}</span><span aria-hidden="true" className="text-xt-crimson group-open:hidden">+</span><span aria-hidden="true" className="hidden text-xt-crimson group-open:inline">−</span>
      </summary>
      <p className="m-0 px-6 pb-5 text-[15px] leading-relaxed text-xt-mute">{a}</p>
    </details>
  );
}

/** Keep whole sentences up to `max` words, so the answer under the H1 stays short. */
function firstWords(text: string, max: number): string {
  const clean = (text || '').replace(/\s+/g, ' ').trim();
  if (clean.split(' ').length <= max) return clean;
  let out = '';
  for (const s of clean.match(/[^.!?]+[.!?]+(\s|$)/g) ?? [clean]) {
    if ((out + s).trim().split(' ').length > max) break;
    out += s;
  }
  return (out.trim() || clean.split(' ').slice(0, max).join(' ') + '…');
}

export default function ProgrammaticV2() {
  const data = route.useLoaderData();
  // The loader already 404s/redirects missing and thin pages; this only guards odd states.
  if (!data || data.status !== 'ok') return <NotFound />;
  const { model, label, town, related, sameCat, wheel, beyond, transit, showHero, coverPhoto, discovery } = data;
  const { page, hero, hub, quickAnswer, facts } = model;
  const answer = firstWords(quickAnswer, 70);
  const isTezpurRoute = page.slug === GUWAHATI_TEZPUR.slug;
  // Ranked pages show their own questions elsewhere; list only the extra ones here so every FAQ in the schema is visible.
  const ranked = new Set((rankedQuestionsFor(`/guides/${page.slug}`) ?? []).map((q) => q.q));
  const faqs = page.faqs.filter((f) => !ranked.has(f.question));
  const updated = new Date(data.updated).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });

  return (
    <PageShell cta={{ title: town ? `Travelling to ${town}?` : 'Stay with us in the pines.', sub: town ? 'XTSY tours there include hotels, cabs and guides — and your Shillong nights at XTSY.' : `Dorm beds from ${inr(lowestDormPrice())}, King Room ${inr(roomPrice('king-double-room').now)}, TAB Bistro on site.`, bookTo: BOOKING_URL, bookLabel: 'Check availability' }}>
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label, to: hub }, { label: page.h1 }]} />
      <article>
        <header className={`${PAD} grid items-end gap-8 py-8 lg:grid-cols-12 lg:py-12`}>
          <div className={`flex flex-col gap-4 ${coverPhoto ? 'lg:col-span-7' : 'lg:col-span-12'}`}>
            <div className="xt-eyebrow text-[14px]">{label} · Updated {updated}</div>
            <h1 className="xt-display m-0 text-[44px] leading-[0.92] sm:text-[68px]">{tm(page.h1)}</h1>
            {/* Answer first: a short paragraph right under the H1 that answer engines can quote. */}
            <p data-quick-answer className="m-0 max-w-[720px] text-[18px] leading-relaxed text-xt-ink">{answer}</p>
            <div className="flex flex-wrap gap-2">
              <Link to={BOOKING_URL} className="xt-btn flex h-11 items-center rounded-full bg-xt-crimson px-5 text-[14px] font-extrabold text-white hover:text-white">Book a stay</Link>
              <WaAnchor href={waLink(`Hi XTSY! I'm looking at: ${page.h1}`)} className="xt-btn flex h-11 items-center rounded-full border-[1.5px] border-xt-ink px-5 text-[14px] font-extrabold text-xt-ink hover:text-xt-ink">Ask on WhatsApp</WaAnchor>
            </div>
          </div>
          <CoverPhoto photo={coverPhoto} sizes={GUIDE_COVER_SIZES} className="aspect-[4/3] rounded-[28px]" figureClassName="lg:col-span-5" />
        </header>

        {transit && <div className={`${PAD} pb-6`}><QuickFactsBar t={transit} /></div>}
        {page.category === 'restaurants' && <div className={`${PAD} flex flex-col gap-6 pb-8`}><BistroStrip slug={page.slug} /><DineInOffer /></div>}

        <section className={`${PAD} grid gap-6 pb-10 lg:grid-cols-12`}>
          <div className="rounded-[24px] bg-xt-blush p-6 lg:col-span-7">
            <h2 className="xt-eyebrow m-0 mb-2 text-[14px]">The details</h2>
            <p className="m-0 text-[17px] leading-relaxed text-xt-ink">{page.intro}</p>
            {isTezpurRoute && <p className="m-0 mt-4 text-[13px] leading-relaxed text-xt-mute">
              Road-planning sources, reviewed 6 December 2026: {GUWAHATI_TEZPUR.sources.map((source, i) => <span key={source.url}>
                {i > 0 && ' · '}<a href={source.url} target="_blank" rel="noopener noreferrer" className="underline">{source.label}</a>
              </span>)}. Not a live timetable or traffic report.
            </p>}
          </div>
          {facts.length > 0 && (
            <dl data-key-facts className="m-0 overflow-hidden rounded-[24px] bg-white lg:col-span-5">
              {facts.map((f) => (
                <div key={f.k} className="grid grid-cols-[40%_60%] gap-3 border-t border-xt-cream px-5 py-3 text-[14px] first:border-t-0">
                  <dt className="font-bold text-xt-mute">{f.k}</dt>
                  <dd className="m-0 font-semibold">{f.v}</dd>
                </div>
              ))}
            </dl>
          )}
        </section>

        <div className={`${PAD} grid gap-10 pb-12 lg:grid-cols-12`}>
          <div className="flex min-w-0 flex-col gap-9 lg:col-span-8">
            {page.sections.map((s) => (
              <section key={s.heading} className="flex flex-col gap-3">
                <h2 className="xt-display m-0 text-[32px] leading-none sm:text-[40px]">{tm(s.heading)}</h2>
                <p className="m-0 text-[17px] leading-[1.75] text-xt-ink/90">{s.content}</p>
                {s.listItems && s.listItems.length > 0 && (
                  <ul className="m-0 grid list-none gap-2 p-0 sm:grid-cols-2">
                    {s.listItems.map((it) => <li key={it} className="rounded-2xl bg-white px-4 py-3 text-[15px] font-semibold">✓ {it}</li>)}
                  </ul>
                )}
                {s.links && s.links.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {s.links.map((l) => <Link key={l.to} to={l.to} className="rounded-full border-[1.5px] border-xt-crimson px-4 py-2 text-[14px] font-bold text-xt-crimson hover:bg-xt-crimson hover:text-white">{l.label}</Link>)}
                  </div>
                )}
              </section>
            ))}

            {/* The page's own photo, when its cover shows a different one. */}
            {showHero && !(coverPhoto && hero.src.includes(`/${coverPhoto}-`)) && (
              <figure className="m-0 flex flex-col gap-1.5">
                <div className="overflow-hidden rounded-[20px] bg-xt-slate">
                  <picture>
                    {avifSrcSet(hero.srcSet) && <source type="image/avif" srcSet={avifSrcSet(hero.srcSet)!} sizes="(max-width: 1024px) 100vw, 60vw" />}
                    <img src={hero.src} srcSet={hero.srcSet} sizes="(max-width: 1024px) 100vw, 60vw" width={hero.w} height={hero.h} alt={hero.alt} loading="lazy" decoding="async" className="aspect-[16/9] h-auto w-full object-cover" />
                  </picture>
                </div>
                <PhotoCaption src={hero.src} />
              </figure>
            )}
            {transit && <TransitTable t={transit} />}
            {!isTezpurRoute && !discovery && ['destinations', 'attractions', 'itineraries', 'travel-guides', 'tours', 'rentals', 'transport', 'activities'].includes(page.category) && <RouteCalculator defaultPlaceId={transit?.placeId} />}

            {faqs.length > 0 && (
              <section className="flex flex-col gap-3">
                <h2 className="xt-display m-0 text-[32px] leading-none sm:text-[40px]">Frequently asked questions</h2>
                {faqs.map((f) => <Faq key={f.question} q={f.question} a={f.answer} />)}
              </section>
            )}

            <section aria-label="About the author" className="flex gap-4 rounded-[20px] bg-white p-6">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-xt-crimson font-display text-[20px] text-white" aria-hidden="true">X</span>
              <div className="flex flex-col gap-1 text-[14px] text-xt-mute">
                <span className="font-extrabold text-xt-ink">Written by the XTSY™ travel team, New Shillong Township</span>
                <span>{page.authorNote ? <>{page.authorNote} Last reviewed {updated}.</> : discovery
                  ? <>We run XTSY Travellers Hostel and plan trips in Northeast India, Nepal, Bhutan, Kerala and Tamil Nadu. Seasonal advice here is our editorial view; check weather, park and road status before you travel. Sources are listed on the page. Last reviewed {updated}.</>
                  : <>We run XTSY Travellers Hostel and plan Northeast India trips every day. Prices on this page come from our live booking engine; drive times are checked against our own trips. Last reviewed {updated}.</>}</span>
              </div>
            </section>
          </div>

          <aside className="flex flex-col gap-4 lg:col-span-4">
            <div className="sticky top-28 flex flex-col gap-4">
              <div className="flex flex-col gap-3 rounded-[24px] bg-xt-ink p-6 text-xt-paper">
                <span className="xt-eyebrow text-[13px] text-[#F7C9D1]!">Where to stay</span>
                <span className="text-[20px] font-extrabold">XTSY™ Travellers Hostel</span>
                <span className="text-[14px] leading-relaxed text-xt-fog">New Shillong Township, near IIM & NIFT Shillong. Dorms from {inr(lowestDormPrice())}, women-only dorm (currently sold out), King Room {inr(roomPrice('king-double-room').now)}, Experience by XTSY glass suite. TAB Bistro on site.</span>
                <Link to={BOOKING_URL} className="xt-btn flex h-12 items-center justify-center rounded-full bg-xt-crimson text-[15px] font-extrabold text-white hover:text-white">Check availability</Link>
                <Link to="/stays/best-hostel-in-shillong" className="text-center text-[13px] font-bold text-xt-fog underline">Why guests pick XTSY</Link>
              </div>
              <div className="flex flex-col gap-2 rounded-[24px] bg-white p-6">
                <span className="text-[16px] font-extrabold">Plan it in a minute</span>
                <span className="text-[14px] text-xt-mute">The XTSY desk plans day by day with real drive times across Meghalaya and the Northeast.</span>
                <WaAnchor href={waLink(`Hi XTSY! Please help me plan a trip: ${page.h1}`)} className="xt-btn mt-1 flex h-11 items-center justify-center rounded-full bg-xt-ink text-[14px] font-extrabold text-xt-paper hover:text-xt-paper">Plan it on WhatsApp</WaAnchor>
              </div>
            </div>
          </aside>
        </div>

        {beyond && (
          <section className={`${PAD} flex flex-col gap-5 bg-xt-cream py-12`}>
            <h2 className="xt-display m-0 text-[36px] leading-none sm:text-[48px]">Go further in Northeast India</h2>
            <p className="m-0 max-w-[760px] text-[16px] leading-relaxed text-xt-mute">Eight states, living root bridges, rhinos, Himalayan passes and some of India’s warmest hosts. Start in Shillong with XTSY, then let XTSY tours take you further — one team, one WhatsApp, the whole journey.</p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {NE_STATES.filter((s) => !(discovery && s.t === 'Sikkim')).map((s) => (
                <Link key={s.t} to={s.to} className="xt-lift flex flex-col gap-1 rounded-2xl bg-white p-5 text-xt-ink hover:text-xt-crimson">
                  <span className="font-display text-[26px] leading-none">{s.t}</span>
                  <span className="text-[14px] text-xt-mute">{s.d}</span>
                </Link>
              ))}
            </div>
          </section>
        )}

        <nav aria-label="Related guides" className={`${PAD} flex flex-col gap-8 py-12`}>
          {['destinations', 'attractions', 'itineraries', 'travel-guides'].includes(page.category) && <StayEatExplore context={page.h1} />}
          <TopicalClusterNav category={page.category} currentSlug={page.slug} />
          {[{ t: 'Explore related pages', items: wheel.map((l) => ({ to: guidePath(l.slug), label: l.label })) }, { t: `More ${label.toLowerCase()}`, items: sameCat.map((p) => ({ to: guidePath(p.slug), label: p.h1 })) }, { t: 'Related', items: related.map((p) => ({ to: guidePath(p.slug), label: p.h1 })) }]
            .filter((g) => g.items.length)
            .map((g) => (
              <div key={g.t} className="flex flex-col gap-3">
                <h2 className="m-0 text-[18px] font-extrabold">{tm(g.t)}</h2>
                <div className="flex flex-wrap gap-2">
                  {g.items.map((l) => <Link key={l.to} to={l.to} className="rounded-full border-[1.5px] border-xt-stone px-4 py-2 text-[14px] font-bold text-xt-ink hover:text-xt-crimson">{l.label}</Link>)}
                </div>
              </div>
            ))}
          {(page.category === 'group-tours' || page.category === 'corporate') && (
            <Link to="/stays/group-bookings-meghalaya" className="self-start rounded-full bg-xt-crimson px-6 py-3 text-[15px] font-extrabold text-white hover:text-white">Meghalaya group bookings →</Link>
          )}
        </nav>
      </article>
    </PageShell>
  );
}
