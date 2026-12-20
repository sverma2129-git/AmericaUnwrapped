import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 6.

export const sources: SourceRegistryEntry[] = [
  quote('KW11', 6, {
    text: 'Separate educational facilities are inherently unequal.',
    source: 'Brown v. Board of Education',
    who: 'The Supreme Court',
    institution: 'National Archives',
    date: 'May 17, 1954',
    url: 'https://www.archives.gov/milestone-documents/brown-v-board-of-education',
    locator: 'Opinion of the Court',
    claim: 'The Court ended the separate but equal rule in schools.',
    limits: 'It did not set a date for change.',
  }),
  quote('KW12', 6, {
    text: 'This was the first time since the end of Reconstruction that federal troops once more protected the rights of African Americans in the South.',
    source: 'The African American Struggle for Civil Rights',
    who: 'OpenStax authors',
    institution: 'OpenStax, Rice University',
    date: 'Textbook, read December 19, 2026',
    url: 'https://openstax.org/books/us-history/pages/28-5-the-african-american-struggle-for-civil-rights',
    locator: 'On Little Rock',
    claim: 'The authors note a turn in federal action.',
    limits: 'This is a textbook statement.',
    type: 'SCHOLARLY_SECONDARY_SOURCE',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  KW11: q('KW11', 1, sources[0]),
  KW12: q('KW12', 2, sources[1]),
  'kw6-1': c(
    'kw6-1',
    3,
    'OpenStax. U.S. History, 28.5: The African American Struggle for Civil Rights.',
    'The African American Struggle for Civil Rights',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'In 1946 Morgan v. Virginia struck down segregation on interstate buses, and in 1948 Shelley v. Kraemer barred courts from enforcing racial housing covenants. Jackie Robinson joined the Dodgers in 1947. Thurgood Marshall argued Brown. The Court later ordered desegregation with all deliberate speed. In 1957 Faubus used the Guard, and Eisenhower sent the 101st Airborne.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/28-5-the-african-american-struggle-for-civil-rights',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'kw6-2': c(
    'kw6-2',
    4,
    'Brown v. Board of Education of Topeka, 1954.',
    'Brown',
    'National Archives',
    'National Archives',
    'The Court held separate schools unequal.',
    'A court ruling.',
    'https://www.archives.gov/milestone-documents/brown-v-board-of-education',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
