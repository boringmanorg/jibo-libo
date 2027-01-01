/** /stays — every XTSY stay: the flagship hostel and the Shnonpedeng camp. */
import { PageShell, Breadcrumbs } from '@/components/v2/blocks';
import { StaysPortfolio } from '@/components/v2/StaysPortfolio';
import { BOOKING_URL } from '@/data/booking';
import PageNotes from '@/components/PageNotes';
import { CHERRAPUNJI_HOMESTAY as SOHRA } from '@/data/cherrapunjiHomestay';
import { CAMP, CAMP_PLANS } from '@/data/shnonpedengCamp';
import { PAY_AT_HOTEL_POINTS } from '@/data/hostelPolicies';
import { inr, lowestDormPrice, roomPrice } from '@/components/v2/pricing';

export default function StaysV2() {
  return (
    <PageShell cta={{ title: 'Your bed in the pines is waiting.', sub: 'Book XTSY Travellers Hostel online, or check the camp and House of XTSY, Sohra on WhatsApp.', bookTo: BOOKING_URL, bookLabel: 'Book now' }}>
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Stays' }]} />
      <StaysPortfolio heading="XTSY stays" as="h1" />
      <PageNotes
        id="choosing-a-stay"
        title="Choosing your XTSY stay"
        notes={[
          { h: 'Staying in Shillong', p: `XTSY Travellers Hostel is a direct XTSY franchise, on Mawdiangdiang Road in New Shillong Township. Dorm beds start at ${inr(lowestDormPrice())} a night and there is a female-only dorm (currently sold out). Private rooms start at ${inr(roomPrice('king-double-room').now)}, and Experience by XTSY, the glass couple suite, is ${inr(roomPrice('xtsy-270').now)} a night.` },
          { h: 'Staying by the river at Dawki', p: `${CAMP.name} is a trusted accommodation partner of Voyage by XTSY, beside the Umngot. A tent for two is ${inr(CAMP_PLANS.tent.price)} a night and a tent for one is ${inr(CAMP_PLANS.bed.price)}. The partner runs the camp and its meals, and the XTSY desk takes the booking on WhatsApp.` },
          { h: 'Staying in Cherrapunji', p: `${SOHRA.name} is a trusted accommodation partner of Voyage by XTSY in Sohra (Cherrapunji). For ${SOHRA.guests} guests, stay only is ${inr(SOHRA.plans[0].price)} a night, or ${inr(SOHRA.plans[1].price)} with breakfast. A ${SOHRA.advancePercent}% advance is required. Check availability through the XTSY desk on WhatsApp; there is no online booking engine for this stay.` },
          { h: 'Staying elsewhere in the Northeast', p: 'Multi-day XTSY tours include hotels, and the desk stays your single point of contact on WhatsApp.' },
          { h: 'How booking and payment work', p: `Only XTSY Travellers Hostel offers online booking and live availability. The camp and House of XTSY, Sohra are confirmed on WhatsApp. Hostel policy: ${PAY_AT_HOTEL_POINTS.join(' ')}` },
        ]}
      />
    </PageShell>
  );
}
