import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 6.

export const sources: SourceRegistryEntry[] = [
  quote('TW12', 6, {
    text: 'Scopes isn’t on trial, civilization is on trial.',
    source: 'At the Scopes trial',
    who: 'Clarence Darrow',
    institution: 'OpenStax, Rice University',
    date: '1925',
    url: 'https://openstax.org/books/us-history/pages/24-2-transformation-and-backlash',
    locator: 'Section on the trial',
    claim: 'Darrow said the case was about freedom of thought.',
    limits: 'This was a defense lawyer’s framing.',
  }),
  quote('TW13', 6, {
    text: 'it gave rise to a new subculture',
    source: 'A New Generation',
    who: 'OpenStax authors',
    institution: 'OpenStax, Rice University',
    date: 'Textbook, read December 18, 2026',
    url: 'https://openstax.org/books/us-history/pages/24-3-a-new-generation',
    locator: 'Section on prohibition',
    claim: 'The authors say the ban bred a world of smugglers and secret bars.',
    limits: 'This is a textbook description.',
    type: 'SCHOLARLY_SECONDARY_SOURCE',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  TW12: q('TW12', 1, sources[0]),
  TW13: q('TW13', 2, sources[1]),
  'tw6-1': c(
    'tw6-1',
    3,
    'OpenStax. U.S. History, 24.3: A New Generation.',
    'A New Generation',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'The Eighteenth Amendment banned making, selling and moving liquor. Smuggling, bootleg liquor, speakeasies and organized crime followed, and respect for law suffered. Democrats split between wets and dries.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/24-3-a-new-generation',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'tw6-2': c(
    'tw6-2',
    4,
    'OpenStax. U.S. History, 24.2: Transformation and Backlash.',
    'Transformation and Backlash',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'Tennessee’s Butler Act banned teaching that man descended from a lower order of animals. John Scopes was tried in 1925, with William Jennings Bryan prosecuting and Clarence Darrow defending. Scopes was found guilty and fined 100 dollars. Evangelists such as Billy Sunday and Aimee Semple McPherson drew large crowds.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/24-2-transformation-and-backlash',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
