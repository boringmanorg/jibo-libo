/**
 * XTSY's small illustrations (public/img/spot, drawn by scripts/images/buildSpots.py). Decoration beside words
 * only: covers, cards, rooms and places always show real photos (owner, 1 Jan 2027).
 */
import { cn } from '@/lib/utils';

export type SpotName = 'bed' | 'bonfire' | 'dish' | 'paw' | 'shield' | 'laptop' | 'car' | 'hills' | 'camera' | 'calendar' | 'chat' | 'rupee' | 'people' | 'flower' | 'tent' | 'backpack' | 'map' | 'cup';

const WORDS: [RegExp, SpotName][] = [
  [/\b(pets?|cats?|dogs?|birds?)\b/i, 'paw'], [/wi-?fi|internet|work|desk|print|scan/i, 'laptop'], [/camp|tent/i, 'tent'], [/bonfire|fire|heat/i, 'bonfire'],
  [/wedding|couple|romantic|honeymoon|vows|decor|proposal|flower/i, 'flower'], [/coffee|tea\b|drink/i, 'cup'],
  [/food|meal|menu|breakfast|dinner|kitchen|bistro|cater|biryani|restaurant|veg/i, 'dish'], [/safe|secur|cctv|lock|women|emergency|insur|backup|rules?\b/i, 'shield'],
  [/price|cost|rate|pay|deposit|₹|budget|discount|advance/i, 'rupee'], [/drive|car\b|cab|vehicle|bike|ride|transfer|pickup|transport|parking|4x4|fuel/i, 'car'],
  [/group|friends|famil|team|college|people|guests|community|guide/i, 'people'], [/photo|film|camera|shoot/i, 'camera'], [/date|season|month|check-?in|booking|plan|day/i, 'calendar'],
  [/bed|dorm|room|sleep|stay|linen|housekeep|suite|hostel/i, 'bed'], [/help|whatsapp|support|24\/7|contact|ask|call/i, 'chat'], [/map|route|location|near|permit|where/i, 'map'],
  [/hill|view|pine|trek|nature|waterfall|mountain|sky|glass/i, 'hills'], [/pack|bag|carry|trip|travel|tour/i, 'backpack'],
];
/** The illustration that fits a short heading, or null. */
export const spotFor = (text: string): SpotName | null => WORDS.find(([re]) => re.test(text))?.[1] ?? null;

export function Spot({ name, size = 72, className }: { name: SpotName; size?: number; className?: string }) {
  return <img src={`/img/spot/${name}.svg`} alt="" aria-hidden="true" width={size} height={size} loading="lazy" decoding="async" className={cn('shrink-0', className)} />;
}

/** Hills, pines, a hut and a root bridge above the footer. */
export function Skyline({ className }: { className?: string }) {
  return <img src="/img/spot/skyline.svg" alt="" aria-hidden="true" width={1600} height={240} loading="lazy" decoding="async" className={cn('block h-[110px] w-full object-cover object-left-bottom sm:h-auto', className)} />;
}
