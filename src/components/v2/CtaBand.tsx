import { tm } from '@/lib/tm';
import { WaAnchor } from '@/components/WaAnchor';
import { Link } from '@/lib/router-compat';
import { WHATSAPP_DISPLAY, waLink } from './primitives';
import { SceneArt } from './SceneArt';
import { BOOKING_URL } from '@/data/booking';

export default function CtaBand({
  title = 'Your bed in the pines is waiting.',
  sub = 'Book direct with the XTSY desk. Our team answers on WhatsApp, 24/7.',
  bookTo = BOOKING_URL,
  bookLabel = 'Book a stay',
}: {
  title?: string;
  sub?: string;
  bookTo?: string;
  bookLabel?: string;
}) {
  return (
    <section className="xt px-4 pb-16 pt-10 sm:px-8 lg:px-14">
      <div className="xt-reveal grid overflow-hidden rounded-[28px] bg-xt-crimson text-white lg:grid-cols-[1.15fr_1fr]">
        <div className="flex flex-col justify-center gap-7 px-6 py-10 sm:px-12 lg:py-14">
        <div className="flex max-w-[620px] flex-col gap-3.5">
          <h2 className="xt-display m-0 text-[44px] leading-[0.95] sm:text-[64px]">{tm(title)}</h2>
          <p className="m-0 text-[17px] leading-relaxed text-[#F7E4E8] sm:text-[18px]">{sub}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <WaAnchor href={waLink()} className="xt-btn flex h-14 items-center justify-center gap-2.5 rounded-full bg-xt-paper px-7 text-[16px] font-extrabold text-xt-ink hover:text-xt-ink">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.3A8.5 8.5 0 1 1 21 12z" /></svg>
            WhatsApp {WHATSAPP_DISPLAY}
          </WaAnchor>
          <Link to={bookTo} className="xt-btn flex h-14 items-center justify-center rounded-full border-[1.5px] border-white px-7 text-[16px] font-extrabold text-white hover:text-white">
            {bookLabel}
          </Link>
        </div>
        </div>
        <SceneArt afterLoad decorative name="groups" position="42% 80%" className="aspect-[16/10] max-lg:order-first lg:aspect-auto lg:min-h-[400px]" sizes="(max-width: 1023px) 92vw, 44vw" />
      </div>
    </section>
  );
}
