/** /stays — every XTSY stay: the flagship hostel, the Shnonpedeng camp and partner stays to come. */
import { PageShell, Breadcrumbs } from '@/components/v2/blocks';
import { StaysPortfolio } from '@/components/v2/StaysPortfolio';
import { BOOKING_URL } from '@/data/booking';

export default function StaysV2() {
  return (
    <PageShell cta={{ title: 'Your bed in the pines is waiting.', sub: 'Book XTSY Travellers Hostel online, or ask the desk on WhatsApp about the camp and partner stays.', bookTo: BOOKING_URL, bookLabel: 'Book now' }}>
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Stays' }]} />
      <StaysPortfolio heading="XTSY stays" as="h1" />
    </PageShell>
  );
}
