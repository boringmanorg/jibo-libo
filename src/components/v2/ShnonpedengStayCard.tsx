import { PhotoRow } from '@/components/v2/PhotoRow';
import { tm } from '@/lib/tm';
import { CAMP, CAMP_PHOTOS, CAMP_PLANS } from '@/data/shnonpedengCamp';
import { Btn } from './blocks';
import { Photo, waLink } from './primitives';
import { inr } from './pricing';

export function ShnonpedengStayCard({ dark = false }: { dark?: boolean }) {
  return (
    <article aria-label={CAMP.name} className={`flex min-w-0 flex-col overflow-hidden rounded-[24px] ${dark ? 'bg-xt-pine text-xt-paper' : 'bg-white'}`}>
      <Photo peek="album:shnonpedeng" peekTo="/stays/campsite-dawki" src={CAMP_PHOTOS[0]?.src} alt={CAMP_PHOTOS[0]?.alt ?? CAMP.name} className="h-44 shrink-0 sm:h-48" sizes="(max-width: 768px) 100vw, 50vw" />
      <PhotoRow kind="original" peek="album:shnonpedeng" to="/stays/campsite-dawki" light={dark} className="px-5" />
      <div className="flex flex-1 flex-col gap-3 p-5">
        <span className="self-start rounded-full bg-xt-cream px-3 py-1 text-[13px] font-extrabold text-xt-ink">Trusted accommodation partner</span>
        <h3 className="m-0 text-[22px] font-extrabold leading-tight">{tm(CAMP.name)}</h3>
        <p className={`m-0 text-[15px] leading-relaxed ${dark ? 'text-xt-paper/80' : 'text-xt-mute'}`}>Tents beside the Umngot at Shnonpedeng, with an evening bonfire. Run by our partner; meals on request.</p>
        <div className="grid gap-2 rounded-2xl bg-xt-cream p-3 text-xt-ink">
          {[CAMP_PLANS.bed, CAMP_PLANS.tent].map((plan) => (
            <div key={plan.id} className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-[15px] font-bold">{plan.title}</span>
              <span className="text-[20px] font-extrabold text-xt-crimson">{inr(plan.price)} <span className="text-[13px] font-semibold text-xt-mute">/ night</span></span>
            </div>
          ))}
        </div>
        <p className={`m-0 text-[14px] ${dark ? 'text-xt-paper/80' : 'text-xt-mute'}`}>The desk confirms availability on WhatsApp; no online booking engine.</p>
        <div className="mt-auto grid gap-3 pt-2">
          <Btn to={waLink(`Hi XTSY! Please check availability for ${CAMP.name}. Dates: … Tents for two: … Tents for one: …`)} className="h-auto min-h-12 whitespace-normal py-2 text-center">Check availability on WhatsApp</Btn>
          <Btn to="/stays/campsite-dawki" kind={dark ? 'outline-light' : 'outline'} className="h-12">See the camp</Btn>
        </div>
      </div>
    </article>
  );
}
