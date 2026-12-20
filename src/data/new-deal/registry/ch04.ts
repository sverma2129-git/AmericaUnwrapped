import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 4.

export const sources: SourceRegistryEntry[] = [
  quote('ND05', 4, {
    text: 'It is a contest between two philosophies of government.',
    source: 'Campaign speech',
    who: 'President Herbert Hoover',
    institution: 'The American Yawp Reader',
    date: '1932',
    url: 'https://www.americanyawp.com/reader/23-the-great-depression/herbert-hoover-on-the-new-deal-1932/',
    locator: 'Opening',
    claim: 'Hoover framed the race as a choice about government.',
    limits: 'He was arguing for re-election.',
  }),
  quote('ND15', 4, {
    text: 'would destroy the very foundations of our American system',
    source: 'Campaign speech',
    who: 'President Herbert Hoover',
    institution: 'The American Yawp Reader',
    date: '1932',
    url: 'https://www.americanyawp.com/reader/23-the-great-depression/herbert-hoover-on-the-new-deal-1932/',
    locator: 'On the proposed changes',
    claim: 'Hoover warned that the new plans threatened the system.',
    limits: 'He was arguing against a rival.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  ND05: q('ND05', 1, sources[0]),
  ND15: q('ND15', 2, sources[1]),
  'nd4-1': c(
    'nd4-1',
    3,
    'OpenStax. U.S. History, 25.2: President Hoover’s Response.',
    'President Hoover’s Response',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'Hoover urged business to hold wages and relied on charities, refusing direct federal relief. In 1932 he created the Reconstruction Finance Corporation with 2 billion dollars for banks. In the spring of 1932 about fifteen thousand veterans sought early bonuses, police fired and killed two, and troops under General MacArthur burned the camp.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/25-2-president-hoovers-response',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'nd4-2': c(
    'nd4-2',
    4,
    'OpenStax. U.S. History, 26.1: The Rise of Franklin Roosevelt.',
    'The Rise of Franklin Roosevelt',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'In 1932 Roosevelt won about twenty three million votes to fifteen million and carried all but six states.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/26-1-the-rise-of-franklin-roosevelt',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'nd4-3': c(
    'nd4-3',
    5,
    'Herbert Hoover, speech on the New Deal, 1932.',
    'Hoover on the New Deal',
    'The American Yawp Reader',
    'The American Yawp Reader',
    'Hoover said the proposed changes would destroy the foundations of the American system.',
    'A campaign speech.',
    'https://www.americanyawp.com/reader/23-the-great-depression/herbert-hoover-on-the-new-deal-1932/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
