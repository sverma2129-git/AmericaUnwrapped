import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 3.

export const sources: SourceRegistryEntry[] = [
  quote('GW06', 3, {
    text: 'almost 350,000 eligible Americans refused to register for military service',
    source: 'The United States Prepares for War',
    who: 'OpenStax authors',
    institution: 'OpenStax, Rice University',
    date: 'Textbook, read December 18, 2026',
    url: 'https://openstax.org/books/us-history/pages/23-2-the-united-states-prepares-for-war',
    locator: 'Section on the draft',
    claim: 'The authors report wide refusal alongside mass sign-ups.',
    limits: 'The count is a textbook estimate.',
    type: 'SCHOLARLY_SECONDARY_SOURCE',
  }),
  quote('GW07', 3, {
    text: 'The American role in World War I was brief but decisive',
    source: 'From War to Peace',
    who: 'OpenStax authors',
    institution: 'OpenStax, Rice University',
    date: 'Textbook, read December 18, 2026',
    url: 'https://openstax.org/books/us-history/pages/23-4-from-war-to-peace',
    locator: 'Opening of the section',
    claim: 'The authors judge that the late American effort mattered greatly.',
    limits: 'Historians weigh the Allied share of the victory differently.',
    type: 'SCHOLARLY_SECONDARY_SOURCE',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  GW06: q('GW06', 1, sources[0]),
  GW07: q('GW07', 2, sources[1]),
  'gw3-1': c(
    'gw3-1',
    3,
    'OpenStax. U.S. History, 23.2: The United States Prepares for War.',
    'The United States Prepares for War',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'In 1917 the army had about 200,000 men. The Selective Service Act required men aged twenty-one to thirty to register, later eighteen to forty-five. About five million were drafted and 1.5 million volunteered, and two million fought overseas. Almost 350,000 refused to register and about 65,000 claimed conscientious objection.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/23-2-the-united-states-prepares-for-war',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'gw3-2': c(
    'gw3-2',
    4,
    'OpenStax. U.S. History, 23.4: From War to Peace.',
    'From War to Peace',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'Russia left the war in 1918 and Germany attacked in the west. Americans under General John Pershing fought at Cantigny, Chateau Thierry and Belleau Wood, then over a million joined the Argonne offensive from September. Germany signed an armistice on November 11, 1918.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/23-4-from-war-to-peace',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
