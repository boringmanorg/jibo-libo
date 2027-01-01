import { HeroSplit } from '@/components/v2/RouteHeroCard';
import { RealPhotos } from '@/components/v2/RealPhotos';
import { Link } from '@/lib/router-compat';
import { Helmet } from '@/lib/seo/helmet';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Breadcrumbs from '@/components/Breadcrumbs';
import PlanTripLinks from '@/components/PlanTripLinks';
import { Calendar } from 'lucide-react';
import PageFaq from '@/components/seo/PageFaq';
import PageNotes from '@/components/PageNotes';

const BlogItinerary5Day = () => (
  <div className="min-h-screen bg-background">
    <Helmet>
      <title>5-Day Meghalaya Itinerary 2026 — Complete Travel Plan</title>
      <meta name="description" content="The ultimate 5-day Meghalaya itinerary. Shillong, Cherrapunji waterfalls, Nongriat root bridge trek, Dawki river. Day-by-day plan with booking tips." />
      <link rel="canonical" href="https://xtsy.one/5-day-meghalaya-itinerary" />
    </Helmet>
    <Header />
    <main className="pt-20">
      <div className="container mx-auto px-4 max-w-4xl py-12">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Things to Do', href: '/guides/things-to-do-in-meghalaya' }, { label: '5-Day Itinerary' }]} />
        <HeroSplit>
        <h1 className="mt-6 text-3xl md:text-4xl font-bold text-foreground">5-Day Meghalaya Itinerary from Guwahati</h1>
        <p className="mt-4 text-foreground leading-relaxed" data-quick-answer>Day 1 Guwahati to Shillong, day 2 Cherrapunji, day 3 the double-decker root bridge trek, day 4 Dawki and Mawlynnong, day 5 Laitlum and back to Guwahati. The trek gets a full day because it is about 3,500 steps each way. Best from October to April.</p>
        </HeroSplit>

        <div className="mt-8 space-y-6">
          {[
            { day: 'Day 1', title: 'Guwahati to Shillong', places: ['3 to 4 hours by road', 'Stop at Umiam Lake', 'Check in, then Ward’s Lake or Police Bazar in the evening', 'Sleep in Shillong'] },
            { day: 'Day 2', title: 'Cherrapunji (Sohra)', places: ['About 2 hours from New Shillong', 'Nohkalikai Falls viewpoint', 'Mawsmai Cave', 'Seven Sisters Falls viewpoint', 'Sleep in Sohra, close to the trek start'] },
            { day: 'Day 3', title: 'Double-decker root bridge trek', places: ['Start from Tyrna by 7 or 8 AM with a registered guide', 'About 3,500 steps down to Nongriat, and the same back up', 'Allow 5 to 7 hours; Rainbow Falls needs extra time', 'Sleep in Sohra, or in Nongriat village'] },
            { day: 'Day 4', title: 'Dawki and Mawlynnong', places: ['Umngot River boating at Dawki, clearest from November to April', 'Mawlynnong village and the short walk to the Riwai root bridge', 'Avoid Sundays: Mawlynnong is closed to day visitors', 'Back to Shillong for the night'] },
            { day: 'Day 5', title: 'Laitlum and departure', places: ['Laitlum Canyons early, before the cloud builds', 'Elephant Falls or Shillong Peak if time allows (the Peak is closed on Wednesdays)', 'Leave Shillong by midday for a flight after 6 PM', 'Allow up to 4 hours to Guwahati airport'] },
          ].map(item => (
            <div key={item.day} className="border border-border rounded-xl p-6">
              <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
                <Calendar className="h-5 w-5 text-primary" /> {item.day}: {item.title}
              </h2>
              <ul className="mt-3 space-y-2">
                {item.places.map((p, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" /> {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <RealPhotos className="mt-10" max={6} places={['Umiam', 'Dawki', 'Double-decker', 'Nohkalikai', 'Laitlum', 'Mawlynnong']} />

        <PageNotes
          variant="plain"
          id="five-day-notes"
          title="Before you set out"
          notes={[
            { h: 'The root bridge trek', p: 'The walk from Tyrna down to the double-decker root bridge at Nongriat is about 3,500 steps each way. Start early, wear shoes with grip, carry water and a light bag, and allow a full day. A registered guide has been compulsory for treks in East Khasi Hills since July 2025.' },
            { h: 'Getting around', p: 'Hire a taxi for the Cherrapunji and Dawki days, share one with other travellers, or join an XTSY tour so the driving is arranged for you.' },
            { h: 'When to go', p: 'October to April is best for the trek and for a clear Umngot river at Dawki. In the monsoon, June to September, the waterfalls are spectacular but the steps are slippery and Dawki boating can stop after heavy rain.' },
            { h: 'Where to stay', p: 'Sleep in Shillong on nights 1 and 4 and in Sohra on nights 2 and 3. XTSY Travellers Hostel is in New Shillong Township, and House of XTSY, Sohra is about 3 km from Mawsmai Cave.' },
          ]}
        />

        <section className="mt-10 bg-primary/10 rounded-2xl p-8 text-center">
          <h2 className="text-xl font-bold text-foreground">Book the 5-Day Meghalaya Package</h2>
          <Link to="/tours/meghalaya-tour-packages" className="mt-4 inline-block px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium">View Packages</Link>
        </section>
        <nav className="mt-8 border-t border-border pt-8">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            <Link to="/tours/3-day-meghalaya-itinerary" className="text-sm text-primary hover:underline">3-Day Itinerary</Link>
            <Link to="/tours/budget-trip-to-meghalaya" className="text-sm text-primary hover:underline">Budget Trip</Link>
            <Link to="/guides/things-to-do-in-meghalaya" className="text-sm text-primary hover:underline">All Places to Visit</Link>
          </div>
        </nav>
        <PlanTripLinks
          source="5-day-meghalaya-itinerary"
          heading="Planning 5 days? Lock in your Shillong base"
          bookingAnchor="A 5-day Meghalaya loop with Mawlynnong & the root-bridge trek — dorm beds from ₹450, private rooms & glamping"
          slugs={['nohkalikai-falls', 'dawki-umngot-river', 'mawlynnong-village', 'double-decker-living-root-bridge']}
        />
      </div>
    </main>
    <PageFaq path="/tours/5-day-meghalaya-itinerary" />
    <Footer />
  </div>
);

export default BlogItinerary5Day;
