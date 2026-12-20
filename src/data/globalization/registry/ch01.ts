import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 1.

export const sources: SourceRegistryEntry[] = [
  quote('GZ01', 1, {
    text: 'peaceful protesters in East Germany marched through checkpoints at the Berlin Wall',
    source: 'A New World Order',
    who: 'OpenStax authors',
    institution: 'OpenStax, Rice University',
    date: 'Textbook, read December 19, 2026',
    url: 'https://openstax.org/books/us-history/pages/31-3-a-new-world-order',
    locator: 'On November 1989',
    claim: 'The authors describe the day the wall opened.',
    limits: 'This is a textbook statement.',
    type: 'SCHOLARLY_SECONDARY_SOURCE',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  GZ01: q('GZ01', 1, sources[0]),
  'gz1-1': c(
    'gz1-1',
    2,
    'OpenStax. U.S. History, 31.3: A New World Order.',
    'A New World Order',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'In November 1989 East Germans marched through checkpoints at the Berlin Wall. By December 1991 the Soviet Union had collapsed. American troops removed Manuel Noriega in Panama. Iraq invaded Kuwait in August 1990, and a coalition of thirty-four countries answered with Operation Desert Storm. Bush backed the Americans with Disabilities Act, while large deficits troubled the country.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/31-3-a-new-world-order',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
