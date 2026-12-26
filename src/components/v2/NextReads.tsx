import { useLocation } from '@tanstack/react-router';
import { Link } from '@/lib/router-compat';
import { nextReads } from '@/data/nextReads';

/** Links from well-read pages to newer related ones (src/data/nextReads.ts); nothing on other pages. */
export function NextReads() {
  const { pathname } = useLocation();
  const links = nextReads(pathname);
  if (!links.length) return null;
  return (
    <nav aria-label="Read next" className="flex flex-col gap-3 px-4 pb-12 sm:px-8 lg:px-16">
      <h2 className="m-0 text-[18px] font-extrabold">Read next</h2>
      <div className="flex flex-wrap gap-2">
        {links.map((l) => <Link key={l.to} to={l.to} className="rounded-full border-[1.5px] border-xt-stone px-4 py-2 text-[14px] font-bold text-xt-ink hover:text-xt-crimson">{l.label}</Link>)}
      </div>
    </nav>
  );
}
