import { describe, it, expect } from 'vitest';
import { HOME_FEATURED_REVIEWS } from '@/data/homeFeaturedReviews';
import { pickFloating, defaultReviews } from '@/components/v2/home/HomeReviews';

describe('homepage saved first-render data', () => {
  it('eight saved review cards match the live review feed selection', () => {
    expect(HOME_FEATURED_REVIEWS).toEqual(pickFloating(defaultReviews()));
    expect(HOME_FEATURED_REVIEWS).toHaveLength(8);
  });
});
