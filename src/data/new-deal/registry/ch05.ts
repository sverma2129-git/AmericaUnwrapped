import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 5.

export const sources: SourceRegistryEntry[] = [
  quote('ND06', 5, {
    text: 'the only thing we have to fear is fear itself',
    source: 'First inaugural address',
    who: 'President Franklin D. Roosevelt',
    institution: 'Avalon Project, Yale Law School',
    date: 'March 4, 1933',
    url: 'https://avalon.law.yale.edu/20th_century/froos1.asp',
    locator: 'Opening',
    claim: 'Roosevelt told a frightened nation that panic was the enemy.',
    limits: 'Words alone did not fix the economy.',
  }),
  quote('ND07', 5, {
    text: 'Let us unite in banishing fear.',
    source: 'First fireside chat',
    who: 'President Franklin D. Roosevelt',
    institution: 'OpenStax, Rice University',
    date: 'March 12, 1933',
    url: 'https://openstax.org/books/us-history/pages/26-2-the-first-new-deal',
    locator: 'Excerpt from the chat',
    claim: 'Roosevelt asked listeners to trust the reopened banks.',
    limits: 'It is one part of a longer talk.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  ND06: q('ND06', 1, sources[0]),
  ND07: q('ND07', 2, sources[1]),
  'nd5-1': c(
    'nd5-1',
    3,
    'OpenStax. U.S. History, 26.2: The First New Deal.',
    'The First New Deal',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'Within two days of taking office Roosevelt declared a bank holiday, and on March 12 gave his first fireside chat. The Glass-Steagall Act created deposit insurance. The CCC and CWA put millions to work, FERA sent 500 million dollars to states, the AAA paid farmers to grow less, the NRA wrote industry codes and the TVA built dams.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/26-2-the-first-new-deal',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'nd5-2': c(
    'nd5-2',
    4,
    'Franklin D. Roosevelt, first inaugural address, March 4, 1933.',
    'First inaugural address',
    'Avalon Project',
    'Avalon Project, Yale Law School',
    'Roosevelt asked for broad executive power to meet the emergency.',
    'A presidential speech.',
    'https://avalon.law.yale.edu/20th_century/froos1.asp',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
