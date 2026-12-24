import { useEffect, useState } from 'react';
import { currentGreeting, type Greeting } from '@/data/celebration';
import { BOOKING_URL } from '@/data/booking';
import { Link } from '@/lib/router-compat';
import { DINE_IN_DISCOUNT } from '@/data/tabBistroOffer';
import { Photo } from './primitives';

/** Checked in the browser, not on the server: some pages are built once and would keep an old greeting. */
export function useGreeting(): Greeting | null {
  const [greeting, setGreeting] = useState<Greeting | null>(null);
  useEffect(() => { setGreeting(currentGreeting()); }, []);
  return greeting;
}

/** Takes the place of the header's announcement strip at the same height, with the two brand links on wide screens. */
export function GreetingStrip({ text }: { text: string }) {
  const link = 'whitespace-nowrap text-white underline-offset-2 hover:underline';
  return (
    <div className="flex h-9 items-center justify-center gap-6 overflow-hidden bg-xt-crimson px-4 text-[13px] font-bold text-white sm:h-10 sm:text-[15px]">
      <span className="whitespace-nowrap">{text}</span>
      {/* Hidden on the wrapper: the site's phone styles for links would override it on the links themselves. */}
      <span className="hidden items-center gap-6 lg:flex">
        <Link to="/tours" className={link}>Voyage by XTSY</Link>
        <Link to="/tab-bistro" className={link}>TAB Bistro, {DINE_IN_DISCOUNT}% off dine-in</Link>
      </span>
    </div>
  );
}

/** Homepage section below the first screen, so its arrival never moves what the visitor is reading. */
export function CelebrationBand() {
  const greeting = useGreeting();
  if (!greeting) return null;
  return (
    <section aria-labelledby="celebration-title" className="px-4 pt-14 sm:px-8 lg:px-14">
      <div className="grid overflow-hidden rounded-3xl bg-xt-pine text-xt-paper md:grid-cols-2">
        <div className="flex flex-col items-start justify-center gap-4 p-7 sm:p-10 lg:p-14">
          <p className="m-0 text-[15px] font-bold text-xt-paper">{greeting.eyebrow}</p>
          <h2 id="celebration-title" className="m-0 font-display text-[clamp(42px,5vw,76px)] leading-none">{greeting.title}</h2>
          <p className="m-0 max-w-[46ch] text-[17px] leading-relaxed">{greeting.text}</p>
          <Link to={BOOKING_URL} className="mt-2 inline-flex min-h-12 items-center rounded-full bg-xt-paper px-6 text-[15px] font-bold text-xt-ink hover:bg-white">
            Celebrate with a stay
          </Link>
        </div>
        <Photo src="/img/o/xtsy-hostel-front-1280.webp" alt="The bamboo entrance and lit sign at XTSY Travellers Hostel, New Shillong" tone="pine" className="min-h-[260px] md:min-h-[400px]" position="85% 60%" />
      </div>
    </section>
  );
}
