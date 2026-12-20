import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 2.

export const sources: SourceRegistryEntry[] = [
  quote('TW03', 2, {
    text: 'radio created and pumped out American culture onto the airwaves and into the homes of families',
    source: 'Prosperity and Popular Entertainment',
    who: 'OpenStax authors',
    institution: 'OpenStax, Rice University',
    date: 'Textbook, read December 18, 2026',
    url: 'https://openstax.org/books/us-history/pages/24-1-prosperity-and-the-production-of-popular-entertainment',
    locator: 'Section on radio',
    claim: 'The authors say radio spread a shared culture.',
    limits: 'Regional and ethnic tastes did not vanish.',
    type: 'SCHOLARLY_SECONDARY_SOURCE',
  }),
  quote('TW04', 2, {
    text: 'only Charles Lindbergh conquered the sky',
    source: 'The New Era',
    who: 'The American Yawp authors',
    institution: 'The American Yawp',
    date: 'Textbook, read December 18, 2026',
    url: 'https://www.americanyawp.com/text/22-the-twenties/',
    locator: 'Section on heroes',
    claim: 'The authors set Lindbergh apart from the sports stars.',
    limits: 'It is a textbook’s flourish.',
    type: 'SCHOLARLY_SECONDARY_SOURCE',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  TW03: q('TW03', 1, sources[0]),
  TW04: q('TW04', 2, sources[1]),
  'tw2-1': c(
    'tw2-1',
    3,
    'OpenStax. U.S. History, 24.1: Prosperity and the Production of Popular Entertainment.',
    'Prosperity and the Production of Popular Entertainment',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'Weekly movie attendance reached ninety million by the end of the decade, and The Jazz Singer brought sound in 1927. Radio stations spread news, serials and speeches with ads, and Amos n Andy used racial stereotypes. Babe Ruth hit sixty home runs in 1927 and Gertrude Ederle swam the English Channel in 1926.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/24-1-prosperity-and-the-production-of-popular-entertainment',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'tw2-2': c(
    'tw2-2',
    4,
    'The American Yawp. The New Era.',
    'The New Era',
    'The American Yawp',
    'Stanford University Press, open textbook',
    'On May 21, 1927, Charles Lindbergh completed the first nonstop solo flight from New York to Paris, in about thirty three hours. Americans craved heroes after the war.',
    'A college textbook chapter written by historians.',
    'https://www.americanyawp.com/text/22-the-twenties/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
