import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 4.

export const sources: SourceRegistryEntry[] = [
  quote('KW08', 4, {
    text: 'can only the rich in the United States afford such things?',
    source: 'Opening the exhibition in Moscow',
    who: 'Vice President Richard Nixon',
    institution: 'The American Yawp Reader',
    date: 'July 24, 1959',
    url: 'https://www.americanyawp.com/reader/26-the-affluent-society/richard-nixon-on-the-american-standard-of-living-1959/',
    locator: 'On the exhibit',
    claim: 'Nixon boasted that workers could own homes and cars.',
    limits: 'He was defending the system.',
  }),
  quote('KW09', 4, {
    text: 'married couples also gave birth to the largest generation in U.S. history to date',
    source: 'The American Dream',
    who: 'OpenStax authors',
    institution: 'OpenStax, Rice University',
    date: 'Textbook, read December 19, 2026',
    url: 'https://openstax.org/books/us-history/pages/28-3-the-american-dream',
    locator: 'On the baby boom',
    claim: 'The authors describe the baby boom.',
    limits: 'This is a textbook statement.',
    type: 'SCHOLARLY_SECONDARY_SOURCE',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  KW08: q('KW08', 1, sources[0]),
  KW09: q('KW09', 2, sources[1]),
  'kw4-1': c(
    'kw4-1',
    3,
    'OpenStax. U.S. History, 28.1: The Challenges of Peacetime.',
    'The Challenges of Peacetime',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'The GI Bill gave veterans unemployment pay, loans and schooling. Black veterans could study only where schools admitted them, and gay and lesbian service members discharged for it were excluded.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/28-1-the-challenges-of-peacetime',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'kw4-2': c(
    'kw4-2',
    4,
    'OpenStax. U.S. History, 28.3: The American Dream.',
    'The American Dream',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'William Levitt built prefabricated houses at Levittown on Long Island from 1947, priced at about 8,000 dollars. Between 1946 and 1964 came the baby boom. Many wives stayed home, though 40 percent with young children sought paid work.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/28-3-the-american-dream',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'kw4-3': c(
    'kw4-3',
    5,
    'Interstate Highway Act, June 29, 1956.',
    'Highways',
    'National Archives',
    'National Archives',
    'The act expanded the system to 41,000 miles and authorized 25 billion dollars.',
    'A federal law.',
    'https://www.archives.gov/milestone-documents/national-interstate-and-defense-highways-act',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
