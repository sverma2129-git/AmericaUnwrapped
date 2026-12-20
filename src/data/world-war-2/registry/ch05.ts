import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 5.

export const sources: SourceRegistryEntry[] = [
  quote('WW09', 5, {
    text: 'We thought we were American citizens, therefore we were protected.',
    source: 'Oral history',
    who: 'Aiko Herzig-Yoshinaga',
    institution: 'The American Yawp Reader',
    date: '1994 interview',
    url: 'https://www.americanyawp.com/reader/24-world-war-ii/aiko-herzig-yoshinaga-on-japanese-internment-1942-1994/',
    locator: 'On the days after the attack',
    claim: 'She recalled trusting that citizenship would protect her.',
    limits: 'She spoke many years later.',
  }),
  quote('WW10', 5, {
    text: 'I dissent, therefore, from this legalization of racism.',
    source: 'Korematsu v. United States',
    who: 'Justice Frank Murphy',
    institution: 'Legal Information Institute, Cornell Law School',
    date: '1944',
    url: 'https://www.law.cornell.edu/supremecourt/text/323/214',
    locator: 'Dissent',
    claim: 'Murphy said the ruling approved racism.',
    limits: 'He was in the minority.',
  }),
  quote('WW16', 5, {
    text: 'all legal restrictions which curtail the civil rights of a single racial group are immediately suspect',
    source: 'Korematsu v. United States',
    who: 'The Supreme Court majority',
    institution: 'Legal Information Institute, Cornell Law School',
    date: '1944',
    url: 'https://www.law.cornell.edu/supremecourt/text/323/214',
    locator: 'Opinion of the Court',
    claim: 'The majority stated a strict test but still upheld removal.',
    limits: 'The rule did not help Korematsu.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  WW09: q('WW09', 1, sources[0]),
  WW10: q('WW10', 2, sources[1]),
  WW16: q('WW16', 3, sources[2]),
  'ww5-1': c(
    'ww5-1',
    4,
    'OpenStax. U.S. History, 27.2: The Home Front.',
    'The Home Front',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'Executive Order 9066 of February 19, 1942, let the army remove people from military areas. About 120,000 people of Japanese ancestry, two thirds born in the United States, were moved from the Pacific coast to camps inland. A study had found little danger of disloyalty, and Japanese in Hawaii were not interned.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/27-2-the-home-front',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'ww5-2': c(
    'ww5-2',
    5,
    'Aiko Herzig-Yoshinaga, oral history.',
    'Aiko Herzig-Yoshinaga',
    'The American Yawp Reader',
    'The American Yawp Reader',
    'She was born in Sacramento, lived in Los Angeles and was held at Manzanar and in Arkansas. Immigrants from Japan could not then become citizens.',
    'A memory recorded later.',
    'https://www.americanyawp.com/reader/24-world-war-ii/aiko-herzig-yoshinaga-on-japanese-internment-1942-1994/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'ww5-3': c(
    'ww5-3',
    6,
    'Korematsu v. United States, 323 U.S. 214, 1944.',
    'Korematsu',
    'Legal Information Institute',
    'Legal Information Institute, Cornell Law School',
    'The Court upheld exclusion by a divided vote.',
    'A court ruling.',
    'https://www.law.cornell.edu/supremecourt/text/323/214',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
