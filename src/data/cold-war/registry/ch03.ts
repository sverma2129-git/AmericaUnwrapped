import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 3.

export const sources: SourceRegistryEntry[] = [
  quote('KW05', 3, {
    text: 'a final, all-out battle between communistic atheism and Christianity',
    source: 'Speech at Wheeling',
    who: 'Senator Joseph McCarthy',
    institution: 'The American Yawp Reader',
    date: '1950',
    url: 'https://www.americanyawp.com/reader/25-the-cold-war/joseph-mccarthy-on-communism-1950/',
    locator: 'On the struggle',
    claim: 'McCarthy cast the rivalry as a holy fight.',
    limits: 'He used it to make charges.',
  }),
  quote('KW06', 3, {
    text: 'The exercise of these rights should not cost one single American citizen his reputation',
    source: 'Declaration of Conscience',
    who: 'Senator Margaret Chase Smith',
    institution: 'The American Yawp Reader',
    date: 'June 1, 1950',
    url: 'https://www.americanyawp.com/reader/25-the-cold-war/senator-margaret-chase-smiths-declaration-of-conscience-1950/',
    locator: 'On basic rights',
    claim: 'Smith defended dissent against smears.',
    limits: 'She spoke as a Republican.',
  }),
  quote('KW07', 3, {
    text: 'I cannot and will not cut my conscience to fit this year’s fashions',
    source: 'Letter to HUAC',
    who: 'Lillian Hellman',
    institution: 'The American Yawp Reader',
    date: '1952',
    url: 'https://www.americanyawp.com/reader/25-the-cold-war/lillian-hellman-refuses-to-name-names-1952/',
    locator: 'On naming others',
    claim: 'Hellman refused to accuse old friends.',
    limits: 'She risked punishment.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  KW05: q('KW05', 1, sources[0]),
  KW06: q('KW06', 2, sources[1]),
  KW07: q('KW07', 3, sources[2]),
  'kw3-1': c(
    'kw3-1',
    4,
    'OpenStax. U.S. History, 28.4: Popular Culture and Mass Media.',
    'Popular Culture and Mass Media',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'In 1947 ten Hollywood witnesses refused to testify before the House Un-American Activities Committee, were cited for contempt and were barred from studio work.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/28-4-popular-culture-and-mass-media',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'kw3-2': c(
    'kw3-2',
    5,
    'OpenStax. U.S. History, 28.2: The Cold War.',
    'The Cold War',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'In February 1950 McCarthy charged that the State Department was full of Communists. Klaus Fuchs passed nuclear secrets, and Julius and Ethel Rosenberg were executed in 1953. In 1954 televised Army hearings exposed McCarthy’s methods, and the Senate censured him.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/28-2-the-cold-war',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'kw3-3': c(
    'kw3-3',
    6,
    'Margaret Chase Smith, Declaration of Conscience, 1950.',
    'Smith',
    'The American Yawp Reader',
    'The American Yawp Reader',
    'Smith defended the right to criticize and to hold unpopular beliefs.',
    'A Senate speech.',
    'https://www.americanyawp.com/reader/25-the-cold-war/senator-margaret-chase-smiths-declaration-of-conscience-1950/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
