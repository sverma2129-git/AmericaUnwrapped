import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 5.

export const sources: SourceRegistryEntry[] = [
  quote('TW09', 5, {
    text: 'America must be kept American',
    source: 'Signing the immigration law',
    who: 'President Calvin Coolidge',
    institution: 'OpenStax, Rice University',
    date: '1924',
    url: 'https://openstax.org/books/us-history/pages/24-2-transformation-and-backlash',
    locator: 'Section on quotas',
    claim: 'Coolidge backed limits that favored some nationalities.',
    limits: 'The words are quoted by a textbook, and they defined American narrowly.',
  }),
  quote('TW10', 5, {
    text: 'Native, white, Protestant supremacy.',
    source: 'The Klan’s Fight for Americanism',
    who: 'Hiram Evans, Klan leader',
    institution: 'The American Yawp Reader',
    date: '1926',
    url: 'https://www.americanyawp.com/reader/22-the-new-era/hiram-evans-on-the-the-klans-fight-for-americanism-1926/',
    locator: 'The slogan',
    claim: 'The Klan stated openly whom it put first.',
    limits: 'It is the statement of a hate group.',
  }),
  quote('TW11', 5, {
    text: 'the District Attorney invoked against them a riot of political passion and patriotic sentiment',
    source: 'On Sacco and Vanzetti',
    who: 'Felix Frankfurter',
    institution: 'OpenStax, Rice University',
    date: '1927',
    url: 'https://openstax.org/books/us-history/pages/24-2-transformation-and-backlash',
    locator: 'Section on the trial',
    claim: 'Frankfurter charged that prejudice shaped the trial.',
    limits: 'He was a critic of the verdict.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  TW09: q('TW09', 1, sources[0]),
  TW10: q('TW10', 2, sources[1]),
  TW11: q('TW11', 3, sources[2]),
  'tw5-1': c(
    'tw5-1',
    4,
    'OpenStax. U.S. History, 24.2: Transformation and Backlash.',
    'Transformation and Backlash',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'The 1921 law set quotas at 3 percent of each nationality counted in 1910, and the 1924 law cut them to 2 percent of the 1890 count, sharply limiting southern and eastern Europeans. Sacco and Vanzetti were convicted in 1921 with no direct evidence and executed in 1927. A second Klan formed in 1915 after The Birth of a Nation and by 1924 claimed six million members, then declined after scandals.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/24-2-transformation-and-backlash',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'tw5-2': c(
    'tw5-2',
    5,
    'Hiram Evans, The Klan’s Fight for Americanism, 1926.',
    'Evans on the Klan',
    'The American Yawp Reader',
    'The American Yawp Reader',
    'The Klan leader defined Americanism as white, Protestant and native born.',
    'Propaganda of a hate group.',
    'https://www.americanyawp.com/reader/22-the-new-era/hiram-evans-on-the-the-klans-fight-for-americanism-1926/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
