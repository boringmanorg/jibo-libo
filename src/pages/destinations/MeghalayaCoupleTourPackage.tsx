import { HeroSplit } from '@/components/v2/RouteHeroCard';
import { Link } from '@/lib/router-compat';
import { Helmet } from '@/lib/seo/helmet';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Breadcrumbs from '@/components/Breadcrumbs';
import { Heart, Check, Calendar } from 'lucide-react';
import PageFaq from '@/components/seo/PageFaq';
import { openWhatsApp } from '@/utils/privacyCompliantWhatsApp';
import PageNotes from '@/components/PageNotes';

const MeghalayaCoupleTourPackage = () => (
  <div className="min-h-screen bg-background">
    <Helmet>
      <title>Meghalaya Couple Tour Package 2026 — Romantic Getaway | XTSY</title>
      <meta name="description" content="Romantic Meghalaya tour for couples. Experience by XTSY, private Dawki boating, sunset viewpoints, candlelight dining. Starting ₹18,999 per couple." />
      <meta name="keywords" content="Meghalaya couple tour, romantic trip Meghalaya, honeymoon Shillong, couple getaway Meghalaya" />
      <link rel="canonical" href="https://xtsy.one/meghalaya-couple-tour-package" />
    </Helmet>
    <Header />
    <main className="pt-20">
      <div className="container mx-auto px-4 max-w-5xl py-12">
        <Breadcrumbs items={[
          { label: 'Home', href: '/' },
          { label: 'Tour Packages', href: '/tours/meghalaya-tour-packages' },
          { label: 'Couple Package' },
        ]} />
        <HeroSplit>
        <div className="flex items-center gap-3 mt-6">
          <Heart className="h-8 w-8 text-primary" />
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">Meghalaya Couple Tour Package</h1>
        </div>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl">
          A romantic 5-day getaway designed for couples — featuring Experience by XTSY, private river experiences, sunset viewpoints, and candlelight dining at TAB Bistro.
        </p>
        </HeroSplit>

        <div className="mt-8 rounded-xl border border-border p-6">
          <span className="inline-block px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full mb-4">Romantic Getaway</span>
          <h2 className="text-xl font-bold text-foreground">5-Day Romantic Meghalaya</h2>
          <div className="flex items-center gap-2 mt-2 text-muted-foreground text-sm">
            <Calendar className="h-4 w-4" /> 5 Days / 4 Nights
          </div>
          <p className="mt-4 text-3xl font-bold text-foreground">₹18,999 <span className="text-sm font-normal text-muted-foreground">/ per couple</span></p>
          <ul className="mt-4 space-y-2">
            {[
              '2 nights in Experience by XTSY',
              '2 nights in XTSY Private Room',
              'Private boating on Dawki crystal river',
              'Sunset picnic at Laitlum Canyons',
              'Candlelight dinner at TAB Bistro',
              'Guided Cherrapunji & waterfalls tour',
              'All breakfasts + 2 special dinners',
              'Airport/station transfers',
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => openWhatsApp("Hi, I'm interested in the Meghalaya Couple Tour Package.")}
            className="mt-6 block w-full text-center px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90"
          >
            Book via WhatsApp
          </button>
        </div>

        <PageNotes
          variant="plain"
          id="couple-trip-notes"
          title="How the five days fit together"
          notes={[
            { h: 'A suggested order', p: 'Arrive and settle into Experience by XTSY, then spend a day on Shillong and the sunset picnic at Laitlum, a day in Cherrapunji, and a day on the Umngot at Dawki. The XTSY desk confirms the final order with you, around your dates and the weather.' },
            { h: 'Getting there', p: 'Airport or station transfers are included. Most couples arrive at Guwahati, about 3 hours from Shillong by road, so plan an arrival before mid-afternoon to reach the suite in daylight.' },
            { h: 'Where you stay', p: 'Experience by XTSY is the glass couple suite at XTSY Travellers Hostel in New Shillong Township. The other two nights are in a private room at the same hostel, so you never change towns.' },
            { h: 'When to go', p: 'November to April is best: the Umngot at Dawki runs clear for the boat ride and Laitlum sunsets are rarely lost to cloud. In the monsoon the Cherrapunji waterfalls are at their fullest.' },
            { h: 'Booking', p: 'Message the XTSY desk on WhatsApp with your dates. The booking amount is non-refundable once confirmed, and the plan can be adjusted for a special occasion such as an anniversary or a birthday. Tell us about food preferences for the two special dinners when you book.' },
          ]}
        />

        <nav className="mt-12 border-t border-border pt-8">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            <Link to="/guides/things-to-do-in-meghalaya" className="text-sm text-primary hover:underline">Things to Do in Meghalaya</Link>
            <Link to="/tours/meghalaya-tour-packages" className="text-sm text-primary hover:underline">All Tour Packages</Link>
            <Link to="/tours/shillong-tour-package" className="text-sm text-primary hover:underline">Shillong Tour</Link>
          </div>
        </nav>
      </div>
    </main>
    <PageFaq path="/tours/meghalaya-couple-tour-package" />
    <Footer />
  </div>
);

export default MeghalayaCoupleTourPackage;
