import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 5.

export const sources: SourceRegistryEntry[] = [
  quote('JA10', 5, {
    text: 'to make the rich richer and the potent more powerful',
    source: 'Veto message on the Bank of the United States',
    who: 'President Andrew Jackson',
    institution: 'Avalon Project, Yale Law School',
    date: 'July 10, 1832',
    url: 'https://avalon.law.yale.edu/19th_century/ajveto01.asp',
    locator: 'Near the close',
    claim: 'Jackson warned that laws granting special privileges helped the rich and powerful.',
    limits: 'The message was written to win support in an election year.',
  }),
  quote('JA11', 5, {
    text: 'Each public officer who takes an oath to support the Constitution swears that he will support it as he understands it, and not as it is understood by others.',
    source: 'Veto message on the Bank of the United States',
    who: 'President Andrew Jackson',
    institution: 'The American Yawp Reader',
    date: 'July 10, 1832',
    url: 'https://www.americanyawp.com/reader/democracy-in-america/andrew-jacksons-veto-message-against-re-chartering-the-bank-of-the-united-states-1832/',
    locator: 'The passage on the courts',
    claim: 'Jackson claimed that the president need not accept the Court’s view of the Constitution.',
    limits: 'Critics said this would weaken the courts.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  JA10: q('JA10', 1, sources[0]),
  JA11: q('JA11', 2, sources[1]),
  'ja5-1': c(
    'ja5-1',
    3,
    'OpenStax. U.S. History, 10.3: The Nullification Crisis and the Bank War.',
    'The Nullification Crisis and the Bank War',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'The Second Bank, chartered in 1816, was meant to steady a system of more than two hundred banks issuing paper money. Jackson distrusted paper money and disliked Nicholas Biddle. In 1832 Congress passed a new charter four years early, and Jackson vetoed it. He won nearly 53 percent against Clay. In 1833 he moved federal deposits to state banks, and Biddle cut back loans. The Specie Circular required gold or silver for western land.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/10-3-the-nullification-crisis-and-the-bank-war',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'ja5-2': c(
    'ja5-2',
    4,
    'Andrew Jackson, Veto Message Regarding the Bank of the United States, July 10, 1832.',
    'Bank veto message',
    'Avalon Project, Yale Law School',
    'Avalon Project',
    'Jackson objected that the bank was a monopoly, that much of its stock was held by foreigners and a few rich citizens, and that such laws help the rich and powerful.',
    'The text of a presidential message.',
    'https://avalon.law.yale.edu/19th_century/ajveto01.asp',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'ja5-3': c(
    'ja5-3',
    5,
    'Andrew Jackson’s Veto Message Against Re-chartering the Bank of the United States, 1832.',
    'Excerpt of the veto message',
    'The American Yawp Reader',
    'The American Yawp Reader',
    'The excerpt includes Jackson’s argument that each officer must judge the Constitution for himself.',
    'An excerpt with added paragraph numbers.',
    'https://www.americanyawp.com/reader/democracy-in-america/andrew-jacksons-veto-message-against-re-chartering-the-bank-of-the-united-states-1832/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
