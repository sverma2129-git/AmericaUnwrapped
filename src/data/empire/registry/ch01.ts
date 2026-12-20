import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 1.

export const sources: SourceRegistryEntry[] = [
  quote('EM01', 1, {
    text: 'we are raising more than we can consume, making more than we can use. Therefore we must find new markets for our produce',
    source: 'The March of the Flag',
    who: 'Albert J. Beveridge',
    institution: 'Internet History Sourcebooks, Fordham University',
    date: 'September 16, 1898',
    url: 'https://sourcebooks.fordham.edu/mod/1898beveridge.asp',
    locator: 'The passage on markets',
    claim: 'Beveridge argued that surplus goods made expansion necessary.',
    limits: 'This was a campaign speech meant to win votes.',
  }),
  quote('EM02', 1, {
    text: 'for nearly three centuries the dominant fact in American life has been expansion',
    source: 'The frontier thesis',
    who: 'Frederick Jackson Turner',
    institution: 'OpenStax, Rice University',
    date: '1893',
    url: 'https://openstax.org/books/us-history/pages/22-1-turner-mahan-and-the-roots-of-empire',
    locator: 'Section on Turner',
    claim: 'Turner argued that expansion had shaped American life.',
    limits: 'Historians have long disputed his view of the frontier.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  EM01: q('EM01', 1, sources[0]),
  EM02: q('EM02', 2, sources[1]),
  'em1-1': c(
    'em1-1',
    3,
    'OpenStax. U.S. History, 22.1: Turner, Mahan, and the Roots of Empire.',
    'Turner, Mahan, and the Roots of Empire',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'After the Civil War the United States paid little attention to foreign affairs, though Seward bought Alaska for 7.2 million dollars in 1867. Turner said expansion had shaped American life. Mahan in 1890 urged a stronger navy, naval bases and a canal, and the Naval Act of 1890 began a modern fleet. American sugar planters in Hawaii helped overthrow Queen Liliuokalani in 1893, and the United States annexed Hawaii in 1898.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/22-1-turner-mahan-and-the-roots-of-empire',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'em1-2': c(
    'em1-2',
    4,
    'Albert J. Beveridge, The March of the Flag, September 16, 1898.',
    'The March of the Flag',
    'Internet History Sourcebooks',
    'Modern History Sourcebook',
    'Beveridge said Americans produced more than they could use and needed new markets, and called Americans a people chosen by God.',
    'A campaign speech.',
    'https://sourcebooks.fordham.edu/mod/1898beveridge.asp',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
