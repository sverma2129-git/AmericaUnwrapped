import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 1.

export const sources: SourceRegistryEntry[] = [
  quote('ND01', 1, {
    text: 'the stock market crash itself did not cause the Great Depression that followed',
    source: 'The Stock Market Crash of 1929',
    who: 'OpenStax authors',
    institution: 'OpenStax, Rice University',
    date: 'Textbook, read December 18, 2026',
    url: 'https://openstax.org/books/us-history/pages/25-1-the-stock-market-crash-of-1929',
    locator: 'Section on the crash',
    claim: 'The authors separate the crash from the longer slump.',
    limits: 'Historians still debate the causes.',
    type: 'SCHOLARLY_SECONDARY_SOURCE',
  }),
  quote('ND13', 1, {
    text: 'only approximately 10 percent of American households held stock investments',
    source: 'The Stock Market Crash of 1929',
    who: 'OpenStax authors',
    institution: 'OpenStax, Rice University',
    date: 'Textbook, read December 18, 2026',
    url: 'https://openstax.org/books/us-history/pages/25-1-the-stock-market-crash-of-1929',
    locator: 'Section on the crash',
    claim: 'The authors show that most households held no stock.',
    limits: 'This is an estimate.',
    type: 'SCHOLARLY_SECONDARY_SOURCE',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  ND01: q('ND01', 1, sources[0]),
  ND13: q('ND13', 2, sources[1]),
  'nd1-1': c(
    'nd1-1',
    3,
    'OpenStax. U.S. History, 25.1: The Stock Market Crash of 1929.',
    'The Stock Market Crash of 1929',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'Speculators bought stock on margin with borrowed money. The market fell on October 24 and again on October 28, and on October 29 investors traded over sixteen million shares and lost over 14 billion dollars. Only about 10 percent of households held stock, and the crash exposed deeper weaknesses.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/25-1-the-stock-market-crash-of-1929',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'nd1-2': c(
    'nd1-2',
    4,
    'OpenStax. U.S. History, 25.4: Assessing the Hoover Years.',
    'Assessing the Hoover Years',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'The Smoot-Hawley Tariff of 1930 raised duties on thousands of imports. Trading partners raised their own, trade shrank and the global slump worsened.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/25-4-assessing-the-hoover-years-on-the-eve-of-the-new-deal',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'nd1-3': c(
    'nd1-3',
    5,
    'OpenStax. U.S. History, 26.2: The First New Deal.',
    'The First New Deal',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'By the time Roosevelt took office over five thousand banks had closed, and crowds had run to banks to withdraw their savings.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/26-2-the-first-new-deal',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
