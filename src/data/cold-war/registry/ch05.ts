import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 5.

export const sources: SourceRegistryEntry[] = [
  quote('KW10', 5, {
    text: 'rock and roll also began to tear down color barriers',
    source: 'Popular Culture and Mass Media',
    who: 'OpenStax authors',
    institution: 'OpenStax, Rice University',
    date: 'Textbook, read December 19, 2026',
    url: 'https://openstax.org/books/us-history/pages/28-4-popular-culture-and-mass-media',
    locator: 'On rock and roll',
    claim: 'The authors say the music crossed racial lines.',
    limits: 'White artists often gained more from it.',
    type: 'SCHOLARLY_SECONDARY_SOURCE',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  KW10: q('KW10', 1, sources[0]),
  'kw5-1': c(
    'kw5-1',
    2,
    'OpenStax. U.S. History, 28.4: Popular Culture and Mass Media.',
    'Popular Culture and Mass Media',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'Rock and roll grew from rhythm and blues, which was made mostly by Black artists. White artists such as Bill Haley and Elvis Presley reached wide audiences. Parents worried, and cameras avoided showing Presley’s hips on television. Youths sought out Chuck Berry and Little Richard.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/28-4-popular-culture-and-mass-media',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'kw5-2': c(
    'kw5-2',
    3,
    'The American Yawp. The Affluent Society.',
    'The Affluent Society',
    'The American Yawp',
    'Stanford University Press, open textbook',
    'Television ownership rose from 12 percent in 1950 to more than 87 percent in 1960. Redlining denied Black neighborhoods loans.',
    'A college textbook chapter written by historians.',
    'https://www.americanyawp.com/text/26-the-affluent-society/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'kw5-3': c(
    'kw5-3',
    4,
    'OpenStax. U.S. History, 28.3: The American Dream.',
    'The American Dream',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'Conformity pressed wives to stay home, though many worked, and many Americans remained in poverty.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/28-3-the-american-dream',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
