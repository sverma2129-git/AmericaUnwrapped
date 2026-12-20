import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 6.

export const sources: SourceRegistryEntry[] = [
  quote('GZ08', 6, {
    text: 'we have chosen hope over fear, unity of purpose over conflict and discord',
    source: 'Inaugural address',
    who: 'President Barack Obama',
    institution: 'White House archive',
    date: 'January 20, 2009',
    url: 'https://obamawhitehouse.archives.gov/blog/2009/01/21/president-barack-obamas-inaugural-address',
    locator: 'Opening',
    claim: 'Obama framed his election as a choice of hope.',
    limits: 'It was a speech for a new term.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  GZ08: q('GZ08', 1, sources[0]),
  'gz6-1': c(
    'gz6-1',
    2,
    'OpenStax. U.S. History, 32.4: Hope and Change.',
    'Hope and Change',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'Obama faced John McCain in 2008 and used new campaign methods. The 2009 American Recovery and Reinvestment Act put almost 800 billion dollars into the economy. The Affordable Care Act was signed in March 2010. The Tea Party grew as a movement to limit spending.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/32-4-hope-and-change',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'gz6-2': c(
    'gz6-2',
    3,
    'Barack Obama, inaugural address, January 20, 2009.',
    'Obama',
    'White House archive',
    'White House',
    'Obama spoke of a country in crisis and of hope.',
    'A speech.',
    'https://obamawhitehouse.archives.gov/blog/2009/01/21/president-barack-obamas-inaugural-address',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
