import { CHERRAPUNJI_HOMESTAY as STAY, CHERRAPUNJI_AVAILABILITY_MESSAGE } from '@/data/cherrapunjiHomestay';
import { Btn } from './blocks';
import { Photo, waLink } from './primitives';
import { inr } from './pricing';

export function CherrapunjiStayCard() {
  return (
    <article aria-label={STAY.name} className="flex min-w-0 flex-col overflow-hidden rounded-[24px] bg-white">
      <Photo src={STAY.photos[1].src} alt={STAY.photos[1].alt} className="h-44 sm:h-48" sizes="(max-width: 768px) 100vw, 50vw" />
      <div className="flex flex-1 flex-col gap-3 p-5">
        <span className="self-start rounded-full bg-xt-cream px-3 py-1 text-[13px] font-extrabold text-xt-ink">New stay · Sohra</span>
        <h3 className="m-0 text-[22px] font-extrabold leading-tight">{STAY.name}</h3>
        <p className="m-0 text-[15px] text-xt-mute">{STAY.location}. A wood-panelled room for two, with a double bed and space to unwind.</p>
        <div className="grid grid-cols-2 gap-2" aria-label="More room photos">
          {STAY.photos.filter((_, index) => index !== 1).map((photo) => <Photo key={photo.src} src={photo.src} alt={photo.alt} className="h-20 rounded-xl" sizes="(max-width: 768px) 45vw, 23vw" />)}
        </div>
        <div className="grid gap-2 rounded-2xl bg-xt-cream p-3">
          {STAY.plans.map((plan) => (
            <div key={plan.name} className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-[15px] font-bold">{plan.name}</span>
              <span className="text-[20px] font-extrabold text-xt-crimson">{inr(plan.price)} <span className="text-[13px] font-semibold text-xt-mute">/ night · 2 guests</span></span>
            </div>
          ))}
        </div>
        <ul className="m-0 flex list-none flex-wrap gap-2 p-0" aria-label="Room amenities">
          {STAY.amenities.map((amenity) => <li key={amenity} className="rounded-full border border-xt-line px-2 py-1 text-[12px] font-semibold">{amenity}</li>)}
        </ul>
        <p className="m-0 text-[15px] font-bold">{STAY.advancePercent}% advance payment required for booking.</p>
        <p className="m-0 text-[14px] text-xt-mute">Availability is confirmed by the desk on WhatsApp, not through the hostel booking engine.</p>
        <Btn to={waLink(CHERRAPUNJI_AVAILABILITY_MESSAGE)} className="mt-auto h-auto min-h-12 whitespace-normal py-2 text-center">Check availability on WhatsApp</Btn>
      </div>
    </article>
  );
}