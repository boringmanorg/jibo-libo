/**
 * XTSY stays at a glance (owner, 3 Dec 2026): the flagship travellers hostel, the Shnonpedeng
 * riverside camp (a franchise partner) and the partner stays coming next in Cherrapunji (Sohra)
 * and elsewhere. Shown on /stays and on the Shillong hostel pages, in place of the old
 * competitor comparison.
 */
import { Link } from '@/lib/router-compat';
import { COVERS, IMG } from '@/data/v2Images';
import { CAMP, CAMP_PHOTOS, CAMP_PLANS } from '@/data/shnonpedengCamp';
import { BOOKING_URL } from '@/data/booking';
import { inr, lowestDormPrice, roomPrice } from '@/components/v2/pricing';
import { Photo, waLink } from '@/components/v2/primitives';
import { Btn, PAD } from '@/components/v2/blocks';

const CAMP_WA = waLink(`Hi XTSY! I want to book ${CAMP.name}. Dates: … Full tents: … Bed spaces: …`);

export function StaysPortfolio({ heading = 'Stay with XTSY', as: Heading = 'h2' }: { heading?: string; as?: 'h1' | 'h2' }) {
  const suite = roomPrice('xtsy-270');
  return (
    <section className={`${PAD} flex flex-col gap-8 py-12`} aria-labelledby="xtsy-stays">
      <div className="flex max-w-3xl flex-col gap-3">
        <Heading id="xtsy-stays" className="xt-display m-0 text-[44px] leading-[0.95] sm:text-[64px]">{heading}</Heading>
        <p className="m-0 text-[17px] leading-relaxed text-xt-mute">
          One flagship hostel in New Shillong, a riverside camp at Shnonpedeng, and partner stays on the way across Meghalaya. Book the hostel online; the camp and partner stays through the XTSY desk.
        </p>
      </div>

      {/* Flagship: the one property XTSY runs itself, so it gets the full width. */}
      <article className="grid overflow-hidden rounded-[28px] bg-xt-ink text-xt-paper lg:grid-cols-12">
        <Photo src={COVERS.home} alt="XTSY Travellers Hostel entrance with its bamboo walkway and lit XTSY sign, New Shillong Township" className="aspect-[4/3] lg:col-span-7 lg:aspect-auto lg:min-h-[420px]" sizes="(max-width: 1024px) 100vw, 58vw" />
        <div className="flex flex-col gap-4 p-7 sm:p-10 lg:col-span-5">
          <span className="self-start rounded-full bg-xt-crimson px-3 py-1 text-[13px] font-extrabold text-white">Flagship travellers hostel</span>
          <h3 className="xt-display m-0 text-[40px] leading-none sm:text-[52px]">XTSY Travellers Hostel</h3>
          <p className="m-0 text-[16px] leading-relaxed text-xt-fog">Mawdiangdiang Road, New Shillong Township, in the pines near IIM and NIFT Shillong. Rated 4.7★ from 261 Google reviews.</p>
          <ul className="m-0 flex list-none flex-col gap-2 p-0 text-[15px]">
            <li>Dorm beds from {inr(lowestDormPrice())}, including a 4-bed female deluxe dorm</li>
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

      <div className="grid gap-6 md:grid-cols-2">
        <article className="flex flex-col overflow-hidden rounded-[24px] bg-white">
          <Photo src={CAMP_PHOTOS[0]?.src ?? COVERS.terrace} alt={CAMP_PHOTOS[0]?.alt ?? CAMP.name} className="aspect-[16/10]" sizes="(max-width: 768px) 100vw, 50vw" />
          <div className="flex flex-1 flex-col gap-3 p-7">
            <span className="self-start rounded-full bg-xt-cream px-3 py-1 text-[13px] font-extrabold text-xt-ink">Riverside camping · franchise partner</span>
            <h3 className="m-0 text-[26px] font-extrabold leading-tight">{CAMP.name}</h3>
            <p className="m-0 text-[15px] leading-relaxed text-xt-mute">{CAMP.where}. Tents on the sandy bank with a bonfire in the evening, from {inr(CAMP_PLANS.bed.price)} a bed space or {inr(CAMP_PLANS.tent.price)} a full tent. Run by our partner; the XTSY desk takes your booking.</p>
            <div className="mt-auto flex flex-wrap gap-3 pt-2">
              <Btn to={CAMP_WA}>Book a tent on WhatsApp</Btn>
              <Btn to="/stays/campsite-dawki" kind="outline">See the camp</Btn>
            </div>
          </div>
        </article>

        <article className="flex flex-col overflow-hidden rounded-[24px] bg-white">
          <Photo src={IMG.nohkalikai} alt="Nohkalikai Falls near Cherrapunji (Sohra), where XTSY partner stays are coming next" className="aspect-[16/10]" sizes="(max-width: 768px) 100vw, 50vw" />
          <div className="flex flex-1 flex-col gap-3 p-7">
            <span className="self-start rounded-full bg-xt-cream px-3 py-1 text-[13px] font-extrabold text-xt-ink">Coming soon · partner stays</span>
            <h3 className="m-0 text-[26px] font-extrabold leading-tight">Cherrapunji and beyond</h3>
            <p className="m-0 text-[15px] leading-relaxed text-xt-mute">We are adding partner homestays, guest houses and franchise stays in Cherrapunji (Sohra) and across Meghalaya and the Northeast, so you can travel further with one desk. Until they open, the XTSY desk arranges stays there through trusted partners.</p>
            <div className="mt-auto flex flex-wrap gap-3 pt-2">
              <Btn to={waLink('Hi XTSY! I need a stay in Cherrapunji. Dates: … Guests: …')}>Ask the desk</Btn>
              <Btn to="/stays/partner-stays" kind="outline">Become a partner stay</Btn>
            </div>
          </div>
        </article>
      </div>
      <p className="m-0 text-[14px] text-xt-mute">More ways to stay: <Link to="/stays/experience-by-xtsy" className="font-bold text-xt-crimson">Experience by XTSY</Link> · <Link to="/stays/female-travellers" className="font-bold text-xt-crimson">women-safe stays</Link> · <Link to="/stays/pet-friendly" className="font-bold text-xt-crimson">pet-friendly</Link> · <Link to="/stays/workation" className="font-bold text-xt-crimson">workation</Link> · <Link to="/stays/group-bookings-meghalaya" className="font-bold text-xt-crimson">group bookings</Link></p>
    </section>
  );
}
