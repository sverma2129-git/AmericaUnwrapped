import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 6.

export const sources: SourceRegistryEntry[] = [
  quote('ND08', 6, {
    text: 'We have to limit fortunes.',
    source: 'Share Our Wealth',
    who: 'Senator Huey Long',
    institution: 'The American Yawp Reader',
    date: '1934',
    url: 'https://www.americanyawp.com/reader/23-the-great-depression/huey-p-long-every-man-a-king-and-share-our-wealth-1934/',
    locator: 'The program',
    claim: 'Long wanted to cap large fortunes.',
    limits: 'He had ambitions for the presidency.',
  }),
  quote('ND09', 6, {
    text: 'the right to self-organization, to form, join, or assist labor organizations',
    source: 'National Labor Relations Act',
    who: 'Congress',
    institution: 'National Archives',
    date: 'July 1935',
    url: 'https://www.archives.gov/milestone-documents/national-labor-relations-act',
    locator: 'Section 7',
    claim: 'The law guaranteed workers the right to organize.',
    limits: 'Rights on paper still had to be enforced.',
  }),
  quote('ND10', 6, {
    text: 'This generation of Americans has a rendezvous with destiny.',
    source: 'Acceptance speech',
    who: 'President Franklin D. Roosevelt',
    institution: 'The American Yawp Reader',
    date: 'June 27, 1936',
    url: 'https://www.americanyawp.com/reader/23-the-great-depression/franklin-roosevelts-re-nomination-acceptance-speech-1936/',
    locator: 'Closing',
    claim: 'Roosevelt cast the times as a great test.',
    limits: 'It was a campaign speech.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  ND08: q('ND08', 1, sources[0]),
  ND09: q('ND09', 2, sources[1]),
  ND10: q('ND10', 3, sources[2]),
  'nd6-1': c(
    'nd6-1',
    4,
    'OpenStax. U.S. History, 26.3: The Second New Deal.',
    'The Second New Deal',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'The Liberty League attacked from the right, while Townsend, Coughlin, Sinclair and Long said too little was done. In 1935 the Works Progress Administration, the Social Security Act and the Wagner Act passed. In 1936 Roosevelt beat Alf Landon with 523 electoral votes to 8.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/26-3-the-second-new-deal',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'nd6-2': c(
    'nd6-2',
    5,
    'The American Yawp. The Great Depression.',
    'The Great Depression',
    'The American Yawp',
    'Stanford University Press, open textbook',
    'John L. Lewis led the new Congress of Industrial Organizations in 1935. In 1937 auto workers won recognition from General Motors through a sit down strike at Flint.',
    'A college textbook chapter written by historians.',
    'https://www.americanyawp.com/text/23-the-great-depression/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'nd6-3': c(
    'nd6-3',
    6,
    'Huey P. Long, Every Man a King and Share Our Wealth, 1934.',
    'Long’s program',
    'The American Yawp Reader',
    'The American Yawp Reader',
    'Long proposed limiting fortunes and helping every family.',
    'A political speech.',
    'https://www.americanyawp.com/reader/23-the-great-depression/huey-p-long-every-man-a-king-and-share-our-wealth-1934/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
