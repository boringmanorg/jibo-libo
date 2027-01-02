import { REMOVED_PATHS } from '@/data/removedPages';
import { CardPhoto } from '@/components/v2/CoverPhoto';
import { PhotoRow } from '@/components/v2/PhotoRow';
import { coverKey } from '@/data/photoLibrary';
import { routeHero } from '@/data/routeHeroes';
import { HeroSplit } from '@/components/v2/RouteHeroCard';
import { Link } from '@/lib/router-compat';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { NE_STATES } from '@/data/neTaxonomy';
import { MapPin } from 'lucide-react';
import PageFaq from '@/components/seo/PageFaq';
import PageNotes from '@/components/PageNotes';

const DestinationsIndex = () => (
  <div className="min-h-screen bg-background">
    <Header />
    <main className="pt-24 pb-20">
      <div className="container mx-auto px-4 max-w-5xl">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground mb-4">
          <Link to="/" className="hover:text-foreground">Home</Link> <span>/</span> <span>Destinations</span>
        </nav>
        <HeroSplit>
        <h1 className="text-3xl md:text-5xl font-bold mb-4">Northeast India Destinations</h1>
        <p className="text-muted-foreground max-w-3xl mb-10">
          Explore all seven Northeast Indian states covered by XTSY — state guides, base towns and
          individual attractions, organised so you can plan a route rather than a single stop.
        </p>
        </HeroSplit>

        <div className="grid gap-5 md:grid-cols-2">
          {NE_STATES.map(state => (
            <article key={state.slug} className="overflow-hidden rounded-2xl border border-border bg-card">
              <CardPhoto photo={coverKey(`/destinations/${state.slug}`, routeHero(`/destinations/${state.slug}`)?.src)} peek={`/destinations/${state.slug}`} className="aspect-[16/8]" sizes="(max-width: 767px) 92vw, 480px" />
              <PhotoRow peek={`/destinations/${state.slug}`} to={`/destinations/${state.slug}`} className="px-6" />
              <div className="p-6">
              <h2 className="text-xl font-semibold mb-2">
                <Link to={`/destinations/${state.slug}`} className="hover:underline">
                  {state.name}
                </Link>
              </h2>
              <p className="text-sm text-muted-foreground mb-4">{state.blurb}</p>
              <ul className="flex flex-wrap gap-2">
                {state.cities.filter((city) => !(`/destinations/${state.slug}/${city.slug}` in REMOVED_PATHS)).map(city => (
                  <li key={city.slug}>
                    <Link
                      to={`/destinations/${state.slug}/${city.slug}`}
                      className="inline-flex items-center gap-1 text-xs rounded-full border border-border px-3 py-1 hover:bg-muted"
                    >
                      <MapPin className="h-3 w-3" /> {city.name}
                    </Link>
                  </li>
                ))}
              </ul>
              </div>
            </article>
          ))}
        </div>

        <PageNotes
          variant="plain"
          id="plan-a-route"
          title="Planning a Northeast route"
          notes={[
            { h: 'Where trips start', p: 'Guwahati has the region\'s busiest airport and railway station and is about 3 hours from Shillong, so most Meghalaya, Assam and Arunachal trips begin there. Nagaland trips usually start at Dimapur, and Imphal, Aizawl and Agartala have their own airports.' },
            { h: 'Permits', p: 'Indian travellers need an Inner Line Permit for Arunachal Pradesh, Nagaland, Mizoram and Manipur. Meghalaya, Assam and Tripura need no permit. Foreign nationals should check the current rules for each state before travelling.' },
            { h: 'When to go', p: 'October to April is the dry season and the easiest time for most routes. June to September brings heavy monsoon rain: the waterfalls are at their best, but hill roads can be slow and some parks close.' },
            { h: 'Where you stay', p: 'XTSY Travellers Hostel in New Shillong Township is the base for day trips across Meghalaya, with trusted accommodation partners in Sohra and Shnonpedeng. Elsewhere, XTSY tours include hotels, and XTSY stays your single point of contact on WhatsApp.' },
          ]}
        />
      </div>
    </main>
    <PageFaq path="/destinations" />
    <Footer />
  </div>
);

export default DestinationsIndex;
