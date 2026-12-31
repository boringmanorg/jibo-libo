/** The painting on a tour page's cover: the tour's own reviewed photo unless coverPhotos.ts names another. */
import { coverKey } from './paintedCovers';
import { getSignaturePackageBySlug } from './signaturePackages';
import { reviewedPhoto } from './tourPhotos';
import { photoFor } from './v2TourImages';

export function tourCoverKey(tour: { id: string | number; title: string; location?: string }, slug = ''): string | null {
  const ref = getSignaturePackageBySlug(slug) ? `sig-${slug}` : `tour-${tour.id}`;
  return coverKey(`/tours/${slug}`, reviewedPhoto(ref) || photoFor(tour.title, tour.location));
}
