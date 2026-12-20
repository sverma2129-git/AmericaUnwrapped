import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 4.

export const sources: SourceRegistryEntry[] = [
  quote('EM07', 4, {
    text: 'joined the common pack of wolves',
    source: 'On the Philippine question',
    who: 'William James',
    institution: 'The American Yawp Reader',
    date: '1903',
    url: 'https://www.americanyawp.com/reader/19-american-empire/william-james-on-the-philippine-question-1903/',
    locator: 'The closing lines',
    claim: 'James said the country had become like other empires.',
    limits: 'It was one critic’s judgment in a heated debate.',
  }),
  quote('EM08', 4, {
    text: 'Take up the White Man’s burden',
    source: 'The White Man’s Burden',
    who: 'Rudyard Kipling',
    institution: 'The American Yawp Reader',
    date: '1899',
    url: 'https://www.americanyawp.com/reader/19-american-empire/rudyard-kipling-the-white-mans-burden-1899/',
    locator: 'The first line',
    claim: 'Kipling urged Americans to see rule over others as a duty.',
    limits: 'Kipling was British and the poem rests on racist ideas.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  EM07: q('EM07', 1, sources[0]),
  EM08: q('EM08', 2, sources[1]),
  'em4-1': c(
    'em4-1',
    3,
    'OpenStax. U.S. History, 22.2: The Spanish American War and Overseas Empire.',
    'The Spanish American War and Overseas Empire',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'Filipino forces under Emilio Aguinaldo fought American rule from 1899 for three years. Over four thousand American and twenty thousand Filipino fighters died, and civilian deaths are estimated as high as 250,000. In 1901 William Howard Taft became civil governor and built roads, hospitals and schools.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/22-2-the-spanish-american-war-and-overseas-empire',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'em4-2': c(
    'em4-2',
    4,
    'The American Yawp. American Empire.',
    'American Empire',
    'The American Yawp',
    'Stanford University Press, open textbook',
    'American forces kept Aguinaldo’s troops out of Manila’s walled city in 1898, a sign of what was to come.',
    'A college textbook chapter written by historians.',
    'https://www.americanyawp.com/text/19-american-empire/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'em4-3': c(
    'em4-3',
    5,
    'William James on the Philippine Question, 1903.',
    'James’s statement',
    'The American Yawp Reader',
    'The American Yawp Reader',
    'James said the country had abandoned its founding principles.',
    'A speech by a critic.',
    'https://www.americanyawp.com/reader/19-american-empire/william-james-on-the-philippine-question-1903/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'em4-4': c(
    'em4-4',
    6,
    'Rudyard Kipling, The White Man’s Burden, 1899.',
    'Kipling’s poem',
    'The American Yawp Reader',
    'The American Yawp Reader',
    'The poem urged Americans to govern peoples it described as childlike.',
    'A poem with a racist viewpoint.',
    'https://www.americanyawp.com/reader/19-american-empire/rudyard-kipling-the-white-mans-burden-1899/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
