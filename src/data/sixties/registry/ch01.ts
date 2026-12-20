import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 1.

export const sources: SourceRegistryEntry[] = [
  quote('SX01', 1, {
    text: 'ask what you can do for your country',
    source: 'Inaugural address',
    who: 'President John F. Kennedy',
    institution: 'National Archives',
    date: 'January 20, 1961',
    url: 'https://www.archives.gov/milestone-documents/president-john-f-kennedys-inaugural-address',
    locator: 'Closing',
    claim: 'Kennedy asked citizens to serve.',
    limits: 'It was a call to ideals.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  SX01: q('SX01', 1, sources[0]),
  'sx1-1': c(
    'sx1-1',
    2,
    'OpenStax. U.S. History, 29.1: The Kennedy Promise.',
    'The Kennedy Promise',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'In the first televised debate of 1960, radio listeners judged Nixon the winner while viewers preferred Kennedy. Many feared a Catholic president. Southern Democrats slowed reform. In April 1961 Cuban exiles failed at the Bay of Pigs. In October 1962 Kennedy ordered a naval quarantine of Cuba over Soviet missiles. He was shot in Dallas on November 22, 1963.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/29-1-the-kennedy-promise',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'sx1-2': c(
    'sx1-2',
    3,
    'John F. Kennedy, inaugural address, January 20, 1961.',
    'Inaugural',
    'National Archives',
    'National Archives',
    'Kennedy asked Americans to serve the country.',
    'A speech.',
    'https://www.archives.gov/milestone-documents/president-john-f-kennedys-inaugural-address',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
