import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 6.

export const sources: SourceRegistryEntry[] = [
  quote('SX08', 6, {
    text: 'a new movement toward true equality for all women in America',
    source: 'Statement of purpose',
    who: 'National Organization for Women',
    institution: 'The American Yawp Reader',
    date: '1966',
    url: 'https://www.americanyawp.com/reader/27-the-sixties/national-organization-for-women-statement-of-purpose-1966/',
    locator: 'Opening',
    claim: 'The group named its aim.',
    limits: 'It spoke for one organization.',
  }),
  quote('SX09', 6, {
    text: 're-claim the land known as Alcatraz Island in the name of all American Indians by right of discovery',
    source: 'Proclamation from Alcatraz',
    who: 'Indians of All Tribes',
    institution: 'The American Yawp Reader',
    date: '1969',
    url: 'https://www.americanyawp.com/reader/28-the-unraveling/native-americans-occupy-alcatraz-1969/',
    locator: 'Proclamation',
    claim: 'Activists mocked the old claim of discovery.',
    limits: 'It was pointed irony.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  SX08: q('SX08', 1, sources[0]),
  SX09: q('SX09', 2, sources[1]),
  'sx6-1': c(
    'sx6-1',
    3,
    'OpenStax. U.S. History, 29.4: Challenging the Status Quo.',
    'Challenging the Status Quo',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'Women in civil rights and student groups often found male superiority there too.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/29-4-challenging-the-status-quo',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'sx6-2': c(
    'sx6-2',
    4,
    'OpenStax. U.S. History, 30.1: Identity Politics in a Fractured Society.',
    'Identity Politics in a Fractured Society',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'In November 1969 Native activists occupied Alcatraz for nineteen months. In June 1969 a police raid on the Stonewall Inn led to resistance.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/30-1-identity-politics-in-a-fractured-society',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'sx6-3': c(
    'sx6-3',
    5,
    'National Organization for Women, statement of purpose, 1966.',
    'NOW',
    'The American Yawp Reader',
    'The American Yawp Reader',
    'NOW sought full partnership of the sexes.',
    'A founding statement.',
    'https://www.americanyawp.com/reader/27-the-sixties/national-organization-for-women-statement-of-purpose-1966/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'sx6-4': c(
    'sx6-4',
    6,
    'Gloria Steinem, testimony on the Equal Rights Amendment, 1970.',
    'Steinem',
    'The American Yawp Reader',
    'The American Yawp Reader',
    'Congress sent the Equal Rights Amendment to the states in 1972, and it fell three states short.',
    'A source introduction.',
    'https://www.americanyawp.com/reader/28-the-unraveling/gloria-steinem-on-equal-rights-for-women-1970/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
