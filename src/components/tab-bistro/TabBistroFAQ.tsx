import { memo } from "react";
import { Helmet } from '@/lib/seo/helmet';

import { tabBistroFaqs } from '@/data/tabBistroFaqs';
export { tabBistroFaqs };


const TabBistroFAQ = memo(() => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: tabBistroFaqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <section id="faq">
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>
      <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-playfair mb-2">
        Frequently Asked Questions
      </h2>
      <p className="text-muted-foreground text-sm mb-8">
        Breakfast, rooftop dining, hours and catering at TAB Bistro in Shillong.
      </p>

      <div className="space-y-3">
        {tabBistroFaqs.map((f) => (
          <details
            key={f.q}
            className="group rounded-xl bg-card border border-border p-5 hover:border-amber-500/30 transition-colors"
          >
            <summary className="cursor-pointer list-none flex items-center justify-between gap-3 text-base font-semibold text-foreground">
              {f.q}
              <span className="text-amber-400 transition-transform group-open:rotate-45 text-xl leading-none">+</span>
            </summary>
            <p className="text-sm text-muted-foreground leading-relaxed mt-3">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
});

TabBistroFAQ.displayName = "TabBistroFAQ";
export default TabBistroFAQ;
