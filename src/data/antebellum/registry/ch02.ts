import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 2.

export const sources: SourceRegistryEntry[] = [
  quote('AB03', 2, {
    text: 'bind the Republic together with a perfect system of roads and canals',
    source: 'A call for internal improvements',
    who: 'John C. Calhoun',
    institution: 'OpenStax, Rice University',
    date: '1817',
    url: 'https://openstax.org/books/us-history/pages/9-3-on-the-move-the-transportation-revolution',
    locator: 'Introduction to the section',
    claim: 'Calhoun hoped roads and canals would unite the country.',
    limits: 'He later turned toward states’ rights.',
  }),
  quote('AB04', 2, {
    text: 'The town is Rapidly increasing in Wealth',
    source: 'Letter from Cincinnati',
    who: 'Gershom Flagg',
    institution: 'OpenStax, Rice University',
    date: 'August 3, 1817',
    url: 'https://openstax.org/books/us-history/pages/9-2-a-vibrant-capitalist-republic',
    locator: 'Box on a New Englander heading west',
    claim: 'A newcomer saw a western town growing fast in trade and people.',
    limits: 'It describes one town in a boom year.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  AB03: q('AB03', 1, sources[0]),
  AB04: q('AB04', 2, sources[1]),
  'ab2-1': c(
    'ab2-1',
    3,
    'OpenStax. U.S. History, 9.3: On the Move.',
    'On the Move',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'The Cumberland Road, begun in 1811 with federal money, ran from Maryland to Illinois. New York chartered turnpikes. The Erie Canal, chartered in 1817 and opened in 1825, ran 363 miles, cut the cost and time of shipping and soon carried 15 million dollars in goods a year. The first steam railroad in New York ran in 1831. By 1840 there were over 3,000 miles of canals, and by the Civil War 30,000 miles of track. The trip from Boston to Providence fell from four days in 1786 to half a day by 1840.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/9-3-on-the-move-the-transportation-revolution',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'ab2-2': c(
    'ab2-2',
    4,
    'OpenStax. U.S. History, 9.2: A Vibrant Capitalist Republic.',
    'A Vibrant Capitalist Republic',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'By the 1840s the United States had a market economy, with goods and prices not set by government and commercial centers booming. Gershom Flagg described Cincinnati’s fast growth in 1817.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/9-2-a-vibrant-capitalist-republic',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
