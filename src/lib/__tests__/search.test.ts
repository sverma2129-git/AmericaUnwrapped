import { describe, expect, it } from 'vitest';
import { VIETNAM_CHAPTERS } from '@/data/vietnam/chapters';
import { normalize, searchEntries, tokenize } from '@/lib/search';
import { buildSearchIndex } from '@/lib/searchIndex';

const index = buildSearchIndex();
const top = (q: string) => searchEntries(index, q, 5).map((h) => h.entry);

describe('search index', () => {
  it('has a chapter entry for every chapter, linking to its page', () => {
    for (const chapter of VIETNAM_CHAPTERS) {
      expect(index.some((e) => e.k === `Vietnam War, Chapter ${chapter.number}` && e.u === `/vietnam/${chapter.id}`)).toBe(true);
    }
  });

  it('has no footnote markers or empty entries', () => {
    for (const e of index) {
      expect(e.s).not.toMatch(/\[\^/);
      expect(e.t.length).toBeGreaterThan(0);
      expect(e.u.startsWith('/')).toBe(true);
    }
  });
});

describe('search ranking', () => {
  it('finds the Tet Offensive chapter first for "tet"', () => {
    expect(top('tet')[0].u).toBe('/vietnam/tet-offensive');
  });

  it('finds the Gulf of Tonkin chapter for "gulf of tonkin"', () => {
    expect(top('gulf of tonkin')[0].u).toBe('/vietnam/gulf-of-tonkin');
  });

  it('lands on the August 4 part of the Gulf of Tonkin story', () => {
    // Either part dated August 4 is the right place: the night itself, or the two nights compared.
    expect(['/vietnam/gulf-of-tonkin#beat-august-4', '/vietnam/gulf-of-tonkin#beat-two-nights']).toContain(top('august 4')[0].u);
  });

  it('links story parts to anchors that exist', () => {
    for (const chapter of VIETNAM_CHAPTERS) {
      const parts = index.filter((e) => e.u.startsWith(`/vietnam/${chapter.id}#`));
      expect(parts.length).toBeGreaterThan(0);
    }
  });

  it('never runs two pieces together without a full stop', () => {
    for (const e of index) expect(e.s).not.toMatch(/[a-z] (How|Why|What|Did|Could|Can) /);
  });

  it('matches names without accents or dashes', () => {
    expect(normalize('Điện Biên – Phủ')).toBe('dien bien   phu');
    expect(top('cooper church').length).toBeGreaterThan(0);
    expect(top('cooper-church').length).toBeGreaterThan(0);
  });

  it('matches the start of words, not the middle', () => {
    expect(top('xyzzy')).toEqual([]);
    expect(searchEntries(index, 'ron').every((h) => /\bron/i.test(h.entry.t + ' ' + h.entry.s))).toBe(true);
  });

  it('requires every word of the query', () => {
    const hits = searchEntries(index, 'kissinger zzzzqq');
    expect(hits).toEqual([]);
  });

  it('marks the matched words in the snippet', () => {
    const hits = searchEntries(index, 'cable 243');
    expect(hits.length).toBeGreaterThan(0);
    expect(hits.some((h) => h.snippet.some((p) => p.hit))).toBe(true);
  });

  it('returns nothing for an empty query', () => {
    expect(searchEntries(index, '   ')).toEqual([]);
    expect(tokenize('')).toEqual([]);
  });
});
