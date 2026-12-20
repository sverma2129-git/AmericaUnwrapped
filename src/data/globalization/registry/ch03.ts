import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 3.

export const sources: SourceRegistryEntry[] = [
  quote('GZ04', 3, {
    text: 'these technologies became part of everyday life',
    source: 'Bill Clinton and the New Economy',
    who: 'OpenStax authors',
    institution: 'OpenStax, Rice University',
    date: 'Textbook, read December 19, 2026',
    url: 'https://openstax.org/books/us-history/pages/31-4-bill-clinton-and-the-new-economy',
    locator: 'On computers and the internet',
    claim: 'The authors date the change to the 1980s and 1990s.',
    limits: 'This is a textbook statement.',
    type: 'SCHOLARLY_SECONDARY_SOURCE',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  GZ04: q('GZ04', 1, sources[0]),
  'gz3-1': c(
    'gz3-1',
    2,
    'OpenStax. U.S. History, 31.4: Bill Clinton and the New Economy.',
    'Bill Clinton and the New Economy',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'Computers and the Internet became part of daily life in the 1980s and 1990s, bringing both hope and anxiety. The deficit turned into a record surplus by 2000. A bombing in Oklahoma City killed 168 people. The House impeached Clinton, and the Senate acquitted him.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/31-4-bill-clinton-and-the-new-economy',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'gz3-2': c(
    'gz3-2',
    3,
    'OpenStax. U.S. History, 32.1: The War on Terror.',
    'The War on Terror',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'In 2000 Bush won 271 electoral votes to 266, though he got about 540,000 fewer popular votes than Al Gore.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/32-1-the-war-on-terror',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
