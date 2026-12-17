/**
 * Homepage hero (v2): photographic headline with one booking button (ZimmerStack, owner 3 Dec
 * 2026: no date search on the homepage) and the pet-friendly promo.
 */
import { PlatformLogoStrip } from '@/components/v2/PlatformLogoStrip';
import { LISTING_LOGOS } from '@/data/platformLogos';
import { Link } from '@/lib/router-compat';
import { useComponentTracking } from '@/hooks/useComponentTracking';
import { HERO_IMAGE } from '@/data/v2Images';
import { BOOKING_URL } from '@/data/booking';
import { responsive } from '../primitives';
import { avifSrcSet } from '@/data/cdnImages';

function PeekingCat() {
  return (
    <svg className="xt-peek pointer-events-none absolute -bottom-1.5 -right-2" width="150" height="150" viewBox="0 0 150 150" role="img" aria-label="A cat peeking in from the side">
      <path d="M150 150 L150 70 Q118 58 96 72 Q70 88 70 118 Q70 150 100 150 Z" fill="#E8A55A" />
      <path d="M78 84 L70 42 L102 68 Z" fill="#E8A55A" /><path d="M81 78 L77 54 L95 69 Z" fill="#F4C9C0" />
      <path d="M124 64 L136 26 L150 58 Z" fill="#E8A55A" /><path d="M129 60 L136 38 L145 58 Z" fill="#F4C9C0" />
      <path d="M86 86 Q92 82 98 86 M112 80 Q120 76 128 80" stroke="#C47F3A" strokeWidth="3" fill="none" strokeLinecap="round" />
      <g className="xt-blink">
        <ellipse cx="96" cy="102" rx="7.5" ry="9" fill="#1F2230" /><ellipse cx="124" cy="98" rx="7.5" ry="9" fill="#1F2230" />
        <circle cx="98.5" cy="98.5" r="2.6" fill="#FFFFFF" /><circle cx="126.5" cy="94.5" r="2.6" fill="#FFFFFF" />
      </g>
      <path d="M107 112 L113 112 L110 116 Z" fill="#E07A8B" />
      <path d="M110 116 Q106 122 100 120 M110 116 Q114 122 120 119" stroke="#1F2230" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M88 114 L66 110 M88 119 L66 122 M132 110 L150 104 M132 115 L150 114" stroke="#8A5A2B" strokeWidth="1.6" strokeLinecap="round" />
      <ellipse cx="84" cy="146" rx="16" ry="10" fill="#E8A55A" />
      <path d="M76 142 v6 M84 141 v7 M92 142 v6" stroke="#C47F3A" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export default function HomeHero() {
  const { trackCTA } = useComponentTracking({ section: 'hero_v2' });
  const hero = responsive(HERO_IMAGE.src);
  return (
    <>
      {/* Phones: the photo sits above the text so the lit XTSY sign is never hidden behind the headline (owner, 5 Dec 2026). */}
      <section className="relative isolate flex flex-col justify-end overflow-hidden bg-xt-ink px-5 pb-12 text-xt-paper sm:h-[max(600px,68vh)] sm:px-8 sm:py-12 lg:px-14">
        <picture className="-mx-5 mb-8 block aspect-[16/9] overflow-hidden sm:contents">
          {/* Phones get a portrait crop of the same framing — lighter and sharper than a cropped landscape. */}
          <source media="(max-width: 767px)" type="image/avif" srcSet={HERO_IMAGE.mobile.avifSrcSet} sizes="100vw" />
          <source media="(max-width: 767px)" srcSet={HERO_IMAGE.mobile.srcSet} sizes="100vw" />
          {avifSrcSet(hero?.srcSet) && <source type="image/avif" srcSet={avifSrcSet(hero?.srcSet)!} sizes="100vw" />}
          <img src={hero?.src ?? HERO_IMAGE.src} srcSet={hero?.srcSet} sizes="100vw" width={hero?.w} height={hero?.h} alt={HERO_IMAGE.alt} className="h-full w-full object-cover sm:absolute sm:inset-0 sm:-z-20" style={{ objectPosition: HERO_IMAGE.position }} fetchPriority="high" decoding="async" />
        </picture>
        <div className="absolute inset-0 -z-10 hidden bg-linear-to-r from-xt-ink/95 via-xt-ink/85 to-xt-ink/65 sm:block" />
        <div className="max-w-5xl">
          <p className="xt-eyebrow mb-4 text-sm uppercase text-[#F2B8C2]!">Best hostel in Shillong · New Shillong Township</p>
          {/* Fixed two-line box: the headline never changes the hero's height while the font loads (no layout shift). */}
          <h1 className="xt-display m-0 h-[2em] text-6xl leading-none sm:text-8xl lg:text-9xl">XTSY Travellers Hostel</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed sm:text-xl">Dorms from ₹450 · King Room ₹2,600 · Experience by XTSY ₹5,400 per night.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={BOOKING_URL} onClick={() => trackCTA('book_now', { to: 'zimmerstack' })} className="xt-btn flex h-14 items-center rounded-full bg-xt-crimson px-7 text-[16px] font-extrabold text-white hover:text-white">Book now</a>
            <Link to="/tours" className="xt-btn flex h-14 items-center rounded-full border-[1.5px] border-xt-paper px-7 text-[16px] font-extrabold text-xt-paper hover:text-xt-paper">Explore Northeast India</Link>
          </div>
          <PlatformLogoStrip logos={LISTING_LOGOS} size={26} compact label="Reviewed on" className="mt-5 gap-x-3 text-xt-paper" />
        </div>
      </section>
      <section className="bg-xt-sand px-5 py-12 sm:px-8 lg:px-14">
        <Link to="/stays/pet-friendly" className="xt-lift relative mx-auto flex max-w-3xl flex-col gap-2 overflow-hidden rounded-[22px] bg-xt-cream py-5 pl-[22px] pr-[140px] text-xt-ink hover:text-xt-ink">
          <span className="xt-eyebrow text-[13px]">India’s first pet-friendly travellers hostel</span>
          <span className="xt-display text-[28px] leading-none">Cats &amp; birds most welcome</span>
          <span className="text-[14px] leading-normal text-xt-mute">Dogs too, depending on breed and size. Please contact the XTSY desk about any additional charges.</span>
          <span className="text-[14px] font-extrabold">Plan a stay with your pet →</span>
          <PeekingCat />
        </Link>
      </section>
    </>
  );
}
