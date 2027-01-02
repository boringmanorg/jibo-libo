import { tm } from '@/lib/tm';
import { HeroSplit } from '@/components/v2/RouteHeroCard';
import { RealPhotos } from '@/components/v2/RealPhotos';
import { Link } from '@/lib/router-compat';
import { Helmet } from '@/lib/seo/helmet';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Breadcrumbs from '@/components/Breadcrumbs';
import { Check, Star, Calendar, Users, MapPin } from 'lucide-react';
import PageFaq from '@/components/seo/PageFaq';
import { openWhatsApp } from '@/utils/privacyCompliantWhatsApp';
import { couplePrice, PACKAGE_TERMS, planPrice, priceLine, rupees } from '@/data/meghalayaRates';
import StayAndTourCTA from '@/components/seo/StayAndTourCTA';

const plan = (id: Parameters<typeof planPrice>[0], title: string, duration: string, highlights: string[], tag: string, to?: string) => {
  const p = planPrice(id);
  return { title, duration, highlights, tag, to, price: rupees(p.dorm), unit: 'per person for 4, dorm beds in Shillong, private cab', room: rupees(p.room) as string | undefined, suite: undefined as string | undefined };
};

const packages = [
  plan('5d', '5-Day Shillong and Meghalaya', '5 Days / 4 Nights', ['Shillong and Umiam Lake', 'Cherrapunji waterfalls and Mawsmai Cave', 'Dawki and Mawlynnong', 'All 4 nights in New Shillong'], 'Most Popular', '/tours/4n-5d-shillong-meghalaya-tour'),
  plan('3d', '3-Day Shillong Weekend', '3 Days / 2 Nights', ['Umiam Lake and Ward’s Lake', 'Elephant Falls and Shillong Peak', 'Laitlum Canyons and Mawphlang', 'Both nights in New Shillong'], 'Short break', '/tours/shillong-tour-package'),
  plan('6d-circuit', '6-Day Meghalaya Circuit', '6 Days / 5 Nights', ['3 nights in New Shillong', '1 night in Cherrapunji', '1 night in a riverside tent at Shnonpedeng', 'Laitlum and Mawlynnong'], 'Stay along the way', '/tours/5n-6d-meghalaya-holiday-package'),
  plan('7d', '7-Day Meghalaya with the Root Bridge Trek', '7 Days / 6 Nights', ['Double-decker root bridge trek', '3 nights in New Shillong, 2 in Cherrapunji', '1 night in a riverside tent at Shnonpedeng', 'Krang Suri Falls and Mawphlang'], 'Most complete', '/tours/6n-7d-meghalaya-tour'),
  {
    title: 'Couple Romantic Getaway', price: rupees(couplePrice('5d').room), unit: 'per couple, private room, private cab', room: undefined, suite: rupees(couplePrice('5d').suite) as string | undefined, to: '/tours/meghalaya-couple-tour-package',
    duration: '5 Days / 4 Nights',
    highlights: ['Private car for the two of you', 'All 4 nights in New Shillong', 'Dawki and Cherrapunji day trips', 'Sunset at Laitlum'],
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
            Private Meghalaya Tour Packages from Guwahati
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl">
            Private tours for you and your own companions, on your dates, with pick-up and drop in Guwahati. XTSY does not run group tours that you join with strangers.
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
              XTSY runs private Meghalaya tours of 3 to 7 days from Guwahati, covering Shillong, Cherrapunji, Dawki and Mawlynnong. You choose the dates and travel only with your own group. The 5-day tour is {priceLine('5d')}. {PACKAGE_TERMS} Travelling alone? See the{' '}
              <Link to="/tours/xtsy-solo-traveller-pass-meghalaya" className="text-primary underline">Solo Traveller Pass</Link>.
            </p>
          </section>

          <h2 className="mt-12 text-2xl font-bold text-foreground">Private Meghalaya tour packages</h2>
          <p className="mt-2 text-sm text-muted-foreground">Included: a private cab with driver (or a self-drive vehicle, if you prefer), pickup and drop in Guwahati, and your stays. Not included: meals, entry tickets, boating and trek guide fees.</p>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-8">
            {packages.map((pkg) => (
              <div key={pkg.title} className="rounded-xl border border-border p-6 hover:border-primary/30 transition-colors">
                {pkg.tag && (
                  <span className="inline-block px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full mb-4">
                    {pkg.tag}
                  </span>
                )}
                <h2 className="text-xl font-bold text-foreground">{tm(pkg.title)}</h2>
                <div className="flex items-center gap-4 mt-2 text-muted-foreground text-sm">
                  <span className="flex items-center gap-1"><Calendar className="h-4 w-4" />{pkg.duration}</span>
                </div>
                <p className="mt-4 text-3xl font-bold text-foreground">{pkg.price}<span className="text-sm font-normal text-muted-foreground"> {pkg.unit}</span></p>
                {pkg.room && <p className="mt-1 text-sm font-semibold text-foreground">{pkg.room} per person with private rooms</p>}
                {pkg.suite && <p className="mt-1 text-sm font-semibold text-foreground">{pkg.suite} per couple with Experience by XTSY</p>}
                <ul className="mt-4 space-y-2">
                  {pkg.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>
                {pkg.to && <Link to={pkg.to} className="mt-4 inline-block text-sm font-semibold text-primary underline">See the full plan</Link>}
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

          <RealPhotos className="mt-10" max={6} places={['Dawki', 'Double-decker', 'Krang Suri', 'Umiam', 'Laitlum', 'Mawlynnong']} />

        <div className="mt-12"><StayAndTourCTA /></div>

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
