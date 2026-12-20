import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 7.

export const sources: SourceRegistryEntry[] = [
  quote('EM13', 7, {
    text: 'substitute dollars for bullets',
    source: 'Dollar diplomacy',
    who: 'President William Howard Taft',
    institution: 'OpenStax, Rice University',
    date: '1909 to 1913',
    url: 'https://openstax.org/books/us-history/pages/22-5-tafts-dollar-diplomacy',
    locator: 'Opening of the section',
    claim: 'Taft proposed using American money to win influence.',
    limits: 'Marines were still sent when money did not work.',
  }),
  quote('EM14', 7, {
    text: 'Wilson intervened more in Western Hemisphere affairs than either Taft or Roosevelt',
    source: 'American Isolationism',
    who: 'OpenStax authors',
    institution: 'OpenStax, Rice University',
    date: 'Textbook, read December 18, 2026',
    url: 'https://openstax.org/books/us-history/pages/23-1-american-isolationism-and-the-european-origins-of-war',
    locator: 'Section on Wilson’s early foreign policy',
    claim: 'The authors judge that Wilson used force more than his predecessors.',
    limits: 'This is a textbook’s judgment.',
    type: 'SCHOLARLY_SECONDARY_SOURCE',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  EM13: q('EM13', 1, sources[0]),
  EM14: q('EM14', 2, sources[1]),
  'em7-1': c(
    'em7-1',
    3,
    'OpenStax. U.S. History, 22.5: Taft’s Dollar Diplomacy.',
    'Taft’s Dollar Diplomacy',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'Taft announced he would substitute dollars for bullets and used American money to pay Central American debts to Europe. When Nicaragua refused loans, he sent a warship with marines. His efforts in Manchuria met Russian and Japanese resistance.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/22-5-tafts-dollar-diplomacy',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'em7-2': c(
    'em7-2',
    4,
    'OpenStax. U.S. History, 23.1: American Isolationism and the European Origins of War.',
    'American Isolationism and the European Origins of War',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'Wilson abandoned dollar diplomacy in Asia but sent Marines to Haiti in 1915 and the Dominican Republic in 1916. In Mexico he refused to recognize Huerta, later recognized Carranza, and Pancho Villa retaliated with a raid on Columbus, New Mexico, on March 9, 1916. Wilson sent General Pershing into Mexico after him.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/23-1-american-isolationism-and-the-european-origins-of-war',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
