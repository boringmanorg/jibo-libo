/**
 * Homepage sections below the hero (v2). All prices come from the booking
 * engine / package catalogue. Stays, rooms and TAB Bistro show original photos;
 * places and tours show real photos too, in their own part of the page (owner, 1 Jan 2027).
 */
import { tm } from '@/lib/tm';
import { ShnonpedengStayCard } from '../ShnonpedengStayCard';
import { CherrapunjiStayCard } from '../CherrapunjiStayCard';
import { Btn } from '../blocks';
import { useState } from 'react';
import { Link } from '@/lib/router-compat';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SIGNATURE_PACKAGES, formatPackagePrice } from '@/data/signaturePackages';
import { COVERS, IMG, first } from '@/data/v2Images';
import { LiveDot, Marquee, Photo, SectionHead } from '../primitives';
import { inr, lowestDormPrice, roomPrice } from '../pricing';
import { isSoldOut } from '@/data/publicRates';
import { SoldOutTag } from '../SoldOutTag';
import { TOUR_CATALOGUE_TOTAL } from '@/data/tourCatalogueCount';
import { BOOKING_URL } from '@/data/booking';
import { BISTRO_BREAKFAST, BISTRO_EVENING, BISTRO_HOURS_SHORT } from '@/data/tabBistroHours';
import { PhotoRow } from '../PhotoRow';
import { Spot, type SpotName } from '../Spot';

const PAD = 'px-4 sm:px-8 lg:px-14';

export function LastMinuteBar() {
  return (
    <Link to={BOOKING_URL} className="flex h-[60px] items-center justify-center gap-3 overflow-hidden bg-xt-blush px-4 text-center text-[13px] font-bold leading-snug text-xt-crimson-dark hover:text-xt-crimson sm:h-12 sm:text-[15px]">
      <LiveDot />
      Last-minute stay tonight? Check availability for dorms, private rooms and Experience by XTSY™ →
    </Link>
  );
}

export function StatsStrip() {
  const stats = [
    { value: '4.7', label: 'Google rating' },
    { value: String(TOUR_CATALOGUE_TOTAL), label: 'Tour packages' },
    { value: '24/7', label: 'Travel support' },
  ];
  return (
    <section aria-label="XTSY in numbers" className="xt-reveal mx-4 mt-10 grid grid-cols-3 divide-x divide-xt-line rounded-[20px] bg-white py-6 text-center sm:mx-8 sm:py-8 lg:mx-14">
      {stats.map((s) => (
        <div key={s.label} className="flex flex-col items-center gap-1.5 px-2">
          <span className="font-display text-[40px] leading-none text-xt-crimson sm:text-[60px]">{s.value}</span>
          <span className="text-[13px] font-bold leading-tight text-xt-mute sm:text-[15px]">{s.label}</span>
        </div>
      ))}
    </section>
  );
}

/** Opens each half of the homepage: where to stay and eat, then places and trips. */
export function PartHeading({ kind }: { kind: 'stay' | 'explore' }) {
  const stay = kind === 'stay';
  const spots: SpotName[] = stay ? ['bed', 'bonfire', 'dish'] : ['hills', 'map', 'backpack'];
  return (
    <section aria-labelledby={`part-${kind}`} className={`${PAD} flex flex-col gap-6 pb-10 pt-16 lg:flex-row lg:items-end lg:justify-between lg:pt-20`}>
      <div className="flex flex-col gap-3">
        <h2 id={`part-${kind}`} className="xt-display m-0 text-[52px] leading-[0.92] sm:text-[84px]">{stay ? 'Stay and eat with us' : 'Explore the Northeast'}</h2>
        <p className="m-0 max-w-[640px] text-[16px] leading-relaxed text-xt-mute sm:text-[18px]">
          {stay
            ? <>Real photos of our rooms, stays and restaurant. <Link to="/gallery" className="font-extrabold text-xt-crimson underline underline-offset-4">Open the photo gallery</Link></>
            : 'Real photos of the places on our trips. Tap one to see more of it.'}
        </p>
      </div>
      <div className="flex gap-3 sm:gap-5">{spots.map((n) => <Spot key={n} name={n} size={104} className="h-[72px] w-[72px] sm:h-[104px] sm:w-[104px]" />)}</div>
    </section>
  );
}

export function PromiseMarquee() {
  return (
    <Marquee
      className="mt-10 bg-xt-slate text-xt-paper"
      words={[`Dorms from ${inr(lowestDormPrice())}`, 'Experience by XTSY', 'TAB Bistro', 'Tours across the Northeast', 'Workation', 'Pet-friendly', 'Women safe stays', '30+ tours']}
    />
  );
}

const TRENDING = [
  { n: 'Nohkalikai Falls', r: 'Cherrapunji', img: '/img/pl/vx-nohkalikai-1280.webp', alt: 'Nohkalikai Falls, Cherrapunji', to: '/destinations/meghalaya/cherrapunji/nohkalikai-falls' },
  { n: 'Dawki, Umngot River', r: 'East Khasi Hills', img: '/img/pl/vx-dawki-1280.webp', alt: 'Umngot River at Dawki', to: '/destinations/meghalaya/dawki/dawki-umngot-river' },
  { n: 'Double Decker Root Bridge', r: 'Nongriat', img: '/img/pl/vx-root-bridge-1280.webp', alt: 'Double-decker root bridge, Nongriat', to: '/destinations/meghalaya/cherrapunji/double-decker-living-root-bridge' },
  { n: 'Laitlum Canyons', r: 'Near Shillong', img: '/img/pl/vx-laitlum-1280.webp', alt: 'Laitlum Canyons', to: '/destinations/meghalaya/shillong/laitlum-canyons' },
  { n: 'Umiam Lake', r: 'Near Shillong', img: '/img/pl/vx-umiam-1280.webp', alt: 'Umiam Lake', to: '/destinations/meghalaya/shillong/umiam-lake' },
  { n: 'Krang Suri Falls', r: 'Jaintia Hills', img: '/img/pl/vx-krang-suri-1280.webp', alt: 'Krang Suri Falls', to: '/destinations/meghalaya/jowai/krang-suri-falls' },
];

export function Trending() {
  return (
    <section className={`${PAD} mt-12 flex flex-col gap-9 bg-xt-pine py-16 text-xt-paper lg:mt-16 lg:py-[88px]`}>
      <SectionHead title="Where travellers are heading" aside={<Link to="/destinations" className="text-[16px] font-extrabold text-xt-paper underline underline-offset-4 hover:text-white">All destinations</Link>} />
      <div className="-mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 lg:grid-cols-3">
        {TRENDING.map((t) => (
          <Link key={t.n} to={t.to} className="xt-reveal xt-lift flex w-[76vw] shrink-0 snap-start flex-col gap-1 rounded-[20px] text-xt-paper hover:text-xt-paper sm:w-auto">
            <Photo afterLoad peek={t.to} src={t.img} alt={t.alt} tone="pine" className="aspect-[4/3] rounded-[20px]" sizes="(max-width: 639px) 76vw, (max-width: 1023px) 46vw, 31vw" />
            <PhotoRow peek={t.to} light className="mb-1" />
            <span className="px-1 text-[19px] font-extrabold">{t.n}</span>
            <span className="px-1 text-[15px] text-xt-fog">{t.r}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function Stays() {
  const suite = roomPrice('xtsy-270');
  const stays = [
    { title: 'Dorm beds', price: `from ${inr(lowestDormPrice())}`, text: '6 and 8-bed mixed dorms and a 6-bed standard dorm, with curtains and charging points.', img: first(IMG.mixedDorm), peek: 'album:mixed-dorm', to: BOOKING_URL, tone: 'sand' as const, soldOut: false },
    { title: 'Mountain View rooms', price: `from ${inr(roomPrice('king-double-room').now)}`, text: `King Room for two, or Triple Room for three at ${inr(roomPrice('triple-room').now)}, with a view of the pines.`, img: first(IMG.king), peek: 'album:king-room', to: BOOKING_URL, tone: 'pine' as const, soldOut: false },
    { title: 'Experience by XTSY', price: `from ${inr(suite.now)}`, text: '₹5,400 a night (stay only). Decoration +₹2,500 per stay.', img: first(IMG.suite), peek: 'album:experience', to: '/stays/experience-by-xtsy', tone: 'night' as const, soldOut: false },
    { title: 'Female Dorm', price: inr(roomPrice('4-bed-female-only-dorm').now), text: '4-bed women-only dorm with female staff on call. All beds are taken at the moment.', img: first(IMG.femaleDorm), peek: 'album:female-dorm', to: '/stays/female-travellers', tone: 'crimson' as const, soldOut: isSoldOut('4-bed-female-only-dorm') },
  ];
  return (
    <section className={`${PAD} flex flex-col gap-8 pb-14 pt-16`}>
      <SectionHead
        title="Rooms in the pines"
        aside={<Link to={BOOKING_URL} className="text-[16px] font-extrabold underline underline-offset-4 hover:text-xt-crimson">Check live availability</Link>}
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stays.map((s) => (
          <Link key={s.title} to={s.to} className="xt-reveal xt-lift flex flex-col gap-3 rounded-[20px] pb-2 text-xt-ink hover:text-xt-ink">
            <Photo afterLoad peek={s.peek} src={s.img} alt={s.title} tone={s.tone} className="aspect-[314/236] rounded-[20px]" sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 23vw" />
            <PhotoRow peek={s.peek} className="-mt-3" />
            <div className="flex items-baseline justify-between gap-2 px-1">
              <h3 className="m-0 text-[19px] font-extrabold">{tm(s.title)}</h3>
              {s.soldOut ? <SoldOutTag /> : <span className="whitespace-nowrap text-[15px] font-extrabold text-xt-crimson">{s.price}</span>}
            </div>
            <p className="m-0 px-1 text-[15px] leading-normal text-xt-mute">{s.text}</p>
          </Link>
        ))}
      </div>
      <div className="mt-2 flex flex-col items-start gap-4 border-t border-xt-line pt-6 sm:gap-5 sm:pt-8">
        <p className="m-0 text-[15px] text-xt-mute">Not sure where to base yourself?</p>
        <Button asChild size="lg" className="h-auto min-h-[56px] w-full justify-between gap-4 whitespace-normal bg-xt-crimson px-5 py-4 text-left text-[16px] font-extrabold leading-snug text-primary-foreground hover:bg-xt-crimson-dark hover:text-primary-foreground sm:w-auto sm:px-6">
          <Link to="/stays/best-hostel-in-shillong">
            <span>Compare New Shillong vs central Shillong stays</span>
            <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </section>
  );
}

export function CampsiteBanner() {
  return (
    <section className={`${PAD} pb-20 pt-10`} aria-label="Stays beyond Shillong">
      <div className="mb-8"><SectionHead title="By the river. In Sohra." /></div>
      <div className="grid auto-rows-fr items-stretch gap-6 md:grid-cols-2">
      <ShnonpedengStayCard dark />
      <CherrapunjiStayCard />
      </div>
    </section>
  );
}

const STATES: { n: string; blurb: string; to: string; img: string; alt: string }[] = [
  { n: 'Meghalaya', blurb: 'XTSY’s home state', to: '/destinations/meghalaya', img: '/img/pl/vx-seven-sisters-1280.webp', alt: 'Seven Sisters Falls, Meghalaya' },
  { n: 'Assam', blurb: 'Tours & road trips', to: '/destinations/assam', img: '/img/px/sig-7n-guwahati-shillong-kaziranga-tour-1280.webp', alt: 'One-horned rhino in Kaziranga, Assam' },
  { n: 'Arunachal', blurb: 'Tours & road trips', to: '/destinations/arunachal-pradesh', img: '/img/pl/vx-tawang-monastery-1280.webp', alt: 'Tawang Monastery, Arunachal Pradesh' },
  { n: 'Nagaland', blurb: 'Tours & road trips', to: '/destinations/nagaland', img: '/img/px/exp-guwahati-to-kohima-1280.webp', alt: 'Dzukou valley, Nagaland' },
  { n: 'Manipur', blurb: 'Tours & road trips', to: '/destinations/manipur', img: '/img/pl/town-loktak-1280.webp', alt: 'Loktak Lake, Manipur' },
];

export function StateExplorer() {
  return (
    <section className={`${PAD} flex flex-col gap-8 pb-4 pt-16`}>
      <SectionHead title="Explore the Northeast by state" />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-6 lg:gap-6">
        {STATES.map((s, i) => (
          <Link key={s.n} to={s.to} className={`xt-reveal xt-lift flex min-w-0 flex-col overflow-hidden rounded-[20px] bg-white text-xt-ink hover:text-xt-ink ${i === 0 ? 'col-span-2 lg:col-span-3' : i === 1 ? 'lg:col-span-3' : 'lg:col-span-2'}`}>
            <Photo afterLoad peek={s.to} src={s.img} alt={s.alt} tone="pine" className={i === 0 ? 'aspect-[16/9]' : i === 1 ? 'aspect-[4/3] lg:aspect-[16/9]' : 'aspect-[4/3]'} position="50% 62%" sizes={i < 2 ? '(max-width: 1023px) 92vw, 46vw' : '(max-width: 1023px) 46vw, 31vw'} />
            <PhotoRow peek={s.to} className="px-4 sm:px-6" />
            <span className="flex flex-col gap-0.5 p-4 sm:p-6">
              <span className="text-[19px] font-extrabold leading-tight sm:text-[22px]">{s.n}</span>
              <span className="text-[14px] text-xt-mute sm:text-[15px]">{s.blurb}</span>
            </span>
          </Link>
        ))}
      </div>
      <p className="m-0 text-[14px] text-xt-mute">Stay at XTSY Travellers Hostel in New Shillong Township, Shnonpedeng Riverside Camping by XTSY, or House of XTSY, Sohra. Across the rest of Northeast India, XTSY plans tours, transport and rentals.</p>
    </section>
  );
}

/** Ways to travel with XTSY, workation first, pets last (owner, 1 Jan 2027). Rooms are in <Stays>. */
export function PrimeRail() {
  const prime = [
    { t: 'Workation', d: 'Stable business internet, a desk with a view and TAB Bistro downstairs.', price: 'Weekly plans', note: 'ask the desk', img: COVERS.workation, alt: 'XTSY Travellers Hostel, the base for a workation', to: '/stays/workation' },
    { t: 'Group Trips', d: 'Whole-dorm stays, colleges, families and company offsites, with transport and TAB Bistro meals.', price: 'Per-person rates', note: 'quote in ~1 hour', img: COVERS.groups, alt: 'The games room at XTSY Travellers Hostel', to: '/stays/group-bookings-meghalaya' },
    { t: 'XTSY Rentals', d: 'Cars and Royal Enfields, booked through trusted rental partners.', price: '₹1,300', note: 'per day onwards', img: IMG.royalEnfield, alt: 'A Royal Enfield Himalayan', to: '/tours/xtsy-rentals' },
    { t: 'Pet Friendly Stays', d: 'Cats and birds most welcome; dogs depending on breed and size.', price: 'Ask the desk', note: 'about any extra charges', img: COVERS.pet, alt: 'The terrace at XTSY Travellers Hostel', to: '/stays/pet-friendly' },
  ];
  return (
    <section className="flex flex-col gap-9 overflow-hidden bg-xt-ink py-20 text-xt-paper lg:py-[88px]">
      <div className={`${PAD} xt-reveal flex flex-col gap-4 md:flex-row md:items-end md:justify-between`}>
        <div className="flex flex-col gap-2.5">
          <h2 className="xt-display m-0 text-[56px] leading-[0.95] sm:text-[76px]">XTSY™ Prime</h2>
        </div>
        <p className="m-0 max-w-[460px] text-[16px] leading-relaxed text-xt-fog">More ways to travel with us: work from the pines, bring the group, rent a ride or bring your pet.</p>
      </div>
      <div className={`${PAD} grid gap-5 sm:grid-cols-2 lg:grid-cols-4`}>
        {prime.map((p) => (
          <Link key={p.t} to={p.to} className="xt-lift xt-reveal flex flex-col overflow-hidden rounded-3xl bg-[#2B3250] text-xt-paper hover:text-xt-paper">
            <Photo afterLoad peek={p.to} src={p.img} alt={p.alt} tone="slate" className="aspect-[16/10] sm:aspect-[4/3]" sizes="(min-width: 1024px) 23vw, (min-width: 640px) 46vw, 92vw" />
            <PhotoRow peek={p.to} light className="px-[22px]" />
            <div className="flex flex-col gap-2 p-[22px]">
              <span className="text-[21px] font-extrabold">{tm(p.t)}</span>
              <span className="text-[14px] leading-normal text-xt-fog">{p.d}</span>
              <span className="mt-1.5 text-[18px] font-extrabold">{p.price} <span className="text-[13px] font-semibold text-[#A3ABC2]">{p.note}</span></span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function GlampFeature() {
  const suite = roomPrice('xtsy-270');
  return (
    <section className={`relative grid items-center gap-12 overflow-hidden bg-xt-night py-16 text-xt-paper lg:py-20 lg:grid-cols-2 lg:gap-16 ${PAD}`}>
      <div className="xt-reveal">
        <Photo afterLoad peek="album:experience" peekTo="/stays/experience-by-xtsy" src={IMG.suite[4] ?? first(IMG.suite)} alt="Experience by XTSY from the terrace, lit in the evening" tone="slate" className="aspect-[632/520] rounded-[28px]" />
        <PhotoRow peek="album:experience" to="/stays/experience-by-xtsy" light />
      </div>
      <div className="xt-reveal flex flex-col gap-5">
        <h2 className="xt-display m-0 text-[60px] leading-[0.92] sm:text-[84px]">Experience by XTSY™</h2>
        <p className="m-0 text-[17px] leading-relaxed text-xt-fog sm:text-[18px]">India’s most romantic couple en-suite: a 270° panoramic glass suite in the pines of New Shillong. One suite, one couple a night.</p>
        <ul className="m-0 grid list-none grid-cols-1 gap-x-6 gap-y-3 p-0 text-[16px] font-semibold sm:grid-cols-2">
          <li>270° glass walls</li><li>Queen bed, hotel-grade linen</li><li>Private en-suite</li><li>4K QLED TV with Netflix</li>
        </ul>
        <div className="mt-2 flex flex-wrap items-center gap-6">
          <div className="flex flex-col">
            <span className="font-display text-[52px] leading-none">{inr(suite.now)}<span className="text-[20px] text-xt-fog">/night</span></span>
            {suite.was > suite.now && <span className="text-[14px] text-[#A3ABC2]"><s>{inr(suite.was)}</s> regular rate</span>}
          </div>
          <Link to="/stays/experience-by-xtsy" className="xt-btn flex h-14 items-center rounded-full bg-xt-crimson px-7 text-[16px] font-extrabold text-white hover:text-white">Explore the glamp</Link>
        </div>
      </div>
    </section>
  );
}

export function BistroFeature() {
  return (
    <section className={`${PAD} grid items-center gap-12 py-20 lg:grid-cols-2 lg:gap-16 lg:py-24`}>
      <div className="xt-reveal flex flex-col gap-5">
        <h2 className="xt-display m-0 text-[56px] leading-[0.92] sm:text-[84px]">TAB Bistro, under the pines</h2>
        <p className="m-0 text-[17px] leading-relaxed text-xt-mute sm:text-[18px]">Dosa, sandwiches and Maggi in the morning; biryani, curries, Chinese, tandoori and pasta in the evening, next door to your bed. Breakfast {BISTRO_BREAKFAST.label}, dinner {BISTRO_EVENING.label} daily; lunch by preorder.</p>
        <div className="flex flex-wrap gap-2">
          {['Breakfast', 'Sandwiches', 'South Indian', 'Indian', 'Biryani', 'Chinese', 'Tandoori', 'Pasta'].map((c) => (
            <span key={c} className="rounded-full border-[1.5px] border-xt-stone px-3.5 py-2 text-[14px] font-bold">{c}</span>
          ))}
        </div>
        <div className="flex flex-wrap gap-3">
          <Link to="/tab-bistro" className="xt-btn flex h-[52px] items-center rounded-full bg-xt-ink px-6 text-[15px] font-extrabold text-xt-paper hover:text-xt-paper">View the menu</Link>
          <Link to="/tab-bistro/catering" className="xt-btn flex h-[52px] items-center rounded-full border-[1.5px] border-xt-ink px-6 text-[15px] font-extrabold text-xt-ink hover:text-xt-ink">Catering &amp; events</Link>
        </div>
      </div>
      <div className="xt-reveal">
        <Photo afterLoad peek="album:tab-bistro" peekTo="/tab-bistro" src={first(IMG.bistro)} alt="A table under the lit TAB Bistro sign" sizes="(min-width: 1024px) 45vw, 95vw" className="aspect-[4/3] rounded-[28px]" />
        <PhotoRow peek="album:tab-bistro" to="/tab-bistro" />
        <p className="m-0 mt-4 rounded-2xl bg-[#B3262E] px-5 py-3 text-center text-[15px] font-extrabold text-white">{BISTRO_HOURS_SHORT}</p>
      </div>
    </section>
  );
}

export function ToursRow() {
  const picks = ['6n-7d-meghalaya-tour', '4n-5d-shillong-meghalaya-tour', '5n-6d-tawang-tour']
    .map((s) => SIGNATURE_PACKAGES.find((p) => p.slug === s))
    .filter((p): p is (typeof SIGNATURE_PACKAGES)[number] => Boolean(p));
  const photos: Record<string, { src: string; alt: string }> = {
    '6n-7d-meghalaya-tour': { src: '/img/px/sig-6n-7d-meghalaya-tour-1280.webp', alt: 'The hills of Mawphanlur, Meghalaya' },
    '4n-5d-shillong-meghalaya-tour': { src: '/img/px/sig-4n-5d-shillong-meghalaya-tour-1280.webp', alt: 'Boats on a lake in Meghalaya' },
    '5n-6d-tawang-tour': { src: '/img/px/sig-5n-6d-tawang-tour-1280.webp', alt: 'Snowy mountains in Tawang' },
  };
  return (
    <section className={`${PAD} flex flex-col gap-10 bg-xt-cream py-20 lg:py-24`}>
      <SectionHead title="Tours by Voyage by XTSY" aside={<Link to="/tours" className="text-[16px] font-extrabold underline underline-offset-4 hover:text-xt-crimson">All tour packages</Link>} />
      <div className="grid gap-6 md:grid-cols-3">
        {picks.map((p) => (
          <Link key={p.slug} to={`/tours/${p.slug}`} className="xt-reveal xt-lift flex flex-col overflow-hidden rounded-3xl bg-white text-xt-ink hover:text-xt-ink">
            <Photo afterLoad peek={`/tours/${p.slug}`} src={photos[p.slug]?.src} alt={photos[p.slug]?.alt ?? p.title} tone="pine" className="aspect-[4/3]" sizes="(max-width: 767px) 92vw, 31vw" />
            <PhotoRow peek={`/tours/${p.slug}`} className="px-6" />
            <div className="flex flex-col gap-2.5 p-6">
              <span className="self-start rounded-full bg-xt-sand px-3 py-1.5 text-[13px] font-extrabold">{p.duration}</span>
              <h3 className="m-0 text-[21px] font-extrabold leading-tight">{tm(p.title)}</h3>
              <p className="m-0 text-[15px] text-xt-mute">{p.shortDescription}</p>
              <div className="mt-1.5 flex items-center justify-between">
                <span className="text-[18px] font-extrabold">{formatPackagePrice(p.pricePerPerson)} <span className="text-[13px] font-semibold text-xt-mute">/person{p.minGroup ? ` · min ${p.minGroup}` : ''}</span></span>
                <span className="text-[15px] font-extrabold text-xt-crimson">Itinerary →</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function TonightDeals() {
  const suite = roomPrice('xtsy-270');
  const deals = [
    { n: 'Dorm bed tonight', price: `from ${inr(lowestDormPrice())}`, was: '', peek: 'album:mixed-dorm', img: first(IMG.mixedDorm), tone: 'sand' as const },
    { n: 'King Room tonight', price: inr(roomPrice('king-double-room').now), was: '', peek: 'album:king-room', img: first(IMG.king), tone: 'pine' as const },
    { n: 'Experience by XTSY', price: inr(suite.now), was: suite.was > suite.now ? `was ${inr(suite.was)}` : '', peek: 'album:experience', img: first(IMG.suite), tone: 'night' as const },
  ];
  return (
    <section className={`${PAD} flex flex-col gap-7 pb-14 pt-4`}>
      <SectionHead
        title="Booking for tonight?"
        aside={<span className="max-w-[420px] text-[14px] leading-normal text-xt-mute">Tap Book to see what’s actually free tonight in our booking engine.</span>}
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {deals.map((d) => (
          <div key={d.n} className="xt-reveal xt-lift flex items-center gap-4 rounded-[22px] bg-white p-5">
            <Photo afterLoad peek={d.peek} peekTo={BOOKING_URL} src={d.img} alt={d.n} tone={d.tone} className="h-24 w-24 shrink-0 rounded-2xl" sizes="96px" />
            <div className="flex min-w-0 flex-grow flex-col gap-1">
              <span className="text-[17px] font-extrabold">{tm(d.n)}</span>
              <span className="text-[20px] font-extrabold text-xt-crimson">{d.price} <span className="text-[13px] font-semibold text-xt-mute">{d.was}</span></span>
              <PhotoRow peek={d.peek} to={BOOKING_URL} className="justify-start p-0" />
            </div>
            <Link to={BOOKING_URL} className="xt-btn flex h-[44px] shrink-0 items-center rounded-full bg-xt-crimson px-4 text-[14px] font-extrabold text-white hover:text-white">Book</Link>
          </div>
        ))}
      </div>
    </section>
  );
}

export function ExpeditionsBanner() {
  return (
    <section className={`${PAD} pb-20 pt-12`}>
      <Link to="/expeditions" className="xt-reveal xt-lift grid overflow-hidden rounded-[28px] bg-[#F0CA9D] text-xt-ink hover:text-xt-ink lg:grid-cols-[1fr_1.3fr]">
        <div className="order-2 flex flex-col items-start justify-center gap-4 p-7 sm:p-12 lg:order-1">
          <h2 className="xt-display m-0 text-[48px] leading-[0.95] sm:text-[64px]">Ride the Northeast.</h2>
          <span className="text-[16px] leading-relaxed sm:text-[17px]">Motorbike and 4x4 expeditions: Guwahati to Shillong, Tawang via Assam, Kohima via Assam, and the Meghalaya loop through Dawki, Mawlynnong and Cherrapunji. Hotels on the road are included in the tour.</span>
          <PhotoRow peek="/expeditions/motorbike/guwahati-to-tawang" className="gap-x-4 p-0" />
          <span className="xt-btn mt-1 inline-flex h-14 items-center rounded-full bg-xt-crimson px-7 text-[16px] font-extrabold text-white">See the routes</span>
        </div>
        <Photo afterLoad peek="/expeditions/motorbike/guwahati-to-tawang" src="/img/px/exp-guwahati-to-tawang-1280.webp" alt="A snowy mountain road in Tawang, Arunachal Pradesh" tone="night" className="order-1 aspect-[4/3] lg:order-2 lg:aspect-auto lg:min-h-[460px]" position="50% 90%" sizes="(max-width: 1023px) 92vw, 52vw" />
      </Link>
    </section>
  );
}

export { HomeReviewsLite as Reviews } from './HomeReviewsLite';

export const HOME_FAQS: [string, string][] = [
  ['What is the best time to visit Shillong, Meghalaya?', 'October to May brings clear skies and pleasant weather. June to September is monsoon, when Cherrapunji’s waterfalls are at full force. XTSY is open all year.'],
  ['How do I reach Shillong from Guwahati?', 'Shillong is about 128 km from Guwahati Airport (GAU), roughly 3 hours by road via NH6. Shared taxis leave ISBT Guwahati regularly, and XTSY can arrange airport transfers.'],
  ['Where exactly is XTSY?', 'Mawdiangdiang Road, New Shillong Township, Shillong, Meghalaya – 793018, near NIFT Shillong, IIM Shillong, NEIGRIHMS, NEIAH and Martin Luther Christian University. It’s a calm, green part of Shillong, away from the city centre.'],
  ['Can I bring my pet?', 'Yes. Cats and birds are most welcome; dogs depending on breed and size. Please contact the XTSY desk about any additional charges.'],
  ['Does XTSY have stays in other towns?', 'Alongside XTSY Travellers Hostel in New Shillong Township, you can check Shnonpedeng riverside camping and House of XTSY, Sohra through the XTSY desk on WhatsApp. Only the hostel has an online booking engine with live availability.'],
  ['Does XTSY offer Meghalaya tour packages?', 'Yes. 30+ curated packages including living root bridge treks, Dawki river trips, caving and multi-day Meghalaya and Northeast itineraries.'],
];

export function HomeFaq() {
  const [open, setOpen] = useState(0);
  return (
    <section className={`${PAD} grid gap-8 pb-20 lg:grid-cols-12 lg:gap-10`}>
      <h2 className="xt-reveal xt-display m-0 text-[48px] leading-[0.95] sm:text-[64px] lg:col-span-4">Good to know</h2>
      <div className="flex flex-col gap-2.5 lg:col-span-8">
        {HOME_FAQS.map(([q, a], i) => (
          <div key={q} className="xt-reveal overflow-hidden rounded-[18px] bg-white">
            <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-4 bg-transparent px-6 py-5 text-left text-[17px] font-extrabold text-xt-ink">
              <span>{q}</span><span aria-hidden="true" className="text-[26px] font-normal text-xt-crimson">{open === i ? '−' : '+'}</span>
            </button>
            {open === i && <p className="m-0 px-6 pb-5 text-[16px] leading-relaxed text-xt-mute">{a}</p>}
          </div>
        ))}
        <Link to="/about/faq" className="mt-2 text-[15px] font-extrabold text-xt-crimson">All FAQs →</Link>
      </div>
    </section>
  );
}

const SEO_COLS = [
  { t: 'Stays in Shillong', links: [['Best hostel in Shillong', '/stays/best-hostel-in-shillong'], ['Budget-friendly hostels in Shillong', '/stays/budget-hostels-shillong'], ['Hotels in Shillong', '/stays/hotels-in-shillong'], ['Hostel near me', '/stays/hostel-near-me'], ['Luxury glamping in Shillong', '/stays/luxury-glamping-shillong']] },
  { t: 'Top guides', links: [['Best time to visit Meghalaya', '/guides/best-time-to-visit-meghalaya'], ['Meghalaya waterfalls', '/guides/meghalaya-waterfalls'], ['Meghalaya caves', '/guides/meghalaya-caves'], ['Meghalaya viewpoints', '/guides/meghalaya-viewpoints'], ['Things to do in Meghalaya', '/guides/things-to-do-in-meghalaya'], ['Hidden places in Meghalaya', '/guides/hidden-places-in-meghalaya']] },
  { t: 'Plan the trip', links: [['How to reach Meghalaya', '/travel-guide/how-to-reach-meghalaya'], ['Guwahati to Shillong transport', '/travel-guide/guwahati-to-shillong-transport'], ['Meghalaya for international tourists', '/travel-guide/meghalaya-for-international-tourists'], ['3-day Meghalaya itinerary', '/tours/3-day-meghalaya-itinerary'], ['5-day Meghalaya itinerary', '/tours/5-day-meghalaya-itinerary'], ['Budget trip to Meghalaya', '/tours/budget-trip-to-meghalaya']] },
  { t: 'Eat & more', links: [['Restaurant in Shillong', '/tab-bistro'], ['TAB Bistro menu', '/tab-bistro'], ['Catering in Shillong', '/tab-bistro/catering'], ['Destination wedding in Meghalaya', '/tours/destination-wedding-meghalaya'], ['Destination wedding in Shillong', '/tours/destination-wedding-shillong'], ['Group bookings', '/stays/group-bookings-meghalaya'], ['Backpacking India', '/tours/backpacking-india']] },
] as const;

export function SeoLinks() {
  return (
    <section className="xt-reveal mx-4 mb-16 grid gap-7 rounded-[28px] border-[1.5px] border-xt-line p-7 sm:mx-8 sm:grid-cols-2 sm:p-10 lg:mx-14 lg:grid-cols-4">
      {SEO_COLS.map((col) => (
        <nav key={col.t} aria-label={col.t} className="flex flex-col gap-2.5">
          <span className="text-[16px] font-extrabold text-xt-ink">{col.t}</span>
          {col.links.map(([label, to]) => (
            <Link key={`${col.t}-${label}-${to}`} to={to} className="text-[14px] font-semibold text-xt-ink hover:text-xt-crimson">{label}</Link>
          ))}
        </nav>
      ))}
    </section>
  );
}
