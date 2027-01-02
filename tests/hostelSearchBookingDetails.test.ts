import { describe, expect, it } from 'vitest';
import { findSEOPage } from '@/data/seoPages';
import { stayHubCopy, rooms, stayHubFaqs } from '@/data/stayHub';
import { publicRate } from '@/data/publicRates';
import { BOOKING_URL } from '@/data/booking';
import { BOOKING_POLICY_TEXT, HOSTEL_POLICIES } from '@/data/hostelPolicies';
import { buildRouteHead } from '@/lib/seo-head';
import { programmaticPayload } from '@/lib/seo/guidePageData';
import { ctrHeadlineFor } from '@/data/ctrHeadlines';

const dormIds = ['8-bed-mixed-dorm', '6-bed-standard-dorm', '6-bed-mixed-dorm', '4-bed-female-only-dorm'];

describe('existing hostel and dormitory booking details', () => {
  it('keeps all catalogue rates and the booking destination unchanged', () => {
    const page = findSEOPage('shillong-dormitory');
    expect(page?.ctaLink).toBe(BOOKING_URL);
    const choices = page?.sections.find((s) => s.heading === 'Dorm Options at XTSY')?.listItems;
    expect(choices).toHaveLength(4);
    for (const id of dormIds) {
      expect(rooms().find((r) => r.id === id)?.price).toBe(publicRate(id));
      expect(choices?.join(' ')).toContain(`₹${publicRate(id).toLocaleString('en-IN')}/person/night`);
    }
  });
  it('describes the standard dorm locker exception without guaranteed arrival or WhatsApp confirmation', () => {
    const page = findSEOPage('shillong-dormitory');
    const text = JSON.stringify(page);
    expect(page?.quickAnswer).toContain('without lockers');
    expect(text).not.toMatch(/every bed has a personal locker|instant WhatsApp confirmation|flexible check-in|24\/7 check-in/i);
    expect(text).toContain(BOOKING_POLICY_TEXT.payment);
    expect(text).toContain(`check-in is ${HOSTEL_POLICIES.checkIn}`);
    expect(text).toContain(`check-out is strictly ${HOSTEL_POLICIES.checkOut}`);
    expect(stayHubFaqs('hostels').find((f) => f.q === 'What are check-in and check-out times?')?.a).toContain('Early check-in is not guaranteed');
  });
  it('preserves self-referencing URLs and emits the revised search titles and descriptions', () => {
    const copy = stayHubCopy('hostels');
    const hostelHead = buildRouteHead(copy);
    expect(hostelHead.meta).toContainEqual({ title: 'Best Hostel in Shillong: XTSY, 4.7★ from 274 Google Reviews' });
    expect(hostelHead.links).toContainEqual({ rel: 'canonical', href: 'https://xtsy.one/stays/best-hostel-in-shillong' });
    const payload = programmaticPayload('shillong-dormitory');
    expect(payload.status).toBe('ok');
    if (payload.status !== 'ok') throw new Error('Dormitory page is unavailable');
    const head = buildRouteHead(payload.head);
    // 21 Dec 2026: the search headline comes from ctrHeadlines (price and women-only dorm up front).
    expect(head.meta).toContainEqual({ title: ctrHeadlineFor('/guides/shillong-dormitory')!.title });
    expect(ctrHeadlineFor('/guides/shillong-dormitory')!.title).toMatch(/^Dormitory in Shillong from ₹\d+ a Bed/);
    expect(head.links).toContainEqual({ rel: 'canonical', href: 'https://xtsy.one/guides/shillong-dormitory' });
    expect(head.meta).toContainEqual({ name: 'description', content: ctrHeadlineFor('/guides/shillong-dormitory')!.description });
  });
});
