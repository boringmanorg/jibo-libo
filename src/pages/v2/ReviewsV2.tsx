/**
 * /about/reviews: what guests say about XTSY Travellers Hostel. The newest written Google reviews in date order,
 * good and bad, with no Review or AggregateRating markup (Google does not allow it for a business's own reviews page).
 */
import { tm } from '@/lib/tm';
import { PageShell, PageHero, Breadcrumbs, Section, H2, StatRow, FaqList, Btn, PAD } from '@/components/v2/blocks';
import { PageCover } from '@/components/v2/RouteHeroCard';
import { Stars } from '@/components/v2/home/ReviewCard';
import { PlatformScores } from '@/components/reviews/PlatformScores';
import { GOOGLE_RATING } from '@/data/brandFacts';
import { BOOKING_URL } from '@/data/booking';
import { LATEST_REVIEWS, REVIEW_SUBJECTS, REVIEWS_READ } from '@/data/reviewsPage';
import { GOOGLE_PROFILE_URL, REVIEWS_FAQS } from '@/data/reviewsFaqs';

const day = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export default function ReviewsV2() {
  const five = REVIEWS_READ.stars[0][1];
  return (
    <PageShell>
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About', to: '/about' }, { label: 'Guest reviews' }]} />
      <PageHero
        eyebrow="Guest reviews"
        title="XTSY Travellers Hostel reviews"
        size="md"
        text={`Rated ${GOOGLE_RATING.value} out of 5 on Google from ${GOOGLE_RATING.count} reviews. Guests praise the staff, the clean rooms and the food most. The usual complaint is the distance: we are about 12 km from Police Bazar, in New Shillong Township.`}
        media={<PageCover />}
      />

      <section className={`${PAD} pt-12`}>
        <StatRow stats={[{ v: GOOGLE_RATING.value, l: `Google rating (${GOOGLE_RATING.count})` }, { v: String(five), l: `five-star, of ${REVIEWS_READ.total} read` }, { v: String(REVIEWS_READ.written), l: 'with a written comment' }]} />
      </section>

      <Section>
        <H2>How the ratings split</H2>
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="rounded-[22px] bg-white p-6 sm:p-8">
            <h3 className="m-0 text-[20px] font-extrabold">Stars on Google</h3>
            <ul className="m-0 mt-5 flex list-none flex-col gap-3 p-0">
              {REVIEWS_READ.stars.map(([n, count]) => (
                <li key={n} className="grid grid-cols-[64px_1fr_44px] items-center gap-3 text-[15px] font-bold">
                  <span>{n} star{n > 1 ? 's' : ''}</span>
                  <span aria-hidden className="h-3 overflow-hidden rounded-full bg-xt-sand"><span className="block h-full rounded-full bg-xt-crimson" style={{ width: `${(count / REVIEWS_READ.total) * 100}%` }} /></span>
                  <span className="text-right">{count}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[22px] bg-white p-6 sm:p-8">
            <h3 className="m-0 text-[20px] font-extrabold">What guests write about</h3>
            <ul className="m-0 mt-5 flex list-none flex-col gap-3 p-0 text-[15px]">
              {REVIEW_SUBJECTS.map(([label, count]) => (
                <li key={label} className="flex justify-between gap-4 border-b border-xt-line pb-3"><span className="font-bold">{label}</span><span className="text-xt-mute">{count} of {REVIEWS_READ.written} reviews</span></li>
              ))}
            </ul>
          </div>
        </div>
        <p className="m-0 text-[14px] leading-relaxed text-xt-mute">Counted from the {REVIEWS_READ.total} Google reviews online on {REVIEWS_READ.on}. A mention can be praise or a complaint.</p>
      </Section>

      <section className={`${PAD} pb-14`}>
        <div className="rounded-[32px] bg-xt-night px-5 py-8 sm:px-10"><PlatformScores /></div>
      </section>

      <Section>
        <H2>The latest {LATEST_REVIEWS.length} written reviews</H2>
        <p className="m-0 max-w-[720px] text-[16px] leading-relaxed text-xt-mute">Newest first, low ratings included, in the guests’ own words from Google up to {REVIEWS_READ.on}. Some mention stars from the glass suite: that depends on the weather and is never promised.</p>
        <ul className="m-0 grid list-none items-start gap-4 p-0 md:grid-cols-2 lg:grid-cols-3">
          {LATEST_REVIEWS.map((r) => (
            <li key={r.name + r.date} className="flex flex-col gap-3 rounded-[22px] bg-white p-6">
              <Stars n={r.rating} />
              <p className="m-0 whitespace-pre-line text-[15px] leading-relaxed">{r.comment}</p>
              <span className="mt-auto text-[13px] font-bold text-xt-mute">{r.name}, {day(r.date)}</span>
              {r.ownerReply && <p className="m-0 rounded-xl bg-xt-cream p-3 text-[13px] leading-relaxed"><b>{tm('Reply from XTSY:')}</b> {r.ownerReply}</p>}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-3">
          <Btn to={GOOGLE_PROFILE_URL} kind="light">See every review on Google</Btn>
          <Btn to={BOOKING_URL}>Check availability</Btn>
        </div>
      </Section>

      <FaqList faqs={REVIEWS_FAQS} schema={false} title="Questions about our reviews" />
    </PageShell>
  );
}
