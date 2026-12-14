import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { q, quote } from './helpers';

// Historians’ arguments used in the AP exam practice set (short-answer question 1).

export const sources: SourceRegistryEntry[] = [
  quote('RG44', 3, {
    text: 'Committed to restoring U.S. strength and reversing strategic imbalances real and perceived, President Reagan pursued a comprehensive modernization of U.S. nuclear and conventional forces',
    source: 'U.S.-Soviet Relations, 1981–1991',
    who: 'Office of the Historian, U.S. Department of State',
    institution: 'U.S. Department of State',
    date: 'Page read December 9, 2026',
    url: 'https://history.state.gov/milestones/1981-1988/u.s.-soviet-relations',
    locator: 'Second paragraph',
    type: 'SCHOLARLY_SECONDARY_SOURCE',
    claim: 'State Department historians describe Reagan’s military buildup.',
    limits: 'A short overview by government historians. The series is no longer updated.',
    note: 'Checked against the page named in the source link on December 9, 2026. Apostrophes are set as curly quotes; nothing else changed.',
  }),
  quote('RG45', 3, {
    text: 'At the same time, he wrote to Soviet leaders Leonid Brezhnev, Yuri Andropov, and Konstantin Chernenko, imploring them to alleviate Cold War tensions and negotiate arms reductions.',
    source: 'U.S.-Soviet Relations, 1981–1991',
    who: 'Office of the Historian, U.S. Department of State',
    institution: 'U.S. Department of State',
    date: 'Page read December 9, 2026',
    url: 'https://history.state.gov/milestones/1981-1988/u.s.-soviet-relations',
    locator: 'Second paragraph',
    type: 'SCHOLARLY_SECONDARY_SOURCE',
    claim: 'State Department historians say Reagan also sought talks with Soviet leaders in his first term.',
    limits: 'A short overview by government historians. The series is no longer updated.',
    note: 'Checked against the page named in the source link on December 9, 2026. Apostrophes are set as curly quotes; nothing else changed.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  RG44: q('RG44', 1, sources[0]),
  RG45: q('RG45', 2, sources[1]),
};
