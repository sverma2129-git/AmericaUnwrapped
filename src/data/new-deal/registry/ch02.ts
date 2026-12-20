import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 2.

export const sources: SourceRegistryEntry[] = [
  quote('ND02', 2, {
    text: 'My salary could keep us going',
    source: 'Letter to Eleanor Roosevelt',
    who: 'A woman in Humboldt County, California',
    institution: 'The American Yawp',
    date: '1934',
    url: 'https://www.americanyawp.com/text/23-the-great-depression/',
    locator: 'Section on lived experience',
    claim: 'A working woman asked for help for her husband.',
    limits: 'One letter cannot speak for all families.',
  }),
  quote('ND14', 2, {
    text: 'a transient population differs very little from the average static',
    source: 'Testimony on moving people',
    who: 'Bertha McCall, National Travelers Aid Association',
    institution: 'The American Yawp Reader',
    date: '1940',
    url: 'https://www.americanyawp.com/reader/23-the-great-depression/bertha-mccall-on-americas-moving-people-1940/',
    locator: 'Testimony',
    claim: 'McCall said migrants were much like other people.',
    limits: 'She spoke for an aid group.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  ND02: q('ND02', 1, sources[0]),
  ND14: q('ND14', 2, sources[1]),
  'nd2-1': c(
    'nd2-1',
    3,
    'OpenStax. U.S. History, 25.3: The Depths of the Great Depression.',
    'The Depths of the Great Depression',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'About half of Black Americans were unemployed by 1932. Nine Black boys were arrested at Scottsboro in 1931 on a false charge. Drought from 1931 and overused land created the Dust Bowl, and in 1935 alone over 850 million tons of topsoil blew away. Families exhausted their savings and were evicted.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/25-3-the-depths-of-the-great-depression',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'nd2-2': c(
    'nd2-2',
    4,
    'The American Yawp. The Great Depression.',
    'The Great Depression',
    'The American Yawp',
    'Stanford University Press, open textbook',
    'Between 1930 and 1932, 54,000 people were deported and 44,000 more left under pressure, with Mexican immigrants hit hardest. Oklahoma lost 440,000 people to migration.',
    'A college textbook chapter written by historians.',
    'https://www.americanyawp.com/text/23-the-great-depression/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'nd2-3': c(
    'nd2-3',
    5,
    'Bertha McCall, testimony on moving people, 1940.',
    'McCall on migration',
    'The American Yawp Reader',
    'The American Yawp Reader',
    'A travelers’ aid leader said transients differ very little from settled people.',
    'Testimony before a House committee.',
    'https://www.americanyawp.com/reader/23-the-great-depression/bertha-mccall-on-americas-moving-people-1940/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
