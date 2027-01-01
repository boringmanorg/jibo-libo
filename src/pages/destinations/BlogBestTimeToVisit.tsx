import { tm } from '@/lib/tm';
import { HeroSplit, RoutePhoto } from '@/components/v2/RouteHeroCard';
import { Link } from '@/lib/router-compat';
import { Helmet } from '@/lib/seo/helmet';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { NextReads } from '@/components/v2/NextReads';
import Breadcrumbs from '@/components/Breadcrumbs';
import { Sun, CloudRain, Leaf, Snowflake } from 'lucide-react';
import PlanTripLinks from '@/components/PlanTripLinks';
import PageFaq from '@/components/seo/PageFaq';
import { MEGHALAYA_MONTHS, MONTH_ORDER, BEST_TIME_FOR } from '@/data/meghalayaMonths';

const cap = (m: string) => m.charAt(0).toUpperCase() + m.slice(1);

const BlogBestTimeToVisit = () => (
  <div className="min-h-screen bg-background">
    <Helmet>
      <title>Best Time to Visit Meghalaya 2026 — Month-by-Month Guide</title>
      <meta name="description" content="When is the best time to visit Meghalaya? Month-by-month weather guide for Shillong, Cherrapunji, Dawki. Best season for waterfalls, trekking, and river activities." />
      <link rel="canonical" href="https://xtsy.one/guides/best-time-to-visit-meghalaya" />
    </Helmet>
    <Header />
    <main className="pt-20">
      <div className="container mx-auto px-4 max-w-4xl py-12">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Things to Do', href: '/guides/things-to-do-in-meghalaya' }, { label: 'Best Time to Visit' }]} />
        <HeroSplit>
        <h1 className="mt-6 text-3xl md:text-4xl font-bold text-foreground">Best Time to Visit Meghalaya — Complete Month-by-Month Guide</h1>
        <p className="mt-4 text-foreground leading-relaxed" data-quick-answer>
          The best time to visit Meghalaya is <strong>October to April</strong>: dry roads, clear skies, cool days (about 5–25°C in Shillong) and clear water at Dawki from November. Go in <strong>June to September</strong> if you want the waterfalls at full power and the lowest prices, and can live with heavy rain and slow roads. November adds the Shillong Cherry Blossom Festival; December adds Christmas in Shillong.
        </p>
        </HeroSplit>

        <section className="mt-10" aria-labelledby="best-for">
          <h2 id="best-for" className="text-2xl font-bold text-foreground">Best time for each experience</h2>
          <dl className="mt-4 divide-y divide-border border-y border-border">
            {BEST_TIME_FOR.map((b) => (
              <div key={b.activity} className="grid gap-1 py-3 sm:grid-cols-[1fr_10rem]">
                <dt className="font-semibold text-foreground">{b.activity}</dt>
                <dd className="text-sm font-medium text-primary sm:text-right">{b.months}</dd>
                <dd className="text-sm text-muted-foreground sm:col-span-2">{b.why}</dd>
              </div>
            ))}
          </dl>
        </section>

        <RoutePhoto className="mt-10" />

        <section className="mt-10" aria-labelledby="by-month">
          <h2 id="by-month" className="text-2xl font-bold text-foreground">Meghalaya month by month</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="text-left text-muted-foreground"><th className="py-2 pr-3 font-medium">Month</th><th className="py-2 pr-3 font-medium">Weather</th><th className="py-2 pr-3 font-medium">Verdict</th><th className="py-2 font-medium">Highlight</th></tr></thead>
              <tbody className="divide-y divide-border">
                {MONTH_ORDER.map((m) => (
                  <tr key={m}>
                    <td className="py-2 pr-3"><Link to={`/guides/meghalaya-in-${m}`} className="text-primary hover:underline">{cap(m)}</Link></td>
                    <td className="py-2 pr-3 text-muted-foreground">{MEGHALAYA_MONTHS[m].weather}</td>
                    <td className="py-2 pr-3 text-foreground">{MEGHALAYA_MONTHS[m].verdict}</td>
                    <td className="py-2 text-muted-foreground">{MEGHALAYA_MONTHS[m].highlights[0]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <h2 className="mt-12 text-2xl font-bold text-foreground">The four seasons</h2>
        <div className="mt-6 space-y-8">
          {[
            { icon: Snowflake, season: 'Winter (October–February)', title: 'Best Overall Season', temp: '5°C – 20°C', desc: 'Clear skies, comfortable trekking weather, crystal-clear river water in Dawki. Best for: Root bridge treks, Dawki boating, sightseeing, photography. The Umngot River reaches peak transparency in December-January.' },
            { icon: Sun, season: 'Spring (March–May)', title: 'Pleasant & Green', temp: '15°C – 25°C', desc: 'Warm days with occasional showers. Flowers bloom across the hills. Best for: Nature walks, village visits, viewpoints. Less crowded than winter peak season.' },
            { icon: CloudRain, season: 'Monsoon (June–September)', title: 'Dramatic Waterfalls', temp: '18°C – 25°C', desc: 'Heavy rainfall — Cherrapunji and Mawsynram see extreme rain. Best for: Waterfall lovers, photographers seeking dramatic landscapes. Caution: Trails can be slippery, some roads may be affected.' },
            { icon: Leaf, season: 'Autumn (September–October)', title: 'Transition Season', temp: '15°C – 22°C', desc: 'Rainfall decreases, landscapes remain lush green. Best for: Budget travelers wanting fewer crowds with good weather. Waterfalls still flowing strong.' },
          ].map((item) => (
            <div key={item.season} className="border border-border rounded-xl p-6">
              <div className="flex items-center gap-3">
                <item.icon className="h-6 w-6 text-primary" />
                <div>
                  <h3 className="text-lg font-bold text-foreground">{tm(item.season)}</h3>
                  <p className="text-sm text-muted-foreground">{item.title} · {item.temp}</p>
                </div>
              </div>
              <p className="mt-3 text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>

        <section className="mt-12 bg-primary/10 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-bold text-foreground">Plan Your Meghalaya Trip</h2>
          <p className="mt-2 text-muted-foreground">Book a curated tour package with XTSY — we'll handle the logistics.</p>
          <Link to="/tours/meghalaya-tour-packages" className="mt-4 inline-block px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90">View Packages</Link>
        </section>

        <PlanTripLinks
          source="best-time-to-visit-meghalaya"
          heading="Timed your trip? Now pick your places & stay"
          bookingAnchor="Winter is peak season — book your Shillong base early. Dorm beds from ₹450, private rooms & glamping"
          slugs={['dawki-umngot-river', 'double-decker-living-root-bridge', 'nohkalikai-falls', 'umiam-lake']}
        />

        <nav className="mt-8 border-t border-border pt-8">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            <Link to="/guides/places-to-visit-in-meghalaya" className="text-sm text-primary hover:underline">Places to Visit in Meghalaya</Link>
            <Link to="/guides/things-to-do-in-meghalaya" className="text-sm text-primary hover:underline">Things to Do in Meghalaya</Link>
            <Link to="/guides/hidden-places-in-meghalaya" className="text-sm text-primary hover:underline">Hidden Places</Link>
            <Link to="/tours/budget-trip-to-meghalaya" className="text-sm text-primary hover:underline">Budget Trip Guide</Link>
            <Link to="/tours/3-day-meghalaya-itinerary" className="text-sm text-primary hover:underline">3-Day Itinerary</Link>
            <Link to="/tours/5-day-meghalaya-itinerary" className="text-sm text-primary hover:underline">5-Day Itinerary</Link>
            <Link to="/guides/meghalaya-festivals" className="text-sm text-primary hover:underline">Meghalaya Festivals</Link>
            <Link to="/travel-guide/how-to-reach-meghalaya" className="text-sm text-primary hover:underline">How to Reach Meghalaya</Link>
            <Link to="/travel-guide/meghalaya-for-international-tourists" className="text-sm text-primary hover:underline">Guide for International Tourists</Link>
          </div>
        </nav>
      </div>
      <NextReads />
      </main>
    <PageFaq path="/guides/best-time-to-visit-meghalaya" />
    <Footer />
  </div>
);

export default BlogBestTimeToVisit;
