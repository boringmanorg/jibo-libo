/**
 * /stays/campsite-dawki — Shnonpedeng riverside camping (the URL is kept for existing links).
 * The camp is an XTSY franchise accommodation partner; the partner runs the camp and its meals,
 * and the XTSY desk takes the booking. Prices come from src/data/shnonpedengCamp.ts.
 */
import { PageShell, PageHero, Btn, Section, H2, PriceCards, FaqList, PAD } from '@/components/v2/blocks';
import { Photo, waLink } from '@/components/v2/primitives';
import { CAMP, CAMP_MEALS, CAMP_PHOTOS, CAMP_PLANS, CAMP_SEARCH } from '@/data/shnonpedengCamp';

const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`;

const FAQS = [
  { q: 'Where is the camp?', a: `${CAMP.where}. Tell the XTSY desk your dates and it shares directions, or arranges a ride from New Shillong.` },
  { q: 'Who runs the camp?', a: `${CAMP.name} is an XTSY franchise accommodation partner. The partner runs the camp and its meals; it is not run by TAB Bistro or XTSY Travellers Hostel. You book through the XTSY desk, which stays your contact.` },
  { q: 'What does a tent cost?', a: `A full tent for two is ${inr(CAMP_PLANS.tent.price)} a night, with camping and bonfire. A solo traveller can take one bed space in a shared two-person tent for ${inr(CAMP_PLANS.bed.price)} a person a night.` },
  { q: 'Can I add meals?', a: `Yes, add them with your booking. Choose a breakfast and dinner combo at ${inr(CAMP_MEALS.combo.price)}, breakfast only at ${inr(CAMP_MEALS.breakfast.price)}, or vegetarian dinner only at ${inr(CAMP_MEALS.dinnerVeg.price)}, per person. The partner prepares the meals.` },
  { q: 'What is the cancellation policy?', a: 'Bookings are non-refundable. You can change your dates once, if you ask at least 14 days before check-in, subject to availability.' },
];

export default function CampsiteV2() {
  const wa = waLink(`Hi XTSY! Please check availability for ${CAMP.name}. Dates: … Full tents: … Bed spaces: … Meals: breakfast & dinner combo / breakfast only / veg dinner only`);
  return (
    <>
      <PageShell bar={{ label: 'Check availability on WhatsApp', to: wa, note: CAMP.name }} cta={{ title: 'Pitch up by the Umngot.', sub: 'Pick your tent and meals, then send the request to the desk on WhatsApp.', bookTo: wa, bookLabel: 'Check availability on WhatsApp' }}>
        <PageHero
          bg="#2F4A3F"
          fg="#EAF0EA"
          muted="#C8D6CC"
          eyebrowColor="#F2B8C2"
          eyebrow={`${CAMP.name} · ${CAMP.partnerLine}`}
          title={CAMP.name}
          text={`Riverside tents at Shnonpedeng with a bonfire in the evening. ${CAMP.name} is an XTSY franchise accommodation partner: the partner runs the camp and its kitchen, and the XTSY desk takes your booking and stays your contact.`}
          actions={<><Btn to={wa} className="h-auto min-h-14 whitespace-normal py-3 text-center">Check availability on WhatsApp</Btn></>}
          media={<Photo src={CAMP_PHOTOS[0]?.src} alt={CAMP_PHOTOS[0]?.alt ?? 'Riverside tents on the Umngot'} eager tone="slate" className="aspect-[628/560] rounded-[32px]" />}
        />

        <Section id="packages">
          <H2 eyebrow="Per night">Pick your tent</H2>
          <PriceCards
            cards={[
              { t: CAMP_PLANS.tent.title, price: inr(CAMP_PLANS.tent.price), text: `${CAMP_PLANS.tent.line} Price is ${CAMP_PLANS.tent.unit}.`, hot: true, cta: <Btn to={wa} className="h-auto min-h-14 w-full whitespace-normal py-3 text-center">Check availability on WhatsApp</Btn> },
              { t: CAMP_PLANS.bed.title, price: inr(CAMP_PLANS.bed.price), text: `${CAMP_PLANS.bed.line} Price is ${CAMP_PLANS.bed.unit}.`, cta: <Btn to={wa} kind="outline" className="h-auto min-h-14 w-full whitespace-normal py-3 text-center">Check availability on WhatsApp</Btn> },
            ]}
          />
          <div className="xt-reveal flex flex-col gap-3 rounded-3xl bg-xt-cream p-7">
            <span className="text-[15px] font-extrabold">Meals, added with your booking</span>
            <div className="flex flex-wrap gap-2">
              {Object.values(CAMP_MEALS).map((m) => <span key={m.id} className="rounded-full bg-white px-4 py-2 text-[14px] font-bold">{m.title} {inr(m.price)}</span>)}
            </div>
            <p className="m-0 text-[14px] text-xt-mute">Per person. {CAMP.mealsNote}</p>
          </div>
        </Section>

        <section className={`${PAD} grid gap-6 pb-16 sm:grid-cols-3`}>
          {CAMP_PHOTOS.slice(0, 6).map((p, i) => (
            <Photo key={p.src} src={p.src} alt={p.alt} tone={(['pine', 'slate', 'sand'] as const)[i % 3]} className="xt-reveal aspect-[421/300] rounded-3xl" />
          ))}
        </section>

        <Section id="camp-planning">
          <H2 eyebrow="Before you travel">Shnonpedeng camping near Dawki</H2>
          <p className="text-[17px] leading-relaxed text-xt-mute">{CAMP_SEARCH.planning}</p>
          <p className="text-[15px] leading-relaxed text-xt-mute">Availability is checked by the XTSY desk on WhatsApp, not shown live online. Send your dates, full tents or bed spaces and meal choices. River activities are not listed as included in the tent price.</p>
          <p className="text-[15px] leading-relaxed"><a className="inline-flex min-h-12 items-center font-bold underline" href={CAMP_SEARCH.source.url} target="_blank" rel="noopener noreferrer">{CAMP_SEARCH.source.label}</a>. This source describes the destination, not an endorsement or listing of this camp. Property prices and photographs are supplied by XTSY and the camp partner.</p>
          <p className="text-[15px] leading-relaxed"><a className="inline-flex min-h-12 items-center font-bold underline" href={CAMP_SEARCH.villageMap} target="_blank" rel="noopener noreferrer">Shnongpdeng village on Google Maps</a>. This pin marks the village, not the exact tent location. Ask the XTSY desk for the camp pin before arrival.</p>
          <Btn to="/stays" kind="outline">Compare XTSY stays</Btn>
        </Section>
        <FaqList faqs={FAQS} />
      </PageShell>
    </>
  );
}
