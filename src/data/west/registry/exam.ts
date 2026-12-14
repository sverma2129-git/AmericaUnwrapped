import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { q, quote } from './helpers';

// Historians’ arguments used in the AP exam practice set (short-answer question 1).

export const sources: SourceRegistryEntry[] = [
  quote('WE14', 5, {
    text: 'The existence of an area of free land, its continuous recession, and the advance of American settlement westward, explain American development.',
    source: 'The Significance of the Frontier in American History',
    who: 'Frederick Jackson Turner',
    institution: 'Wikisource',
    date: 'July 12, 1893',
    url: 'https://en.wikisource.org/wiki/The_Significance_of_the_Frontier_in_American_History',
    locator: 'Opening section',
    type: 'SCHOLARLY_SECONDARY_SOURCE',
    claim: 'A historian’s thesis that the moving frontier shaped American history.',
    limits: 'Turner treated the land as empty and free. It was home to Native nations, and later historians faulted him for leaving them out.',
    note: 'Checked against the page named in the source link on December 9, 2026. Apostrophes are set as curly quotes; nothing else changed.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  WE14: q('WE14', 1, sources[0]),
};
