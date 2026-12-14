import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { q, quote } from './helpers';

// Historians’ arguments used in the AP exam practice set (short-answer question 1).

export const sources: SourceRegistryEntry[] = [
  quote('RC24', 7, {
    text: 'In the midst of all these difficulties the negro governments in the South accomplished much of positive good. We may recognize three things which negro rule gave to the South: 1. Democratic government. 2. Free public schools. 3. New social legislation.',
    source: 'Reconstruction and Its Benefits',
    who: 'W. E. B. Du Bois',
    institution: 'American Historical Review, via Internet Archive',
    date: 'July 1910',
    url: 'https://archive.org/details/jstor-1836959',
    locator: 'Page 795',
    type: 'SCHOLARLY_SECONDARY_SOURCE',
    claim: 'Du Bois argued that Reconstruction governments elected with Black votes gave the South democracy, public schools and new social laws.',
    limits: 'Most historians of his day called Reconstruction a failure, and their view ruled textbooks for decades. He uses the words of his time for Black Americans.',
    note: 'Checked against the page named in the source link on December 9, 2026. Apostrophes are set as curly quotes; nothing else changed.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  RC24: q('RC24', 1, sources[0]),
};
