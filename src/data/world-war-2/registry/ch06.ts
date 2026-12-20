import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 6.

export const sources: SourceRegistryEntry[] = [
  quote('WW11', 6, {
    text: 'You are about to embark upon the Great Crusade',
    source: 'Order of the day',
    who: 'General Dwight D. Eisenhower',
    institution: 'National Archives',
    date: 'June 1944',
    url: 'https://www.archives.gov/milestone-documents/general-eisenhowers-order-of-the-day',
    locator: 'Opening',
    claim: 'Eisenhower told troops the landing was a great cause.',
    limits: 'It was written to lift morale.',
  }),
  quote('WW12', 6, {
    text: 'Dante’s Inferno seemed pale compared to the real hell of Dachau.',
    source: 'A soldier at Dachau',
    who: 'An American soldier',
    institution: 'OpenStax, Rice University',
    date: '1945 account',
    url: 'https://openstax.org/books/us-history/pages/27-3-victory-in-the-european-theater',
    locator: 'Account of the camp',
    claim: 'A soldier described the horror he found.',
    limits: 'It is one soldier’s account.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  WW11: q('WW11', 1, sources[0]),
  WW12: q('WW12', 2, sources[1]),
  'ww6-1': c(
    'ww6-1',
    3,
    'OpenStax. U.S. History, 27.3: Victory in the European Theater.',
    'Victory in the European Theater',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'At Casablanca in 1943 the leaders agreed to demand unconditional surrender and to attack Italy first. The Allies landed in North Africa in 1942 and in Normandy on June 6, 1944. The Battle of the Bulge began in December 1944. At Yalta in February 1945 the Big Three accepted Soviet influence in Poland pending free elections. Germany surrendered on May 8, 1945. The Holocaust used camps to kill Europe’s Jews.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/27-3-victory-in-the-european-theater',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
