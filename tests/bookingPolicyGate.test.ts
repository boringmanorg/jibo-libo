import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { bookingDestination } from '@/components/BookingPolicyGate';
import { PAY_AT_HOTEL_POINTS } from '@/data/hostelPolicies';
import { BOOKING_URL } from '@/data/booking';

const SITE = 'https://xtsy.one';

describe('pay-at-hotel note before ZimmerStack (owner, 3 Dec 2026)', () => {
  it('says the three points the owner asked for', () => {
    expect(PAY_AT_HOTEL_POINTS).toEqual([
      'The booking amount is non-refundable.',
      'For bookings of ₹2,000 or less in total, the hotel or hostel may collect the full amount.',
      'For bookings above ₹2,000, the hotel or hostel may collect a 30% non-refundable advance to confirm the booking.',
    ]);
  });

  it('stops every link to the ZimmerStack site, with or without dates', () => {
    expect(bookingDestination(BOOKING_URL, SITE)).toBe(BOOKING_URL);
    const dated = 'https://xtsy-travellers-hostel.zimmerstack.site/book?checkIn=2026-12-20&checkOut=2026-12-22';
    expect(bookingDestination(dated, SITE)).toBe(dated);
  });

  it('stops old /book links too, and sends them straight to ZimmerStack', () => {
    expect(bookingDestination('/book', SITE)).toBe(BOOKING_URL);
    expect(bookingDestination('/book?checkIn=2026-12-20&checkOut=2026-12-22', SITE)).toContain('zimmerstack.site/book?checkIn=2026-12-20');
  });

  it('lets camping, WhatsApp and ordinary pages through', () => {
    for (const href of ['/book/campsite', '/book?location=shnonpedeng', '/stays', '/tab-bistro', 'https://wa.me/919999999999', 'tel:+911234', '#rooms']) {
      expect(bookingDestination(href, SITE)).toBeNull();
    }
  });

  it('is mounted once for the whole site', () => {
    expect(readFileSync('src/routes/__root.tsx', 'utf8')).toContain('<BookingPolicyGate />');
  });
});
