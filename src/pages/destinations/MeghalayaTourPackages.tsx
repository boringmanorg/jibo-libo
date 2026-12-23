import { HeroSplit } from '@/components/v2/RouteHeroCard';
import { Link } from '@/lib/router-compat';
import { Helmet } from '@/lib/seo/helmet';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Breadcrumbs from '@/components/Breadcrumbs';
import { Check, Star, Calendar, Users, MapPin } from 'lucide-react';
import PageFaq from '@/components/seo/PageFaq';
import { openWhatsApp } from '@/utils/privacyCompliantWhatsApp';
import StayAndTourCTA from '@/components/seo/StayAndTourCTA';
import { SATURDAY_GROUP_TOUR as T } from '@/data/saturdayGroupTour';

const packages = [
  {
    title: '5-Day Meghalaya Explorer',
    price: '₹13,999',
    duration: '5 Days / 4 Nights',
    highlights: ['Shillong city tour', 'Cherrapunji waterfalls', 'Dawki boating', 'Mawlynnong village', 'All meals included'],
    tag: 'Most Popular',
  },
  {
    title: '3-Day Shillong Weekend',
    price: '₹7,999',
    duration: '3 Days / 2 Nights',
    highlights: ['Shillong Peak & Umiam Lake', 'Elephant Falls', 'Laitlum Canyons', 'Stay at XTSY Hostel', 'Breakfast included'],
    tag: 'Short break',
  },
  {
    title: '7-Day Complete Meghalaya',
    price: '₹22,999',
    duration: '7 Days / 6 Nights',
    highlights: ['Nongriat trek & Root Bridges', 'All Cherrapunji attractions', 'Dawki & Shnongpdeng camping', 'Mawryngkhang bamboo trail', 'All meals + transfers'],
    tag: 'Best Value',
  },
  {
    title: 'Couple Romantic Getaway',
    price: '₹18,999',
    duration: '5 Days / 4 Nights',
    highlights: ['Experience by XTSY at XTSY', 'Private Dawki boating', 'Sunset at Laitlum', 'Candlelight dinner at TAB Bistro', 'All transfers'],
    tag: 'For Couples',
  },
];

const MeghalayaTourPackages = () => {
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
      </Helmet>
      <Header />
      <main className="pt-20">
        <div className="container mx-auto px-4 max-w-5xl py-12">
          <Breadcrumbs items={[
            { label: 'Home', href: '/' },
            { label: 'Things to Do', href: '/guides/things-to-do-in-meghalaya' },
            { label: 'Tour Packages' },
          ]} />
          <HeroSplit>
          <h1 className="mt-6 text-3xl md:text-4xl font-bold text-foreground">
            Meghalaya Group Tour from Guwahati and Private Packages
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl">
            Join the Saturday group tour if you are travelling alone or as a small group, or book a private package on your own dates. The group tour starts and ends in Guwahati.
          </p>
          </HeroSplit>
          <p className="mt-4 text-muted-foreground max-w-3xl">
            Planning a Meghalaya adventure tour? Compare root bridge treks, Dawki river outings
            and Cherrapunji routes below. For longer adventure tours in Northeast India, browse{' '}
            <Link to="/tours" className="text-primary underline">Northeast tours</Link> or{' '}
            <Link to="/expeditions" className="text-primary underline">motorbike and 4x4 expeditions</Link>.
          </p>

          <section aria-label="In short" className="mt-8 rounded-xl border-l-4 border-primary bg-muted/40 p-6">
            <p className="text-xs font-bold tracking-wider text-muted-foreground">IN SHORT</p>
            <p className="mt-2 text-foreground leading-relaxed">
              XTSY's Meghalaya group tour is {T.duration} and costs ₹{T.pricePerPerson.toLocaleString('en-IN')} per person, departing on the {T.schedule} with a minimum of {T.minGroup} guests — ₹{T.groupTotal.toLocaleString('en-IN')} for a group of {T.minGroup}. You are picked up in Guwahati and stay all 3 nights at XTSY Travellers Hostel in New Shillong Township, covering Cherrapunji and Jowai, with transport and breakfast included.
            </p>
          </section>

          <section className="mt-8 rounded-xl border border-border p-6">
            <h2 className="text-2xl font-bold text-foreground">Saturday Group Tour: {T.duration}</h2>
            <p className="mt-2 text-3xl font-bold text-foreground">₹{T.pricePerPerson.toLocaleString('en-IN')}<span className="text-sm font-normal text-muted-foreground"> / person (₹{T.pricePerDay.toLocaleString('en-IN')} per day)</span></p>
            <ul className="mt-4 space-y-2">
              {T.includes.map((h) => (
                <li key={h} className="flex items-start gap-2 text-sm text-muted-foreground"><Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />{h}</li>
              ))}
            </ul>
            <h3 className="mt-6 text-lg font-semibold text-foreground">Day-by-day itinerary</h3>
            <p className="mt-2 text-sm text-muted-foreground">{T.route}</p>
            <ol className="mt-4 space-y-4">
              {T.itinerary.map((d) => (
                <li key={d.day}>
                  <p className="text-sm font-semibold text-foreground">Day {d.day} — {d.title}{d.overnight ? ` · overnight in ${d.overnight}` : ''}</p>
                  <ul className="mt-1 space-y-1">
                    {d.stops.map((stop) => (
                      <li key={stop} className="flex items-start gap-2 text-sm text-muted-foreground"><Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />{stop}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
            <h3 className="mt-6 text-lg font-semibold text-foreground">Not included</h3>
            <p className="mt-2 text-sm text-muted-foreground">Flights or trains to Guwahati, lunch and dinner, entry and camera fees, boat or cruise tickets, and personal spending. Ask the desk about anything you are unsure of before you pay.</p>
            <h3 className="mt-6 text-lg font-semibold text-foreground">Is it right for you?</h3>
            <ul className="mt-2 space-y-2">
              {[
                'Good for: first visits, solo travellers and friends who want transport sorted',
                'Unpack once: all three nights are at the same hostel',
                `It runs when at least ${T.minGroup} guests have booked, so ask the desk about your date before buying flights`,
                'Not on this route: Dawki, Mawlynnong and the double-decker root bridge trek. For those, book a private package',
                'Day 1 starts at 5 AM in Guwahati, so arrive the evening before',
              ].map((t) => (
                <li key={t} className="flex items-start gap-2 text-sm text-muted-foreground"><Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />{t}</li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-muted-foreground">{T.cancellation}</p>
          </section>

          <div className="mt-8"><StayAndTourCTA showDates /></div>

          <h2 className="mt-12 text-2xl font-bold text-foreground">Private Meghalaya tour packages</h2>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-8">
            {packages.map((pkg) => (
              <div key={pkg.title} className="rounded-xl border border-border p-6 hover:border-primary/30 transition-colors">
                {pkg.tag && (
                  <span className="inline-block px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full mb-4">
                    {pkg.tag}
                  </span>
                )}
                <h2 className="text-xl font-bold text-foreground">{pkg.title}</h2>
                <div className="flex items-center gap-4 mt-2 text-muted-foreground text-sm">
                  <span className="flex items-center gap-1"><Calendar className="h-4 w-4" />{pkg.duration}</span>
                </div>
                <p className="mt-4 text-3xl font-bold text-foreground">{pkg.price}<span className="text-sm font-normal text-muted-foreground"> / person</span></p>
                <ul className="mt-4 space-y-2">
                  {pkg.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => openWhatsApp(`Hi, I'm interested in the ${pkg.title} package.`)}
                  className="mt-6 block w-full text-center px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
                >
                  Book via WhatsApp
                </button>
              </div>
            ))}
          </div>

          <nav className="mt-12 border-t border-border pt-8">
            <h2 className="text-lg font-semibold text-foreground mb-4">Related Pages</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              <Link to="/guides/things-to-do-in-meghalaya" className="text-sm text-primary hover:underline">Things to Do in Meghalaya</Link>
              <Link to="/tours/meghalaya-couple-tour-package" className="text-sm text-primary hover:underline">Couple Tour Package</Link>
              <Link to="/tours/shillong-tour-package" className="text-sm text-primary hover:underline">Shillong Tour Package</Link>
              <Link to="/guides/best-time-to-visit-meghalaya" className="text-sm text-primary hover:underline">Best Time to Visit</Link>
              <Link to="/tours/budget-trip-to-meghalaya" className="text-sm text-primary hover:underline">Budget Trip Guide</Link>
              <Link to="/expeditions/4x4/meghalaya-loop" className="text-sm text-primary hover:underline">Meghalaya 4x4 Expedition</Link>
            </div>
          </nav>
        </div>
      </main>
      <PageFaq path="/tours/meghalaya-tour-packages" />
      <Footer />
    </div>
  );
};

export default MeghalayaTourPackages;
