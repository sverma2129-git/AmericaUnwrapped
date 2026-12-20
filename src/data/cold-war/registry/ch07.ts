import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 7.

export const sources: SourceRegistryEntry[] = [
  quote('KW13', 7, {
    text: 'This thing called segregation here is a complete and solid pattern as a way of life.',
    source: 'Notes on life in Montgomery',
    who: 'Rosa Parks',
    institution: 'The American Yawp Reader',
    date: '1956 to 1958',
    url: 'https://www.americanyawp.com/reader/26-the-affluent-society/rosa-parks-on-life-in-montgomery-alabama-1956-1958/',
    locator: 'Her private notes',
    claim: 'Parks described how deep the system ran.',
    limits: 'Her notes were unfinished.',
  }),
  quote('KW14', 7, {
    text: 'Most walked to and from school, work, and church for 381 days',
    source: 'The African American Struggle for Civil Rights',
    who: 'OpenStax authors',
    institution: 'OpenStax, Rice University',
    date: 'Textbook, read December 19, 2026',
    url: 'https://openstax.org/books/us-history/pages/28-5-the-african-american-struggle-for-civil-rights',
    locator: 'On the boycott',
    claim: 'The authors describe how residents kept off the buses.',
    limits: 'This is a textbook statement.',
    type: 'SCHOLARLY_SECONDARY_SOURCE',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  KW13: q('KW13', 1, sources[0]),
  KW14: q('KW14', 2, sources[1]),
  'kw7-1': c(
    'kw7-1',
    3,
    'OpenStax. U.S. History, 28.5: The African American Struggle for Civil Rights.',
    'The African American Struggle for Civil Rights',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'In August 1955 Emmett Till was murdered in Mississippi and his mother chose an open casket. Rosa Parks, an NAACP member, was arrested on December 1, 1955. The Women’s Political Council organized the boycott, Martin Luther King, Jr., emerged as a leader, and a federal court and then the Supreme Court ruled against bus segregation.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/28-5-the-african-american-struggle-for-civil-rights',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'kw7-2': c(
    'kw7-2',
    4,
    'Rosa Parks, notes on life in Montgomery.',
    'Parks',
    'The American Yawp Reader',
    'The American Yawp Reader',
    'She described bus and store rules and how Black riders were treated.',
    'Unfinished personal notes.',
    'https://www.americanyawp.com/reader/26-the-affluent-society/rosa-parks-on-life-in-montgomery-alabama-1956-1958/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
