import { describe, expect, it } from 'vitest';
import { hostelGoogleReviewSnapshot } from '@/data/hostelGoogleReviewSnapshot';
import { LATEST_REVIEWS, REVIEWS_READ } from '@/data/reviewsPage';

describe('/about/reviews', () => {
  const written = [...hostelGoogleReviewSnapshot.reviews].filter((r) => r.comment.trim()).sort((a, z) => z.date.localeCompare(a.date));
  it('shows the newest written reviews word for word, without dropping low ratings', () => {
    expect(LATEST_REVIEWS.map((r) => [r.name, r.rating, r.comment])).toEqual(written.slice(0, LATEST_REVIEWS.length).map((r) => [r.name, r.rating, r.comment]));
  });
  it('counts match the saved reviews', () => {
    expect([REVIEWS_READ.total, REVIEWS_READ.written]).toEqual([hostelGoogleReviewSnapshot.reviews.length, written.length]);
    for (const [n, c] of REVIEWS_READ.stars) expect(hostelGoogleReviewSnapshot.reviews.filter((r) => r.rating === n)).toHaveLength(c);
  });
});
