import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 5.

export const sources: SourceRegistryEntry[] = [
  quote('GZ07', 5, {
    text: 'the most severe economic crisis since the Great Depression',
    source: 'The Domestic Mission',
    who: 'OpenStax authors',
    institution: 'OpenStax, Rice University',
    date: 'Textbook, read December 19, 2026',
    url: 'https://openstax.org/books/us-history/pages/32-2-the-domestic-mission',
    locator: 'On Bush’s second term',
    claim: 'The authors compare the crash to the 1930s.',
    limits: 'This is a textbook statement.',
    type: 'SCHOLARLY_SECONDARY_SOURCE',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  GZ07: q('GZ07', 1, sources[0]),
  'gz5-1': c(
    'gz5-1',
    2,
    'OpenStax. U.S. History, 32.2: The Domestic Mission.',
    'The Domestic Mission',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'Bush signed a 1.35 trillion dollar tax cut in 2001, with the largest cuts for high earners, and the No Child Left Behind Act in 2002. Levees failed during Hurricane Katrina and flooded New Orleans. Banks made subprime loans, Lehman Brothers went bankrupt, and Congress passed a 700 billion dollar rescue.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/32-2-the-domestic-mission',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
