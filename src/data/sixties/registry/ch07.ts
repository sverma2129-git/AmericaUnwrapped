import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 7.

export const sources: SourceRegistryEntry[] = [
  quote('SX14', 7, {
    text: 'rejected the conventions of traditional society',
    source: 'Identity Politics in a Fractured Society',
    who: 'OpenStax authors',
    institution: 'OpenStax, Rice University',
    date: 'Textbook, read December 19, 2026',
    url: 'https://openstax.org/books/us-history/pages/30-1-identity-politics-in-a-fractured-society',
    locator: 'On hippies',
    claim: 'The authors describe hippie values.',
    limits: 'This is a textbook statement.',
    type: 'SCHOLARLY_SECONDARY_SOURCE',
  }),
  quote('SX13', 7, {
    text: 'to acknowledge their belief that their voices were seldom heard',
    source: 'Coming Apart, Coming Together',
    who: 'OpenStax authors',
    institution: 'OpenStax, Rice University',
    date: 'Textbook, read December 19, 2026',
    url: 'https://openstax.org/books/us-history/pages/30-2-coming-apart-coming-together',
    locator: 'On the silent majority',
    claim: 'The authors explain why Nixon used the phrase.',
    limits: 'This is a textbook statement.',
    type: 'SCHOLARLY_SECONDARY_SOURCE',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  SX14: q('SX14', 1, sources[0]),
  SX13: q('SX13', 2, sources[1]),
  'sx7-1': c(
    'sx7-1',
    3,
    'OpenStax. U.S. History, 30.1: Identity Politics in a Fractured Society.',
    'Identity Politics in a Fractured Society',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'Hippies rejected middle class norms, some joined communes, and nearly 400,000 people attended the Woodstock festival in August 1969.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/30-1-identity-politics-in-a-fractured-society',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'sx7-2': c(
    'sx7-2',
    4,
    'OpenStax. U.S. History, 30.2: Coming Apart, Coming Together.',
    'Coming Apart, Coming Together',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'Nixon courted blue collar voters he called the silent majority, used a southern strategy and won suburbs. The 1968 Democratic convention in Chicago drew protesters.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/30-2-coming-apart-coming-together',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
