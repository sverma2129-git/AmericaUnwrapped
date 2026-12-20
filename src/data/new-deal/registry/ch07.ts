import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 7.

export const sources: SourceRegistryEntry[] = [
  quote('ND11', 7, {
    text: 'I see one-third of a nation ill-housed, ill-clad, ill-nourished.',
    source: 'Second inaugural address',
    who: 'President Franklin D. Roosevelt',
    institution: 'The American Yawp Reader',
    date: 'January 20, 1937',
    url: 'https://www.americanyawp.com/reader/23-the-great-depression/second-inaugural-address-of-franklin-d-roosevelt-1937/',
    locator: 'Middle section',
    claim: 'Roosevelt said much poverty remained.',
    limits: 'He spoke to justify more action.',
  }),
  quote('ND12', 7, {
    text: 'a goal towards which our nation is marching',
    source: 'On American democracy',
    who: 'Mary McLeod Bethune',
    institution: 'OpenStax, Rice University',
    date: 'New Deal era',
    url: 'https://openstax.org/books/us-history/pages/26-3-the-second-new-deal',
    locator: 'Excerpt on Bethune',
    claim: 'Bethune said equal democracy was still ahead.',
    limits: 'She worked inside the administration.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  ND11: q('ND11', 1, sources[0]),
  ND12: q('ND12', 2, sources[1]),
  'nd7-1': c(
    'nd7-1',
    3,
    'OpenStax. U.S. History, 26.3: The Second New Deal.',
    'The Second New Deal',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'Roosevelt proposed adding a justice for each one over seventy who stayed, up to six, and failed, though the Court then upheld major laws. Spending cuts brought a recession in 1937. The Fair Labor Standards Act of 1938 set a minimum wage and limited child labor. Many Black Americans were left out, and Mary McLeod Bethune led Black affairs in a youth agency.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/26-3-the-second-new-deal',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'nd7-2': c(
    'nd7-2',
    4,
    'OpenStax. U.S. History, 26.2: The First New Deal.',
    'The First New Deal',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'The Indian Reorganization Act abandoned the federal policy of assimilation.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/26-2-the-first-new-deal',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
