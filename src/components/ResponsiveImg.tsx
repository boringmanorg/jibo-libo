import type { ImgHTMLAttributes } from 'react';
import { avifSrcSet, responsiveImage } from '@/data/cdnImages';

/**
 * A plain <img> that lets the browser pick a small AVIF/WebP size of our own photos instead of the
 * single 1280 px WebP. Drop-in: every attribute goes to the <img>; the <picture> adds no box.
 */
export function ResponsiveImg({ src, sizes = '100vw', ...img }: ImgHTMLAttributes<HTMLImageElement> & { src: string }) {
  const opt = responsiveImage(src);
  const avif = opt?.avifSrcSet ?? avifSrcSet(opt?.srcSet);
  return (
    <picture className="contents">
      {avif && <source type="image/avif" srcSet={avif} sizes={sizes} />}
      <img src={opt?.src ?? src} srcSet={opt?.srcSet} sizes={opt ? sizes : undefined} width={opt?.w} height={opt?.h} decoding="async" {...img} />
    </picture>
  );
}
