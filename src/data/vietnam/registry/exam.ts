import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { q, quote } from '@/data/watergate/registry/helpers';

// Historians’ arguments used in the AP exam practice set (short-answer question 1).

export const sources: SourceRegistryEntry[] = [
  quote('Q030', 8, {
    text: 'It would remain a constant question over the remaining years of the administration, whether the South Vietnamese could build the combat capability, logistics and planning capacity, and leadership at the national and military levels to face the North Vietnamese on their own.',
    source: 'Ending the Vietnam War, 1969–1973',
    who: 'Office of the Historian, U.S. Department of State',
    institution: 'U.S. Department of State',
    date: 'Page read December 9, 2026',
    url: 'https://history.state.gov/milestones/1969-1976/ending-vietnam',
    locator: 'Third paragraph',
    type: 'SCHOLARLY_SECONDARY_SOURCE',
    claim: 'State Department historians say it was never settled whether South Vietnam could defend itself alone.',
    limits: 'A short overview by government historians. The series is no longer updated.',
    note: 'Checked against the page named in the source link on December 9, 2026. Apostrophes are set as curly quotes; nothing else changed.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  Q030: q('Q030', 1, sources[0]),
};
