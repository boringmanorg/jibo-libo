/**
 * XTSY's small illustrations (public/img/spot, drawn by scripts/images/buildSpots.py). Decoration beside words
 * only: covers, cards, rooms and places always show real photos (owner, 1 Jan 2027).
 */
import { cn } from '@/lib/utils';

/** 'bed' is the dorm bunk: dorm and hostel pages only. Private rooms and the suite use 'double-bed'. */
export type SpotName = 'bed' | 'double-bed' | 'bath' | 'aircon' | 'tv' | 'window' | 'night' | 'key' | 'road' | 'wrench' | 'pines' | 'terrace' | 'bonfire' | 'dish' | 'paw' | 'shield' | 'laptop' | 'car' | 'hills' | 'camera' | 'calendar' | 'chat' | 'rupee' | 'people' | 'flower' | 'tent' | 'backpack' | 'map' | 'cup';

export function Spot({ name, size = 72, className }: { name: SpotName; size?: number; className?: string }) {
  return <img src={`/img/spot/${name}.svg`} alt="" aria-hidden="true" width={size} height={size} loading="lazy" decoding="async" className={cn('shrink-0', className)} />;
}

/** Hills, pines, a hut and a root bridge above the footer. */
export function Skyline({ className }: { className?: string }) {
  return <img src="/img/spot/skyline.svg" alt="" aria-hidden="true" width={1600} height={240} loading="lazy" decoding="async" className={cn('block h-[110px] w-full object-cover object-left-bottom sm:h-auto', className)} />;
}
