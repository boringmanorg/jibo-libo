/** OTA snapshot scores, not availability or a blended multi-platform rating. Google is shown separately above. */
export const hostelPlatformScores = [
  { platform: 'Booking.com', status: 'No reviews yet' },
  { platform: 'Hostelworld', value: '8.6', scale: 10 },
  { platform: 'Goibibo', value: '4.7', scale: 5 },
  { platform: 'MakeMyTrip', value: '4.1', scale: 5 }, // 34 ratings, checked 23 Dec 2026
  { platform: 'Agoda', value: '8.3', scale: 10 }, // 34 reviews, checked 21 Dec 2026
  { platform: 'Tripadvisor', value: '5.0', scale: 5 },
  { platform: 'Expedia', value: '8.0', scale: 10 },
  { platform: 'Trip.com', status: 'Find us on Trip.com' },
] as const;

/** Airbnb score of the Experience by XTSY listing only (owner, 23 Dec 2026). Never show it as a hostel score. */
export const SUITE_AIRBNB_SCORE = { platform: 'Airbnb', value: '4.4', scale: 5 } as const;
