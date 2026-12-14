import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { q, quote } from './helpers';

// Historians’ arguments used in the AP exam practice set (short-answer question 1).

export const sources: SourceRegistryEntry[] = [
  quote('GA13', 2, {
    text: 'capital, as contrasted with agriculture, increased enormously in amount and in political influence.',
    source: 'Contemporary American History, 1877–1913',
    who: 'Charles A. Beard',
    institution: 'Project Gutenberg',
    date: '1914',
    url: 'https://www.gutenberg.org/ebooks/34253',
    locator: 'Chapter 2, The Economic Revolution',
    type: 'SCHOLARLY_SECONDARY_SOURCE',
    claim: 'A historian argued that after the Civil War business wealth grew faster than farm wealth and gained power in politics.',
    limits: 'Beard explained history mainly through money and class. Later historians said he gave too little weight to ideas and beliefs.',
    note: 'Checked against the page named in the source link on December 9, 2026. Apostrophes are set as curly quotes; nothing else changed.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  GA13: q('GA13', 1, sources[0]),
};
