import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 1.

export const sources: SourceRegistryEntry[] = [
  quote('KW01', 1, {
    text: 'it must be the policy of the United States to support free peoples who are resisting attempted subjugation by armed minorities or by outside pressures',
    source: 'Address to Congress',
    who: 'President Harry S. Truman',
    institution: 'National Archives',
    date: 'March 12, 1947',
    url: 'https://www.archives.gov/milestone-documents/truman-doctrine',
    locator: 'The doctrine',
    claim: 'Truman promised help to nations under pressure.',
    limits: 'The words left the limits open.',
  }),
  quote('KW02', 1, {
    text: 'Our policy is directed not against any country or doctrine but against hunger, poverty, desperation, and chaos.',
    source: 'Speech at Harvard',
    who: 'Secretary of State George C. Marshall',
    institution: 'National Archives',
    date: 'June 5, 1947',
    url: 'https://www.archives.gov/milestone-documents/marshall-plan',
    locator: 'On European recovery',
    claim: 'Marshall framed aid as a fight against misery.',
    limits: 'The aid also aimed to weaken Communist parties.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  KW01: q('KW01', 1, sources[0]),
  KW02: q('KW02', 2, sources[1]),
  'kw1-1': c(
    'kw1-1',
    3,
    'OpenStax. U.S. History, 28.2: The Cold War.',
    'The Cold War',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'Truman disliked Soviet control of Poland. George Kennan advised containing Soviet influence. The National Security Act of 1947 created the CIA. The Marshall Plan required Europeans to work together and aimed to weaken Communist parties. The Soviets blockaded West Berlin, supplies went in by air, and NATO formed in April 1949.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/28-2-the-cold-war',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'kw1-2': c(
    'kw1-2',
    4,
    'Harry S. Truman, address to Congress, March 12, 1947.',
    'Truman Doctrine',
    'National Archives',
    'National Archives',
    'Truman asked for help for Greece and Turkey and for free peoples.',
    'A presidential speech.',
    'https://www.archives.gov/milestone-documents/truman-doctrine',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'kw1-3': c(
    'kw1-3',
    5,
    'George C. Marshall, speech of June 5, 1947.',
    'Marshall Plan',
    'National Archives',
    'National Archives',
    'Marshall offered aid to revive the European economy.',
    'A speech.',
    'https://www.archives.gov/milestone-documents/marshall-plan',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
