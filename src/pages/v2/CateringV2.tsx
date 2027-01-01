/**
 * /tab-bistro/catering and /tab-bistro/catering — TAB Bistro catering (redesign).
 * Enquiries are saved to catering_enquiries (admin is notified).
 */
import { PhotoRow } from '@/components/v2/PhotoRow';
import { tm } from '@/lib/tm';
import { RealPhotosButton } from '@/components/v2/RealPhotosButton';
import { useState, type FormEvent } from 'react';
import { toast } from 'sonner';
import SEOHead from '@/components/SEOHead';
import { PageShell, PageHero, Btn, PAD } from '@/components/v2/blocks';
import { Photo, waLink } from '@/components/v2/primitives';
import { IMG } from '@/data/v2Images';
import PageNotes from '@/components/PageNotes';
import { BistroArt, type BistroArtName } from '@/components/v2/bistro/BistroArt';
import { DineInOffer } from '@/components/v2/DineInOffer';

const KINDS: { t: string; d: string; cls: string; art: BistroArtName }[] = [
  { t: 'Wedding catering', d: 'Custom menus and live stations for your big day.', cls: 'bg-[#B3262E] text-white', art: 'biryani' },
  { t: 'Corporate events', d: 'Offsites, launches and conferences.', cls: 'bg-[#FFC21A] text-[#2B1608]', art: 'sandwiches' },
  { t: 'Buffets & set menus', d: 'Multi-cuisine buffets for groups at XTSY or anywhere in Shillong.', cls: 'bg-[#0B5A34] text-[#FFFDF6]', art: 'paneer-curry' },
  { t: 'Bulk orders', d: 'Meal boxes for teams, colleges and events.', cls: 'bg-[#F28A12] text-[#2B1608]', art: 'fried-rice' },
];

export default function CateringV2({ canonical = 'https://xtsy.one/tab-bistro/catering' }: { canonical?: string }) {
  const [f, setF] = useState({ name: '', phone: '', type: 'Wedding', guests: '', date: '', message: '' });
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const input = 'h-12 w-full rounded-xl border-[1.5px] border-xt-line bg-white px-3.5 text-[15px] text-xt-ink focus:border-xt-crimson focus:outline-none';

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    toast.success('Opening WhatsApp — send the message for your TAB Bistro quote.');
    window.location.href = waLink(`Hi TAB Bistro! Catering enquiry: ${f.type}, ${f.guests || '?'} guests, ${f.date || 'date TBC'}. Name: ${f.name}; phone: ${f.phone}. ${f.message}`);
    setDone(true);
    setBusy(false);
  };

  return (
    <>
      <SEOHead
        title="Catering in Shillong — Weddings, Corporate & Bulk Orders | TAB Bistro by XTSY"
        description="TAB Bistro by XTSY caters weddings, corporate events, parties and bulk orders across Shillong and Meghalaya. Multi-cuisine buffets, live stations, veg, non-veg and Jain options."
        keywords="catering in shillong, wedding catering shillong, corporate catering shillong, bulk food order shillong, party order shillong, TAB Bistro catering"
        canonicalUrl={canonical}
      />
      <PageShell bar={{ label: 'Get a quote', to: waLink('Hi TAB Bistro! Catering enquiry. Guests: … Date: …'), note: 'Catering by TAB Bistro' }} cta={{ title: 'Feeding a crowd?', sub: 'Share your headcount and date on WhatsApp for a quote.', bookTo: '/tab-bistro', bookLabel: 'See the bistro menu' }}>
        <PageHero
          eyebrow="TAB Bistro Catering · Shillong"
          title="Feeding the whole party."
          text="Weddings, corporate events and bulk orders. Multi-cuisine buffets, custom menus and live stations from the TAB kitchen, with veg, non-veg and Jain options. Barbecue and grill options can be arranged for catering orders on request; they are not part of the regular TAB Bistro restaurant menu."
          actions={<><Btn to="#quote">Get a catering quote</Btn><Btn to="/tab-bistro" kind="outline">See the bistro menu</Btn></>}
          bg="#F7E2B5"
          fg="#2B1608"
          muted="#4A3322"
          eyebrowColor="#A31F28"
          media={<figure className="m-0 flex flex-col"><Photo src={IMG.bistro[1]} alt="The bamboo counter at TAB Bistro by XTSY" eager tone="sand" sizes="(min-width: 1024px) 45vw, 100vw" className="aspect-[4/3] rounded-[32px]" /><span className="flex flex-wrap items-center justify-between gap-2 pt-3"><PhotoRow className="p-0" /><RealPhotosButton /></span></figure>}
        />
        {/* The offer is for eating in at the bistro, not catering orders; the banner says so. */}
        <div className={`${PAD} pt-4`}><DineInOffer compact /></div>
        <section className={`${PAD} grid gap-5 py-16 sm:grid-cols-2 lg:grid-cols-4`}>
          {KINDS.map((k) => (
            <div key={k.t} className={`xt-reveal xt-lift flex min-h-[180px] flex-col gap-2.5 rounded-3xl p-7 ${k.cls}`}>
              <h2 className="xt-display m-0 text-[32px] leading-none">{tm(k.t)}</h2>
              <p className="m-0 text-[16px] font-semibold leading-normal">{k.d}</p>
              <BistroArt name={k.art} decorative sizes="150px" className="mt-auto h-[120px] w-auto self-end object-contain" />
            </div>
          ))}
        </section>
        <section className={`${PAD} grid gap-10 pb-16 lg:grid-cols-12`}>
          <div className="xt-reveal flex flex-col gap-4 lg:col-span-5">
            <h2 className="xt-display m-0 text-[44px] leading-none sm:text-[56px]">Cuisines on the menu</h2>
            <div className="flex flex-wrap gap-2">
              {['North Indian', 'South Indian', 'Biryani', 'Indo-Chinese', 'Tandoori', 'Italian & Continental', 'Veg & Jain', 'Live stations'].map((c) => (
                <span key={c} className="rounded-full border-[1.5px] border-xt-stone px-4 py-2 text-[14px] font-bold">{c}</span>
              ))}
            </div>
          </div>
          <form id="quote" onSubmit={submit} className="xt-reveal grid scroll-mt-28 gap-4 rounded-[28px] bg-white p-7 sm:grid-cols-2 sm:p-10 lg:col-span-7">
            <h2 className="xt-display m-0 text-[40px] leading-none sm:col-span-2">Quick quote</h2>
            {done ? (
              <p className="m-0 text-[16px] font-bold sm:col-span-2">Thanks, {f.name.split(' ')[0] || 'friend'}! Your enquiry is in. We’ll reply on WhatsApp with a quote.</p>
            ) : (
              <>
                <label className="flex flex-col gap-1.5 text-[12px] font-extrabold tracking-wide text-xt-mute">NAME<input required value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} className={input} autoComplete="name" /></label>
                <label className="flex flex-col gap-1.5 text-[12px] font-extrabold tracking-wide text-xt-mute">WHATSAPP<input required type="tel" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} className={input} autoComplete="tel" /></label>
                <label className="flex flex-col gap-1.5 text-[12px] font-extrabold tracking-wide text-xt-mute">EVENT TYPE
                  <select value={f.type} onChange={(e) => setF({ ...f, type: e.target.value })} className={input}>
                    {['Wedding', 'Corporate event', 'Birthday or party', 'Bulk order', 'Other'].map((o) => <option key={o}>{o}</option>)}
                  </select>
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <label className="flex flex-col gap-1.5 text-[12px] font-extrabold tracking-wide text-xt-mute">GUESTS<input type="number" min={1} value={f.guests} onChange={(e) => setF({ ...f, guests: e.target.value })} className={input} /></label>
                  <label className="flex flex-col gap-1.5 text-[12px] font-extrabold tracking-wide text-xt-mute">DATE<input type="date" value={f.date} onChange={(e) => setF({ ...f, date: e.target.value })} className={input} /></label>
                </div>
                <label className="flex flex-col gap-1.5 text-[12px] font-extrabold tracking-wide text-xt-mute sm:col-span-2">DETAILS<textarea rows={3} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} className={`${input} h-auto py-3`} /></label>
                <button type="submit" disabled={busy} className="xt-btn h-14 rounded-full bg-xt-crimson text-[16px] font-extrabold text-white disabled:opacity-60 sm:col-span-2">{busy ? 'Sending…' : 'Send enquiry'}</button>
              </>
            )}
          </form>
        </section>
        <PageNotes
          id="catering-how"
          title="How a catering order works"
          notes={[
            { h: 'Tell us about the event', p: 'Send the date, the number of guests, the venue and the kind of event. Use the quick quote form or message TAB Bistro on WhatsApp.' },
            { h: 'Say how people eat', p: 'Tell us how many guests are vegetarian, non-vegetarian or Jain, and whether you want a buffet, set plates, live stations or packed meal boxes.' },
            { h: 'Get a menu and a quote', p: 'The TAB Bistro team replies on WhatsApp with a suggested menu and a price for your headcount, and adjusts it until it suits you.' },
            { h: 'Try the kitchen first', p: 'Catering comes from the same kitchen as TAB Bistro at XTSY Travellers Hostel. Come in for a meal before you order, or ask us to include your favourite dishes from the bistro menu.' },
            { h: 'At XTSY or at your venue', p: 'We serve at XTSY Travellers Hostel in New Shillong Township or bring the food to your venue in Shillong. Barbecue and grill can be added to a catering order on request.' },
          ]}
        />
      </PageShell>
    </>
  );
}
