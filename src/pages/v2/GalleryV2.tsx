/** /gallery: every real XTSY photo by stay, then the real places (owner, 1 Jan 2027). A tap opens the large photo. */
import { tm } from '@/lib/tm';
import { Breadcrumbs, Btn, PAD, PageShell } from '@/components/v2/blocks';
import { Photo, PhotoCaption } from '@/components/v2/primitives';
import { ALBUMS } from '@/data/photoAlbums';
import pagePhotos from '@/data/pagePhotos.json';
import { Link } from '@/lib/router-compat';

const PHOTOS = pagePhotos.photos as unknown as Record<string, [string, string]>;
const places = (re: RegExp) => Object.entries(pagePhotos.pages as Record<string, string[]>)
  .filter(([path]) => re.test(path))
  .map(([path, keys]) => ({ path, src: PHOTOS[keys[0]][0], alt: PHOTOS[keys[0]][1], name: nameOf(path) }))
  // One picture never stands for two places on this page.
  .filter((p, i, all) => all.findIndex((q) => q.src === p.src) === i);
const nameOf = (path: string) => path.split('/').pop()!.replace(/-/g, ' ').replace(/\b[a-z]/g, (c) => c.toUpperCase()).replace(/\bWards\b/, 'Ward’s').replace(/ Of /g, ' of ');
const GROUPS = [
  { id: 'places', title: 'Places in Meghalaya', items: places(/^\/destinations\/meghalaya\/[^/]+\/[^/]+$/) },
  { id: 'northeast', title: 'Across Northeast India', items: places(/^\/destinations\/(?!meghalaya|sikkim)[^/]+\/[^/]+$/) },
];
const CHIPS = [...ALBUMS.map((a) => ({ id: a.id as string, label: a.title })), ...GROUPS.map((g) => ({ id: g.id, label: g.title }))];
const GRID = 'grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4';
const SIZES = '(max-width: 1023px) 46vw, 23vw';

export default function GalleryV2() {
  return (
    <PageShell>
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Gallery' }]} />
      <section className={`${PAD} flex flex-col gap-5 pb-8 pt-8`}>
        <h1 className="xt-display m-0 text-[64px] leading-[0.9] sm:text-[104px]">Real photos</h1>
        <p data-quick-answer className="m-0 max-w-[680px] text-[17px] leading-relaxed text-xt-mute sm:text-[19px]">Our covers are painted; these are the real rooms, stays and places. Photos of dorms, the King Room and Experience by XTSY in New Shillong, House of XTSY in Sohra, the Shnonpedeng camp and TAB Bistro. Tap any photo to see it large.</p>
        <nav aria-label="Photo albums" className="flex flex-wrap gap-2">
          {CHIPS.map((c) => <a key={c.id} href={`#${c.id}`} className="flex min-h-11 items-center rounded-full border-[1.5px] border-xt-stone bg-white px-4 text-[14px] font-bold text-xt-ink hover:border-xt-ink hover:text-xt-ink">{tm(c.label)}</a>)}
        </nav>
      </section>
      {ALBUMS.map((a, ai) => (
        <section key={a.id} id={a.id} aria-labelledby={`${a.id}-title`} className={`${PAD} flex scroll-mt-28 flex-col gap-5 py-10`}>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-col gap-1.5">
              <h2 id={`${a.id}-title`} className="xt-display m-0 text-[36px] leading-none sm:text-[52px]">{tm(a.title)}</h2>
              <p className="m-0 text-[16px] text-xt-mute">{a.town === 'Shillong' ? 'New Shillong Township' : a.town}. {a.line}</p>
            </div>
            <Btn to={a.to} kind="outline" className="h-12 self-start sm:self-auto">{a.cta}</Btn>
          </div>
          <div className={GRID}>
            {a.photos.map((p, i) => (
              <button key={p.src} type="button" data-peek={`album:${a.id}`} data-peek-index={i} data-peek-to={a.to} className="block w-full rounded-[18px] p-0 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-xt-crimson">
                <Photo src={p.src} alt={p.alt} eager={ai === 0 && i < 2} sizes={SIZES} className="aspect-[4/3] rounded-[18px]" />
              </button>
            ))}
          </div>
        </section>
      ))}
      {GROUPS.map((g) => (
        <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className={`${PAD} flex scroll-mt-28 flex-col gap-5 py-10`}>
          <h2 id={`${g.id}-title`} className="xt-display m-0 text-[36px] leading-none sm:text-[52px]">{g.title}</h2>
          <ul className={`m-0 list-none p-0 ${GRID}`}>
            {g.items.map((p) => (
              <li key={p.path} className="flex min-w-0 flex-col gap-1.5">
                <Link to={p.path} className="flex flex-col gap-2 text-[15px] font-extrabold leading-tight text-xt-ink hover:text-xt-crimson sm:text-[16px]">
                  <span data-peek={p.path} className="block"><Photo src={p.src} alt={p.alt} tone="pine" sizes={SIZES} className="aspect-[4/3] rounded-[18px]" /></span>
                  {p.name}
                </Link>
                <PhotoCaption src={p.src} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </PageShell>
  );
}
