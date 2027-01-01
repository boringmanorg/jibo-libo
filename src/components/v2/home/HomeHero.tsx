/**
 * Homepage hero (v2): the hostel's painted front with one booking button (ZimmerStack, owner 3 Dec
 * 2026: no date search on the homepage) and the pet-friendly promo.
 */
import { Camera } from 'lucide-react';
import { REAL_PHOTOS_STYLE } from '@/components/v2/RealPhotosButton';
import { PlatformLogoStrip } from '@/components/v2/PlatformLogoStrip';
import { LISTING_LOGOS } from '@/data/platformLogos';
import { Link } from '@/lib/router-compat';
import { useComponentTracking } from '@/hooks/useComponentTracking';
import { BOOKING_URL } from '@/data/booking';
import { WIDE_PAINTED, paintedAvifSet } from '@/data/paintedCovers';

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
  return (
    <>
      {/* The hostel's real front, painted from our own photo: bamboo tunnel on the left, hut with the lit XTSY sign on the
          right (owner, 31 Dec 2026). Wide screens put the text in the mist beside it, so nothing covers the entrance. */}
      <section className="relative isolate overflow-hidden bg-[#D5DEDF] text-xt-ink xl:aspect-[1600/716] xl:max-h-[900px] xl:w-full">
        <div className="px-5 pb-9 pt-10 sm:px-8 sm:pt-14 lg:px-14">
          <div className="xl:max-w-[calc(39vw-56px)]">
            <p className="m-0 mb-3 text-[15px] font-bold sm:text-[16px]">Best hostel in Shillong, New Shillong Township</p>
            <h1 className="xt-display m-0 text-[64px] leading-[0.9] sm:text-[96px] xl:text-[min(5.4vw,104px)]">XTSY™ Travellers Hostel</h1>
            <p className="m-0 mt-4 max-w-[540px] text-[17px] xl:max-w-[calc(32vw-56px)] font-semibold leading-normal sm:text-[19px]">Wake up in the pines. Dorms from ₹450, King Room ₹2,600, Experience by XTSY ₹5,400 a night.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={BOOKING_URL} onClick={() => trackCTA('book_now', { to: 'zimmerstack' })} className="xt-btn flex h-14 items-center bg-xt-crimson px-7 text-[16px] font-extrabold text-white hover:text-white">Book now</a>
              <Link to="/tours" className="xt-btn flex h-14 items-center bg-white px-7 text-[16px] font-extrabold text-xt-ink hover:text-xt-ink">Explore Northeast India</Link>
            </div>
          </div>
        </div>
        {/* The picture stays sharp from edge to edge: the words sit on its own fog, with no fade or tint. */}
        <picture className="block xl:absolute xl:inset-0 xl:-z-10">
          <source media="(min-width: 768px)" type="image/avif" srcSet={paintedAvifSet('hostel-pano', WIDE_PAINTED['hostel-pano'][1])} sizes="100vw" />
          <source media="(min-width: 768px)" srcSet="/img/cover/hostel-pano-1600.webp" />
          <source type="image/avif" srcSet={paintedAvifSet('hostel-wide', WIDE_PAINTED['hostel-wide'][1])} sizes="100vw" />
          <img src="/img/cover/hostel-wide-1280.webp" width={1280} height={975} alt={WIDE_PAINTED['hostel-wide'][4]} fetchPriority="high" className="block aspect-[4/3] h-auto w-full object-cover object-bottom md:aspect-[1600/716] xl:aspect-auto xl:h-full" />
        </picture>
        <Link to="/gallery" className={`absolute bottom-3 right-3 z-10 xl:bottom-5 xl:right-[250px] ${REAL_PHOTOS_STYLE}`}><Camera aria-hidden="true" className="h-4 w-4" />See real photos</Link>
      </section>
      <div className="flex justify-center bg-white px-5 py-4 sm:px-8 lg:px-14">
        <PlatformLogoStrip logos={LISTING_LOGOS} size={26} compact label="Find us on" className="gap-x-3 text-xt-ink" />
      </div>
      <section className="bg-xt-sand px-5 py-12 sm:px-8 lg:px-14">
        <Link to="/stays/pet-friendly" className="xt-lift relative mx-auto flex max-w-3xl flex-col gap-2 overflow-hidden rounded-[20px] bg-white py-5 pl-[22px] pr-[140px] text-xt-ink hover:text-xt-ink">
          <span className="text-[14px] font-bold text-xt-crimson">India’s first pet-friendly travellers hostel</span>
          <span className="xt-display text-[28px] leading-none">Cats &amp; birds most welcome</span>
          <span className="text-[14px] leading-normal text-xt-mute">Dogs too, depending on breed and size. Please contact the XTSY desk about any additional charges.</span>
          <span className="text-[14px] font-extrabold">Plan a stay with your pet →</span>
          <PeekingCat />
        </Link>
      </section>
    </>
  );
}
