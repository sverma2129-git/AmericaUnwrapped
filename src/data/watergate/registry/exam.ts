import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { q, quote } from './helpers';

// Historians’ arguments used in the AP exam practice set (short-answer question 1).

export const sources: SourceRegistryEntry[] = [
  quote('WG32', 5, {
    text: 'The 1973 Oil Embargo acutely strained a U.S. economy that had grown increasingly dependent on foreign oil.',
    source: 'Oil Embargo, 1973–1974',
    who: 'Office of the Historian, U.S. Department of State',
    institution: 'U.S. Department of State',
    date: 'Page read December 9, 2026',
    url: 'https://history.state.gov/milestones/1969-1976/oil-embargo',
    locator: 'Second paragraph',
    type: 'SCHOLARLY_SECONDARY_SOURCE',
    claim: 'State Department historians argue that the embargo hurt an economy that had come to rely on foreign oil.',
    limits: 'A short overview by government historians. The series is no longer updated.',
    note: 'Checked against the page named in the source link on December 9, 2026. Apostrophes are set as curly quotes; nothing else changed.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  WG32: q('WG32', 1, sources[0]),
};
