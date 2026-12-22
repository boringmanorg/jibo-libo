/**
 * TAB Bistro dine-in offer banner, shown on /tab-bistro, /tab-bistro/catering and every restaurant guide.
 * Text comes from src/data/tabBistroOffer.ts only.
 */
import { DINE_IN_DISCOUNT, ID_DINE_IN_DISCOUNT, OFFER_SENTENCE, OFFER_TERMS } from '@/data/tabBistroOffer';
import { waLink } from '@/components/v2/primitives';
import { PLUXEE_PAGE, PLUXEE_SHORT } from '@/data/pluxee';

/** TAB Bistro's own Google Business Profile short link (siteSchemas hasMap), review form. */
const GOOGLE_REVIEW_URL = 'https://g.page/tabbistrobyxtsy/review';

export function DineInOffer({ className = '', compact = false }: { className?: string; compact?: boolean }) {
  const book = waLink(`Hi TAB Bistro! I’d like to book a table for dine-in (${DINE_IN_DISCOUNT}% / ${ID_DINE_IN_DISCOUNT}% with ID). Date/time: … People: …`, 'tab-bistro-offer');
  return (
    <aside aria-label="TAB Bistro dine-in offer" data-dine-in-offer className={`rounded-[24px] bg-xt-pine p-6 text-[#EAF0EA] sm:p-8 ${className}`}>
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-2">
          <p className="m-0 flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <span className="xt-display text-[44px] leading-none sm:text-[56px]">{DINE_IN_DISCOUNT}% off</span>
            <span className="text-[18px] font-extrabold">dine-in at TAB Bistro</span>
            <span className="rounded-full bg-[#F2B8C2] px-3 py-1 text-[14px] font-extrabold text-xt-ink">{ID_DINE_IN_DISCOUNT}% with a nearby student or staff ID</span>
          </p>
          {!compact && <p className="m-0 max-w-3xl text-[16px] leading-relaxed text-[#C8D6CC]">{OFFER_SENTENCE}</p>}
          <p className="m-0 text-[13px] leading-relaxed text-[#C8D6CC]">{OFFER_TERMS}</p>
          <p className="m-0 text-[14px] font-bold"><a href={PLUXEE_PAGE} className="text-[#EAF0EA] underline underline-offset-2">{PLUXEE_SHORT}</a></p>
          {/* 21 Dec 2026: more Google reviews lift TAB Bistro in local results. */}
          {!compact && <p className="m-0 text-[14px] font-bold"><a href={GOOGLE_REVIEW_URL} target="_blank" rel="noopener" className="text-[#EAF0EA] underline underline-offset-2">Eaten with us? Review TAB Bistro on Google</a></p>}
        </div>
        <a href={book} className="inline-flex h-12 shrink-0 items-center justify-center rounded-full bg-[#EAF0EA] px-6 text-[16px] font-extrabold text-xt-pine">Book a table</a>
      </div>
    </aside>
  );
}
