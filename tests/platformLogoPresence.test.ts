import { describe, expect, it } from 'vitest';
import { LISTING_LOGOS } from '../src/data/platformLogos';
import { SOCIAL_PROFILES } from '../src/data/socialProfiles';

describe('Brand logo presence strips', () => {
  it('never turns a listing logo into a redirect off xtsy.one', () => {
    expect(LISTING_LOGOS.map((l) => l.name)).toEqual([
      'Google', 'Tripadvisor', 'Booking.com', 'Hostelworld', 'Expedia', 'Agoda', 'MakeMyTrip', 'Goibibo', 'Airbnb', 'Trip.com',
    ]);
    expect(LISTING_LOGOS.every((l) => !l.href)).toBe(true);
  });

  it('keeps the social strip links to the owned channels', () => {
    expect(SOCIAL_PROFILES.map((p) => p.url)).toEqual([
      'https://www.instagram.com/xtsy.shillong', 'https://www.instagram.com/tabbistro.shillong', 'https://www.facebook.com/1361457253715282',
      'https://www.youtube.com/@voyagebyxtsy', 'https://www.linkedin.com/company/xtsy-ventures',
    ]);
  });
});
