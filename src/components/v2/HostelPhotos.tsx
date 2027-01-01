/** Three real photos of XTSY Travellers Hostel, for the inside of pages about staying or working there. */
import { useLocation } from '@tanstack/react-router';
import { coverKey } from '@/data/photoLibrary';
import { COVERS, HERO_IMAGE } from '@/data/v2Images';
import { PAD } from './blocks';
import { Photo } from './primitives';

const PHOTOS = [
  { src: COVERS.home, alt: HERO_IMAGE.alt, label: 'The bamboo entrance' },
  { src: COVERS.contact, alt: 'The building of XTSY Travellers Hostel', label: 'The building' },
  { src: COVERS.groups, alt: 'The games room at XTSY Travellers Hostel', label: 'The games room' },
  { src: COVERS.terrace, alt: 'The rooftop terrace at XTSY Travellers Hostel', label: 'The terrace' },
];

export function HostelPhotos() {
  const cover = coverKey(useLocation({ select: (l) => l.pathname }));
  // Never the photo the page already opens with.
  const photos = PHOTOS.filter((p) => !(cover && p.src.includes(`/${cover}-`))).slice(0, 3);
  return (
    <section aria-label="Photos of XTSY Travellers Hostel" className={`${PAD} grid gap-5 py-12 sm:grid-cols-3`}>
      {photos.map((p) => (
        <figure key={p.src} className="m-0 flex flex-col gap-1.5">
          <Photo src={p.src} alt={p.alt} tone="pine" sizes="(max-width: 639px) 92vw, 31vw" className="aspect-[4/3] rounded-[20px]" />
          <figcaption className="text-[14px] font-bold">{p.label}</figcaption>
        </figure>
      ))}
    </section>
  );
}
