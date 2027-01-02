/** Shared sections for the destination wedding pages. */
import { PhotoRow } from '@/components/v2/PhotoRow';
import { tm } from '@/lib/tm';
import { RealPhotosButton } from './RealPhotosButton';
import { LIBRARY, photoFile } from '@/data/photoLibrary';
import type { ReactNode } from 'react';
import { Link } from '@/lib/router-compat';
import { cn } from '@/lib/utils';
import { COVERS } from '@/data/v2Images';
import { RATES, rupees } from '@/data/meghalayaRates';
import { WEDDING_HUB, WEDDING_INCLUDED, WEDDING_PLACES, WEDDING_PRICES, type WeddingPlace } from '@/data/weddings';
import { Btn, H2, PAD, PriceCards, Section } from './blocks';
import { Photo, PhotoCaption, waLink } from './primitives';

export const weddingWa = (place = 'Meghalaya') => waLink(`Hi XTSY! We are planning a wedding in ${place}. Dates: … Guests: …`, 'weddings');

/** Full-width photo with the page's promise on it. */
export function WeddingHero({ photo, place, position = '50% 60%', concept, title, text, children }: { photo: string; /** Named before the credit when the photo shows another place than the text. */ place?: string; position?: string; concept: string; title: string; text: string; children: ReactNode }) {
  return (
    <section className="bg-xt-ink text-xt-paper">
      <div className="relative"><Photo src={photoFile(photo)} alt={LIBRARY[photo][1]} eager tone="night" sizes="100vw" position={position} className="h-[300px] sm:h-[420px] lg:h-[560px]" /><div className="flex items-center justify-between gap-3 px-4 pt-3 sm:px-8 lg:px-14"><PhotoRow className="p-0" /><RealPhotosButton /></div></div>
      <div className={cn(PAD, 'flex flex-col gap-5 py-10 sm:py-14')}>
        <p className="xt-in m-0 text-[18px] font-bold sm:text-[22px]">{concept}</p>
        <h1 className="xt-in xt-d1 xt-display m-0 max-w-[1100px] text-[56px] leading-[0.9] sm:text-[96px] lg:text-[120px]">{tm(title)}</h1>
        <p data-quick-answer className="xt-in xt-d2 m-0 max-w-[640px] text-[17px] leading-relaxed sm:text-[20px]">{text}</p>
        <div className="xt-in xt-d3 flex flex-wrap gap-3">{children}</div>
        <PhotoCaption src={photoFile(photo)} prefix={place ? `${place} Photo:` : undefined} color="text-white/80" className="[&_a]:text-inherit" />
      </div>
    </section>
  );
}

/** The two signature settings, as large photo cards. */
export function WeddingPlaceCards({ except }: { except?: WeddingPlace['slug'] }) {
  const list = WEDDING_PLACES.filter((p) => p.slug !== except);
  return (
    <div className={cn('grid gap-6', list.length > 1 && 'lg:grid-cols-2')}>
      {list.map((p) => (
        <Link key={p.slug} to={p.path} className="xt-reveal xt-lift group relative isolate flex min-h-[440px] flex-col justify-end overflow-hidden rounded-[32px] text-xt-paper hover:text-xt-paper sm:min-h-[540px]">
          <Photo src={p.hero.src} alt={p.hero.alt} position={p.hero.position} tone="night" sizes="(max-width: 1023px) 92vw, 46vw" className="absolute! inset-0 -z-10" />
          <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#1F2230]/95 via-[#1F2230]/55 to-transparent" />
          <span className="flex flex-col gap-3 p-7 sm:p-10">
            <span className="text-[17px] font-bold">{p.place}, Meghalaya</span>
            <span className="xt-display text-[48px] leading-[0.92] sm:text-[68px]">{p.concept}</span>
            <span className="max-w-[480px] text-[17px] leading-relaxed">{p.line}</span>
            <span className="mt-1 text-[16px] font-extrabold underline underline-offset-4">See the {p.place} wedding</span>
          </span>
        </Link>
      ))}
    </div>
  );
}

/** Experience by XTSY as the couple's stay on the day. */
export function WeddingSuite() {
  return (
    <section className={cn(PAD, 'grid items-center gap-10 bg-xt-ink py-16 text-xt-paper lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:py-24')}>
      <Photo src={COVERS.wedding} alt="Inside Experience by XTSY: a queen bed under the glass roof, with a flower wall" tone="crimson" className="xt-reveal aspect-[16/11] rounded-[32px]" />
      <div className="xt-reveal flex flex-col gap-5">
        <h2 className="xt-display m-0 text-[48px] leading-[0.94] sm:text-[72px]">Your wedding night, in glass</h2>
        <p className="m-0 text-[17px] leading-relaxed text-xt-fog sm:text-[19px]">Experience by XTSY is a 270° glass suite in the pines of New Shillong. One suite, one couple a night. Get ready here in the morning and come back to it after the celebration.</p>
        <p className="m-0 text-[17px] leading-relaxed text-xt-fog sm:text-[19px]">On foggy days, white mist gathers around the glass and the pines fade into it. Fog comes and goes with the weather.</p>
        <ul className="m-0 grid list-none gap-3 p-0 text-[16px] font-semibold sm:grid-cols-2">
          <li>Queen bed and private washroom</li><li>Flower wall and terrace seating</li><li>Room decoration for ₹2,500</li><li>Dinner by TAB Bistro on request</li>
        </ul>
        <p className="m-0 text-[17px]"><strong className="font-display text-[44px] font-normal leading-none">{rupees(RATES.suite)}</strong> a night for two, or {rupees(RATES.suiteWithBreakfast)} with breakfast</p>
        <div className="flex flex-wrap gap-3">
          <Btn to="/stays/experience-by-xtsy">See the suite</Btn>
          <Btn to="/tours/meghalaya-couple-tour-package" kind="outline-light">Add a honeymoon</Btn>
        </div>
      </div>
    </section>
  );
}

export function WeddingDay({ place, day }: { place: string; day: WeddingPlace['day'] }) {
  return (
    <Section>
      <H2>How the day can flow in {place}</H2>
      <ol className="m-0 grid list-none gap-x-8 gap-y-10 p-0 sm:grid-cols-2 lg:grid-cols-4">
        {day.map((d) => (
          <li key={d.t} className="xt-reveal flex flex-col gap-2 border-t-2 border-xt-crimson pt-5">
            <span className="text-[15px] font-bold text-xt-crimson">{d.when}</span>
            <h3 className="m-0 text-[22px] font-extrabold leading-tight">{tm(d.t)}</h3>
            <p className="m-0 text-[16px] leading-relaxed text-xt-mute">{d.d}</p>
          </li>
        ))}
      </ol>
      <p className="m-0 max-w-[720px] text-[16px] text-xt-mute">This is a starting point. Every part can follow your own faith, family and guest list.</p>
    </Section>
  );
}

export function WeddingIncluded() {
  return (
    <Section className="bg-xt-cream">
      <H2>What we can take care of</H2>
      <dl className="m-0 grid gap-x-12 sm:grid-cols-2">
        {WEDDING_INCLUDED.map((x) => (
          <div key={x.t} className="grid grid-cols-[110px_1fr] gap-4 border-b border-xt-line py-4 sm:grid-cols-[130px_1fr]">
            <dt className="text-[18px] font-extrabold">{x.t}</dt>
            <dd className="m-0 text-[16px] leading-relaxed text-xt-mute">{x.d}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

/** The film: a keepsake for the couple, shared only if they agree. */
export function WeddingFilm({ title, text }: { title: string; text: string }) {
  return (
    <section className={cn(PAD, 'grid items-end gap-8 bg-xt-crimson py-16 text-white lg:grid-cols-[1.3fr_1fr] lg:gap-16 lg:py-24')}>
      <h2 className="xt-reveal xt-display m-0 text-[56px] leading-[0.9] sm:text-[96px]">{tm(title)}</h2>
      <p className="xt-reveal m-0 text-[18px] leading-relaxed sm:text-[20px]">{text} The film is yours to keep, and we share it only if you say yes.</p>
    </section>
  );
}

export function WeddingPrices() {
  return (
    <Section>
      <H2>Where prices start</H2>
      <PriceCards cards={WEDDING_PRICES.map((p) => ({ ...p, cta: <Btn to="#enquire" kind="outline" className="w-full">Ask for a quote</Btn> }))} />
    </Section>
  );
}

/** Promotes Meghalaya weddings on other pages. */
export function WeddingBand({ className }: { className?: string }) {
  return (
    <section className={cn(PAD, 'py-10', className)}>
      <div className="grid overflow-hidden rounded-[28px] bg-[#FBE7CF] text-xt-ink lg:grid-cols-[1fr_1.1fr]">
        <Photo afterLoad src={photoFile('couple-laitlum')} alt="Two visitors above the clouds at Laitlum, Meghalaya" peek="/tours/destination-wedding-meghalaya" peekTo="/tours/destination-wedding-meghalaya" tone="night" position="68% 80%" sizes="(max-width: 1023px) 92vw, 50vw" className="aspect-[4/3] lg:order-2 lg:aspect-auto lg:min-h-[520px]" />
        <div className="flex flex-col justify-center gap-4 p-7 sm:p-12">
          <h2 className="xt-display m-0 text-[48px] leading-[0.95] sm:text-[64px]">Get married in Meghalaya</h2>
          <p className="m-0 max-w-[520px] text-[17px] font-semibold leading-relaxed sm:text-[19px]">Vows above the clouds at Nongjrong, or by the clear river at Dawki, with a glass suite for the two of you.</p>
          <div className="flex flex-wrap gap-3">
            <Btn to={WEDDING_HUB}>Plan a Meghalaya wedding</Btn>
            {WEDDING_PLACES.map((x) => <Btn key={x.slug} to={x.path} kind="white">{x.concept}</Btn>)}
          </div>
          <PhotoRow peek="/tours/destination-wedding-meghalaya" to="/tours/destination-wedding-meghalaya" className="justify-start gap-x-4 p-0" />
          <PhotoCaption src={photoFile('couple-laitlum')} prefix="Laitlum, Meghalaya. Photo:" />
        </div>
      </div>
    </section>
  );
}
