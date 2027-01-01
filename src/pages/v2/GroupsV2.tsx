/**
 * /stays/group-bookings-meghalaya — group trips, offsites and whole-dorm stays (redesign).
 */
import { tm } from '@/lib/tm';
import { HostelPhotos } from '@/components/v2/HostelPhotos';
import { PageCover } from '@/components/v2/RouteHeroCard';
import { Helmet } from '@/lib/seo/helmet';
import SEOHead from '@/components/SEOHead';
import { PageShell, PageHero, Btn, Section, H2, FaqList, Breadcrumbs, PAD } from '@/components/v2/blocks';
import { EnquiryForm } from '@/components/v2/EnquiryForm';
import { waLink } from '@/components/v2/primitives';
import { BOOKING_URL } from '@/data/booking';

const GROUP_WA = waLink('Hi XTSY! Group enquiry. Group size: __, dates: __, trip type: __.');

const BRANCHES = [
  { t: 'Private trips for your group', d: 'Custom Meghalaya trips for 6–60 travellers: Shillong, Cherrapunji, Dawki, Mawlynnong and the living root bridges. Stays, transport, permits and guides handled end to end.', pts: ['Per-person group rates', 'Dedicated tempo or SUV transport', 'XTSY desk in New Shillong; hotels on the road included'], cta: 'View tour packages', to: '/tours/meghalaya-tour-packages', cls: 'bg-xt-crimson text-white', kind: 'light' as const },
  { t: 'Corporate offsites', d: 'Team retreats with conference space, AV, twin-share stays, food and curated activities. Ask the desk about billing requirements.', pts: ['Conference + AV setup', 'Company billing enquiries', 'Caving, river days and treks'], cta: 'Request a corporate quote', to: waLink("Hi XTSY, I'd like a corporate offsite quote in Meghalaya. Team size: __, dates: __."), cls: 'bg-white text-xt-ink', kind: 'primary' as const },
  { t: 'Whole-dorm stays', d: 'Book entire dorms or a block of rooms at XTSY Travellers Hostel, New Shillong Township, so college trips and friend groups stay together at direct rates.', pts: ['Whole-dorm buy-outs', 'Direct rates, no OTA mark-ups', 'Common areas for your crew'], cta: 'Book a group stay', to: BOOKING_URL, cls: 'bg-xt-slate text-xt-paper', kind: 'light' as const },
  { t: 'Group catering', d: 'Set menus, buffets and on-site catering by TAB Bistro by XTSY for offsites, college trips and celebrations.', pts: ['Set menus & buffets', 'Veg, non-veg and Jain options', 'On-site & event catering'], cta: 'Plan group catering', to: '/tab-bistro/catering', cls: 'bg-xt-cream text-xt-ink', kind: 'primary' as const },
  { t: 'Shillong weekend tours', d: 'A 2–3 day private trip around Umiam Lake, Laitlum Canyons, Elephant Falls and Mawphlang sacred forest, shaped around your group’s size, pace and budget.', pts: ['2–3 day weekend formats', 'Flexible pickup points', 'Quote within an hour'], cta: 'Build a custom itinerary', to: '/tours/shillong-tour-package', cls: 'bg-xt-ink text-xt-paper', kind: 'light' as const },
];

const STEPS = [
  { t: 'Share your brief', d: 'Send group size, dates and trip type on WhatsApp or the form below.' },
  { t: 'Get a quote in ~1 hour', d: 'Transparent per-person pricing, no hidden mark-ups.' },
  { t: 'Lock the dates', d: 'Confirm with a deposit; we hold stays and transport.' },
  { t: 'Travel worry-free', d: '24/7 on-ground support throughout your trip.' },
];

const FAQS = [
  { q: 'What is the minimum size for a private group trip?', a: 'XTSY plans private trips and stays for your own group of 6 to 60. We do not run group tours that strangers join. Smaller crews of 4–5 can also be quoted — just share your dates and headcount on WhatsApp.' },
  { q: 'Do you offer group discounts and per-person rates?', a: 'Yes. Private group trips, whole-dorm stays and corporate offsites are priced per person, with the rate improving as group size grows. Booking direct includes desk coordination on WhatsApp.' },
  { q: 'Can you handle corporate offsites and company billing?', a: 'Corporate offsites can include conference space, AV and F&B. Share your company billing requirements with the desk before confirming.' },
  { q: 'Can a whole group stay together at XTSY Travellers Hostel?', a: 'Yes — you can buy out an entire dormitory or book a block of rooms at XTSY Travellers Hostel in New Shillong Township so your group stays together, with common areas reserved for your crew.' },
  { q: 'Do you arrange group catering for trips and events?', a: 'TAB Bistro by XTSY provides set menus, buffets and on-site catering for groups, with veg, non-veg and Jain options for offsites, college trips and celebrations.' },
  { q: 'How early should we book a group trip to Meghalaya?', a: 'Lock dates 4–8 weeks ahead in peak season (October–March). Off-season groups can usually confirm in 7–10 days, and last-minute bookings are handled on WhatsApp.' },
];

export default function GroupsV2() {
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TouristTrip',
        name: 'Private group trips and group bookings in Meghalaya',
        description: 'Private trips for your own group, corporate offsites, whole-dorm stays and group catering in Meghalaya for groups of 6–60.',
        provider: { '@type': 'TravelAgency', name: 'XTSY', url: 'https://xtsy.one', telephone: '+918837317070' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://xtsy.one/' },
          { '@type': 'ListItem', position: 2, name: 'Tours', item: 'https://xtsy.one/tours' },
          { '@type': 'ListItem', position: 3, name: 'Group Bookings Meghalaya', item: 'https://xtsy.one/group-bookings-meghalaya' },
        ],
      },
    ],
  };
  return (
    <>
      <SEOHead
        title="Meghalaya Group Bookings and Private Trips: 6–60 Guests | XTSY"
        description="Private trips for your own group, corporate offsites, whole-dorm stays at XTSY Travellers Hostel (New Shillong Township) and group catering by TAB Bistro. Quote within about an hour."
        keywords="meghalaya group booking, private group trip meghalaya, group travel packages, corporate tour packages, shillong group stay"
        canonicalUrl="https://xtsy.one/group-bookings-meghalaya"
      />
      <Helmet><script type="application/ld+json">{JSON.stringify(ld)}</script></Helmet>
      <PageShell bar={{ label: 'Get a quote', to: GROUP_WA, note: 'Groups of 2 to 50+' }} cta={{ title: 'Bring the whole crew.', sub: 'Share group size and dates on WhatsApp. We’ll send per-person pricing within about an hour.' }}>
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Tours', to: '/tours' }, { label: 'Group bookings' }]} />
        <PageHero
          eyebrow="Groups of 6–60 · Friends · Colleges · Corporates"
          title="One team for the whole group."
          text="Private trips for your own group, corporate offsites, whole-dorm stays at XTSY Travellers Hostel and group catering by TAB Bistro. Quote within ~1 hour · per-person group rates · direct desk coordination."
          actions={<><Btn to={GROUP_WA}>Get a group quote</Btn><Btn to={BOOKING_URL} kind="outline">Book a group stay</Btn></>}
          media={<PageCover />}
        />
        <HostelPhotos />

        <Section>
          <H2 eyebrow="What we arrange">Five ways to travel together</H2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {BRANCHES.map((b) => (
              <article key={b.t} className={`xt-reveal xt-lift flex flex-col gap-4 rounded-[26px] p-8 ${b.cls}`}>
                <h3 className="xt-display m-0 text-[36px] leading-none">{tm(b.t)}</h3>
                <p className="m-0 text-[15px] leading-relaxed opacity-90">{b.d}</p>
                <ul className="m-0 flex list-none flex-col gap-2 p-0 text-[14px] font-bold">
                  {b.pts.map((p) => <li key={p}>✓ {p}</li>)}
                </ul>
                <div className="mt-auto pt-2"><Btn to={b.to} kind={b.kind} className="h-12 px-6 text-[15px]">{b.cta}</Btn></div>
              </article>
            ))}
          </div>
        </Section>

        <section className={`${PAD} pb-16`}>
          <div className="xt-reveal grid gap-6 rounded-[28px] bg-xt-ink p-8 text-xt-paper sm:grid-cols-2 sm:p-10 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <div key={s.t} className="flex flex-col gap-2 border-l-2 border-xt-crimson pl-4">
                <span className="font-display text-[40px] leading-none text-xt-rose">0{i + 1}</span>
                <span className="text-[18px] font-extrabold">{s.t}</span>
                <span className="text-[14px] text-xt-fog">{s.d}</span>
              </div>
            ))}
          </div>
        </section>

        <section className={`${PAD} grid items-start gap-10 pb-16 lg:grid-cols-12`}>
          <div className="xt-reveal flex flex-col gap-4 lg:col-span-5">
            <h2 className="xt-display m-0 text-[48px] leading-[0.9] sm:text-[64px]">Tell us about your group</h2>
            <p className="m-0 text-[16px] leading-relaxed text-xt-mute">Your enquiry goes straight to the XTSY desk. XTSY Travellers Hostel is in New Shillong Township, with trusted accommodation partners in Sohra and Shnonpedeng; private group trips include hotels, transport and guides, with XTSY as your single point of contact.</p>
          </div>
          <div className="lg:col-span-7">
            <EnquiryForm
              title="Group quote"
              packageTitle="Group booking"
              category="group"
              types={['Private group trip', 'Corporate offsite', 'College trip', 'Whole-dorm stay', 'Group catering', 'Other']}
              note="Invoices available on request."
            />
          </div>
        </section>

        <FaqList faqs={FAQS} />
      </PageShell>
    </>
  );
}
