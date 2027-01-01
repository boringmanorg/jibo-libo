import { HeroSplit } from '@/components/v2/RouteHeroCard';
import { RealPhotos } from '@/components/v2/RealPhotos';
import { Link } from '@/lib/router-compat';
import { Helmet } from '@/lib/seo/helmet';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Breadcrumbs from '@/components/Breadcrumbs';
import { Heart, Check, Calendar } from 'lucide-react';
import PageFaq from '@/components/seo/PageFaq';
import { openWhatsApp } from '@/utils/privacyCompliantWhatsApp';
import PageNotes from '@/components/PageNotes';
import { COUPLE_EXCLUSIONS, couplePrice, RATES, rupees } from '@/data/meghalayaRates';

const PRICE = couplePrice('5d');

const MeghalayaCoupleTourPackage = () => (
  <div className="min-h-screen bg-background">
    <Helmet>
      <title>Meghalaya Couple Tour Package 2026 — Romantic Getaway | XTSY</title>
      <meta name="description" content={`Private 5-day Meghalaya tour for couples from Guwahati: ${rupees(PRICE.room)} per couple with a private room, or ${rupees(PRICE.suite)} with Experience by XTSY.`} />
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
          A private 5-day trip for two from Guwahati, with your own car and driver and all four nights in New Shillong. Stay in a private room, or choose Experience by XTSY, the glass suite.
        </p>
        </HeroSplit>

        <div className="mt-8 rounded-xl border border-border p-6">
          <span className="inline-block px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full mb-4">Romantic Getaway</span>
          <h2 className="text-xl font-bold text-foreground">5-Day Romantic Meghalaya</h2>
          <div className="flex items-center gap-2 mt-2 text-muted-foreground text-sm">
            <Calendar className="h-4 w-4" /> 5 Days / 4 Nights
          </div>
          <p className="mt-4 text-3xl font-bold text-foreground">{rupees(PRICE.room)} <span className="text-sm font-normal text-muted-foreground">per couple, private room</span></p>
          <p className="mt-1 text-sm font-semibold text-foreground">{rupees(PRICE.suite)} per couple with Experience by XTSY, stay only</p>
          <p className="mt-1 text-sm font-semibold text-foreground">{rupees(PRICE.suiteWithBreakfast)} per couple with Experience by XTSY and breakfast</p>
          <ul className="mt-4 space-y-2">
            {[
              'Private 5-seater car with driver for all 5 days',
              'Pickup and drop in Guwahati (airport or railway station)',
              '4 nights for two in a private room, or Experience by XTSY at the higher price',
              'Day trip to Dawki and Mawlynnong',
              'Day trip to the Cherrapunji waterfalls',
              'Shillong sights and sunset at Laitlum Canyons',
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
          <h3 className="mt-6 text-sm font-bold text-foreground">Not included</h3>
          <ul className="mt-2 space-y-1">
            {COUPLE_EXCLUSIONS.map((item) => <li key={item} className="text-sm text-muted-foreground">{item}</li>)}
          </ul>
          <button
            type="button"
            onClick={() => openWhatsApp("Hi, I'm interested in the Meghalaya Couple Tour Package.")}
            className="mt-6 block w-full text-center px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90"
          >
            Book via WhatsApp
          </button>
        </div>

        <RealPhotos className="mt-10" max={3} places={['Laitlum', 'Dawki', 'Mawlynnong']} />

        <PageNotes
          variant="plain"
          id="couple-trip-notes"
          title="How the five days fit together"
          notes={[
            { h: 'A suggested order', p: 'Arrive and settle in, then spend a day on Shillong and sunset at Laitlum, a day in Cherrapunji, and a day on the Umngot at Dawki. The XTSY desk confirms the final order with you, around your dates and the weather.' },
            { h: 'Getting there', p: 'Pickup and drop in Guwahati are included. Shillong is about 3 to 4 hours away by road, so plan to arrive before mid-afternoon.' },
            { h: 'Where you stay', p: `All four nights are at XTSY Travellers Hostel in New Shillong Township, so you never change towns. A private room is ${rupees(RATES.shillongRoom)} a night. Experience by XTSY, the glass suite for two, is ${rupees(RATES.suite)} a night, or ${rupees(RATES.suiteWithBreakfast)} with breakfast. You can also mix the two; the desk works out the price.` },
            { h: 'When to go', p: 'November to April is best: the Umngot at Dawki runs clear for the boat ride and Laitlum sunsets are rarely lost to cloud. In the monsoon the Cherrapunji waterfalls are at their fullest.' },
            { h: 'Booking', p: 'Message the XTSY desk on WhatsApp with your dates. The booking amount is non-refundable once confirmed, and the plan can be adjusted for a special occasion such as an anniversary or a birthday. Candlelight dinner and meal plans can be added; ask for a quote when you book.' },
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
