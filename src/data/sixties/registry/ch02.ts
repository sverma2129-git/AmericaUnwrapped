import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 2.

export const sources: SourceRegistryEntry[] = [
  quote('SX12', 2, {
    text: 'the students at Woolworth’s wanted more than a hamburger',
    source: 'The Civil Rights Movement Marches On',
    who: 'OpenStax authors, citing Ella Baker',
    institution: 'OpenStax, Rice University',
    date: 'Textbook, read December 19, 2026',
    url: 'https://openstax.org/books/us-history/pages/29-3-the-civil-rights-movement-marches-on',
    locator: 'On the sit-ins',
    claim: 'The authors record Baker’s view that the sit-ins were about power.',
    limits: 'This is the textbook’s wording.',
    type: 'SCHOLARLY_SECONDARY_SOURCE',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  SX12: q('SX12', 1, sources[0]),
  'sx2-1': c(
    'sx2-1',
    2,
    'OpenStax. U.S. History, 29.3: The Civil Rights Movement Marches On.',
    'The Civil Rights Movement Marches On',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'On February 1, 1960, four students sat at a Greensboro Woolworth’s lunch counter. Ella Baker said they wanted empowerment. In 1961 CORE and SNCC freedom riders tested a court ruling on interstate buses. The SCLC mounted protests in Birmingham in 1963, where King wrote a letter from jail. The March on Washington in August 1963 pressed Kennedy to act.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/29-3-the-civil-rights-movement-marches-on',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
