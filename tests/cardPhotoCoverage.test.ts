import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { getDestinationImages, meghalayaDestinations } from '@/data/meghalayaDestinations';
import { regionalDestinationPhoto } from '@/data/relevantTravelPhotos';
import { reviewedPhoto } from '@/data/tourPhotos';
import { photoFor } from '@/data/v2TourImages';
import { getAllTours } from '@/data/travelData';
import { SIGNATURE_PACKAGES } from '@/data/signaturePackages';
import { destinationCardPhotos } from '@/data/destinationCardPhotos';
import { guideTopicPhoto, guideTopicBackup } from '@/data/guideTopicPhotos';

function checkPhoto(src: string) {
  expect(src).toBeTruthy();
  expect(src).not.toContain('placeholder.svg');
  if (src.startsWith('/img/')) expect(existsSync(`public${src}`), src).toBe(true);
}

describe('requested guide and tour photo coverage', () => {
  it('every Meghalaya destination has a photo and a truthfully described regional backup', () => {
    for (const destination of meghalayaDestinations) {
      const photo = getDestinationImages(destination.slug)[0];
      expect(photo, destination.slug).toBeDefined();
      if (!photo) throw new Error(`Missing photo for ${destination.slug}`);
      checkPhoto(photo.src);
      const fallback = regionalDestinationPhoto(destination.slug);
      checkPhoto(fallback.src);
      expect(fallback.alt).toContain('regional scene, not a photograph of the named attraction');
    }
  });

  it('every tour and signature package resolves to a real photo', () => {
    // Wari Chora has no free photograph of the place yet, so its card shows none (owner, 4 Dec 2026).
    for (const tour of getAllTours()) if (!/wari chora/i.test(tour.title)) checkPhoto(reviewedPhoto(`tour-${tour.id}`) || photoFor(tour.title, tour.location));
    for (const tour of SIGNATURE_PACKAGES) checkPhoto(reviewedPhoto(`sig-${tour.slug}`) || photoFor(tour.title, tour.highlights.join(' '), tour.region));
  });

  it('secondary attraction cards have a distinct real regional backup', () => {
    for (const destination of meghalayaDestinations) {
      const { primary, fallback } = destinationCardPhotos(destination.slug, destination.name);
      checkPhoto(primary.src);
      checkPhoto(fallback.src);
      expect(fallback.src, destination.slug).not.toBe(primary.src);
    }
  });

  it('guide topic photos and their backups are real and distinct', () => {
    for (const topic of ['Travel guides', 'Food & dining', 'Themed trips', 'Itineraries', 'Seasonal guides', 'Group trips', 'Hostels', 'Stays', 'Tour packages', 'Destinations', 'Attractions', 'Activities', 'Glamping', 'Hotels', 'Homestays', 'Rentals', 'Road & bike trips', 'Transport', 'Workation', 'Weddings & events', 'Events', 'Corporate offsites', 'Stays near hospitals', 'Hostel comparison', 'Travel agency', 'XTSY pages']) {
      const photo = guideTopicPhoto(topic);
      const backup = guideTopicBackup(photo);
      checkPhoto(photo.src);
      checkPhoto(backup.src);
      expect(backup.src, topic).not.toBe(photo.src);
    }
  });
});