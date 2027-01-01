/** "Follow us" in the footer: one tidy row per profile, each saying whose it is. */
import { Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';
import { SOCIAL_PROFILES } from '@/data/socialProfiles';
import { tm } from '@/lib/tm';

const ICON = { Instagram, Facebook, YouTube: Youtube, LinkedIn: Linkedin };

export function SocialLinks() {
  return (
    <nav aria-label="Follow us" className="flex flex-col gap-1">
      <span className="pb-1 text-[16px] font-extrabold text-white">Follow us</span>
      <ul className="m-0 flex list-none flex-col p-0">
        {SOCIAL_PROFILES.map((p) => {
          const Icon = ICON[p.network];
          return (
            <li key={p.url}>
              <a href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`${p.name} on ${p.network}`} className="group flex min-h-12 items-center gap-3 text-xt-paper hover:text-xt-rose">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 transition-colors group-hover:bg-xt-crimson group-hover:text-white"><Icon aria-hidden="true" className="h-[18px] w-[18px]" /></span>
                <span className="flex min-w-0 flex-col leading-tight">
                  <span className="text-[14px] font-bold">{tm(p.name)}</span>
                  <span className="text-[13px] text-[#9EA6B8]">{p.handle}</span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
