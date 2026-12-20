import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 1.

export const sources: SourceRegistryEntry[] = [
  quote('TW01', 1, {
    text: 'By 1927, more than 60 percent of American automobiles were sold on credit',
    source: 'The New Era',
    who: 'The American Yawp authors',
    institution: 'The American Yawp',
    date: 'Textbook, read December 18, 2026',
    url: 'https://www.americanyawp.com/text/22-the-twenties/',
    locator: 'Section on the culture of consumption',
    claim: 'The authors report that most new cars were bought with borrowed money.',
    limits: 'This is a textbook figure.',
    type: 'SCHOLARLY_SECONDARY_SOURCE',
  }),
  quote('TW02', 1, {
    text: 'did not share in 1920s prosperity',
    source: 'The New Era',
    who: 'The American Yawp authors',
    institution: 'The American Yawp',
    date: 'Textbook, read December 18, 2026',
    url: 'https://www.americanyawp.com/text/22-the-twenties/',
    locator: 'Conclusion',
    claim: 'The authors say farmers, minorities and union workers missed out.',
    limits: 'This is a textbook’s summary.',
    type: 'SCHOLARLY_SECONDARY_SOURCE',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  TW01: q('TW01', 1, sources[0]),
  TW02: q('TW02', 2, sources[1]),
  'tw1-1': c(
    'tw1-1',
    3,
    'OpenStax. U.S. History, 24.1: Prosperity and the Production of Popular Entertainment.',
    'Prosperity and the Production of Popular Entertainment',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'Ford used the moving assembly line and cut the price of the Model T from 850 dollars in 1908 to 300 in 1924. He paid five dollars for an eight hour day but barred unions. By 1929 there were over 23 million cars. Appliances, store credit and magazine advertising spread.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/24-1-prosperity-and-the-production-of-popular-entertainment',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'tw1-2': c(
    'tw1-2',
    4,
    'The American Yawp. The New Era.',
    'The New Era',
    'The American Yawp',
    'Stanford University Press, open textbook',
    'By 1927 more than 60 percent of cars were sold on credit, and spending on home appliances grew more than 120 percent between 1919 and 1929. Farmers, racial minorities and union workers did not share the prosperity.',
    'A college textbook chapter written by historians.',
    'https://www.americanyawp.com/text/22-the-twenties/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
