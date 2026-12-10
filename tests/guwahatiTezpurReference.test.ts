import { describe, expect, it } from 'vitest';
import { GUWAHATI_TEZPUR } from '../src/data/guwahatiTezpurReference';
import { programmaticPayload } from '../src/lib/seo/guidePageData';
import { travel, pointOfHub } from '../src/lib/travel/routing';

describe('Guwahati–Tezpur route identity', () => {
  it('uses the existing 180 km / 4 hour city-to-city road estimate', () => {
    const leg = travel(pointOfHub('guwahati'), pointOfHub('tezpur'));
    expect(leg.km).toBe(180);
    expect(leg.hours).toBe(4);
    expect(GUWAHATI_TEZPUR.km).toBe(leg.km);
    expect(GUWAHATI_TEZPUR.hours).toBe(leg.hours);
  });

  it('preserves the guide URL and does not substitute a Guwahati attraction transit table', () => {
    const payload = programmaticPayload('guwahati-to-tezpur');
    expect(payload.status).toBe('ok');
    if (payload.status !== 'ok') throw new Error('Existing guide must resolve');
    expect(payload.model.page.slug).toBe('guwahati-to-tezpur');
    expect(payload.head.path).toBe('/guides/guwahati-to-tezpur');
    expect(payload.transit).toBeNull();
  });
});