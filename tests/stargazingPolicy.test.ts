import { describe, it, expect } from 'vitest';
import { STARGAZING_NOTICE, STARGAZING_ACK_LABEL } from '@/data/stargazingPolicy';

describe('stargazing policy', () => {
  it('states every part of the owner position', () => {
    for (const fragment of ["don't promote or promise", 'UV-treated', '30%', "don't book or enquire"]) {
      expect(STARGAZING_NOTICE).toContain(fragment);
    }
    expect(STARGAZING_ACK_LABEL).toMatch(/not promised/i);
  });
});
