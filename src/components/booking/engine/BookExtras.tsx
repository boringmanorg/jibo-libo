/**
 * /book extras around the booking engine: where-to-stay picker (New Shillong hostel, Shnonpedeng partner camp), the full property gallery, the
 * XTSY brand story and cross-promotions (tours and rentals; different on each step).
 * Copy uses only owner-stated facts and the site's existing tour and rental prices.
 */
import { PhotoRow } from '@/components/v2/PhotoRow';
import { tm } from '@/lib/tm';
import { Photo } from '@/components/v2/primitives';
import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowRight, Images, MapPin, X } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { COVERS, IMG, first } from '@/data/v2Images';
import { ROOM_IMAGES } from '@/config/roomTypes';
import { cn } from '@/lib/utils';
import { BIKE_FROM, CAR_FROM } from '@/data/rentalFleet';
import { CAMP, CAMP_FROM, CAMP_PHOTOS } from '@/data/shnonpedengCamp';
import { CHERRAPUNJI_HOMESTAY as SOHRA } from '@/data/cherrapunjiHomestay';
import { responsiveImage, avifSrcSet } from '@/data/cdnImages';

/** Phone-sized versions of an optimised photo (AVIF first, WebP fallback); plain <img> otherwise. */
function SizedImg({ src, alt, sizes, className, eager }: { src?: string; alt: string; sizes: string; className?: string; eager?: boolean }) {
  const opt = responsiveImage(src);
  const avif = avifSrcSet(opt?.srcSet);
  return (
    <picture className="contents">
      {avif && <source type="image/avif" srcSet={avif} sizes={sizes} />}
      <img src={opt?.src ?? src} srcSet={opt?.srcSet} sizes={opt ? sizes : undefined} width={opt?.w} height={opt?.h} alt={alt}
        loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} decoding="async" className={className} />
    </picture>
  );
}

const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`;

export type BookLocation = 'new-shillong' | 'shnonpedeng';

/** Every XTSY Travellers Hostel photo: property first, then each room's gallery, without repeats. */
export const NEW_SHILLONG_PHOTOS: { src: string; alt: string }[] = (() => {
  const seen = new Set<string>();
  const out: { src: string; alt: string }[] = [];
  const add = (list: string[] | undefined, alt: string) => {
    for (const src of list ?? []) if (src && !seen.has(src)) { seen.add(src); out.push({ src, alt }); }
  };
  add(IMG.property, 'XTSY Travellers Hostel in the pines, New Shillong Township');
  add(ROOM_IMAGES['xtsy-270'], 'Experience by XTSY glass suite');
  add(ROOM_IMAGES['king-double-room'], 'King Room with Mountain View');
  add(ROOM_IMAGES['4-bed-female-only-dorm'], 'Female deluxe dormitory');
  add(ROOM_IMAGES['6-bed-mixed-dorm'], 'Six-bed mixed dormitory');
  add(ROOM_IMAGES['8-bed-mixed-dorm'], 'Eight-bed mixed dormitory');
  add(IMG.bistro, 'TAB Bistro by XTSY on the property');
  return out;
})();

const LOCATIONS: { id: BookLocation; place: string; name: string; line: string; photo: string; stays: string }[] = [
  {
    id: 'new-shillong', place: 'New Shillong', name: 'XTSY Travellers Hostel', photo: IMG.property[0] ?? NEW_SHILLONG_PHOTOS[0]?.src,
    line: 'Mawdiangdiang Road, New Shillong Township. Dorm beds, private rooms and Experience by XTSY, with TAB Bistro on the property.',
    stays: 'Dorms from ₹450, rooms from ₹2,600',
  },
  {
    id: 'shnonpedeng', place: 'Shnonpedeng', name: CAMP.name, photo: CAMP_PHOTOS[0]?.src,
    line: `Riverside tents by the Umngot. ${CAMP.partnerLine}, with breakfast and dinner on request.`,
    stays: `Tents from ${inr(CAMP_FROM)} a person a night`,
  },
];

export function LocationPicker({ onPick }: { onPick: (l: BookLocation) => void }) {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-8" aria-labelledby="where">
      <h1 id="where" className="xt-display text-[clamp(2.75rem,8vw,5.5rem)] leading-[0.9] text-xt-ink">Where would you like to stay?</h1>
      <p className="mt-3 max-w-2xl text-base text-xt-mute">The XTSY hostel in New Shillong, or riverside camping with a trusted accommodation partner. Pick one to see prices.</p>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {LOCATIONS.map((l, li) => (
          <button key={l.id} type="button" onClick={() => onPick(l.id)}
            className="group overflow-hidden rounded-[28px] border border-xt-line bg-[#FFFFFF] text-left transition-shadow hover:shadow-[0_18px_40px_-20px_rgba(31,34,48,.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-xt-ink">
            <div className="relative aspect-[16/10] overflow-hidden">
              <SizedImg src={l.photo} alt={`${l.name}, ${l.place}`} sizes="(max-width: 768px) 100vw, 50vw" eager={li === 0} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
              <span className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-sm font-bold text-xt-ink"><MapPin className="h-4 w-4 text-xt-crimson" aria-hidden />{l.place}</span>
            </div>
            <div className="space-y-2 p-6">
              <p className="xt-display text-4xl leading-none text-xt-ink">{l.name}</p>
              <p className="text-[15px] text-xt-mute">{l.line}</p>
              <div className="flex items-center justify-between gap-3 pt-2">
                <span className="text-sm font-bold text-xt-pine">{l.stays}</span>
                <span className="flex min-h-[48px] items-center gap-2 rounded-full bg-xt-crimson px-5 text-sm font-bold text-white">See stays <ArrowRight className="h-4 w-4" aria-hidden /></span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

/** Photo strip with a "See all photos" gallery. */
export function PhotoStrip({ photos }: { photos: { src: string; alt: string }[] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <div className="-mx-4 mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" aria-label="Photos">
        {photos.slice(0, 12).map((p, i) => (
          <SizedImg key={p.src} src={p.src} alt={p.alt} eager={i === 0} sizes={i === 0 ? '(max-width: 640px) 82vw, 46vw' : '(max-width: 640px) 72vw, 34vw'}
            className={cn('h-60 shrink-0 snap-start rounded-[28px] object-cover sm:h-80', i === 0 ? 'w-[82%] sm:w-[46%]' : i % 2 ? 'w-[64%] sm:w-[26%]' : 'w-[72%] sm:w-[34%]')} />
        ))}
      </div>
      {photos.length > 1 && (
        <button type="button" onClick={() => setOpen(true)}
          className="absolute bottom-6 right-2 flex min-h-[48px] items-center gap-2 rounded-full bg-white/95 px-4 text-sm font-bold text-xt-ink shadow-md sm:right-0">
          <Images className="h-4 w-4" aria-hidden /> See all {photos.length} photos
        </button>
      )}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[92vh] max-w-5xl overflow-y-auto rounded-[28px] border-xt-line bg-xt-sand p-4 sm:p-6">
          <div className="flex items-center justify-between">
            <DialogTitle className="xt-display text-3xl font-normal text-xt-ink">All photos</DialogTitle>
            <button type="button" onClick={() => setOpen(false)} className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-xt-oat" aria-label="Close photos"><X className="h-5 w-5" /></button>
          </div>
          <div className="mt-3 columns-1 gap-3 sm:columns-2 lg:columns-3">
            {photos.map((p) => <img key={p.src} src={p.src} alt={p.alt} loading="lazy" className="mb-3 w-full break-inside-avoid rounded-2xl" />)}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

const FAMILY = [
  { name: 'XTSY Travellers Hostel', line: 'Dorms and private rooms in the pines of New Shillong Township, with a bonfire every night for in-house guests.', to: '/stays/hostel-booking', img: COVERS.home, peek: 'album:hostel' },
  { name: 'Experience by XTSY', line: 'A glass suite for two on the same property. Sky visibility depends on the weather.', to: '/stays/experience-by-xtsy', img: IMG.suite[1], peek: 'album:experience' },
  { name: CAMP.name, line: 'Riverside camping beside the Umngot at Shnonpedeng. Check availability with the XTSY desk on WhatsApp.', to: '/stays/campsite-dawki', img: CAMP_PHOTOS[0]?.src, peek: 'album:shnonpedeng' },
  { name: SOHRA.name, line: 'A wood-panelled room for two in Sohra (Cherrapunji). See the rooms and check availability on WhatsApp.', to: '/stays/cherrapunji-homestay', img: SOHRA.photos[1].src, peek: 'album:sohra' },
  { name: 'TAB Bistro by XTSY', line: 'Breakfast from 8:45 AM and dinner from 4:30 PM, on the property and on Zomato and Swiggy.', to: '/tab-bistro', img: first(IMG.bistro), peek: 'album:tab-bistro' },
];

export function BrandStory() {
  return (
    <section className="px-4 pt-4 sm:px-8 lg:px-14" aria-labelledby="brand-story">
      <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr] lg:items-end">
        <h2 id="brand-story" className="xt-display text-[clamp(2.5rem,6vw,4.5rem)] leading-[0.9] text-xt-ink">Made in Meghalaya, many ways in</h2>
        <p className="text-[15px] leading-relaxed text-xt-mute">
          XTSY is built in Meghalaya by XTSY Ventures Private Limited, a travel-tech company. The hostel in New Shillong is where we host travellers,
          learn how people explore the Northeast, and build the booking software you are using now. We work alongside local homestays and
          restaurants rather than against them; TAB Bistro’s menu leaves local dishes to local kitchens.
        </p>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FAMILY.map((f) => (
          <Link key={f.name} to={f.to} className="group flex flex-col overflow-hidden rounded-[20px] bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-xt-ink">
            <Photo afterLoad src={f.img} alt={f.name} peek={f.peek} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="aspect-[4/3] w-full" />
            <PhotoRow kind="original" peek={f.peek} className="px-4" />
            <div className="space-y-1.5 p-4">
              <p className="m-0 text-[19px] font-extrabold leading-tight text-xt-ink">{tm(f.name)}</p>
              <p className="text-sm text-xt-mute">{f.line}</p>
            </div>
          </Link>
        ))}
        <Link to="/gallery" className="flex min-h-[240px] flex-col justify-between gap-6 rounded-[20px] bg-xt-pine p-6 text-xt-paper hover:text-xt-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-xt-ink">
          <span className="xt-display text-[40px] leading-[0.95]">See every real photo</span>
          <span className="flex flex-col gap-4 text-[15px] leading-relaxed">Rooms, balconies, bathrooms, the terrace, the camp, House of XTSY, Sohra and TAB Bistro, all in one gallery.<span className="flex h-12 items-center self-start rounded-full bg-white px-6 text-[15px] font-extrabold text-xt-ink">Open the gallery</span></span>
        </Link>
      </div>
    </section>
  );
}

type Promo = { kicker: string; title: string; line: string; price: string; cta: string; img: string; to?: string; onClick?: () => void };

const STEP_ONE_PROMOS: Promo[] = [
  {
    kicker: 'Private tour', title: 'Meghalaya on your own dates', img: IMG.nohkalikai,
    line: 'A private tour from Guwahati for you and your own companions, with a car and driver.',
    price: 'Priced per person', cta: 'See the tours', to: '/tours/meghalaya-tour-packages',
  },
  {
    kicker: 'Self-drive', title: 'Drive Meghalaya yourself', img: IMG.laitlum,
    line: 'Self-drive cars for Assam and Meghalaya, picked up free at Guwahati Railway Station or Airport, with 24/7 roadside support. Driver on request.',
    price: `From ${inr(CAR_FROM)} a day, no km limit`, cta: 'See cars', to: '/tours/xtsy-rentals',
  },
];

const STEP_TWO_PROMOS: Promo[] = [
  {
    kicker: 'Bike rental', title: 'Ride a Royal Enfield', img: IMG.royalEnfield,
    line: 'Pick up a Royal Enfield for Meghalaya’s hill roads, with roadside support across Assam and Meghalaya.',
    price: `From ${inr(BIKE_FROM)} a day`, cta: 'See bikes', to: '/tours/xtsy-rentals',
  },
  {
    kicker: 'Custom trip', title: 'Plan the days around your stay', img: IMG.rootBridge,
    line: 'Tell the XTSY desk your dates and interests; Voyage by XTSY turns it into a tour with transport.',
    price: 'Free to plan', cta: 'Plan a trip', to: '/tours/plan-trip-with-ai',
  },
];

export function Promotions({ step }: { step: 1 | 2 }) {
  const promos = step === 1 ? STEP_ONE_PROMOS : STEP_TWO_PROMOS;
  return (
    <section className="mx-auto mt-16 max-w-6xl px-4" aria-labelledby={`promos-${step}`}>
      <h2 id={`promos-${step}`} className="xt-display text-4xl text-xt-ink">{tm(step === 1 ? 'Make a trip of it' : 'Before you go')}</h2>
      <div className="mt-5 grid gap-5 md:grid-cols-2">
        {promos.map((p) => {
          const body = (
            <>
              <div className="relative h-full min-h-48 sm:w-2/5 sm:shrink-0">
                <SizedImg src={p.img} alt="" sizes="(max-width: 640px) 100vw, 40vw" className="absolute inset-0 h-full w-full object-cover" />
                <span className="absolute left-3 top-3 rounded-full bg-xt-ink px-3 py-1 text-xs font-bold text-xt-sand">{p.kicker}</span>
              </div>
              <div className="flex flex-1 flex-col gap-2 p-5">
                <p className="xt-display text-3xl leading-none text-xt-sand">{p.title}</p>
                <p className="text-sm text-xt-fog">{p.line}</p>
                <p className="mt-auto pt-2 text-sm font-bold text-white">{p.price}</p>
                <span className="mt-2 flex min-h-[48px] w-fit items-center gap-2 rounded-full bg-xt-crimson px-5 text-sm font-bold text-white">{p.cta} <ArrowRight className="h-4 w-4" aria-hidden /></span>
              </div>
            </>
          );
          const cls = 'flex flex-col overflow-hidden rounded-[28px] bg-xt-night text-left sm:flex-row focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-xt-crimson';
          return p.to ? (
            <Link key={p.title} to={p.to} className={cls}>{body}</Link>
          ) : (
            <button key={p.title} type="button" onClick={p.onClick} className={cls}>{body}</button>
          );
        })}
      </div>
    </section>
  );
}
