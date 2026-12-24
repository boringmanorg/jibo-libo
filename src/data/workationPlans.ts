/** Workation plan prices and inclusions, shared by /stays/workation and the XTSY AI Helpline. */
export const WORKATION_PLANS = [
  // Owner, 3 and 4 Dec 2026: weekly and monthly plans include breakfast, chosen from the TAB Bistro
  // breakfast menu (shown below with its menu prices); stays are otherwise room only.
  { t: 'Weekly', total: 5400, nights: 7, inc: ['7 nights stay', 'Unlimited Wi-Fi', 'Co-working access', 'Breakfast from the TAB Bistro menu'] },
  { t: 'Monthly', total: 22999, nights: 30, hot: true, inc: ['30 nights stay', 'Unlimited Wi-Fi', 'Common workspace', 'Breakfast from the TAB Bistro menu', 'Laundry service'] },
  { t: 'Quarterly', total: 64999, nights: 90, inc: ['90 nights stay, room only', 'Unlimited Wi-Fi', 'Common workspace', 'Priority support', 'Storage space'] },
];
