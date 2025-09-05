
// test/ideation.test.js
import { describe, it, expect } from 'vitest';
import { IdeationModel } from '../src/index.js';

describe('IdeationModel', () => {
  it('generates 10 ideas and filters some', () => {
    const m = new IdeationModel();
    const { ideas } = m.generate(50);
    const filtered = m.filter({ ideas });
    expect(ideas.length).toBe(10);
    expect(filtered.length).toBeGreaterThan(0);
  });

  it('ranks ideas', () => {
    const m = new IdeationModel();
    const { ideas } = m.generate(80);
    const ranked = m.rank(ideas);
    expect(ranked[0].score).toBeGreaterThanOrEqual(ranked[1].score);
  });
});
