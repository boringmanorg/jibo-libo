/**
 * /stays/best-hostel-in-shillong and /stays/budget-hostels-shillong — the Shillong stay hubs.
 * JSON-LD is rendered by the route head (server-side); this page shows the same
 * facts, prices (static owner-approved catalogue) and FAQs.
 */
import { Link } from '@/lib/router-compat';
import { COVERS, HERO_IMAGE, IMG, first } from '@/data/v2Images';
import { cdn } from '@/data/cdnImages';
import { ROOM_IMAGES } from '@/config/roomTypes';
import { inr, lowestDormPrice } from '@/components/v2/pricing';
import { hostelFacts, rooms, stayHubCopy, stayHubFaqs, type StayHubVariant } from '@/data/stayHub';
import { GOOGLE_RATING } from '@/data/brandFacts';
import { fromXtsy } from '@/lib/travel/routing';
import { XTSY_MAPS_URL } from '@/data/siteSchemas';
import { PageShell, Breadcrumbs, PAD } from '@/components/v2/blocks';
import { Photo, PhotoCaption } from '@/components/v2/primitives';
import { Reviews } from '@/components/v2/home/HomeReviews';
import { BOOKING_URL } from '@/data/booking';
import { STAY_TIMES_TEXT, HOSTEL_POLICIES, PAY_AT_HOTEL_POINTS } from '@/data/hostelPolicies';
import { RATE_BASIS_LONG } from '@/data/publicRates';
import { BISTRO_HOURS_SENTENCE } from '@/data/tabBistroHours';
import { StaysPortfolio } from '@/components/v2/StaysPortfolio';

function Faq({ q, a }: { q: string; a: string }) {
  return (
    <details className="group rounded-[18px] bg-white">
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-left text-[16px] font-extrabold text-xt-ink">
        <span>{q}</span><span aria-hidden="true" className="text-xt-crimson group-open:hidden">+</span><span aria-hidden="true" className="hidden text-xt-crimson group-open:inline">−</span>
      </summary>
      <p className="m-0 px-6 pb-5 text-[15px] leading-relaxed text-xt-mute">{a}</p>
    </details>
  );
}

// Card photo = the first photo of each room's own set (see ROOM_IMAGES ordering).
const ROOM_IMG: Record<string, string> = {
  '8-bed-mixed-dorm': first(ROOM_IMAGES['8-bed-mixed-dorm'] ?? IMG.mixedDorm),
  '6-bed-mixed-dorm': first(IMG.mixedDorm),
  // Same bunks as the 6-bed mixed dorm; same photo until its own are uploaded (owner, 4 Dec 2026).
  '6-bed-standard-dorm': first(IMG.mixedDorm),
  '4-bed-female-only-dorm': COVERS.women,
  'king-double-room': first(IMG.king),
  // Same mountain-view room style as the King room; its cover photo (owner, 4 Dec 2026).
  'triple-room': first(IMG.king),
  'xtsy-270': first(IMG.suite),
};

/** The owner's own photos of the hostel (no stock images). */
const GALLERY: { src: string; alt: string }[] = [
  { src: cdn('xtsy/Property Images 13.jpg'), alt: 'The terrace, looking out over the pines of New Shillong' },
  { src: first(IMG.mixedDorm), alt: 'Bunks with privacy curtains in the 6-bed mixed dorm' },
  { src: COVERS.women, alt: 'The 4-bed women-only dorm' },
  { src: first(IMG.king), alt: 'King Room with Mountain View' },
  { src: first(IMG.suite), alt: 'Experience by XTSY, the glass couple suite' },
  { src: COVERS.groups, alt: 'The games room, with table tennis and foosball' },
  { src: COVERS.terrace, alt: 'The rooftop terrace' },
  { src: first(IMG.bistro), alt: 'TAB Bistro, the restaurant at the hostel' },
  { src: COVERS.commonRoom, alt: 'Table tennis in the games room' },
];

export default function StayHubV2({ variant }: { variant: StayHubVariant }) {
  const c = stayHubCopy(variant);
  const faqs = stayHubFaqs(variant);
  const list = rooms();
  const distances = [
    { t: 'Police Bazaar, central Shillong', v: '~30 min by road' },
    { t: 'IIM Shillong · NIFT Shillong · NEIGRIHMS', v: 'a few minutes away' },
    { t: 'Laitlum Canyons', v: `~${fromXtsy('laitlum').hours} h` },
    { t: 'Umiam Lake', v: `~${fromXtsy('umiam').hours} h` },
    { t: 'Cherrapunji (Nohkalikai Falls)', v: `~${fromXtsy('nohkalikai').hours} h · day trip` },
    { t: 'Dawki & Mawlynnong', v: `~${fromXtsy('dawki').hours} h · day trip` },
    { t: 'Guwahati airport / station', v: '~3–3.5 h' },
  ];

  return (
    <PageShell cta={{ title: 'Your bed in the pines is waiting.', sub: 'See live availability for dorms, private rooms and Experience by XTSY, and book direct.', bookTo: BOOKING_URL, bookLabel: 'Book now' }}>
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: c.h1 }]} />
      <section className={`${PAD} grid items-center gap-8 py-8 lg:grid-cols-12 lg:py-12`}>
        <div className="flex flex-col gap-5 lg:col-span-7">
          <div className="xt-eyebrow text-[14px]">{c.eyebrow}</div>
          <h1 className="xt-display m-0 text-[56px] leading-[0.9] sm:text-[88px]">{c.h1}</h1>
          <div data-quick-answer className="rounded-[22px] bg-xt-blush p-5">
            <h2 className="xt-eyebrow m-0 mb-2 text-[13px]">Quick answer</h2>
            <p className="m-0 text-[16px] leading-relaxed">{c.quick}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link to={BOOKING_URL} className="xt-btn flex h-12 items-center rounded-full bg-xt-crimson px-6 text-[15px] font-extrabold text-white hover:text-white">{variant === 'hostels' ? 'Check live availability' : 'Book a stay'}</Link>
            <Link to="/stays" className="xt-btn flex h-12 items-center rounded-full border-[1.5px] border-xt-ink px-6 text-[15px] font-extrabold text-xt-ink hover:text-xt-ink">All XTSY stays</Link>
          </div>
        </div>
        <figure className="m-0 flex flex-col gap-1.5 lg:col-span-5">
          <Photo src={COVERS.home} alt="XTSY Travellers Hostel entrance with its bamboo walkway and lit XTSY sign, New Shillong Township" eager tone="pine" position={HERO_IMAGE.position} sizes="(max-width: 1024px) 100vw, 40vw" className="aspect-[4/5] rounded-[28px] sm:aspect-[5/4]" />
          <PhotoCaption src={COVERS.home} />
        </figure>
      </section>

      {/* Key facts in one table, worded the same as the schema, so searches and AI answers can quote them. */}
      <section className={`${PAD} grid gap-6 pb-14 lg:grid-cols-12`} aria-labelledby="at-a-glance">
        <div className="flex flex-col gap-3 lg:col-span-4">
          <h2 id="at-a-glance" className="xt-display m-0 text-[36px] leading-none sm:text-[48px]">XTSY at a glance</h2>
          <p className="m-0 text-[15px] leading-relaxed text-xt-mute">The facts guests ask about most, in one place. Listed prices are catalogue rates; check ZimmerStack for the final total and availability for your dates.</p>
        </div>
        <dl className="m-0 overflow-hidden rounded-[22px] bg-white lg:col-span-8">
          {hostelFacts().map((f) => (
            <div key={f.k} className="grid gap-1 border-t border-xt-cream px-5 py-3 text-[15px] first:border-t-0 sm:grid-cols-[34%_66%] sm:gap-4">
              <dt className="font-extrabold">{f.k}</dt>
              <dd className="m-0 text-xt-mute">{f.href ? <a href={f.href} target={f.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="font-semibold text-xt-crimson underline underline-offset-4">{f.v}</a> : f.v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={`${PAD} flex flex-col gap-5 pb-14`} aria-labelledby="inside-xtsy">
        <h2 id="inside-xtsy" className="xt-display m-0 text-[36px] leading-none sm:text-[48px]">Inside XTSY Travellers Hostel</h2>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {GALLERY.map((g, i) => (
            <figure key={g.src} className={`m-0 ${i === 0 ? 'col-span-2 row-span-2' : ''}`}>
              <Photo src={g.src} alt={g.alt} tone="pine" sizes={i === 0 ? '(max-width: 768px) 100vw, 50vw' : '(max-width: 768px) 50vw, 25vw'} className={`${i === 0 ? 'aspect-square' : 'aspect-[4/3]'} rounded-[20px]`} />
              <figcaption className="mt-1.5 text-[13px] text-xt-mute">{g.alt}</figcaption>
            </figure>
          ))}
        </div>
        <p className="m-0 text-[13px] text-xt-mute">All photos are of XTSY Travellers Hostel, taken by the XTSY team.</p>
      </section>

      <section className={`${PAD} flex flex-col gap-5 pb-14`}>
        <h2 className="xt-display m-0 text-[36px] leading-none sm:text-[48px]">Rooms and nightly rates</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {list.map((r) => (
            <Link key={r.id} to={r.id === 'xtsy-270' ? '/stays/experience-by-xtsy' : BOOKING_URL} className="xt-lift flex flex-col overflow-hidden rounded-3xl bg-white text-xt-ink hover:text-xt-ink">
              <Photo src={ROOM_IMG[r.id]} alt={r.id === '8-bed-mixed-dorm' ? 'Bunks with curtains in an XTSY mixed dorm' : r.name} tone="sand" sizes="(max-width: 640px) 100vw, 20vw" className="aspect-[4/3]" />
              <div className="flex flex-col gap-1.5 p-5">
                <span className="text-[16px] font-extrabold">{r.name}</span>
                <span className="text-[20px] font-extrabold text-xt-crimson">{inr(r.price)}<span className="text-[12px] font-semibold text-xt-mute"> / night</span></span>
                <span className="text-[13px] leading-snug text-xt-mute">{r.note}</span>
              </div>
            </Link>
          ))}
        </div>
        <p className="m-0 text-[13px] text-xt-mute">Dorm rates are per person per night; private-room rates are per room per night. {RATE_BASIS_LONG} Check the final total and live availability on ZimmerStack; check-in {HOSTEL_POLICIES.checkIn}, check-out strictly {HOSTEL_POLICIES.checkOut}.{variant === 'hostels' && <> <Link to="/about/faq" className="inline-flex min-h-12 items-center font-bold text-xt-crimson underline underline-offset-4">Hostel FAQs: booking, facilities and arrival</Link>.</>}</p>
      </section>

      {variant === 'hostels' && <section className={`${PAD} flex flex-col gap-4 pb-14`} aria-labelledby="before-booking">
        <h2 id="before-booking" className="xt-display m-0 text-[36px] leading-none sm:text-[48px]">Before you book</h2>
        <p className="m-0 text-[16px] leading-relaxed">Open ZimmerStack to choose dates, compare available beds or rooms and review the final total. A WhatsApp conversation is not a confirmed booking; follow the booking confirmation and payment instructions there.</p>
        <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-3">{PAY_AT_HOTEL_POINTS.map((point) => <li key={point} className="rounded-2xl bg-white p-4 text-[15px] leading-relaxed">{point}</li>)}</ul>
        <p className="m-0 text-[15px] leading-relaxed text-xt-mute">Check-in is {HOSTEL_POLICIES.checkIn}; check-out is strictly {HOSTEL_POLICIES.checkOut}. {STAY_TIMES_TEXT.gate} {STAY_TIMES_TEXT.arrival} Early check-in is not guaranteed. {STAY_TIMES_TEXT.leaving} {STAY_TIMES_TEXT.extension} <Link to="/guides/shillong-dormitory" className="font-bold text-xt-crimson underline underline-offset-4">Compare all four dorm choices</Link>.</p>
      </section>}

      <section className={`${PAD} grid gap-8 pb-14 lg:grid-cols-2`}>
        <div className="flex flex-col gap-4">
          <h2 className="xt-display m-0 text-[36px] leading-none sm:text-[48px]">Why guests pick XTSY</h2>
          <ul className="m-0 grid list-none gap-2.5 p-0 sm:grid-cols-2">
            {[`${GOOGLE_RATING.value}★ on Google (${GOOGLE_RATING.count} reviews)`, 'NEITA 2025 nominee — Best Budget-Friendly Accommodation', 'Women-only dorm with female staff on call', 'Lockers in mixed and women-only dorms; the 6-bed standard dorm has no lockers', `TAB Bistro restaurant downstairs. ${BISTRO_HOURS_SENTENCE}`, 'Pet-friendly: cats & birds; dogs by breed and size', 'A bonfire every night for in-house guests', 'Groups of 20 or more: book whole dorms', 'Stable business internet and desks for remote work', 'Travel desk for Cherrapunji, Dawki and all of Northeast India'].map((x) => (
              <li key={x} className="rounded-2xl bg-white px-4 py-3 text-[15px] font-semibold">✓ {x}</li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-4">
          <h2 className="xt-display m-0 text-[36px] leading-none sm:text-[48px]">Where it is</h2>
          <p className="m-0 text-[15px] leading-relaxed text-xt-mute">Mawdiangdiang Road, New Shillong Township, Shillong, Meghalaya 793018 — in the pines near IIM and NIFT Shillong, not in Police Bazaar. Quieter nights, easy parking and faster starts for waterfall days.{variant === 'hostels' && <> Plan your arrival with our <Link to="/travel-guide/how-to-reach-meghalaya" className="inline-flex min-h-12 items-center font-bold text-xt-crimson underline underline-offset-4">Guwahati-to-Shillong transport and Meghalaya arrival guide</Link>.</>}</p>
          <dl className="m-0 overflow-hidden rounded-[22px] bg-white">
            {distances.map((d) => (
              <div key={d.t} className="grid grid-cols-[60%_40%] gap-3 border-t border-xt-cream px-5 py-3 text-[14px] first:border-t-0">
                <dt className="font-bold">{d.t}</dt><dd className="m-0 text-xt-mute">{d.v}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap gap-x-6 gap-y-1">
            <a href={XTSY_MAPS_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center text-[14px] font-bold text-xt-crimson">Open in Google Maps →</a>
            <a href="https://www.google.com/maps/dir/?api=1&destination=25.6025457,91.9448902" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center text-[14px] font-bold text-xt-crimson">Get directions →</a>
          </div>
        </div>
      </section>

      <StaysPortfolio heading="Stay with XTSY" />

      <Reviews hostel match={/./} badge="Hostel guest reviews" description="Guest experiences at XTSY Travellers Hostel, from Google, Airbnb and Agoda." />

      <section className={`${PAD} grid gap-8 pb-14 lg:grid-cols-12`}>
        <div className="flex flex-col gap-4 lg:col-span-5">
          <h2 className="xt-display m-0 text-[36px] leading-none sm:text-[48px]">How to choose a hostel in Shillong</h2>
          <ol className="m-0 flex list-decimal flex-col gap-2 pl-5 text-[15px] leading-relaxed text-xt-mute">
            <li><strong className="text-xt-ink">Location for your trip:</strong> central Shillong for nightlife on foot; New Shillong for quiet, space and quicker waterfall starts.</li>
            <li><strong className="text-xt-ink">Safety:</strong> look for a women-only dorm, lockers and a gate that is locked at night.{variant === 'hostels' && <> Read <Link to="/about/safety-house-rules" className="inline-flex min-h-12 items-center font-bold text-xt-crimson underline underline-offset-4">XTSY hostel safety and house rules</Link> before your stay.</>}</li>
            <li><strong className="text-xt-ink">Food:</strong> an on-site kitchen or restaurant saves money and late-night hunting.</li>
            <li><strong className="text-xt-ink">Groups, pets and extras:</strong> some hostels cap groups at 6, refuse pets or charge extra for the bonfire; check before you book.{variant === 'hostels' && <> See <Link to="/guides/hostels-in-shillong-compared" className="inline-flex min-h-12 items-center font-bold text-xt-crimson underline underline-offset-4">Shillong hostels compared side by side</Link>.</>}</li>
            <li><strong className="text-xt-ink">Price you actually pay:</strong> compare the direct rate — OTAs add their commission.</li>
            <li><strong className="text-xt-ink">Trip help:</strong> a travel desk that knows real drive times saves whole days.</li>
          </ol>
        </div>
        <div className="flex flex-col gap-3 lg:col-span-7">
          <h2 className="xt-display m-0 text-[36px] leading-none sm:text-[48px]">Questions travellers ask</h2>
          {faqs.map((f) => <Faq key={f.q} q={f.q} a={f.a} />)}
        </div>
      </section>

      <section className={`${PAD} flex flex-col items-start gap-4 bg-xt-ink py-12 text-xt-paper`}>
        <h2 className="xt-display m-0 text-[36px] leading-none sm:text-[48px]">Shillong first. Then all of Northeast India.</h2>
        <p className="m-0 max-w-[760px] text-[16px] leading-relaxed text-xt-fog">Use XTSY as your base for Cherrapunji, Dawki and the root bridges — then go further to Kaziranga, Tawang, Kohima or Sikkim on an XTSY tour with hotels and transport included.</p>
        <div className="flex flex-wrap gap-2">
          <Link to="/tours/plan-trip-with-ai" className="xt-btn flex h-12 items-center rounded-full bg-xt-crimson px-6 text-[15px] font-extrabold text-white hover:text-white">Plan a trip</Link>
          <Link to="/tours" className="xt-btn flex h-12 items-center rounded-full border-[1.5px] border-xt-paper px-6 text-[15px] font-extrabold text-xt-paper hover:text-xt-paper">Tour packages</Link>
          <Link to={variant === 'budget' ? '/stays/best-hostel-in-shillong' : '/stays/budget-hostels-shillong'} className="xt-btn flex h-12 items-center rounded-full border-[1.5px] border-xt-paper/50 px-6 text-[15px] font-extrabold text-xt-paper hover:text-xt-paper">{variant === 'budget' ? 'Hostels in Shillong guide' : `Dorm beds from ${inr(lowestDormPrice())}`}</Link>
          <Link to="/stays/female-travellers" className="xt-btn flex h-12 items-center rounded-full border-[1.5px] border-xt-paper/50 px-6 text-[15px] font-extrabold text-xt-paper hover:text-xt-paper">Women-safe stays</Link>
        </div>
      </section>
    </PageShell>
  );
}
