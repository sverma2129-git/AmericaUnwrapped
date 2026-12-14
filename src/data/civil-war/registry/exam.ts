import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { q, quote } from './helpers';

// Historians’ arguments used in the AP exam practice set (short-answer question 1).

export const sources: SourceRegistryEntry[] = [
  quote('CW35', 3, {
    text: 'of the American Civil War it may safely be asserted that there was a single cause, slavery.',
    source: 'Lectures on the American Civil War',
    who: 'James Ford Rhodes',
    institution: 'Internet Archive',
    date: '1913',
    url: 'https://archive.org/details/lecturesonameric00rhod',
    locator: 'Lecture 1, page 2',
    type: 'SCHOLARLY_SECONDARY_SOURCE',
    claim: 'A leading historian of the early 1900s argued that slavery alone caused the war.',
    limits: 'Rhodes wrote about fifty years after the war. He also judged Black voting during Reconstruction a mistake, a view later historians rejected.',
    note: 'Checked against the page named in the source link on December 9, 2026. Apostrophes are set as curly quotes; nothing else changed.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  CW35: q('CW35', 1, sources[0]),
};
