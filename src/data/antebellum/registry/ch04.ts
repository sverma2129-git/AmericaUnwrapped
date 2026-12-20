import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 4.

export const sources: SourceRegistryEntry[] = [
  quote('AB07', 4, {
    text: 'liberty and equality have not conduced to enhance the comfort or the happiness of the people',
    source: 'Sociology for the South',
    who: 'George Fitzhugh',
    institution: 'The American Yawp Reader',
    date: '1854',
    url: 'https://www.americanyawp.com/reader/the-cotton-revolution/george-fitzhugh-argues-that-slavery-is-better-than-liberty-and-equality-1854/',
    locator: 'The opening passage',
    claim: 'Fitzhugh attacked free society in order to defend slavery.',
    limits: 'He was a proslavery writer making a case, not a neutral observer.',
  }),
  quote('AB08', 4, {
    text: 'two-thirds of White households in the South did not enslave any people at all',
    source: 'Wealth and Culture in the South',
    who: 'OpenStax authors',
    institution: 'OpenStax, Rice University',
    date: 'Textbook, read December 18, 2026',
    url: 'https://openstax.org/books/us-history/pages/12-3-wealth-and-culture-in-the-south',
    locator: 'Section on the planter elite',
    claim: 'The authors report that most white households in 1860 held no one.',
    limits: 'This summarizes census data for 1860 only.',
    type: 'SCHOLARLY_SECONDARY_SOURCE',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  AB07: q('AB07', 1, sources[0]),
  AB08: q('AB08', 2, sources[1]),
  'ab4-1': c(
    'ab4-1',
    3,
    'OpenStax. U.S. History, 12.1: The Economics of Cotton.',
    'The Economics of Cotton',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'Cotton became the South’s leading crop, and by 1860 the region grew two thirds of the world’s cotton. Eli Whitney’s cotton gin of 1793 separated seed from fiber quickly.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/12-1-the-economics-of-cotton',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'ab4-2': c(
    'ab4-2',
    4,
    'The American Yawp. The Market Revolution.',
    'The Market Revolution',
    'The American Yawp',
    'Stanford University Press, open textbook',
    'Cotton exports rose from 150,000 bales in 1815 to 4,541,000 in 1859. Slave traders moved one million enslaved people from the Upper South to the Lower South between 1790 and 1860. Northern mills, insurers and shippers profited.',
    'A college textbook chapter written by historians.',
    'https://www.americanyawp.com/text/08-the-market-revolution/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'ab4-3': c(
    'ab4-3',
    5,
    'OpenStax. U.S. History, 12.3: Wealth and Culture in the South.',
    'Wealth and Culture in the South',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'In 1860 only 3 percent of white people held more than fifty people, and two thirds of white households held none. Planters led the region, yeoman farmers owned small plots and many white people were poor and landless. Elites defended slavery with several arguments.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/12-3-wealth-and-culture-in-the-south',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'ab4-4': c(
    'ab4-4',
    6,
    'George Fitzhugh argues that slavery is better than liberty and equality, 1854.',
    'Sociology for the South',
    'The American Yawp Reader',
    'The American Yawp Reader',
    'Fitzhugh said free societies bred crime and poverty and that slavery protected people.',
    'A proslavery argument.',
    'https://www.americanyawp.com/reader/the-cotton-revolution/george-fitzhugh-argues-that-slavery-is-better-than-liberty-and-equality-1854/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
