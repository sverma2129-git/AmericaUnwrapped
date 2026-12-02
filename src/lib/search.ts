/**
 * Site search that runs in the browser. The index is a plain list of entries
 * built at deploy time (see searchIndex.ts); this file only turns a query into
 * ranked results with a highlighted snippet. No library, no server.
 */

export interface SearchEntry {
  /** Title shown for the result. */
  t: string;
  /** A short label for what it is: "Chapter 7", "Term", "Timeline, 1968". */
  k: string;
  /** Page link, with a hash when it points into a page. */
  u: string;
  /** Everything a student could match: summary, story text, definitions. */
  s: string;
}

export interface SnippetPart {
  text: string;
  hit: boolean;
}

export interface SearchHit {
  entry: SearchEntry;
  score: number;
  snippet: SnippetPart[];
}

/** Lowercase, no accents, straight quotes, dashes as spaces. One character in, one character out. */
export function normalize(text: string): string {
  let out = '';
  for (const ch of text) {
    let n = ch.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
    if (n === '’' || n === '‘') n = "'";
    if (n === 'đ') n = 'd';
    if (n === '–' || n === '—' || n === '-') n = ' ';
    out += n.length === 1 ? n : n.charAt(0) || ' ';
  }
  return out;
}

export function tokenize(query: string): string[] {
  return normalize(query)
    .split(/[^a-z0-9']+/)
    .map((t) => t.replace(/^'+|'+$/g, ''))
    .filter(Boolean);
}

const isWordChar = (c: string | undefined) => c !== undefined && /[a-z0-9]/.test(c);

/** Every position where `token` starts a word in `text` (already normalized). */
function wordStarts(text: string, token: string): number[] {
  const found: number[] = [];
  let from = 0;
  for (;;) {
    const i = text.indexOf(token, from);
    if (i < 0) break;
    if (!isWordChar(text[i - 1])) found.push(i);
    from = i + 1;
  }
  return found;
}

/** A window of the entry's text around the first match, with the matches marked. */
function makeSnippet(text: string, norm: string, tokens: string[]): SnippetPart[] {
  let first = -1;
  for (const token of tokens) {
    const at = wordStarts(norm, token)[0];
    if (at !== undefined && (first < 0 || at < first)) first = at;
  }
  let start = first <= 40 ? 0 : first - 40;
  if (start > 0) {
    // Begin at a whole word.
    const space = text.indexOf(' ', start);
    if (space >= 0 && space < first) start = space + 1;
  }
  let end = Math.min(text.length, start + 150);
  if (end < text.length) {
    // And finish at one.
    const space = text.lastIndexOf(' ', end);
    if (space > Math.max(first, start) + 10) end = space;
  }
  const pieces: SnippetPart[] = [];
  const windowNorm = norm.slice(start, end);
  const marks = new Array<boolean>(windowNorm.length).fill(false);
  for (const token of tokens) {
    for (const at of wordStarts(windowNorm, token)) {
      let to = at + token.length;
      while (to < windowNorm.length && isWordChar(windowNorm[to])) to++;
      for (let i = at; i < to; i++) marks[i] = true;
    }
  }
  const windowText = text.slice(start, end);
  let current = '';
  let currentHit = false;
  for (let i = 0; i < windowText.length; i++) {
    if (i > 0 && marks[i] !== currentHit) {
      pieces.push({ text: current, hit: currentHit });
      current = '';
    }
    currentHit = marks[i];
    current += windowText[i];
  }
  if (current) pieces.push({ text: current, hit: currentHit });
  if (start > 0 && pieces.length) pieces[0] = { ...pieces[0], text: '…' + pieces[0].text };
  if (end < text.length && pieces.length) {
    const last = pieces.length - 1;
    pieces[last] = { ...pieces[last], text: pieces[last].text + '…' };
  }
  return pieces;
}

/** Entries whose words start with every word of the query, best first. */
export function searchEntries(entries: SearchEntry[], query: string, limit = 12): SearchHit[] {
  const tokens = tokenize(query);
  if (tokens.length === 0) return [];
  const phrase = tokens.join(' ');
  const hits: (SearchHit & { order: number })[] = [];

  entries.forEach((entry, order) => {
    const title = normalize(entry.t);
    const body = normalize(entry.s);
    let score = 0;
    for (const token of tokens) {
      const inTitle = wordStarts(title, token).length > 0;
      const count = wordStarts(body, token).length;
      if (!inTitle && count === 0) return;
      score += (inTitle ? 10 : 0) + Math.min(count, 5);
    }
    if (title.startsWith(phrase)) score += 8;
    else if (title.includes(phrase)) score += 5;
    // The whole query as written counts for a lot, so "august 4" beats a page that only mentions August.
    if (body.includes(phrase)) score += tokens.length > 1 ? 12 : 3;
    // A part of the story dated with the query, like "Night of August 4, 1964", is the best place to land.
    if (tokens.length > 1 && normalize(entry.k).includes(phrase)) score += 10;
    if (entry.k.startsWith('Chapter')) score += 4;
    hits.push({ entry, score, snippet: [], order });
  });

  hits.sort((a, b) => b.score - a.score || a.order - b.order);
  return hits.slice(0, limit).map((hit) => ({
    entry: hit.entry,
    score: hit.score,
    snippet: makeSnippet(hit.entry.s, normalize(hit.entry.s), tokens),
  }));
}
