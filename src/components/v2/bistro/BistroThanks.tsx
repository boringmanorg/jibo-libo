/** The last page of the printed menu: thank you, review us on Google, follow us on Instagram. */
import { TAB_BISTRO_INSTAGRAM, TAB_BISTRO_REVIEW } from '@/data/tabBistroLinks';
import { Btn } from '@/components/v2/blocks';
import { BistroArt } from './BistroArt';

export function BistroThanks({ className = '' }: { className?: string }) {
  return (
    <section
      aria-labelledby="bistro-thanks"
      className={`relative overflow-hidden rounded-[32px] bg-[#B3262E] px-6 py-12 text-center text-[#FFFDF6] sm:px-14 sm:py-16 ${className}`}
      style={{ backgroundImage: 'repeating-conic-gradient(from 0deg at 50% 50%, rgba(255,255,255,.07) 0deg 6deg, transparent 6deg 12deg)' }}
    >
      <BistroArt name="biryani" decorative sizes="260px" className="absolute -left-16 bottom-4 hidden h-auto w-[250px] lg:block" />
      <BistroArt name="hakka-noodles" decorative sizes="240px" className="absolute -right-14 top-6 hidden h-auto w-[230px] lg:block" />
      <div className="relative mx-auto flex max-w-[620px] flex-col items-center gap-5">
        <h2 id="bistro-thanks" className="xt-display m-0 text-[44px] font-normal leading-[0.95] sm:text-[64px]">Thank you for visiting TAB Bistro by XTSY™</h2>
        <p className="m-0 bg-[#FFC21A] px-4 pb-1.5 pt-2.5 font-display text-[24px] leading-none tracking-[0.03em] text-[#3A0A0D] sm:text-[30px]">We welcome you again</p>
        <div className="mt-2 flex flex-wrap justify-center gap-3">
          <Btn to={TAB_BISTRO_REVIEW} kind="outline-light">Review us on Google</Btn>
          <Btn to={TAB_BISTRO_INSTAGRAM} kind="outline-light">@tabbistro.shillong</Btn>
        </div>
      </div>
    </section>
  );
}
