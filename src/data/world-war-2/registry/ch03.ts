import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 3.

export const sources: SourceRegistryEntry[] = [
  quote('WW05', 3, {
    text: 'these jobs provided unprecedented opportunities to move into occupations previously thought of as exclusive to men',
    source: 'The Home Front',
    who: 'OpenStax authors',
    institution: 'OpenStax, Rice University',
    date: 'Textbook, read December 18, 2026',
    url: 'https://openstax.org/books/us-history/pages/27-2-the-home-front',
    locator: 'Section on women',
    claim: 'The authors say war jobs opened new work to women.',
    limits: 'Many lost these jobs after the war.',
    type: 'SCHOLARLY_SECONDARY_SOURCE',
  }),
  quote('WW15', 3, {
    text: 'Civilians were issued ration booklets',
    source: 'The Home Front',
    who: 'OpenStax authors',
    institution: 'OpenStax, Rice University',
    date: 'Textbook, read December 18, 2026',
    url: 'https://openstax.org/books/us-history/pages/27-2-the-home-front',
    locator: 'Section on rationing',
    claim: 'The authors describe how goods were shared out.',
    limits: 'This is a textbook summary.',
    type: 'SCHOLARLY_SECONDARY_SOURCE',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  WW05: q('WW05', 1, sources[0]),
  WW15: q('WW15', 2, sources[1]),
  'ww3-1': c(
    'ww3-1',
    3,
    'OpenStax. U.S. History, 27.2: The Home Front.',
    'The Home Front',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'The government covered development costs and guaranteed profits to get industry to produce arms. A peacetime draft began in 1940. War bonds raised over 185 billion dollars, taxes were withheld from pay, the Office of Price Administration set price ceilings, and civilians received ration books. Women made up most aircraft workers by 1943, and about 350,000 women joined the military. Richmond, California, grew from 20,000 to 100,000 people.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/27-2-the-home-front',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
