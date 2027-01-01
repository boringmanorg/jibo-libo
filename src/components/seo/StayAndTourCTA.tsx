import { Link } from '@/lib/router-compat';
import { openWhatsApp } from '@/utils/privacyCompliantWhatsApp';

/** "Stay & tour with XTSY": hostel base + private tours, WhatsApp enquiry only. No group tours (owner, 24 Dec 2026). */
export default function StayAndTourCTA({ place }: { place?: string }) {
  return (
    <section aria-label="Stay and tour with XTSY" className="xt-reveal flex flex-col gap-4 rounded-[24px] border-[1.5px] border-xt-line bg-white p-7">
      <h2 className="m-0 text-[22px] font-extrabold">Stay &amp; tour with XTSY™</h2>
      <p className="m-0 text-[16px] leading-relaxed text-xt-mute">
        Base yourself at <Link to="/stays/best-hostel-in-shillong" className="font-bold text-xt-crimson">XTSY Travellers Hostel</Link> in New Shillong Township (dorm beds from ₹450 a night), or book a{' '}
        <Link to="/tours/meghalaya-tour-packages" className="font-bold text-xt-crimson">private Meghalaya tour</Link> on your own dates.
        {place ? ` Ask us how to fit ${place} in.` : ''} You can also stay with our trusted accommodation partners in Sohra and Shnonpedeng, and multi-day tours include hotels.
      </p>
      <button
        type="button"
        onClick={() => openWhatsApp(`Hi XTSY, I'd like a private Meghalaya tour${place ? ` (interested in ${place})` : ''}. Dates: __, guests: __.`)}
        className="xt-btn flex h-12 w-fit items-center rounded-full bg-xt-crimson px-6 text-[15px] font-extrabold text-white hover:text-white"
      >
        Enquire on WhatsApp
      </button>
    </section>
  );
}
