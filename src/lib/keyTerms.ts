import type { KeyTerm } from '@/types/study';

/**
 * Names a key term can go by in the story text. A term like
 * "Battle of Dien Bien Phu (1954)" is usually written "Dien Bien Phu" or
 * "the Battle of Dien Bien Phu", so each term gives a few plain forms:
 * the name without its dates, the name without a leading "The" or "Battle of",
 * and any non-date name given in brackets.
 */
export function termForms(term: string): string[] {
  const forms = new Set<string>();
  const bracketed = [...term.matchAll(/\(([^)]*)\)/g)].map((m) => m[1]);
  const base = term.replace(/\s*\([^)]*\)/g, '').trim();
  const add = (s: string) => {
    const t = s.trim();
    if (t.length >= 4) forms.add(t);
  };
  add(base);
  add(base.replace(/^The\s+/, ''));
  add(base.replace(/^(The\s+)?Battle of( the)?\s+/, ''));
  for (const b of bracketed) {
    if (/\d/.test(b)) continue;
    for (const alt of b.split('/')) add(alt.replace(/^aka\s+/i, ''));
  }
  return [...forms].sort((a, b) => b.length - a.length);
}

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Spans already taken: bold, italic and citation markers. */
function blockedSpans(text: string): Array<[number, number]> {
  const spans: Array<[number, number]> = [];
  for (const m of text.matchAll(/\*\*[^*\n]+\*\*|\*[^*\n]+\*|\[\^[a-zA-Z0-9_-]+\]/g)) {
    spans.push([m.index!, m.index! + m[0].length]);
  }
  return spans;
}

/**
 * Wraps the first mention of each key term in **double asterisks**, across a
 * chapter's story paragraphs taken in order. Each term is bolded once, so the
 * page stays readable. Matches are exact and case sensitive, so a common word
 * is never bolded by accident.
 */
export function markKeyTerms(paragraphs: string[], keyTerms: Pick<KeyTerm, 'term'>[]): string[] {
  const out = [...paragraphs];
  for (const { term } of keyTerms) {
    let done = false;
    for (const form of termForms(term)) {
      const re = new RegExp(`(?<![\\w’'-])${escape(form)}(?![\\w-])`, 'g');
      for (let i = 0; i < out.length && !done; i++) {
        const text = out[i];
        const blocked = blockedSpans(text);
        for (const m of text.matchAll(re)) {
          const start = m.index!;
          const end = start + m[0].length;
          if (blocked.some(([a, b]) => start < b && end > a)) continue;
          out[i] = `${text.slice(0, start)}**${m[0]}**${text.slice(end)}`;
          done = true;
          break;
        }
      }
      if (done) break;
    }
  }
  return out;
}
