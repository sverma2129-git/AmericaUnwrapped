import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 4.

export const sources: SourceRegistryEntry[] = [
  quote('WW07', 4, {
    text: 'Negroes mean business about getting their rights as American citizens',
    source: 'A call to march',
    who: 'A. Philip Randolph',
    institution: 'The American Yawp Reader',
    date: 'March 18, 1941',
    url: 'https://www.americanyawp.com/reader/24-world-war-ii/a-phillip-randolph-and-franklin-roosevelt-on-racial-discrimination-in-the-defense-industry-1941/',
    locator: 'Letter to Walter White',
    claim: 'Randolph threatened mass action.',
    limits: 'He used the language of his time.',
  }),
  quote('WW08', 4, {
    text: 'there shall be no discrimination in the employment of workers in defense industries or government because of race, creed, color, or national origin',
    source: 'Executive Order 8802',
    who: 'President Franklin D. Roosevelt',
    institution: 'National Archives',
    date: 'June 25, 1941',
    url: 'https://www.archives.gov/milestone-documents/executive-order-8802',
    locator: 'The order',
    claim: 'The order banned job bias in war work.',
    limits: 'Enforcement was uneven.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  WW07: q('WW07', 1, sources[0]),
  WW08: q('WW08', 2, sources[1]),
  'ww4-1': c(
    'ww4-1',
    3,
    'OpenStax. U.S. History, 27.2: The Home Front.',
    'The Home Front',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'Randolph’s threatened march led to an order and a Fair Employment Practices Committee, which forced some hiring but could not secure well paid posts. About a million Black Americans served in mostly segregated units, including the Tuskegee airmen. Some 44,000 Native Americans served, and Navajo code talkers sent messages Japan could not crack. The bracero program of 1942 brought Mexican workers, and Mexican American youths were attacked in the zoot suit riots.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/27-2-the-home-front',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'ww4-2': c(
    'ww4-2',
    4,
    'A. Philip Randolph, on a march on Washington, 1941.',
    'Randolph’s call',
    'The American Yawp Reader',
    'The American Yawp Reader',
    'Randolph planned a march of ten thousand or more for fair hiring.',
    'A private letter.',
    'https://www.americanyawp.com/reader/24-world-war-ii/a-phillip-randolph-and-franklin-roosevelt-on-racial-discrimination-in-the-defense-industry-1941/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
