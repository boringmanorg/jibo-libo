/**
 * XTSY Rentals terms (owner, 5 Dec 2026). One place for the wording, so the rentals page, the booking
 * promos and the rental guide pages say the same thing.
 */
import { CARS, BIKES, CAR_FROM } from './rentalFleet';

export const RENTAL_PICKUP_POINTS = 'Guwahati Railway Station or Guwahati Airport';
export const RENTAL_TERMS = {
  pickup: `Pickup and drop at ${RENTAL_PICKUP_POINTS}, with no pickup or drop charge in Guwahati.`,
  otherAreas: 'Pickup and drop in Shillong, Silchar or any other service area is charged; the desk quotes it when you book.',
  km: 'No kilometre limit.',
  // Owner, 25 Dec 2026.
  driverAge: 'The driver must be 18 or older with a valid driving licence.',
  damage: 'Any damage to the vehicle during the rental is borne by the guest.',
  // Owner, 11 Dec 2026: XTSY is the service provider; partner rental agencies own the vehicles.
  supplier: 'XTSY arranges the rental as a service provider. The vehicles are supplied by partner rental agencies; XTSY does not own the fleet.',
} as const;

const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`;
/** Fleet lines for guide pages, straight from the rate list. */
export const carLines = (filter: (tag: string) => boolean = () => true) =>
  CARS.filter((c) => filter(c.tag)).map((c) => `${c.name} (${c.specs[1]}, ${c.specs[0].toLowerCase()}) — ${inr(c.price!)}/day`);
export const bikeLines = () => BIKES.filter((b) => b.price && b.name.startsWith('RE ')).map((b) => `Royal Enfield ${b.name.replace(/^RE /, '')} — ${inr(b.price!)}/day`);
export const CAR_RANGE = `${inr(CAR_FROM)}–${inr(Math.max(...CARS.map((c) => c.price!)))}/day`;
export const SUV_FROM = inr(Math.min(...CARS.filter((c) => /SUV/.test(c.tag)).map((c) => c.price!)));
