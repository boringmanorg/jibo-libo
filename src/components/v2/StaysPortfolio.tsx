/** Hostel online booking alongside WhatsApp-only Shnonpedeng and Sohra stays. */
import { tm } from '@/lib/tm';
import { Link } from '@/lib/router-compat';
import { COVERS } from '@/data/v2Images';
import { CherrapunjiStayCard } from './CherrapunjiStayCard';
import { ShnonpedengStayCard } from './ShnonpedengStayCard';
import { BOOKING_URL } from '@/data/booking';
import { inr, lowestDormPrice, roomPrice } from '@/components/v2/pricing';
import { Photo } from '@/components/v2/primitives';
import { PageCover } from '@/components/v2/RouteHeroCard';
import { Btn, PAD } from '@/components/v2/blocks';

export function StaysPortfolio({ heading = 'Stay with XTSY', as: Heading = 'h2' }: { heading?: string; as?: 'h1' | 'h2' }) {
  const suite = roomPrice('xtsy-270');
  return (
    <section className={`${PAD} flex flex-col gap-8 py-12`} aria-labelledby="xtsy-stays">
      <div className={Heading === 'h1' ? 'grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,42%)]' : undefined}>
      <div className="flex max-w-3xl flex-col gap-3">
        <Heading id="xtsy-stays" className="xt-display m-0 text-[44px] leading-[0.95] sm:text-[64px]">{tm(heading)}</Heading>
        <p className="m-0 text-[17px] leading-relaxed text-xt-mute">
          Stay in New Shillong, beside the river at Shnonpedeng, or in Sohra (Cherrapunji). The hostel is a direct XTSY franchise; the camp and House of XTSY, Sohra are trusted accommodation partners of Voyage by XTSY. Only XTSY Travellers Hostel has online booking and live availability; check the other two on WhatsApp.
        </p>
      </div>
      {/* /stays opens with an illustrated cover; every stay card below keeps its real photo. */}
      {Heading === 'h1' && <PageCover className="aspect-[4/3]" />}
      </div>

      {/* Flagship: XTSY's direct franchise, so it gets the full width. */}
      <article className="grid overflow-hidden rounded-[28px] bg-xt-ink text-xt-paper lg:grid-cols-12">
        <Photo src={COVERS.home} alt="XTSY Travellers Hostel entrance with its bamboo walkway and lit XTSY sign, New Shillong Township" className="aspect-[4/3] lg:col-span-7 lg:aspect-auto lg:min-h-[420px]" sizes="(max-width: 1024px) 100vw, 58vw" />
        <div className="flex flex-col gap-4 p-7 sm:p-10 lg:col-span-5">
          <span className="self-start rounded-full bg-xt-crimson px-3 py-1 text-[13px] font-extrabold text-white">Flagship travellers hostel</span>
          <h3 className="xt-display m-0 text-[40px] leading-none sm:text-[52px]">XTSY™ Travellers Hostel</h3>
          <p className="m-0 text-[16px] leading-relaxed text-xt-fog">Mawdiangdiang Road, New Shillong Township, in the pines near IIM and NIFT Shillong. Rated 4.7★ from 267 Google reviews.</p>
          <ul className="m-0 flex list-none flex-col gap-2 p-0 text-[15px]">
            <li>Dorm beds from {inr(lowestDormPrice())}, including a 4-bed female deluxe dorm (currently sold out)</li>
            <li>King and Triple Rooms with Mountain View from {inr(roomPrice('king-double-room').now)}</li>
            <li>Experience by XTSY, the glass suite, {inr(suite.now)} a night</li>
            <li>TAB Bistro on site, a bonfire every night, pets welcome</li>
          </ul>
          <div className="mt-auto flex flex-wrap gap-3 pt-2">
            <Btn to={BOOKING_URL}>Book now</Btn>
            <Btn to="/stays/best-hostel-in-shillong" kind="outline-light">See the hostel</Btn>
          </div>
        </div>
      </article>

      <div className="grid auto-rows-fr items-stretch gap-6 md:grid-cols-2">
        <ShnonpedengStayCard />
        <CherrapunjiStayCard />
      </div>
      <p className="m-0 text-[14px] text-xt-mute">More ways to stay: <Link to="/stays/experience-by-xtsy" className="font-bold text-xt-crimson">Experience by XTSY</Link> · <Link to="/stays/female-travellers" className="font-bold text-xt-crimson">women-safe stays</Link> · <Link to="/stays/pet-friendly" className="font-bold text-xt-crimson">pet-friendly</Link> · <Link to="/stays/workation" className="font-bold text-xt-crimson">workation</Link> · <Link to="/stays/group-bookings-meghalaya" className="font-bold text-xt-crimson">group bookings</Link></p>
    </section>
  );
}
