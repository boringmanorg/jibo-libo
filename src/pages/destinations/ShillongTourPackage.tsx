import { tm } from '@/lib/tm';
import { PACKAGE_TERMS, priceLine } from '@/data/meghalayaRates';
import { HeroSplit } from '@/components/v2/RouteHeroCard';
import { RealPhotos } from '@/components/v2/RealPhotos';
import { Link } from '@/lib/router-compat';
import { Helmet } from '@/lib/seo/helmet';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Breadcrumbs from '@/components/Breadcrumbs';
import DestinationCard from '@/components/destinations/DestinationCard';
import { getDestinationsByRegion } from '@/data/meghalayaDestinations';
import { Check, Calendar } from 'lucide-react';
import PageFaq from '@/components/seo/PageFaq';
import { openWhatsApp } from '@/utils/privacyCompliantWhatsApp';

const ShillongTourPackage = () => {
  const nearShillong = getDestinationsByRegion('Near Shillong').slice(0, 6);

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Shillong Tour Package 2026 — 3 Days with Stay and Cab | XTSY</title>
        <meta name="description" content="Explore Shillong with a 3-day curated tour package. Umiam Lake, Shillong Peak, Elephant Falls, Laitlum Canyons. Stay at XTSY Hostel." />
        <meta name="keywords" content="Shillong tour package, Shillong trip, things to do in Shillong, Shillong hostel, weekend trip Shillong" />
        <link rel="canonical" href="https://xtsy.one/shillong-tour-package" />
      </Helmet>
      <Header />
      <main className="pt-20">
        <div className="container mx-auto px-4 max-w-5xl py-12">
          <Breadcrumbs items={[
            { label: 'Home', href: '/' },
            { label: 'Tour Packages', href: '/tours/meghalaya-tour-packages' },
            { label: 'Shillong Tour' },
          ]} />
          <HeroSplit>
          <h1 className="mt-6 text-3xl md:text-4xl font-bold text-foreground">Shillong Tour Package 2026</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl">
            The perfect 3-day introduction to Meghalaya's capital. Explore viewpoints, waterfalls, sacred forests, and canyons — all from the comfort of XTSY Hostel in Shillong.
          </p>
          </HeroSplit>

          <div className="mt-8 bg-muted/30 rounded-2xl p-6 md:p-8">
            <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary" /> 3-Day Itinerary
            </h2>
            <div className="mt-4 space-y-4">
              {[
                { day: 'Day 1', title: 'Arrival & Shillong Sightseeing', desc: 'Check in at XTSY → Umiam Lake viewpoint → Ward\'s Lake → Police Bazaar → Dinner at TAB Bistro' },
                { day: 'Day 2', title: 'Waterfalls & Canyons', desc: 'Elephant Falls → Shillong Peak (from 9 AM) → Laitlum Canyons → Mawphlang Sacred Forest → Bonfire at XTSY' },
                { day: 'Day 3', title: 'Hidden Gems & Departure', desc: 'Sweet Falls → Spread Eagle Falls → Local Khasi market → Departure' },
              ].map(item => (
                <div key={item.day} className="flex gap-4">
                  <div className="flex-shrink-0 w-16 font-bold text-primary text-sm">{item.day}</div>
                  <div>
                    <h3 className="font-semibold text-foreground">{tm(item.title)}</h3>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <h2 className="mt-12 text-2xl font-bold text-foreground">Places You'll Visit</h2>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {nearShillong.map(d => <DestinationCard key={d.slug} destination={d} />)}
          </div>

          <RealPhotos className="mt-10" max={3} places={['Umiam', 'Elephant Falls', 'Laitlum']} />

        <section className="mt-12 bg-primary/10 rounded-2xl p-8 text-center">
            <h2 className="text-2xl font-bold text-foreground">Book the 3-day Shillong tour</h2>
            <p className="mt-2 text-muted-foreground">{priceLine('3d')}. Includes your stay, a private 5-seater car with driver, and pickup and drop in Guwahati. {PACKAGE_TERMS}</p>
            <button
              type="button"
              onClick={() => openWhatsApp("Hi, I'm interested in the Shillong tour package.")}
              className="mt-4 inline-block px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90"
            >
              Book via WhatsApp
            </button>
          </section>

          <nav className="mt-8 border-t border-border pt-8">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              <Link to="/guides/things-to-do-in-meghalaya" className="text-sm text-primary hover:underline">Things to Do in Meghalaya</Link>
              <Link to="/tours/meghalaya-tour-packages" className="text-sm text-primary hover:underline">All Tour Packages</Link>
              <Link to="/tours/meghalaya-couple-tour-package" className="text-sm text-primary hover:underline">Couple Package</Link>
            </div>
          </nav>
        </div>
      </main>
      <PageFaq path="/tours/shillong-tour-package" />
      <Footer />
    </div>
  );
};

export default ShillongTourPackage;
