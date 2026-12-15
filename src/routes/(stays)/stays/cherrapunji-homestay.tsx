import { createFileRoute } from '@tanstack/react-router';
import { Breadcrumbs, Btn, PageShell, PAD } from '@/components/v2/blocks';
import { Photo, waLink } from '@/components/v2/primitives';
import { inr } from '@/components/v2/pricing';
import { CHERRAPUNJI_HOMESTAY as STAY, CHERRAPUNJI_AVAILABILITY_MESSAGE } from '@/data/cherrapunjiHomestay';
import { buildRouteHead } from '@/lib/seo-head';

export const Route = createFileRoute('/(stays)/stays/cherrapunji-homestay')({
  head: () => buildRouteHead({
    path: '/stays/cherrapunji-homestay',
    title: 'Cherrapunji Homestay Rooms in Sohra | XTSY Stays',
    description: 'See Cherrapunji Homestay room photos in the heart of Sohra. For two guests: ₹2,600 stay only or ₹2,900 with breakfast. Check availability on WhatsApp.',
    image: STAY.photos[1].src,
  }),
  component: CherrapunjiRooms,
});

function CherrapunjiRooms() {
  return (
    <PageShell cta={false} bar={false}>
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Stays', to: '/stays' }, { label: STAY.name }]} />
      <section className={`${PAD} grid gap-8 py-10 lg:grid-cols-2`}>
        <div className="flex min-w-0 flex-col gap-4">
          <span className="xt-eyebrow text-xt-crimson">See the rooms · Sohra</span>
          <h1 className="xt-display m-0 text-[48px] leading-none sm:text-[64px]">{STAY.name}</h1>
          <p className="m-0 text-[17px] leading-relaxed text-xt-mute">{STAY.location}. A wood-panelled room for {STAY.guests}, with a double bed and space to unwind.</p>
          <div className="grid gap-3 rounded-2xl bg-white p-5">
            {STAY.plans.map((plan) => <div key={plan.name} className="flex flex-wrap items-baseline justify-between gap-2"><span className="font-bold">{plan.name}</span><span className="text-[22px] font-extrabold text-xt-crimson">{inr(plan.price)} <span className="text-[14px] font-semibold text-xt-mute">/ night · {STAY.guests} guests</span></span></div>)}
          </div>
          <h2 className="m-0 text-[22px] font-extrabold">Room amenities</h2>
          <ul className="m-0 grid list-inside grid-cols-2 gap-2 p-0 text-[15px]">{STAY.amenities.map((amenity) => <li key={amenity}>{amenity}</li>)}</ul>
          <p className="m-0 font-bold">{STAY.advancePercent}% advance payment required for booking.</p>
          <p className="m-0 text-[15px] leading-relaxed text-xt-mute">The desk confirms availability on WhatsApp. This homestay does not have online booking or live availability; only XTSY Travellers Hostel uses the booking engine.</p>
          <Btn to={waLink(CHERRAPUNJI_AVAILABILITY_MESSAGE)} className="h-auto min-h-12 whitespace-normal py-3 text-center">Check availability on WhatsApp</Btn>
          <Btn to="/stays" kind="outline" className="h-12">All stays</Btn>
        </div>
        <div className="flex min-w-0 flex-col gap-4" aria-label="Cherrapunji room photos">
          <Photo eager src={STAY.photos[1].src} alt={STAY.photos[1].alt} className="aspect-[4/3] rounded-3xl" />
          <div className="grid gap-4 sm:grid-cols-2">
            {STAY.photos.filter((_, index) => index !== 1).map((photo) => <Photo key={photo.src} src={photo.src} alt={photo.alt} className="aspect-[4/3] rounded-2xl" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" />)}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
