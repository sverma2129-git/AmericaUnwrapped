import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 3.

export const sources: SourceRegistryEntry[] = [
  quote('ND03', 3, {
    text: 'a new emphasis on the welfare of the whole',
    source: 'The Depths of the Great Depression',
    who: 'OpenStax authors',
    institution: 'OpenStax, Rice University',
    date: 'Textbook, read December 18, 2026',
    url: 'https://openstax.org/books/us-history/pages/25-3-the-depths-of-the-great-depression',
    locator: 'Section on culture',
    claim: 'The authors say the arts turned toward community.',
    limits: 'Not every work fit this pattern.',
    type: 'SCHOLARLY_SECONDARY_SOURCE',
  }),
  quote('ND04', 3, {
    text: 'Movies offered a way for Americans to think of better times',
    source: 'The Depths of the Great Depression',
    who: 'OpenStax authors',
    institution: 'OpenStax, Rice University',
    date: 'Textbook, read December 18, 2026',
    url: 'https://openstax.org/books/us-history/pages/25-3-the-depths-of-the-great-depression',
    locator: 'Section on film',
    claim: 'The authors describe film as a refuge.',
    limits: 'Many films also raised hard questions.',
    type: 'SCHOLARLY_SECONDARY_SOURCE',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  ND03: q('ND03', 1, sources[0]),
  ND04: q('ND04', 2, sources[1]),
  'nd3-1': c(
    'nd3-1',
    3,
    'OpenStax. U.S. History, 25.3: The Depths of the Great Depression.',
    'The Depths of the Great Depression',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'Box office sales fell at first and then quickly rebounded, with tickets about twenty five cents. Frank Capra’s Mr. Smith Goes to Washington of 1939 showed an everyman against powerful interests, and The Grapes of Wrath reached the screen in 1940.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/25-3-the-depths-of-the-great-depression',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'nd3-2': c(
    'nd3-2',
    4,
    'The American Yawp. The Great Depression.',
    'The Great Depression',
    'The American Yawp',
    'Stanford University Press, open textbook',
    'John Steinbeck’s novel The Grapes of Wrath appeared in 1939. Dorothea Lange, a Farm Security Administration photographer, made the image called Migrant Mother at a camp in Nipomo, California, in 1936.',
    'A college textbook chapter written by historians.',
    'https://www.americanyawp.com/text/23-the-great-depression/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'nd3-3': c(
    'nd3-3',
    5,
    'OpenStax. U.S. History, 26.3: The Second New Deal.',
    'The Second New Deal',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'The Works Progress Administration’s Federal Project Number One employed about forty thousand artists in theater, art, music and writing, and collected oral histories including those of formerly enslaved people.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/26-3-the-second-new-deal',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
