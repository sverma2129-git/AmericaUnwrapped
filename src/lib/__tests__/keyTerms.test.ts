import { describe, expect, it } from 'vitest';
import { markKeyTerms, termForms } from '../keyTerms';

describe('termForms', () => {
  it('drops dates and a leading Battle of', () => {
    expect(termForms('Battle of Dien Bien Phu (1954)')).toContain('Dien Bien Phu');
    expect(termForms('Battle of Dien Bien Phu (1954)')).toContain('Battle of Dien Bien Phu');
  });

  it('keeps a named alternative in brackets but not a date or a short acronym', () => {
    expect(termForms('National Liberation Front (NLF / Viet Cong)')).toEqual(['National Liberation Front', 'Viet Cong']);
    expect(termForms('Tet Offensive (January–February 1968)')).toEqual(['Tet Offensive']);
  });
});

describe('markKeyTerms', () => {
  const terms = [{ term: 'Domino Theory' }, { term: 'Ngo Dinh Diem' }];

  it('bolds only the first mention of each term', () => {
    const out = markKeyTerms(['The Domino Theory spread.', 'Later the Domino Theory faded.'], terms);
    expect(out[0]).toBe('The **Domino Theory** spread.');
    expect(out[1]).toBe('Later the Domino Theory faded.');
  });

  it('does not match inside a longer word or inside italics and citations', () => {
    const out = markKeyTerms(['*Ngo Dinh Diem* wrote.[^a1] Then Ngo Dinh Diem ruled.'], terms);
    expect(out[0]).toBe('*Ngo Dinh Diem* wrote.[^a1] Then **Ngo Dinh Diem** ruled.');
  });

  it('is case sensitive, so common words are left alone', () => {
    expect(markKeyTerms(['the domino theory'], terms)).toEqual(['the domino theory']);
  });

  it('does not overlap one bold span with another', () => {
    const out = markKeyTerms(
      ['The Ho Chi Minh Trail ran south.'],
      [{ term: 'Ho Chi Minh Trail (Truong Son Network)' }, { term: 'Ho Chi Minh' }],
    );
    expect(out[0]).toBe('The **Ho Chi Minh Trail** ran south.');
  });
});
