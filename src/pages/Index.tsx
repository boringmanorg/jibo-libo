import { WeddingBand } from '@/components/v2/weddings';
import { memo } from "react";
import { Helmet } from '@/lib/seo/helmet';
import SEOHead, { getSEOConfig } from "@/components/SEOHead";
import { useScrollDepthTracking } from "@/hooks/useScrollDepthTracking";
import SiteHeader from "@/components/v2/SiteHeader";
import SiteFooter from "@/components/v2/SiteFooter";
import { CelebrationBand } from "@/components/v2/Celebration";
import CtaBand from "@/components/v2/CtaBand";
import HomeHero from "@/components/v2/home/HomeHero";
import RankedPageQuestions from '@/components/seo/RankedPageQuestions';
import { rankedQuestionsFor } from '@/data/rankedPageQuestions';
import {
  LastMinuteBar, StatsStrip, PromiseMarquee, Trending, Stays, CampsiteBanner, StateExplorer,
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
          <BrandStory />
          <Trending />
          <PrimeRail />
          <Stays />
          <Reviews />
          <CampsiteBanner />
          <StateExplorer />
          <GlampFeature />
          <WeddingBand />
          <BistroFeature />
          <ToursRow />
          <TonightDeals />
          <ExpeditionsBanner />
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
