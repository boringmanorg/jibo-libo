import { describe, expect, it } from 'vitest';
import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { HOSTEL_POLICIES, STAY_TIMES_TEXT } from '@/data/hostelPolicies';

const files = execSync("git ls-files src public | grep -E '\\.(ts|tsx|txt|json)$' | grep -vE 'routeTree|ReviewSnapshot'").toString().trim().split('\n');
const GATE_FROM_INSIDE = /open the gate from inside/;

describe('stay timings (owner, 28 Dec 2026)', () => {
  it('keeps one rule: 12 PM in, 11 AM out, gate 9 AM to 11:30 PM, no hourly extension', () => {
    expect(HOSTEL_POLICIES).toMatchObject({ checkIn: '12 PM', checkOut: '11 AM', gateOpens: '9 AM', gateCloses: '11:30 PM' });
    expect(STAY_TIMES_TEXT.extension).toMatch(/no late check-out and no hourly extension.*full night at the nightly rate/i);
    expect(STAY_TIMES_TEXT.leaving).toMatch(GATE_FROM_INSIDE);
    expect(STAY_TIMES_TEXT.nightly).toMatch(/no hourly bookings/i);
  });
  it('never promises round-the-clock check-in or reception, or a free late checkout', () => {
    const bad = /24 ?[/x] ?7 (check-in|(manned |staffed )?reception|arrival)|reception (is |runs )?(staffed )?(24 ?[/x] ?7|round the clock)|flexible check-in|check in at any time|late check-?out on request|by the hour for a fee|locked at midnight/i;
    expect(files.filter((f) => bad.test(readFileSync(f, 'utf8')))).toEqual([]);
  });
  it('does not mention luggage storage (owner, 29 Dec 2026)', () => {
    const bad = /luggage (storage|held)|(store|leave) your (bags|luggage) with us|confirmed storage provider/i;
    expect(files.filter((f) => bad.test(readFileSync(f, 'utf8')))).toEqual([]);
  });
});
