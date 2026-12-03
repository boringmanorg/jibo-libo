import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { staticDateProblem, staticQuote, staticSearch } from '../src/booking/staticSearch';
import { BOOKING_ROOM_TYPES } from '../src/booking/catalogue';

const NOW = new Date('2026-11-20T06:00:00Z');

describe('/book before online booking is live', () => {
  it('lists every room from the catalogue with its rate and a 7-night price strip', () => {
    const r = staticSearch('2026-12-01', '2026-12-03');
    expect(r.live).toBe(false);
    expect(r.nights).toBe(2);
    expect(r.rooms.map((x) => x.id)).toEqual(BOOKING_ROOM_TYPES.map((x) => x.id));
    expect(r.rooms.every((x) => x.strip.length === 7)).toBe(true);
    expect(r.fromRate).toBe(40000);
  });

  it('uses console-uploaded photos when the page has them', () => {
    const r = staticSearch('2026-12-01', '2026-12-02', { 'triple-room-with-mountain-view': [{ src: 'https://x/a.jpg', alt: 'Triple' }] });
    expect(r.rooms.find((x) => x.id === 'triple-room-with-mountain-view')!.photos).toEqual([{ src: 'https://x/a.jpg', alt: 'Triple' }]);
    expect(r.rooms.find((x) => x.id === 'king-room-with-mountain-view')!.photos).toEqual([]);
  });

  it('quotes the rate with no GST and the 25% advance, same as the live engine', () => {
    const q = staticQuote({ checkIn: '2026-12-01', checkOut: '2026-12-02', rooms: [{ roomTypeId: 'king-room-with-mountain-view', units: 1, guests: 2 }], breakfast: [], method: 'upi' });
    expect(q.quote.total).toBe(240000);
    expect(q.quote.advance).toBe(60000);
  });

  it('checks dates in the browser', () => {
    expect(staticDateProblem('2026-11-19', '2026-11-20', NOW)).toMatch(/past/);
    expect(staticDateProblem('2026-11-21', '2026-11-21', NOW)).toMatch(/after check-in/);
    expect(staticDateProblem('2026-11-21', '2026-11-22', NOW)).toBeNull();
  });

  it('/book always renders the new page: payment only when live and the live calendar is on, WhatsApp enquiry otherwise', () => {
    const route = readFileSync('src/routes/(stays)/book/index.tsx', 'utf8');
    expect(route).toMatch(/<StayEngine [^>]*mode=\{live && LIVE_AVAILABILITY_ON_BOOK \? "live" : "enquiry"\}/);
    expect(route).not.toMatch(/SimplifiedBookingFlow/);
    // The server sends the page at once (no database wait); the browser fetches the live counts.
    expect(route).toMatch(/loader: \(\) => \(import\.meta\.env\.SSR \? BOOK_PAGE_PENDING : loadBookPageData\(\)\)/);
    expect(route).toMatch(/if \(!routeData\.pending\) return;[\s\S]*loadBookPageData\(\)/);
    expect(readFileSync('src/components/booking/engine/StayEngine.tsx', 'utf8')).toMatch(/if \(pending\) \{ setResult\(null\); return; \}/);
    // A paused database must not hold the page.
    expect(readFileSync('src/booking/bookPageLoader.ts', 'utf8')).toMatch(/setTimeout\(\(\) => resolve\(null\), 4500\)/);
  });

  it('shows no live availability while it is switched off (owner, 3 Dec 2026)', async () => {
    const { LIVE_AVAILABILITY_ON_BOOK } = await import('../src/booking/liveAvailability');
    expect(LIVE_AVAILABILITY_ON_BOOK).toBe(false);
    // The sheet says the 8-bed dorm is full on 1 Dec: hidden, every room stays open with its full count.
    const sheet = { 'bed-in-8-bed-mixed-dormitory': { '2026-12-01': 0 } } as never;
    const counted = staticSearch('2026-12-01', '2026-12-02', {}, [], sheet);
    const hidden = staticSearch('2026-12-01', '2026-12-02', {}, [], sheet, new Date(), [], true);
    const dorm = (r: typeof hidden) => r.rooms.find((x) => x.id === 'bed-in-8-bed-mixed-dormitory')!;
    expect(dorm(counted).freeForStay).toBe(0);
    expect(dorm(hidden).freeForStay).toBe(dorm(hidden).totalUnits);
    expect(dorm(hidden).strip.every((n) => !n.closed && n.free === dorm(hidden).totalUnits)).toBe(true);
    // Prices are worked out exactly as before.
    expect(hidden.rooms.map((x) => x.fromRate)).toEqual(counted.rooms.map((x) => x.fromRate));
    expect(readFileSync('src/components/booking/engine/StayEngine.tsx', 'utf8')).toMatch(/pricing, !LIVE_AVAILABILITY_ON_BOOK\)\)/);
  });

  it('does not refuse an enquiry on sheet counts while live availability is off', async () => {
    const { enquiryAvailabilityProblem } = await import('../src/booking/enquiryAvailability');
    const input = { checkIn: '2026-12-01', checkOut: '2026-12-02', guests: 1, rooms: [{ roomTypeId: 'bed-in-8-bed-mixed-dormitory', units: 1, guests: 1 }] };
    const full = [{ id: 'bed-in-8-bed-mixed-dormitory', freeForStay: 0 }];
    expect(enquiryAvailabilityProblem(input, full, {}, [], NOW)).toBeNull();
    expect(enquiryAvailabilityProblem(input, full, {}, [], NOW, true)).toMatch(/could not be confirmed|no longer available/);
    expect(enquiryAvailabilityProblem({ ...input, guests: 3 }, full, {}, [], NOW)).toMatch(/guests/);
  });
});
