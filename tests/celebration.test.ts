import { describe, expect, it } from 'vitest';
import { currentGreeting } from '@/data/celebration';

describe('anniversary and Christmas greeting', () => {
  it('changes after Christmas and takes itself down on 1 January, India time', () => {
    expect(currentGreeting(Date.parse('2026-12-26T23:59:00+05:30'))?.strip).toContain('Merry Christmas');
    expect(currentGreeting(Date.parse('2026-12-27T00:00:00+05:30'))?.strip).not.toContain('Christmas');
    expect(currentGreeting(Date.parse('2026-12-31T23:59:00+05:30'))).not.toBeNull();
    expect(currentGreeting(Date.parse('2027-01-01T00:00:00+05:30'))).toBeNull();
  });
});
