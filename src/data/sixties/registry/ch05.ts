import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 5.

export const sources: SourceRegistryEntry[] = [
  quote('SX02', 5, {
    text: 'We are people of this generation, bred in at least modest comfort, housed now in universities',
    source: 'Port Huron Statement',
    who: 'Students for a Democratic Society',
    institution: 'The American Yawp Reader',
    date: '1962',
    url: 'https://www.americanyawp.com/reader/27-the-sixties/the-port-huron-statement-1962/',
    locator: 'Opening',
    claim: 'Students described themselves as comfortable but uneasy.',
    limits: 'They spoke for a small group.',
  }),
  quote('SX07', 5, {
    text: 'Our nation is moving toward two societies, one black, one white',
    source: 'Report on civil disorders',
    who: 'National Advisory Commission on Civil Disorders',
    institution: 'The American Yawp Reader',
    date: '1968',
    url: 'https://www.americanyawp.com/reader/28-the-unraveling/report-of-the-national-advisory-commission-on-civil-disorders-1968/',
    locator: 'Basic conclusion',
    claim: 'The commission warned of racial division.',
    limits: 'Its advice was not all followed.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  SX02: q('SX02', 1, sources[0]),
  SX07: q('SX07', 2, sources[1]),
  'sx5-1': c(
    'sx5-1',
    3,
    'OpenStax. U.S. History, 29.4: Challenging the Status Quo.',
    'Challenging the Status Quo',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'Students for a Democratic Society adopted the Port Huron Statement in 1962. The Free Speech Movement began at Berkeley in 1964. In 1965 about twenty thousand marched for peace in Washington, and teach-ins spread.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/29-4-challenging-the-status-quo',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'sx5-2': c(
    'sx5-2',
    4,
    'OpenStax. U.S. History, 29.3: The Civil Rights Movement Marches On.',
    'The Civil Rights Movement Marches On',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'Black Power called for more militant action. Between 1964 and 1968 there were 329 riots in 257 cities, including Watts in 1965. King was shot in Memphis in April 1968.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/29-3-the-civil-rights-movement-marches-on',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'sx5-3': c(
    'sx5-3',
    5,
    'OpenStax. U.S. History, 30.2: Coming Apart, Coming Together.',
    'Coming Apart, Coming Together',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'The Tet Offensive hit television in 1968, Johnson withdrew, and Robert Kennedy was shot after winning California.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/30-2-coming-apart-coming-together',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'sx5-4': c(
    'sx5-4',
    6,
    'Report of the National Advisory Commission on Civil Disorders, 1968.',
    'Kerner report',
    'The American Yawp Reader',
    'The American Yawp Reader',
    'The commission said discrimination had deepened division.',
    'A government report.',
    'https://www.americanyawp.com/reader/28-the-unraveling/report-of-the-national-advisory-commission-on-civil-disorders-1968/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
