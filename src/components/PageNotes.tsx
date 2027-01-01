/**
 * Short planning notes under a page's main content: a heading and a few questions guests ask,
 * each answered in a sentence or two. Added for pages the SEO audit of 4 Dec 2026 found thin.
 * `v2` matches the redesigned pages; `plain` matches the older article pages.
 */
import { tm } from '@/lib/tm';
import type { ReactNode } from 'react';
import { PAD } from '@/components/v2/blocks';

export interface PageNote { h: string; p: ReactNode }

export default function PageNotes({ id, title, notes, variant = 'v2' }: { id: string; title: string; notes: PageNote[]; variant?: 'v2' | 'plain' }) {
  if (variant === 'plain') {
    return (
      <section className="mt-12" aria-labelledby={id}>
        <h2 id={id} className="text-2xl font-bold text-foreground">{tm(title)}</h2>
        <div className="mt-5 grid gap-6 md:grid-cols-2">
          {notes.map((n) => (
            <div key={n.h}>
              <h3 className="font-semibold text-foreground">{tm(n.h)}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{n.p}</p>
            </div>
          ))}
        </div>
      </section>
    );
  }
  return (
    <section aria-labelledby={id} className={`${PAD} pb-16`}>
      <h2 id={id} className="xt-display m-0 text-[40px] leading-none sm:text-[52px]">{tm(title)}</h2>
      <div className="mt-8 grid gap-x-10 gap-y-7 md:grid-cols-2">
        {notes.map((n) => (
          <div key={n.h} className="flex max-w-[620px] flex-col gap-2">
            <h3 className="m-0 text-[19px] font-extrabold">{tm(n.h)}</h3>
            <p className="m-0 text-[16px] leading-relaxed text-xt-mute">{n.p}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
