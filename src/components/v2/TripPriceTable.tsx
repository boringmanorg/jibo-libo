/** What one tour costs by party size, from the single price calculator (tripPricing.ts). */
import { rupees } from '@/data/meghalayaRates';
import { basicDrive, driveLabel, driverDayRates, hasDorm, quote, SELF_DRIVE_TERMS, selfDrive, TRANSFER_EXTRA, type TripPlan } from '@/data/tripPricing';

export function TripPriceTable({ plan }: { plan: TripPlan }) {
  const dorm = hasDorm(plan);
  const day = driverDayRates(plan);
  const sizes = plan.bikeTrip ? [1, 2] : [1, 2, 3, 4, 5, 6];
  return (
    <section aria-labelledby="price-by-party" className="xt-reveal overflow-hidden rounded-3xl bg-white">
      <h2 id="price-by-party" className="xt-display m-0 px-6 pt-6 text-[32px] leading-none">Price by party size</h2>
      <p className="m-0 px-6 pt-3 text-[15px] leading-relaxed text-xt-mute">Per person. Your room type and transport set the price, and you can change either one.</p>
      <table className="mt-4 w-full border-collapse text-left text-[14px] sm:text-[15px]">
        <thead>
          <tr className="border-t border-xt-cream text-[13px] text-xt-mute">
            <th scope="col" className="py-3 pl-6 pr-2 font-bold">Guests</th>
            <th scope="col" className="px-2 py-3 font-bold">Transport</th>
            {dorm && <th scope="col" className="px-2 py-3 text-right font-bold">Dorm beds</th>}
            <th scope="col" className="py-3 pl-2 pr-6 text-right font-bold">{dorm ? 'Private rooms' : 'Per person'}</th>
          </tr>
        </thead>
        <tbody>
          {sizes.map((g) => (
            <tr key={g} className={`border-t border-xt-cream ${g === plan.basis ? 'bg-xt-blush' : ''}`}>
              <th scope="row" className="py-3 pl-6 pr-2 font-extrabold">{g}</th>
              <td className="px-2 py-3">{driveLabel(basicDrive(plan, g), g)}</td>
              {dorm && <td className="px-2 py-3 text-right font-extrabold">{rupees(quote(plan, g).perPerson)}</td>}
              <td className={`py-3 pl-2 pr-6 text-right ${dorm ? '' : 'font-extrabold'}`}>{rupees(quote(plan, g, 'room').perPerson)}</td>
            </tr>
          ))}
          <tr className="border-t border-xt-cream">
            <th scope="row" className="py-3 pl-6 pr-2 font-extrabold">{plan.bikeTrip ? '3+' : '7+'}</th>
            <td colSpan={dorm ? 3 : 2} className="px-2 py-3 pr-6 font-bold">Contact us directly for a quote</td>
          </tr>
        </tbody>
      </table>
      <p className="m-0 border-t border-xt-cream px-6 py-4 text-[13px] leading-relaxed text-xt-mute">
        {!plan.bikeTrip && `With a driver: 5-seater cab ${rupees(day.cab)} a day, 7-seater ${rupees(day.seven)} a day${plan.transferDays ? `, and ${rupees(TRANSFER_EXTRA)} more on the day to Kaziranga and the day back` : ''}. `}
        {selfDrive(plan) ? SELF_DRIVE_TERMS : 'Travelling in your own vehicle? Tell the desk and the cab fare comes off.'}
      </p>
    </section>
  );
}
