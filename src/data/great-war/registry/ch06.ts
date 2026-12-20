import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 6.

export const sources: SourceRegistryEntry[] = [
  quote('GW13', 6, {
    text: 'Open covenants of peace, openly arrived at',
    source: 'The Fourteen Points',
    who: 'President Woodrow Wilson',
    institution: 'National Archives',
    date: 'January 8, 1918',
    url: 'https://www.archives.gov/milestone-documents/president-woodrow-wilsons-14-points',
    locator: 'Point I',
    claim: 'Wilson called for an end to secret deals.',
    limits: 'The talks in Paris were not fully open.',
  }),
  quote('GW14', 6, {
    text: 'A general association of nations must be formed',
    source: 'The Fourteen Points',
    who: 'President Woodrow Wilson',
    institution: 'National Archives',
    date: 'January 8, 1918',
    url: 'https://www.archives.gov/milestone-documents/president-woodrow-wilsons-14-points',
    locator: 'Point XIV',
    claim: 'Wilson proposed a league to protect nations.',
    limits: 'The country that proposed it did not join.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  GW13: q('GW13', 1, sources[0]),
  GW14: q('GW14', 2, sources[1]),
  'gw6-1': c(
    'gw6-1',
    3,
    'National Archives, President Woodrow Wilson’s 14 Points (1918).',
    'Fourteen Points',
    'National Archives',
    'Milestone Documents',
    'Wilson called for open diplomacy, freedom of the seas, self determination and a general association of nations.',
    'The text of an opinion of the Supreme Court.',
    'https://www.archives.gov/milestone-documents/president-woodrow-wilsons-14-points',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'gw6-2': c(
    'gw6-2',
    4,
    'OpenStax. U.S. History, 23.4: From War to Peace.',
    'From War to Peace',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'Wilson went to Paris. Britain, France and Italy sought gains and reparations. The Treaty of Versailles put blame on Germany and made it pay over 33 billion dollars. Lodge attached reservations, especially against Article X. Wilson toured, collapsed in September 1919 and had a stroke. The Senate defeated the treaty in November 1919 and again in March 1920.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/23-4-from-war-to-peace',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
