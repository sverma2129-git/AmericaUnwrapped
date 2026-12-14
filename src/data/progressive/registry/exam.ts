import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { q, quote } from './helpers';

// Historians’ arguments used in the AP exam practice set (short-answer question 1).

export const sources: SourceRegistryEntry[] = [
  quote('PE15', 6, {
    text: 'the structure or machinery of government, which has hitherto been admirably adapted to control by the few, be so changed and modified that it will be more difficult for the few, and easier for the many, to control',
    source: 'The Progressive Movement',
    who: 'Benjamin Parke De Witt',
    institution: 'Internet Archive',
    date: '1915',
    url: 'https://archive.org/details/progressivemovem00dewi',
    locator: 'Chapter 1, pages 4–5',
    type: 'SCHOLARLY_SECONDARY_SOURCE',
    claim: 'De Witt said progressives wanted to give ordinary voters more control of government.',
    limits: 'De Witt wrote in 1915, while the movement was still under way, so he could not see how it ended.',
    note: 'Checked against the page named in the source link on December 9, 2026. Apostrophes are set as curly quotes; nothing else changed.',
  }),
  quote('PE16', 6, {
    text: 'the functions of government at present are too restricted and that they must be increased and extended to relieve social and economic distress.',
    source: 'The Progressive Movement',
    who: 'Benjamin Parke De Witt',
    institution: 'Internet Archive',
    date: '1915',
    url: 'https://archive.org/details/progressivemovem00dewi',
    locator: 'Chapter 1, page 5',
    type: 'SCHOLARLY_SECONDARY_SOURCE',
    claim: 'De Witt said progressives wanted government to do more to ease hardship.',
    limits: 'De Witt wrote in 1915, while the movement was still under way, so he could not see how it ended.',
    note: 'Checked against the page named in the source link on December 9, 2026. Apostrophes are set as curly quotes; nothing else changed.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  PE15: q('PE15', 1, sources[0]),
  PE16: q('PE16', 2, sources[1]),
};
