import { describe, expect, it } from 'vitest';
import { parseIdentifier, readSession, signSession } from '@/guestPortal/portalLogin.server';

const KEY = 'k'.repeat(64);
describe('guest portal sign-in (email or booking reference + date of birth)', () => {
  it('accepts a booking email, case-insensitively', () => {
    expect(parseIdentifier(' Guest@Example.COM ', '1990-05-01')).toEqual({ kind: 'email', value: 'guest@example.com', dob: '1990-05-01' });
  });
  it('accepts a booking reference', () => {
    expect(parseIdentifier('xtsy-ab12c', '1990-05-01')).toEqual({ kind: 'ref', value: 'XTSY-AB12C', dob: '1990-05-01' });
  });
  it('rejects junk identifiers', () => {
    expect(parseIdentifier('a@b', '1990-05-01')).toBeNull();
    expect(parseIdentifier('%%', '1990-05-01')).toBeNull();
  });
  it('a signed session round-trips and expires after 12 hours', () => {
    const t = signSession({ kind: 'ref', value: 'XTSY-AB12C', dob: '1990-05-01' }, 0, KEY);
    expect(readSession(t, 1000, KEY)).toMatchObject({ value: 'XTSY-AB12C', dob: '1990-05-01' });
    expect(readSession(t, 12 * 3600_000 + 1, KEY)).toBeNull();
  });
  it('a tampered session is refused', () => {
    const t = signSession({ kind: 'ref', value: 'XTSY-AB12C', dob: '1990-05-01' }, 0, KEY);
    const forged = Buffer.from(JSON.stringify({ kind: 'ref', value: 'XTSY-OTHER', dob: '1990-05-01', exp: 9e15 })).toString('base64url') + '.' + t.split('.')[1];
    expect(readSession(forged, 1000, KEY)).toBeNull();
    expect(readSession(t, 1000, 'x'.repeat(64))).toBeNull();
  });
});
