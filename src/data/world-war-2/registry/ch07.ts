import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 7.

export const sources: SourceRegistryEntry[] = [
  quote('WW13', 7, {
    text: 'It is a harnessing of the basic power of the universe.',
    source: 'Statement on Hiroshima',
    who: 'President Harry S. Truman',
    institution: 'The American Yawp Reader',
    date: 'August 6, 1945',
    url: 'https://www.americanyawp.com/reader/24-world-war-ii/harry-truman-announcing-the-atomic-bombing-of-hiroshima-1945/',
    locator: 'On the bomb',
    claim: 'Truman presented the bomb as a new kind of power.',
    limits: 'It was an official announcement.',
  }),
  quote('WW14', 7, {
    text: 'The decision to use nuclear weapons is widely debated.',
    source: 'The Pacific Theater and the Atomic Bomb',
    who: 'OpenStax authors',
    institution: 'OpenStax, Rice University',
    date: 'Textbook, read December 18, 2026',
    url: 'https://openstax.org/books/us-history/pages/27-4-the-pacific-theater-and-the-atomic-bomb',
    locator: 'Section on the decision',
    claim: 'The authors note that reasons are still argued.',
    limits: 'This is a textbook statement.',
    type: 'SCHOLARLY_SECONDARY_SOURCE',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  WW13: q('WW13', 1, sources[0]),
  WW14: q('WW14', 2, sources[1]),
  'ww7-1': c(
    'ww7-1',
    3,
    'OpenStax. U.S. History, 27.4: The Pacific Theater and the Atomic Bomb.',
    'The Pacific Theater and the Atomic Bomb',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'MacArthur and naval leaders used island hopping, bypassing strong points to get air bases near Japan. Scientists had split the atom by 1939 and Einstein urged research. The bomb fell on Hiroshima on August 6, 1945, and another on Nagasaki, killing by estimates 125,000 to over 250,000. Planners feared up to 250,000 American deaths in an invasion. The Soviet entry and the bombs led Japan to surrender.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/27-4-the-pacific-theater-and-the-atomic-bomb',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'ww7-2': c(
    'ww7-2',
    4,
    'The American Yawp. World War II.',
    'World War II',
    'The American Yawp',
    'Stanford University Press, open textbook',
    'In 1942 navy victories at the Coral Sea and Midway crippled Japan’s Pacific naval operations.',
    'A college textbook chapter written by historians.',
    'https://www.americanyawp.com/text/24-world-war-ii/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
