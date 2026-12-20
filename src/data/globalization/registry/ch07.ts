import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 7.

export const sources: SourceRegistryEntry[] = [
  quote('GZ09', 7, {
    text: 'You kind of had to leave some of your childhood behind',
    source: 'On his mother’s deportation',
    who: 'Pedro Lopez',
    institution: 'The American Yawp Reader',
    date: '2008–2015',
    url: 'https://www.americanyawp.com/reader/30-the-recent-past/pedro-lopez-on-his-mothers-deportation-2008-2015/',
    locator: 'On family life',
    claim: 'A son describes growing up fast.',
    limits: 'It is one family’s memory.',
  }),
  quote('GZ10', 7, {
    text: 'The nature of injustice is that we may not always see it in our own times',
    source: 'Obergefell v. Hodges',
    who: 'Justice Anthony Kennedy',
    institution: 'The American Yawp Reader',
    date: '2015',
    url: 'https://www.americanyawp.com/reader/30-the-recent-past/obergefell-v-hodges-2015/',
    locator: 'Opinion of the Court',
    claim: 'The Court said rights can be seen more clearly over time.',
    limits: 'It was a divided ruling.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  GZ09: q('GZ09', 1, sources[0]),
  GZ10: q('GZ10', 2, sources[1]),
  'gz7-1': c(
    'gz7-1',
    3,
    'OpenStax. U.S. History, 32.3: New Century, Old Disputes.',
    'New Century, Old Disputes',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'The nation grew more diverse. Some states passed strict laws aimed at undocumented immigrants. Americans argued over abortion, same-sex marriage and climate change.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/32-3-new-century-old-disputes',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'gz7-2': c(
    'gz7-2',
    4,
    'Pedro Lopez, account of his mother’s deportation.',
    'Lopez',
    'The American Yawp Reader',
    'The American Yawp Reader',
    'After a 2008 workplace raid, his mother was jailed and deported.',
    'A remembered account.',
    'https://www.americanyawp.com/reader/30-the-recent-past/pedro-lopez-on-his-mothers-deportation-2008-2015/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'gz7-3': c(
    'gz7-3',
    5,
    'Obergefell v. Hodges, 2015.',
    'Obergefell',
    'The American Yawp Reader',
    'The American Yawp Reader',
    'The Court held that same-sex couples have a right to marry.',
    'A court ruling.',
    'https://www.americanyawp.com/reader/30-the-recent-past/obergefell-v-hodges-2015/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
