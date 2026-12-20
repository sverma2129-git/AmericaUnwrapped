import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 6.

export const sources: SourceRegistryEntry[] = [
  quote('JA12', 6, {
    text: 'Tippecanoe and Tyler Too',
    source: 'Whig campaign slogan',
    who: 'Whig campaigners',
    institution: 'The American Yawp',
    date: '1840',
    url: 'https://www.americanyawp.com/text/09-democracy-in-america/',
    locator: 'Section on the rise of the Whigs',
    claim: 'The Whigs sold Harrison as a war hero with a catchy line.',
    limits: 'A slogan says little about policy.',
  }),
  quote('JA13', 6, {
    text: 'he will sit the remainder of his days in his log cabin',
    source: 'A Democratic jeer at Harrison',
    who: 'A Democratic writer',
    institution: 'OpenStax, Rice University',
    date: '1840',
    url: 'https://openstax.org/books/us-history/pages/10-5-the-tyranny-and-triumph-of-the-majority',
    locator: 'Section on the 1840 campaign',
    claim: 'Democrats mocked Harrison as too idle for office.',
    limits: 'The Whigs turned the insult into a symbol of plain virtue.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  JA12: q('JA12', 1, sources[0]),
  JA13: q('JA13', 2, sources[1]),
  'ja6-1': c(
    'ja6-1',
    3,
    'The American Yawp. Democracy in America.',
    'Democracy in America',
    'The American Yawp',
    'Stanford University Press, open textbook',
    'The Whigs organized in 1834 from supporters of Adams and Clay, southerners angry at Jackson’s stand on nullification and antislavery northerners. The Panic of 1837 brought falling prices and scarce credit, and eight states and a territory defaulted on British loans. The Whigs chose Harrison over Clay, with Tyler for vice president.',
    'A college textbook chapter written by historians.',
    'https://www.americanyawp.com/text/09-democracy-in-america/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'ja6-2': c(
    'ja6-2',
    4,
    'OpenStax. U.S. History, 10.3: The Nullification Crisis and the Bank War.',
    'The Nullification Crisis and the Bank War',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'The Bank of England cut loans, depositors drained coin from banks and cotton prices fell, adding to the Panic of 1837. Van Buren won in 1836 against several Whig candidates.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/10-3-the-nullification-crisis-and-the-bank-war',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'ja6-3': c(
    'ja6-3',
    5,
    'OpenStax. U.S. History, 10.5: The Tyranny and Triumph of the Majority.',
    'The Tyranny and Triumph of the Majority',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'In 1840 the Whigs promoted Harrison as a war hero of Tippecanoe. Democrats said he would sit in his log cabin with hard cider, and the Whigs turned the slur into an image of a man of the people, though he came from a privileged Virginia family. Rallies with whiskey and Tippecanoe Clubs drew voters.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/10-5-the-tyranny-and-triumph-of-the-majority',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
