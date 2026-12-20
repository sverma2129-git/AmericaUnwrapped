import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 4.

export const sources: SourceRegistryEntry[] = [
  quote('TW07', 4, {
    text: 'the new spirit is awake in the masses',
    source: 'Enter the New Negro',
    who: 'Alain Locke',
    institution: 'The American Yawp Reader',
    date: '1925',
    url: 'https://www.americanyawp.com/reader/22-the-new-era/alain-locke-on-the-new-negro-1925/',
    locator: 'Opening section',
    claim: 'Locke saw a new confidence among Black Americans.',
    limits: 'He wrote as a leading scholar of the movement.',
  }),
  quote('TW08', 4, {
    text: 'to unite, into one solid body, the four hundred million Negroes in the world',
    source: 'Objects of the Universal Negro Improvement Association',
    who: 'Marcus Garvey',
    institution: 'The American Yawp Reader',
    date: '1921',
    url: 'https://www.americanyawp.com/reader/22-the-new-era/marcus-garvey-explanation-of-the-objects-of-the-universal-negro-improvement-association-1921/',
    locator: 'Recorded message',
    claim: 'Garvey called for unity of Black people worldwide.',
    limits: 'Many Black leaders opposed his methods.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  TW07: q('TW07', 1, sources[0]),
  TW08: q('TW08', 2, sources[1]),
  'tw4-1': c(
    'tw4-1',
    3,
    'OpenStax. U.S. History, 24.3: A New Generation.',
    'A New Generation',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'Over half a million African Americans left the South in the decade, and the Black population of New York City doubled. Harlem became a center for art and politics. Claude McKay, Langston Hughes and Zora Neale Hurston wrote. Du Bois promoted Pan-Africanism, and Garvey led the Universal Negro Improvement Association before he was jailed for mail fraud and deported.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/24-3-a-new-generation',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'tw4-2': c(
    'tw4-2',
    4,
    'Alain Locke, Enter the New Negro, 1925.',
    'Enter the New Negro',
    'The American Yawp Reader',
    'The American Yawp Reader',
    'Locke said a younger generation had a new psychology.',
    'An essay.',
    'https://www.americanyawp.com/reader/22-the-new-era/alain-locke-on-the-new-negro-1925/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'tw4-3': c(
    'tw4-3',
    5,
    'Marcus Garvey, Explanation of the Objects of the Universal Negro Improvement Association, 1921.',
    'Garvey’s message',
    'The American Yawp Reader',
    'The American Yawp Reader',
    'Garvey sought to better the industrial, social and political conditions of Black people.',
    'A recorded speech.',
    'https://www.americanyawp.com/reader/22-the-new-era/marcus-garvey-explanation-of-the-objects-of-the-universal-negro-improvement-association-1921/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
