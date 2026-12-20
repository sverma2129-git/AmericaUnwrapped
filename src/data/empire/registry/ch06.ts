import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 6.

export const sources: SourceRegistryEntry[] = [
  quote('EM11', 6, {
    text: 'the preservation of Cuban independence, the maintenance of a government adequate for the protection of life, property, and individual liberty',
    source: 'The Platt Amendment',
    who: 'Terms accepted by Cuba',
    institution: 'National Archives',
    date: '1901 and 1903',
    url: 'https://www.archives.gov/milestone-documents/platt-amendment',
    locator: 'Article three',
    claim: 'Cuba agreed that the United States could intervene for these purposes.',
    limits: 'Cuba accepted under pressure, with American troops present.',
  }),
  quote('EM12', 6, {
    text: 'to the exercise of an international police power',
    source: 'The Roosevelt Corollary',
    who: 'President Theodore Roosevelt',
    institution: 'National Archives',
    date: 'December 1904',
    url: 'https://www.archives.gov/milestone-documents/roosevelt-corollary',
    locator: 'Quoted in the archives summary',
    claim: 'Roosevelt claimed a right to act as police in the hemisphere.',
    limits: 'Latin American nations had not agreed to it.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  EM11: q('EM11', 1, sources[0]),
  EM12: q('EM12', 2, sources[1]),
  'em6-1': c(
    'em6-1',
    3,
    'National Archives, Platt Amendment (1903).',
    'Platt Amendment',
    'National Archives',
    'Milestone Documents',
    'The treaty with Cuba gave the United States a right to intervene and was meant to protect Cuban independence from foreigners, but it allowed extensive American involvement.',
    'A government archive’s explanation.',
    'https://www.archives.gov/milestone-documents/platt-amendment',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'em6-2': c(
    'em6-2',
    4,
    'OpenStax. U.S. History, 22.4: Roosevelt’s Big Stick Foreign Policy.',
    'Roosevelt’s Big Stick Foreign Policy',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'Colombia’s senate rejected a canal treaty. In November 1903 Panama revolted, American warships blocked Colombian troops and Roosevelt quickly recognized Panama, giving it the terms of 10 million dollars and 250,000 a year. Work began in 1904, mosquito control cut disease deaths, and the canal opened in 1914.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/22-4-roosevelts-big-stick-foreign-policy',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'em6-3': c(
    'em6-3',
    5,
    'National Archives, Theodore Roosevelt’s Corollary to the Monroe Doctrine (1905).',
    'Roosevelt Corollary',
    'National Archives',
    'Milestone Documents',
    'Roosevelt said chronic wrongdoing might require the United States to act as an international police power, after European powers used force to collect debts.',
    'A government archive’s explanation.',
    'https://www.archives.gov/milestone-documents/roosevelt-corollary',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
