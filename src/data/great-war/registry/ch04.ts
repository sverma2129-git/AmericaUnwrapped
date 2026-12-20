import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 4.

export const sources: SourceRegistryEntry[] = [
  quote('GW08', 4, {
    text: 'food will win the war',
    source: 'Food Administration slogan',
    who: 'The Food Administration under Herbert Hoover',
    institution: 'OpenStax, Rice University',
    date: '1917 to 1918',
    url: 'https://openstax.org/books/us-history/pages/23-2-the-united-states-prepares-for-war',
    locator: 'Section on supplies',
    claim: 'The government asked households to save food for the war.',
    limits: 'A slogan shows the official message, not how every family acted.',
  }),
  quote('GW09', 4, {
    text: 'wartime presented new opportunities for women in the workplace',
    source: 'A New Home Front',
    who: 'OpenStax authors',
    institution: 'OpenStax, Rice University',
    date: 'Textbook, read December 18, 2026',
    url: 'https://openstax.org/books/us-history/pages/23-3-a-new-home-front',
    locator: 'Section on women',
    claim: 'The authors say war opened new jobs to women.',
    limits: 'They also report that many women lost those jobs afterward.',
    type: 'SCHOLARLY_SECONDARY_SOURCE',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  GW08: q('GW08', 1, sources[0]),
  GW09: q('GW09', 2, sources[1]),
  'gw4-1': c(
    'gw4-1',
    3,
    'OpenStax. U.S. History, 23.2: The United States Prepares for War.',
    'The United States Prepares for War',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'The War Industries Board under Bernard Baruch steered materials and contracts. Herbert Hoover’s Food Administration asked for voluntary rationing. The Railroad Administration ran the railroads. The war cost more than 32 billion dollars, raised partly through Liberty bonds and income taxes.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/23-2-the-united-states-prepares-for-war',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'gw4-2': c(
    'gw4-2',
    4,
    'OpenStax. U.S. History, 23.3: A New Home Front.',
    'A New Home Front',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'Unions gained under a no-strike pledge, and membership grew from 2.6 to 4.1 million between 1916 and 1919, though prices ate up much of the wage gains. More than a million women entered paid work for the first time. About 350,000 Black men served in segregated units. Race riots broke out, including East Saint Louis in 1917.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/23-3-a-new-home-front',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'gw4-3': c(
    'gw4-3',
    5,
    'OpenStax. U.S. History, 23.3: A New Home Front.',
    'A New Home Front',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'In the Great Migration, hundreds of thousands of Black Americans left the South for northern industrial jobs.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/23-3-a-new-home-front',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
