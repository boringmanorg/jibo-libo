import { PhotoRow } from '@/components/v2/PhotoRow';
import { tm } from '@/lib/tm';
import { CHERRAPUNJI_HOMESTAY as STAY, CHERRAPUNJI_AVAILABILITY_MESSAGE } from '@/data/cherrapunjiHomestay';
import { Btn } from './blocks';
import { Photo, waLink } from './primitives';
import { inr } from './pricing';

export function CherrapunjiStayCard() {
  return (
    <article aria-label={STAY.name} className="flex min-w-0 flex-col overflow-hidden rounded-[24px] bg-white">
      <Photo peek="album:sohra" peekTo="/stays/cherrapunji-homestay" src={STAY.photos[1].src} alt={STAY.photos[1].alt} className="h-44 shrink-0 sm:h-48" sizes="(max-width: 768px) 100vw, 50vw" />
      <PhotoRow kind="original" peek="album:sohra" to="/stays/cherrapunji-homestay" className="px-5" />
      <div className="flex flex-1 flex-col gap-3 p-5">
        <span className="self-start rounded-full bg-xt-cream px-3 py-1 text-[13px] font-extrabold text-xt-ink">Trusted accommodation partner</span>
        <h3 className="m-0 text-[22px] font-extrabold leading-tight">{tm(STAY.name)}</h3>
        <p className="m-0 text-[15px] text-xt-mute">{STAY.location}. A wood-panelled room for two, with a double bed and space to unwind.</p>
        <div className="grid gap-2 rounded-2xl bg-xt-cream p-3">
          {STAY.plans.map((plan) => (
            <div key={plan.name} className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-[15px] font-bold">{plan.name}</span>
              <span className="text-[20px] font-extrabold text-xt-crimson">{inr(plan.price)} <span className="text-[13px] font-semibold text-xt-mute">/ night · 2 guests</span></span>
            </div>
          ))}
        </div>
        <p className="m-0 text-[15px] font-bold">{STAY.advancePercent}% advance payment required for booking.</p>
        <p className="m-0 text-[14px] text-xt-mute">The desk confirms availability on WhatsApp; no online booking engine.</p>
        <div className="mt-auto grid gap-3 pt-2">
          <Btn to={waLink(CHERRAPUNJI_AVAILABILITY_MESSAGE)} className="h-auto min-h-12 whitespace-normal py-2 text-center">Check availability on WhatsApp</Btn>
          <Btn to="/stays/cherrapunji-homestay" kind="outline" className="h-12">See the rooms</Btn>
        </div>
      </div>
    </article>
  );
}