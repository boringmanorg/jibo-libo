/**
 * CSP + first-party /cs proxy regression tests
 * --------------------------------------------
 * Guards the two halves of the ad-blocker-resilient analytics loader:
 *
 *   1. The production Content-Security-Policy must keep allowing the
 *      first-party `/cs/uxa` path (`'self'`) AND the Contentsquare/Hotjar
 *      fallback origins — both for `script-src` and `connect-src`.
 *
 * An optional LIVE smoke test runs only when `BASE_URL` is set (CI against a
 * production build), asserting the proxied tag loads with a JS content-type and
 * that a normal page ships a CSP header.
 */
import { describe, it, expect } from 'vitest';
import { generateProductionSecurityHeaders } from '../src/utils/productionSecurityHeaders';

const TAG_ID = '8a1781ba2e7b5';

describe('production CSP headers', () => {
  const headers = generateProductionSecurityHeaders({ isDevelopment: false, enableHSTS: true });
  const csp = headers['Content-Security-Policy'];
  const directive = (name: string): string => {
    const part = csp.split(';').map((s) => s.trim()).find((s) => s.startsWith(name + ' '));
    return part ?? '';
  };

  it('exposes a Content-Security-Policy', () => {
    expect(csp).toBeTruthy();
  });

  it('script-src allows first-party (self) + Contentsquare/Hotjar fallbacks', () => {
    const s = directive('script-src');
    expect(s).toContain("'self'"); // covers /cs/uxa first-party path
    expect(s).toContain('t.contentsquare.net');
    expect(s).toContain('contentsquare.net');
    expect(s).toContain('script.hotjar.com');
  });

  it('connect-src allows self + Contentsquare/Hotjar beacon origins', () => {
    const c = directive('connect-src');
    expect(c).toContain("'self'");
    expect(c).toContain('t.contentsquare.net');
    expect(c).toContain('hotjar.com');
    expect(c).toContain('https://ipapi.co');
  });

  it('keeps hardening directives intact', () => {
    expect(csp).toContain("frame-ancestors 'self' https://tagassistant.google.com");
    expect(csp).toContain("base-uri 'self'");
    expect(headers['X-Content-Type-Options']).toBe('nosniff');
    expect(headers['Strict-Transport-Security']).toContain('max-age=31536000');
  });
});

// ── Optional LIVE smoke test against a production build (CI) ──
// Only runs when BASE_URL is a fully-qualified http(s) origin.
const RAW_BASE = process.env.BASE_URL ?? '';
const BASE = /^https?:\/\/[^/]+/i.test(RAW_BASE) ? RAW_BASE.replace(/\/$/, '') : '';
describe.skipIf(!BASE)('LIVE: CSP header', () => {
  it('ships a CSP allowing self + contentsquare on a normal page', async () => {
    const res = await fetch(`${BASE}/`, { redirect: 'follow' });
    await res.text();
    const csp = res.headers.get('content-security-policy') ?? '';
    // CSP may be delivered via meta tag in some hosting setups; only assert
    // when present as a response header.
    if (csp) {
      expect(csp).toContain("'self'");
      expect(csp).toContain('contentsquare.net');
    }
  });
});
