import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 5.

export const sources: SourceRegistryEntry[] = [
  quote('EM09', 5, {
    text: 'American businesses wanted the whole market, not just a share of it',
    source: 'Economic Imperialism in East Asia',
    who: 'OpenStax authors',
    institution: 'OpenStax, Rice University',
    date: 'Textbook, read December 18, 2026',
    url: 'https://openstax.org/books/us-history/pages/22-3-economic-imperialism-in-east-asia',
    locator: 'Section on the Open Door',
    claim: 'The authors say American firms sought unrestricted access to China.',
    limits: 'This is the judgment of a textbook’s authors.',
    type: 'SCHOLARLY_SECONDARY_SOURCE',
  }),
  quote('EM10', 5, {
    text: 'speak softly, and carry a big stick, and you will go far',
    source: 'Roosevelt’s favorite proverb',
    who: 'Theodore Roosevelt',
    institution: 'OpenStax, Rice University',
    date: 'Early 1900s',
    url: 'https://openstax.org/books/us-history/pages/22-4-roosevelts-big-stick-foreign-policy',
    locator: 'Opening of the section',
    claim: 'Roosevelt favored quiet talk backed by strength.',
    limits: 'He called it a proverb, and his actions were not always quiet.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  EM09: q('EM09', 1, sources[0]),
  EM10: q('EM10', 2, sources[1]),
  'em5-1': c(
    'em5-1',
    3,
    'OpenStax. U.S. History, 22.3: Economic Imperialism in East Asia.',
    'Economic Imperialism in East Asia',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'Other powers carved spheres of influence in China. In 1899 Secretary of State John Hay sent the Open Door notes asking for equal trade. The Boxers rose against foreign influence, and American, British and German troops helped put them down.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/22-3-economic-imperialism-in-east-asia',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'em5-2': c(
    'em5-2',
    4,
    'OpenStax. U.S. History, 22.4: Roosevelt’s Big Stick Foreign Policy.',
    'Roosevelt’s Big Stick Foreign Policy',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'In 1905 Roosevelt hosted talks at Portsmouth that ended the Russo Japanese War and won a Nobel Peace Prize. From December 1907 to February 1909 the Great White Fleet toured the Pacific, a message to Japan.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/22-4-roosevelts-big-stick-foreign-policy',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'em5-3': c(
    'em5-3',
    5,
    'The American Yawp. American Empire.',
    'American Empire',
    'The American Yawp',
    'Stanford University Press, open textbook',
    'In 1900 McKinley sent troops to China without consulting Congress, a precedent for later presidents.',
    'A college textbook chapter written by historians.',
    'https://www.americanyawp.com/text/19-american-empire/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
