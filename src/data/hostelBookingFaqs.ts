import { BOOKING_POLICY_ANSWER, BOOKING_POLICY_TEXT, HOSTEL_POLICIES } from '@/data/hostelPolicies';
/**
 * Shared deal-intent FAQ set reused across every hostel booking page
 * (/stays/hostel-booking, /stays/hostel-near-me, /stays/best-hostel-in-shillong, /tours/backpacking-india).
 * Kept in one place so the on-page copy and the FAQPage JSON-LD never drift apart.
 */
export interface HostelFaq {
  q: string;
  a: string;
}

export const hostelDealFaqs: HostelFaq[] = [
  {
    q: 'Do you need to book a hostel in advance in Shillong?',
    a: "For dorm beds, 3 to 7 days ahead is usually enough outside peak season. Book 2 to 4 weeks ahead for October to May, Christmas and New Year, the Cherry Blossom Festival, Durga Puja and long weekends, and always for private rooms or Experience by XTSY. Tap Book now on xtsy.one to see live availability and the full price for your dates, and book there.",
  },
  {
    q: 'How do I get the best hostel deals?',
    a: 'Five things move the price the most: (1) book direct instead of through Hostelworld or Booking.com so no 15–18% commission is priced in, (2) travel midweek — Sunday to Thursday beds are more affordable than Friday/Saturday, (3) stay 3+ nights to trigger the long-stay discount, (4) travel in the June–September monsoon shoulder when Meghalaya is greenest and rates are lowest, and (5) message us on WhatsApp before booking — we can often match or beat any OTA rate you have found.',
  },
  {
    q: 'Is it more affordable to book a hostel direct or on Hostelworld / Booking.com?',
    a: "Usually direct. Travel sites charge the property a commission, which is often built into the price you see. Booking direct from xtsy.one shows the direct rate, and the XTSY desk can help if you have a question.",
  },
  {
    q: 'Are there group, long-stay or student discounts?',
    a: 'Yes. Groups of 6+ get a dedicated group rate and can block a whole dorm; stays of 7+ nights get a weekly rate; digital nomads and remote workers get a monthly work-from-hills package. Student and solo-female-traveller offers run seasonally — ask on WhatsApp at +91 88373 17070 before booking.',
  },
  {
    q: 'What happens if I need to cancel or change my dates?',
    a: `${BOOKING_POLICY_ANSWER} To change dates, just WhatsApp us. OTA bookings follow that OTA’s policy.`,
  },
  {
    q: 'Do I pay upfront when I book?',
    a: `${BOOKING_POLICY_TEXT.payment} The booking page shows the total and the payment terms before you confirm.`,
  },
];

/** Maps the shared FAQs to schema.org Question entities for a FAQPage node. */
export const hostelDealFaqEntities = hostelDealFaqs.map((f) => ({
  '@type': 'Question',
  name: f.q,
  acceptedAnswer: { '@type': 'Answer', text: f.a },
}));
