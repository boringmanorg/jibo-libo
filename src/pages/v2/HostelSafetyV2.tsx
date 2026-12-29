import { ShieldCheck, Moon, Clock, Users, LockKeyhole, MessageCircle } from 'lucide-react';
import { PageShell, PAD, Btn } from '@/components/v2/blocks';
import { Photo, PhotoCaption, waLink } from "@/components/v2/primitives";
import { COVERS } from '@/data/v2Images';
import { STAY_TIMES_TEXT, BOOKING_POLICY_ANSWER, BOOKING_POLICY_TEXT, HOSTEL_POLICIES, HOUSE_RULES_TEXT } from '@/data/hostelPolicies';
import { PROPERTY_ADDRESS, BRAND } from '@/data/brandFacts';
import { roomPrice, inr } from '@/components/v2/pricing';
import { BOOKING_URL } from '@/data/booking';

export default function HostelSafetyV2() {
  const essentials = [
    { icon: Clock, title: 'Arrive & depart', text: `Check-in ${HOSTEL_POLICIES.checkIn}. Check-out strictly ${HOSTEL_POLICIES.checkOut}. ${STAY_TIMES_TEXT.gate} ${STAY_TIMES_TEXT.arrival} ${STAY_TIMES_TEXT.leaving} ${STAY_TIMES_TEXT.extension} ${STAY_TIMES_TEXT.nightly}` },
    { icon: Moon, title: 'Quiet hours', text: `${HOSTEL_POLICIES.quietHours}. Keep voices and phone calls low, use headphones and respect sleeping guests. Follow posted rules and staff instructions.` },
    { icon: Users, title: 'Shared dorms', text: `${HOUSE_RULES_TEXT.dorms} ${HOUSE_RULES_TEXT.children} Book one bed for each guest. The 6-bed and 8-bed dorms are mixed; the 4-bed dorm is women-only. ${HOUSE_RULES_TEXT.visitors} Do not exceed room capacity. The 4-bed mixed dorm is unavailable.` },
    { icon: LockKeyhole, title: 'Look after your belongings', text: 'Use your personal locker and keep valuables secure. Do not leave belongings unattended. Tell the desk promptly about missing items or a security concern.' },
  ];
  return (
    <PageShell cta={{ title: 'A question before you arrive?', sub: 'Speak with the XTSY desk about your stay.' }}>
      <section className={`${PAD} relative grid items-center gap-10 overflow-hidden bg-xt-ink py-16 text-xt-paper lg:grid-cols-2 lg:gap-14 lg:py-20`}>
        <figure className="order-2 m-0 flex flex-col gap-1.5">
          <Photo src={COVERS.home} alt="XTSY Travellers Hostel entrance with its bamboo walkway and lit XTSY sign, New Shillong Township" eager className="aspect-[628/520] rounded-[28px]" sizes="(max-width: 1024px) 100vw, 45vw" />
          <figcaption><PhotoCaption src={COVERS.home} color="text-white/80" className="[&_a]:text-white" /></figcaption>
        </figure>
        <div className="relative order-1 flex max-w-3xl flex-col gap-5">
          <div className="xt-eyebrow text-[15px]">Stay with respect</div>
          <h1 className="xt-display m-0 text-[52px] leading-none sm:text-[80px]">XTSY Travellers Hostel<br />Safety & house rules</h1>
          <p className="max-w-xl text-[17px] leading-relaxed">A shared home for travellers in New Shillong Township. Rest well, respect your roommates, and reach out whenever you need help.</p>
          <div className="flex flex-wrap gap-3"><Btn to={BOOKING_URL}>Book a stay</Btn><Btn to="/about/faq" kind="light">Hostel FAQs</Btn></div>
        </div>
      </section>
      <section className={`${PAD} py-14`}>
        <div className="grid gap-x-12 gap-y-8 md:grid-cols-2">
          {essentials.map(({ icon: Icon, title, text }) => <div key={title} className="border-b border-xt-line pb-8">
            <Icon className="mb-4 h-7 w-7 text-xt-crimson" aria-hidden="true" />
            <h2 className="mb-3 text-[23px] font-extrabold text-xt-ink">{title}</h2>
            <p className="m-0 text-[16px] leading-relaxed text-xt-mute">{text}</p>
          </div>)}
        </div>
      </section>
      <section className={`${PAD} grid gap-8 bg-xt-cream py-14 lg:grid-cols-2`}>
        <Photo src={COVERS.women} alt="The four-bed women-only dorm at XTSY" className="aspect-[4/3] rounded-lg" />
        <div className="flex flex-col justify-center gap-4">
          <ShieldCheck className="h-8 w-8 text-xt-crimson" aria-hidden="true" />
          <h2 className="xt-display m-0 text-[44px] leading-none">Travelling solo as a woman?</h2>
          <p className="m-0 text-[17px] leading-relaxed text-xt-mute">Our 4-bed women-only dorm is {inr(roomPrice('4-bed-female-only-dorm').now)} per bed per night. Secure dorm access, personal lockers, CCTV in common areas, in-house night security and female staff support help make it a comfortable base.</p>
          <p className="m-0 text-[16px] leading-relaxed text-xt-mute">Ask the desk for local guidance or trusted transport. No accommodation can guarantee complete safety; report discomfort or suspicious behaviour immediately.</p>
          <div><Btn to="/stays/female-travellers" kind="outline">Women-only stays</Btn></div>
        </div>
      </section>
      <section className={`${PAD} grid gap-10 py-14 lg:grid-cols-2`}>
        <div>
          <h2 className="mb-5 text-[26px] font-extrabold">Respect the shared space</h2>
          <ul className="space-y-4 pl-5 text-[16px] leading-relaxed text-xt-mute list-disc">
            <li>Treat staff and other guests with respect. Illegal activities are not permitted.</li>
            <li>Do not damage property or furnishings. Follow posted rules and staff instructions.</li>
            <li>{HOUSE_RULES_TEXT.smoking}</li>
            <li>{HOUSE_RULES_TEXT.alcohol}</li>
            <li>{HOUSE_RULES_TEXT.localGuests}</li>
            <li>Declare pets before arrival; pets are permitted only in suitable pet-friendly rooms with the desk’s approval.</li>
            <li>Rule violations can result in eviction without refund, and charges for damage, under the Terms of Service.</li>
          </ul>
          <div className="mt-6"><Btn to="/about/terms-of-service" kind="outline">Read the full terms</Btn></div>
        </div>
        <div>
          <h2 className="mb-5 text-[26px] font-extrabold">Before you arrive</h2>
          <p className="text-[16px] leading-relaxed text-xt-mute">{PROPERTY_ADDRESS}. We are near NIFT Shillong, IIM Shillong and NEIGRIHMS, not in Police Bazaar. Share the hostel’s map pin with your driver.</p>
          <p className="text-[16px] leading-relaxed text-xt-mute">A WhatsApp enquiry is pending until the host confirms it. {BOOKING_POLICY_ANSWER}</p>
          <div className="mt-6 flex flex-wrap gap-3"><Btn to={waLink('Namaste XTSY! I have a question about hostel safety and house rules (https://xtsy.one/about/safety-house-rules).')}><MessageCircle className="h-5 w-5" />{BRAND.whatsappDisplay}</Btn><Btn to="/about/pricing-cancellation-policy" kind="outline">Booking policy</Btn></div>
        </div>
      </section>
    </PageShell>
  );
}