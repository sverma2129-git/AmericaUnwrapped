import { describe, expect, it } from 'vitest';
import { parseResults, weakChapters } from '../progress';

const r = (c: string, ok: boolean) => ({ c, ok });

describe('weakChapters', () => {
  it('ranks chapters under 70% right, weakest first, and needs three answers', () => {
    const results = {
      a1: r('a', false), a2: r('a', false), a3: r('a', true),
      b1: r('b', true), b2: r('b', true), b3: r('b', false), b4: r('b', true),
      c1: r('c', false), c2: r('c', false),
      d1: r('d', false), d2: r('d', false), d3: r('d', false),
    };
    expect(weakChapters(results).map((c) => c.chapterId)).toEqual(['d', 'a']);
  });

  it('returns nothing when everything is strong', () => {
    expect(weakChapters({ a1: r('a', true), a2: r('a', true), a3: r('a', true) })).toEqual([]);
  });
});

describe('parseResults', () => {
  it('ignores junk', () => {
    expect(parseResults(null)).toEqual({});
    expect(parseResults('nope')).toEqual({});
    expect(parseResults('[1]')).toEqual({});
    expect(parseResults('{"q":{"c":"x","ok":true},"bad":{"c":1}}')).toEqual({ q: { c: 'x', ok: true } });
  });
});
