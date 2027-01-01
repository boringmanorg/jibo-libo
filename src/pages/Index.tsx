import { WeddingBand } from '@/components/v2/weddings';
import { memo } from "react";
import { Helmet } from '@/lib/seo/helmet';
import SEOHead, { getSEOConfig } from "@/components/SEOHead";
import { useScrollDepthTracking } from "@/hooks/useScrollDepthTracking";
import SiteHeader from "@/components/v2/SiteHeader";
import SiteFooter from "@/components/v2/SiteFooter";
import { CelebrationBand } from "@/components/v2/Celebration";
import CtaBand from "@/components/v2/CtaBand";
import HomeHero, { PetBand } from "@/components/v2/home/HomeHero";
import RankedPageQuestions from '@/components/seo/RankedPageQuestions';
import { rankedQuestionsFor } from '@/data/rankedPageQuestions';
import {
  LastMinuteBar, PartHeading, StatsStrip, PromiseMarquee, Trending, Stays, CampsiteBanner, StateExplorer,
  PrimeRail, GlampFeature, BistroFeature, ToursRow, TonightDeals, ExpeditionsBanner, Reviews,
  SeoLinks,
} from "@/components/v2/home/HomeSections";
import { BrandStory } from "@/components/booking/engine/BookExtras";

const Index = memo(() => {
  // Track scroll depth milestones (25%, 50%, 75%, 100%)
  useScrollDepthTracking({ pageId: 'homepage' });
  
  const seoConfig = getSEOConfig('home');

  const homeFaqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: (rankedQuestionsFor('/') ?? []).map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };

  return (
    <>
      <SEOHead structuredDataOnly 
        title={seoConfig.title}
        description={seoConfig.description}
        keywords={seoConfig.keywords}
        canonicalUrl="https://xtsy.one/"
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(homeFaqSchema)}</script>
      </Helmet>
      
      <div className="xt min-h-screen">
        <SiteHeader />
        <LastMinuteBar />
        <main>
          <HomeHero />
          <StatsStrip />
          <CelebrationBand />
          <PromiseMarquee />

          {/* Original photos: stays, rooms and the restaurant */}
          <PartHeading kind="original" />
          <BrandStory />
          <Stays />
          <TonightDeals />
          <GlampFeature />
          <BistroFeature />
          <CampsiteBanner />
          <Reviews />

          {/* Animated pictures: ways to travel, places, tours */}
          <PartHeading kind="animated" />
          <PrimeRail />
          <StateExplorer />
          <Trending />
          <ToursRow />
          <ExpeditionsBanner />
          <WeddingBand />
          <PetBand />
          <RankedPageQuestions path="/" />
          <SeoLinks />
          <CtaBand />
        </main>
        <SiteFooter />
      </div>
    </>
  );
});

Index.displayName = 'Index';

export default Index;
