import { PhotoRow } from '@/components/v2/PhotoRow';
import { tm } from '@/lib/tm';
import { tourCoverKey } from '@/data/tourCover';
import { photoFile } from '@/data/photoLibrary';
import { TripPriceTable } from '@/components/v2/TripPriceTable';
import { WaAnchor } from '@/components/WaAnchor';
import { defaultExclusions, defaultInclusions, faqsFor, planOf } from '@/data/tourFaqs';
/**
 * /tours/$slug — tour package detail (redesign). Same data, schema, booking
 * modal and permit advisory as before; only the presentation changed.
 */
import { useState, useMemo, useEffect } from 'react';
import { useParams, useLocation, Link } from '@/lib/router-compat';
import NotFound from '@/pages/NotFound';
import SEOHead from '@/components/SEOHead';
import TourBookingModal from '@/components/TourBookingModal';
import TourPermitAdvisory from '@/components/TourPermitAdvisory';
import { getAllTours, mergeItinerary, type TourPackage } from '@/data/travelData';
import { getSignaturePackageBySlug, signaturePackageToTourPackage, upcomingDepartures, type SignaturePackage } from '@/data/signaturePackages';
import { mealsExtra } from '@/data/meghalayaRates';
import { DRIVING_EXCLUSION, DRIVING_HOURS, hasDriver } from '@/data/drivingHours';
import { partnerStaysFor } from '@/data/partnerStays';
import { useApp } from '@/contexts/AppContext';
import { photosByDay } from '@/data/tourRealPhotos';
import { PageShell, Breadcrumbs, PAD } from '@/components/v2/blocks';
import { Photo, PhotoCaption, waLink } from '@/components/v2/primitives';
import { CardPhoto, CoverPhoto } from '@/components/v2/CoverPhoto';
import { RealPhotos } from '@/components/v2/RealPhotos';
import { GOOGLE_RATING } from '@/data/brandFacts';

const toSlug = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
type Tab = 'overview' | 'itinerary' | 'inclusions' | 'faqs';

export default function TourDetailV2() {
  const { slug } = useParams<{ slug: string }>();
  const location = useLocation();
  const { currency, formatPrice } = useApp();
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [tab, setTab] = useState<Tab>('overview');

  const tour = useMemo(() => {
    const navState = location.state as { tour?: TourPackage } | null | undefined;
    if (navState?.tour) return navState.tour;
    const found = getAllTours().find((t) => toSlug(t.title) === slug);
    if (found) return mergeItinerary(found);
    const sig = slug ? getSignaturePackageBySlug(slug) : undefined;
    return sig ? signaturePackageToTourPackage(sig) : null;
  }, [slug, location.state]);

  useEffect(() => { window.scrollTo(0, 0); }, [slug]);

  if (!tour) return <NotFound />;

  // One real photo per day, where the day visits a place with a photo of its own.
  const dayPhotos = photosByDay(tour.itinerary ?? []);
  const ownCover = tourCoverKey(tour, slug);
  const schemaImages = [ownCover ? `https://xtsy.one${photoFile(ownCover)}` : tour.image];
  const basePrice = parseInt(tour.price.replace(/[^\d]/g, ''));
  // Tours quoted per trip carry price "On request" (no digits): no per-person figure, no booking calculator.
  const onRequest = !Number.isFinite(basePrice);
  const displayPrice = onRequest ? 'Price on request' : (tour.fixedPrice || currency.code === 'INR') ? tour.price : formatPrice(basePrice);

  // Defaults for tours without their own lists (10 Dec 2026): the XTSY tour model (hotels, vehicle
  // with driver, breakfast) instead of the old generic "all meals, guide, all entry fees" claims.
  const inclusions = tour.inclusions ?? defaultInclusions(tour);
  const driver = hasDriver(tour.title) && !tour.ownTransport;
  const exclusions = [...(tour.exclusions ?? defaultExclusions(tour)), ...(driver ? [DRIVING_EXCLUSION] : [])];
  const faqs = faqsFor(tour, (slug && getSignaturePackageBySlug(slug)?.pickupDrop) || tour.pickupDrop);

  const tourUrl = `https://xtsy.one/tours/${slug}`;
  const numericPrice = parseInt(tour.price.replace(/[^\d]/g, '')) || undefined;
  const tourSchema = {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: tour.title,
    description: tour.description,
    image: schemaImages,
    url: tourUrl,
    touristType: tour.category,
    ...(tour.itinerary?.length
      ? { itinerary: { '@type': 'ItemList', numberOfItems: tour.itinerary.length, itemListElement: tour.itinerary.map((day, i) => ({ '@type': 'ListItem', position: i + 1, name: day.title })) } }
      : {}),
    provider: { '@type': 'TravelAgency', name: 'XTSY Travel', url: 'https://xtsy.one/tours' },
    ...(numericPrice ? { offers: { '@type': 'Offer', price: numericPrice, priceCurrency: 'INR', availability: 'https://schema.org/InStock', url: tourUrl } } : {}),
  };
  const tourBreadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://xtsy.one/' },
      { '@type': 'ListItem', position: 2, name: 'Tours', item: 'https://xtsy.one/tours' },
      { '@type': 'ListItem', position: 3, name: tour.title, item: tourUrl },
    ],
  };
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };

  const plan = planOf(tour);
  const where = tour.dormWhere === '' ? '' : ` in ${tour.dormWhere ?? 'Shillong'}`;
  // The second price: private rooms instead of dorm beds, or Experience by XTSY for couples.
  const alt = tour.suitePrice
    ? tour.suiteOption
      ? { price: tour.suitePrice, short: `with ${tour.suiteOption.name}`, label: `With ${tour.suiteOption.name}`, base: `${tour.suiteOption.standard}, 2 guests` }
      : { price: tour.suitePrice, short: 'with Experience by XTSY', label: 'With Experience by XTSY in Shillong', base: 'Private rooms, 2 guests' }
    : tour.roomPrice && tour.roomPrice !== tour.price
      ? { price: tour.roomPrice, short: 'with private rooms', label: 'With private rooms', base: plan?.basis === 1 ? `Dorm bed${where}, self-drive, 1 guest` : `Dorm beds${where}, private cab, 4 guests` }
      : undefined;
  const mealsLine = tour.mealsNote ? tour.mealsNote : 'Not included; add on request';
  const meals = tour.mealsNote ? `meals: ${tour.mealsNote[0].toLowerCase()}${tour.mealsNote.slice(1)}` : 'meals extra';
  const priced = onRequest
    ? 'priced on request (quoted for your dates and group)'
    : tour.suiteOption && alt
      ? `priced at ${displayPrice} per person with private rooms, or ${alt.price} ${alt.short} (2 guests, ${meals})`
      : tour.suitePrice && alt
        ? `priced at ${displayPrice} per person with a private room and a private cab, or ${alt.price} with Experience by XTSY on the Shillong nights (2 guests, ${meals})`
        : plan
          ? `priced at ${displayPrice} per person for ${plan.basis === 1 ? `1 guest on a self-drive Royal Enfield` : '4 guests with a private cab'}${alt ? ` and ${plan.basis === 1 ? 'a dorm bed' : 'dorm beds'}${where}, or ${alt.price} with private rooms` : ''} (${meals})`
          : `priced from ${displayPrice} per person`;
  const answerBlock = `${tour.title} is ${/^(8|11|18)\b/.test(tour.duration) ? 'an' : 'a'} ${tour.duration} ${tour.category} tour in ${tour.location} ${priced}. ${plan ? 'The price changes with your party size, room type and transport. ' : ''}It is rated ${tour.difficulty} difficulty and runs best in ${tour.bestSeason}. ${onRequest ? 'Hotels, vehicles and guides are included, with XTSY as your single point of contact.' : 'Booked direct with XTSY, with stays and transport arranged by the desk; see Inclusions for what this tour covers.'}`;
  const quickFacts = [
    { label: onRequest ? 'Price' : 'Price (per person)', value: onRequest ? 'On request' : displayPrice },
    ...(alt ? [{ label: alt.label, value: alt.price }] : []),
    ...(mealsExtra(tour.exclusions) ? [{ label: 'Meals', value: mealsLine }] : []),
    ...(tour.pickupDrop ? [{ label: /^Starts/.test(tour.pickupDrop) ? 'Route' : 'Starts and ends in', value: tour.pickupDrop }] : []),
    ...(driver ? [{ label: 'Driving hours', value: `${DRIVING_HOURS}; earlier or later may cost extra` }] : []),
    { label: 'Duration', value: tour.duration },
    { label: 'Location', value: tour.location },
    { label: 'Difficulty', value: tour.difficulty },
    { label: 'Best season', value: tour.bestSeason },
    ...(tour.groupSize ? [{ label: 'Group size', value: tour.groupSize }] : []),
    { label: 'Category', value: String(tour.category) },
    { label: 'Booking', value: 'Direct with XTSY — no OTA commission' },
  ];
  const enquire = waLink(`Hi! I'm interested in "${tour.title}" (${tour.duration}). Can you share more details?`);
  const tabs: { id: Tab; label: string }[] = [
    { id: 'overview', label: 'Overview' },
    { id: 'itinerary', label: 'Itinerary' },
    { id: 'inclusions', label: 'Inclusions' },
    { id: 'faqs', label: 'FAQs' },
  ];

  return (
    <>
      <SEOHead
        structuredDataOnly
        title={onRequest ? `${tour.title} — ${tour.duration} | XTSY Travel` : `${tour.title} — ${tour.duration} from ${displayPrice} | XTSY Travel`}
        description={`${tour.description}`.slice(0, 155)}
        keywords={`${tour.title}, ${tour.location} tour, ${tour.category} tour, ${tour.duration} Meghalaya package, XTSY Travel`}
        canonicalUrl={tourUrl}
      />
      <PageShell bar={onRequest ? { label: 'Get a quote', to: enquire, note: 'Price on request' } : { label: 'Book this tour', onClick: () => setIsBookingOpen(true), note: `${displayPrice} per person` }} cta={{ title: 'Want it your way?', sub: 'Every itinerary can change. Tell a travel expert your dates and pace on WhatsApp.', bookTo: '/tours/plan-trip-with-ai', bookLabel: 'Build a trip with AI' }}>
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Tours', to: '/tours' }, { label: tour.title }]} />

        <section className={`${PAD} grid items-end gap-8 py-10 lg:grid-cols-12 lg:py-14`}>
          <div className="flex flex-col gap-5 lg:col-span-7">
            <div className="xt-in flex flex-wrap gap-2">
              <span className="rounded-full bg-xt-slate px-3.5 py-1.5 text-[13px] font-extrabold capitalize text-xt-paper">{tour.category}</span>
              <span className="rounded-full bg-xt-sand px-3.5 py-1.5 text-[13px] font-extrabold">{tour.difficulty}</span>
              {tour.exclusive && <span className="rounded-full bg-xt-crimson px-3.5 py-1.5 text-[13px] font-extrabold text-white">XTSY™ Exclusive</span>}
            </div>
            <h1 className="xt-in xt-d1 xt-display m-0 text-[52px] leading-[0.9] sm:text-[80px]">{tm(tour.h1 || tour.title)}</h1>
            <div className="xt-in xt-d2 flex flex-wrap gap-x-5 gap-y-2 text-[15px] font-bold text-xt-mute">
              <span>XTSY Travellers Hostel: {GOOGLE_RATING.label}</span>
              <span>{tour.location}</span>
              <span>{tour.duration}</span>
              {tour.groupSize && <span>{tour.groupSize}</span>}
              <span>Best: {tour.bestSeason}</span>
            </div>
            <div className="xt-in xt-d3 flex flex-wrap items-center gap-3">
              {onRequest
                ? <WaAnchor href={enquire} className="xt-btn flex h-12 items-center rounded-full bg-xt-crimson px-6 text-[15px] font-extrabold text-white hover:text-white">Get a quote</WaAnchor>
                : <button type="button" onClick={() => setIsBookingOpen(true)} className="xt-btn flex h-12 items-center rounded-full bg-xt-crimson px-6 text-[15px] font-extrabold text-white">Book this tour</button>}
              <span className="text-[15px] font-extrabold">{onRequest ? 'Price on request' : `${displayPrice} per person${alt ? ` · ${alt.price} ${alt.short}` : ''}`}</span>
            </div>
          </div>
          <div className="lg:col-span-5">
            <CoverPhoto photo={tourCoverKey(tour, slug)} sizes="(max-width: 768px) 100vw, 50vw" className="aspect-[4/3] rounded-[28px]" figureClassName="xt-in xt-d2" />
          </div>
        </section>

        <section className={`${PAD} grid gap-10 pb-16 lg:grid-cols-12`}>
          <div className="flex min-w-0 flex-col gap-8 lg:col-span-8">
            <section aria-label="Quick answer" className="xt-reveal rounded-3xl bg-xt-blush p-6">
              <h2 className="xt-eyebrow m-0 mb-2 text-[14px]">In short</h2>
              <p className="m-0 text-[16px] leading-relaxed">{answerBlock}</p>
            </section>

            {slug && getSignaturePackageBySlug(slug)?.departures && <Departures pkg={getSignaturePackageBySlug(slug)!} onBook={() => setIsBookingOpen(true)} />}
            {slug && getSignaturePackageBySlug(slug)?.departures && <WhereYouStay slug={slug} />}

            <section aria-labelledby="tour-facts-heading" className="xt-reveal overflow-hidden rounded-3xl bg-white">
              <h2 id="tour-facts-heading" className="xt-display m-0 px-6 pt-6 text-[32px] leading-none">{tour.title} at a glance</h2>
              <dl className="m-0 mt-4">
                {quickFacts.map((f) => (
                  <div key={f.label} className="grid grid-cols-2 gap-4 border-t border-xt-cream px-6 py-3 text-[15px]">
                    <dt className="font-bold text-xt-mute">{f.label}</dt>
                    <dd className="m-0 font-extrabold">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            {plan && <TripPriceTable plan={plan} />}

            <TourPermitAdvisory location={tour.location} title={tour.title} />

            <div>
              <div role="tablist" aria-label="Tour details" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
                {tabs.map((t) => (
                  <button key={t.id} id={`tab-${t.id}`} type="button" role="tab" aria-selected={tab === t.id} aria-controls={`panel-${t.id}`} tabIndex={tab === t.id ? 0 : -1} onClick={() => setTab(t.id)} className={`xt-chip h-11 shrink-0 rounded-full border-[1.5px] px-5 text-[15px] font-extrabold ${tab === t.id ? 'border-xt-slate bg-xt-slate text-xt-paper' : 'border-xt-stone text-xt-ink'}`}>{t.label}</button>
                ))}
              </div>

              {/* Every panel stays in the server HTML (inactive ones are hidden) so search engines and AI
                  assistants can read the itinerary, inclusions and FAQs — and the FAQ schema matches the page. */}
              <div className="mt-6">
                <div role="tabpanel" id="panel-overview" aria-labelledby="tab-overview" hidden={tab !== 'overview'}>
                  <div className="flex flex-col gap-5">
                    <p className="m-0 text-[17px] leading-relaxed text-xt-mute">{tour.description}</p>
                    <h3 className="m-0 text-[20px] font-extrabold">Tour highlights</h3>
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      {tour.highlights.map((h) => <div key={h} className="rounded-2xl bg-white px-4 py-3 text-[15px] font-semibold">✓ {h}</div>)}
                    </div>
                    <RealPhotos places={[...tour.highlights, ...(tour.itinerary ?? []).flatMap((d) => [d.title, ...d.activities])]} />
                  </div>
                </div>

                <div role="tabpanel" id="panel-itinerary" aria-labelledby="tab-itinerary" hidden={tab !== 'itinerary'}>{(tour.itinerary && tour.itinerary.length > 0 ? (
                  <ol className="m-0 flex list-none flex-col gap-4 p-0">
                    {tour.itinerary.map((day, i) => (
                      <li key={i} className="relative rounded-3xl bg-white p-6 pl-20">
                        <span className="absolute left-6 top-6 flex h-10 w-10 items-center justify-center rounded-full bg-xt-crimson font-display text-[20px] text-white">{i + 1}</span>
                        <div className="flex flex-wrap items-center gap-2 text-[13px] font-extrabold text-xt-mute">
                          <span>{day.day}</span>{day.route && <span>· {day.route}</span>}
                        </div>
                        <h4 className="m-0 mt-1 text-[18px] font-extrabold">{tm(day.title)}</h4>
                        <ul className="m-0 mt-2 flex list-disc flex-col gap-1 pl-5 text-[15px] text-xt-mute">
                          {day.activities.map((act, j) => <li key={j}>{act}</li>)}
                        </ul>
                        {dayPhotos[i] && (
                          <figure className="m-0 mt-4 flex max-w-[460px] flex-col gap-1">
                            <Photo src={dayPhotos[i]!.photo.src} alt={dayPhotos[i]!.caption} tone="pine" className="aspect-[16/9] rounded-[14px]" sizes="(max-width: 640px) 70vw, 460px" />
                            <figcaption className="flex flex-col gap-0.5"><span className="text-[14px] font-bold">{dayPhotos[i]!.caption}</span><PhotoCaption src={dayPhotos[i]!.photo.src} /></figcaption>
                          </figure>
                        )}
                        {day.overnight && <p className="m-0 mt-2 text-[14px] font-bold text-xt-crimson">Overnight: {day.overnight}</p>}
                      </li>
                    ))}
                  </ol>
                ) : (
                  <div className="flex flex-col items-start gap-3 rounded-3xl bg-white p-8">
                    <p className="m-0 text-[16px] text-xt-mute">Detailed day-by-day itinerary available on request.</p>
                    <WaAnchor href={waLink(`Hi! I'd like the detailed itinerary for "${tour.title}"`)} className="xt-btn flex h-12 items-center rounded-full border-[1.5px] border-xt-ink px-6 text-[15px] font-extrabold text-xt-ink hover:text-xt-ink">Request itinerary</WaAnchor>
                  </div>
                ))}</div>

                <div role="tabpanel" id="panel-inclusions" aria-labelledby="tab-inclusions" hidden={tab !== 'inclusions'}>
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="rounded-3xl bg-white p-6">
                      <h3 className="m-0 mb-3 text-[18px] font-extrabold">What’s included</h3>
                      <ul className="m-0 flex list-none flex-col gap-2 p-0 text-[15px]">{inclusions.map((x) => <li key={x}>✓ {x}</li>)}</ul>
                    </div>
                    <div className="rounded-3xl bg-xt-cream p-6">
                      <h3 className="m-0 mb-3 text-[18px] font-extrabold">Not included</h3>
                      <ul className="m-0 flex list-none flex-col gap-2 p-0 text-[15px] text-xt-mute">{exclusions.map((x) => <li key={x}>✕ {x}</li>)}</ul>
                    </div>
                  </div>
                </div>

                <div role="tabpanel" id="panel-faqs" aria-labelledby="tab-faqs" hidden={tab !== 'faqs'}>
                  <div className="flex flex-col gap-3">
                    {faqs.map((f) => (
                      <div key={f.q} className="rounded-2xl bg-white px-6 py-4">
                        <h3 className="m-0 text-[16px] font-extrabold">{tm(f.q)}</h3>
                        <p className="m-0 mt-2 text-[15px] leading-relaxed text-xt-mute">{f.a}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <p className="m-0 text-[13px] text-xt-mute">XTSY Travellers Hostel is in New Shillong Township. What this tour covers is listed under Inclusions, with XTSY as your single point of contact. <Link to="/tours" className="font-bold text-xt-crimson">All tours</Link></p>
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-28 flex flex-col gap-4 rounded-[28px] bg-xt-ink p-7 text-xt-paper">
              {onRequest ? (
                <>
                  <span className="text-[13px] font-bold text-xt-fog">Private trip</span>
                  <span className="font-display text-[44px] leading-none">Price on request</span>
                  <span className="text-[14px] text-xt-fog">Quoted for your dates, group size and hotel category.</span>
                </>
              ) : (
                <>
                  <span className="text-[13px] font-bold text-xt-fog">{plan ? (plan.basis === 1 ? 'For 1 guest' : 'For 4 guests') : tour.suitePrice ? 'For 2 guests' : 'Starting from'}</span>
                  <span className="font-display text-[52px] leading-none">{displayPrice}<span className="ml-1 font-sans text-[14px] font-semibold text-xt-fog">/person</span></span>
                  {alt && <span className="text-[14px] text-xt-fog">{alt.base}. {alt.label}: <strong className="text-xt-paper">{alt.price}</strong>. {tour.mealsNote ? `${tour.mealsNote}.` : 'Meals on request.'}</span>}
                </>
              )}
              <div className="flex flex-col gap-1.5 text-[14px] text-xt-fog">
                <span>{tour.duration}</span><span>{tour.location}</span><span>Best: {tour.bestSeason}</span>{tour.groupSize && <span>{tour.groupSize}</span>}
              </div>
              {onRequest ? (
                <WaAnchor href={enquire} className="xt-btn flex h-14 items-center justify-center rounded-full bg-xt-crimson text-[16px] font-extrabold text-white hover:text-white">Get a quote on WhatsApp</WaAnchor>
              ) : (
                <>
                  <button type="button" onClick={() => setIsBookingOpen(true)} className="xt-btn h-14 rounded-full bg-xt-crimson text-[16px] font-extrabold text-white">Book this tour</button>
                  <WaAnchor href={enquire} className="xt-btn flex h-12 items-center justify-center rounded-full border-[1.5px] border-xt-paper text-[15px] font-extrabold text-xt-paper hover:text-xt-paper">Enquire on WhatsApp</WaAnchor>
                </>
              )}
              <ul className="m-0 flex list-none flex-col gap-1.5 border-t border-[#383D52] p-0 pt-4 text-[13px] text-xt-fog">
                {(onRequest ? ['Private trip on your dates', 'Itinerary can be adjusted', 'Booking amount non-refundable once confirmed'] : ['Confirmation from the desk on WhatsApp', 'One date change allowed · booking amount non-refundable', 'Invoice for your booking']).map((s) => <li key={s}>✓ {s}</li>)}
              </ul>
            </div>
          </aside>
        </section>
        <RelatedTours current={tour} currentSlug={slug ?? ''} />
      </PageShell>
      <TourBookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} tourPackage={tour} />
    </>
  );
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/** Fixed departures. Dates are worked out in the browser after load, so the server and client
 *  render the same markup; the weekly rule itself is in the server HTML. */
function Departures({ pkg, onBook }: { pkg: SignaturePackage; onBook: () => void }) {
  const [dates, setDates] = useState<string[]>([]);
  useEffect(() => { setDates(upcomingDepartures(pkg, new Date(), 8)); }, [pkg]);
  const dep = pkg.departures!;
  const day = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][dep.weekday];
  const first = MONTHS[dep.months[0] - 1];
  const last = MONTHS[dep.months[dep.months.length - 1] - 1];
  return (
    <section aria-labelledby="departures-heading" className="xt-reveal rounded-3xl bg-white p-6">
      <h2 id="departures-heading" className="xt-display m-0 text-[32px] leading-none">Next departures</h2>
      <p className="m-0 mt-3 text-[15px] leading-relaxed text-xt-mute">
        Departs every {day}, {first} to {last}, from {pkg.pickupDrop}. Book one seat and travel with the other guests on that date; there is no minimum group size.
      </p>
      {dates.length > 0 && (
        <ul className="m-0 mt-4 grid list-none grid-cols-2 gap-2 p-0 sm:grid-cols-4">
          {dates.map((d) => (
            <li key={d} className="rounded-xl border border-xt-line px-3 py-2 text-[14px] font-bold">
              {new Date(`${d}T00:00:00Z`).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })}
            </li>
          ))}
        </ul>
      )}
      <button type="button" onClick={onBook} className="xt-btn mt-4 flex h-12 items-center rounded-full bg-xt-crimson px-6 text-[15px] font-extrabold text-white">Book a seat</button>
    </section>
  );
}

/** Where guests sleep on a fixed-departure trip: the hostel, then hotels included in the tour. */
function WhereYouStay({ slug }: { slug: string }) {
  const partners = partnerStaysFor(slug);
  return (
    <section aria-labelledby="where-you-stay" className="xt-reveal rounded-3xl bg-white p-6">
      <h2 id="where-you-stay" className="xt-display m-0 text-[32px] leading-none">Where you stay</h2>
      <p className="m-0 mt-3 text-[15px] leading-relaxed text-xt-mute">
        Nights in Shillong are at XTSY Travellers Hostel in New Shillong Township.
        Away from Shillong we book homestays and guest houses run by local families, so your money
        stays in the village you are visiting.
      </p>
      {partners.length > 0 ? (
        <ul className="m-0 mt-4 flex list-none flex-col gap-3 p-0">
          {partners.map((p) => (
            <li key={p.name} className="rounded-xl border border-xt-line p-4">
              <p className="m-0 text-[15px] font-extrabold text-xt-ink">{p.name} <span className="font-normal text-xt-mute">· {p.place}</span></p>
              <p className="m-0 mt-1 text-[14px] text-xt-mute">{p.note}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="m-0 mt-3 text-[15px] leading-relaxed text-xt-mute">
          Stays near Sohra and on the Umngot River are confirmed with our trusted accommodation partners closer to
          your departure, and we tell you exactly where you are sleeping before the trip starts.
        </p>
      )}
    </section>
  );
}


/**
 * Four related tours, same region first, so every tour page links to others (crawl inlinks). Ties
 * are broken by position after this tour, wrapping round, so links spread across all tours instead
 * of always pointing at the same few (GSC, 10 Dec 2026).
 */
function RelatedTours({ current, currentSlug }: { current: TourPackage; currentSlug: string }) {
  const every = getAllTours();
  const at = every.findIndex((t) => toSlug(t.title) === currentSlug);
  const ring = (t: TourPackage) => (every.indexOf(t) - at + every.length) % every.length;
  const all = every.filter((t) => toSlug(t.title) !== currentSlug && toSlug(t.title) !== 'meghalaya-group-trip-6n-7d' && t.location !== 'Sikkim');
  const score = (t: TourPackage) => (t.location === current.location ? 2 : 0) + (t.category === current.category ? 1 : 0);
  const picks = [...all].sort((a, b) => score(b) - score(a) || ring(a) - ring(b)).slice(0, 4);
  if (!picks.length) return null;
  return (
    <section aria-labelledby="related-tours" className={`${PAD} pb-12`}>
      <h2 id="related-tours" className="xt-display m-0 text-[32px] leading-none">Related tours</h2>
      <ul className="m-0 mt-5 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
        {picks.map((t) => (
          <li key={t.id}>
            <Link to={`/tours/${toSlug(t.title)}`} className="xt-lift flex h-full min-h-12 flex-col overflow-hidden rounded-2xl bg-white text-xt-ink no-underline hover:text-xt-crimson">
              <CardPhoto photo={tourCoverKey(t, toSlug(t.title))} peek={`/tours/${toSlug(t.title)}`} className="aspect-[4/3]" sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 23vw" />
              <PhotoRow peek={`/tours/${toSlug(t.title)}`} className="px-5" />
              <span className="flex flex-col gap-1 p-5">
                <span className="text-[16px] font-extrabold">{t.title}</span>
                <span className="text-[14px] text-xt-mute">{t.location} · {t.duration}</span>
              </span>
            </Link>
          </li>
        ))}
        </ul>
      <Link to="/tours" className="mt-4 inline-flex min-h-12 items-center text-[15px] font-bold text-xt-crimson">See all tours →</Link>
      <p className="m-0 mt-3 text-[15px] leading-relaxed text-xt-mute">
        Travelling in through Guwahati? Read the{' '}
        <Link to="/travel-guide/guwahati-to-shillong-transport" className="font-bold text-xt-crimson underline">Guwahati to Shillong transport guide</Link>{' '}
        for shared taxis, cabs, buses and road-transfer advice before you pick your dates.
      </p>
    </section>
  );
}
