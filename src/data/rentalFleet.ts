/**
 * XTSY Rentals self-drive fleet and bikes. Owner, 21 Nov 2026: this car list and these daily rates
 * replace the earlier (diesel) list; every car is petrol except the Toyota Innova Crysta (diesel).
 * Owner, 5 Dec 2026: Swift removed; i20 ₹2,000; Urban Cruiser ₹2,800.
 * Owner, 10 Dec 2026: photos are Indian-market models with number plates masked (in-* keys in sitePhotos.ts),
 * and a TVS NTorq scooty is available in Shillong: ₹700 a day, ₹1,200 for 2 days (owner, 10 Dec 2026).
 * Rates are per day with no kilometre limit (owner, 5 Dec 2026; was 400 km/day). Browser-safe; used by
 * /tours/xtsy-rentals and /book. Pickup, drop and damage terms: rentalTerms.ts.
 */
export type Vehicle = {
  name: string;
  /** Per-day rate in INR. Omit for vehicles quoted on enquiry. */
  price?: number;
  tag: string;
  specs: string[];
  badge?: string;
  note?: string;
  /** Key into rentalPhotos for the vehicle's photograph. */
  photo?: string;
};

const car = (name: string, price: number, tag: string, seats: number, fuel: 'Petrol' | 'Diesel', photo: string, badge?: string): Vehicle =>
  ({ name, price, tag, specs: [fuel, `${seats} seats`, 'No km limit'], photo, ...(badge ? { badge } : {}) });

export const CARS: Vehicle[] = [
  car('Suzuki Ignis', 1800, 'Compact hatchback', 5, 'Petrol', 'in-car-ignis'),
  car('Maruti Baleno', 2250, 'Premium hatchback', 5, 'Petrol', 'in-car-baleno'),
  car('Hyundai i20', 2000, 'Premium hatchback', 5, 'Petrol', 'in-car-i20'),
  car('Tata Punch', 2400, 'Micro SUV', 5, 'Petrol', 'in-car-punch'),
  car('Hyundai Venue', 2600, 'Compact SUV', 5, 'Petrol', 'in-car-venue-any'),
  car('Toyota Urban Cruiser', 2800, 'Compact SUV', 5, 'Petrol', 'in-car-urban-cruiser'),
  car('Kia Sonet', 2800, 'Compact SUV', 5, 'Petrol', 'in-car-sonet'),
  car('Suzuki Ertiga', 3000, 'Family MPV', 7, 'Petrol', 'in-car-ertiga-any'),
  car('Kia Carens', 3500, 'Family MPV', 7, 'Petrol', 'in-car-carens'),
  car('Toyota Innova Crysta', 4200, 'Premium MPV', 7, 'Diesel', 'in-car-innova-crysta', 'Diesel'),
];

/** TVS NTorq scooty, Shillong only (owner, 10 Dec 2026). */
export const SCOOTY_RATE = { day: 700, twoDays: 1200 } as const;
const inrN = (n: number) => `₹${n.toLocaleString('en-IN')}`;

export const BIKES: Vehicle[] = [
  { name: 'RE Meteor 350', price: 1300, tag: 'Cruiser', specs: ['350cc', '42 km/l'], photo: 'bike-meteor-350' },
  { name: 'RE Himalayan 411', price: 1300, tag: 'Adventure', specs: ['411cc', '35 km/l'], photo: 'in-bike-himalayan-any' },
  { name: 'RE Hunter 350', price: 1600, tag: 'Roadster', specs: ['350cc', '40 km/l'], photo: 'bike-hunter-350' },
  { name: 'RE Himalayan 450', price: 1800, tag: 'Adventure', specs: ['450cc', '30 km/l'], badge: 'New 2024', photo: 'in-bike-himalayan-450-any' },
  { name: 'TVS NTorq 125 (scooty)', price: SCOOTY_RATE.day, tag: 'Scooty · Shillong', specs: ['125cc', `${inrN(SCOOTY_RATE.twoDays)} for 2 days`, 'Shillong only'], photo: 'in-scooty-ntorq' },
];

export const CAR_FROM = Math.min(...CARS.map((c) => c.price ?? Infinity));
/** Cheapest Royal Enfield (the scooty is priced separately). */
export const BIKE_FROM = Math.min(...BIKES.filter((b) => b.name.startsWith('RE ')).map((b) => b.price ?? Infinity));
