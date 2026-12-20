import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 2.

export const sources: SourceRegistryEntry[] = [
  quote('JA03', 2, {
    text: 'The duties of all public officers are, or at least admit of being made, so plain and simple that men of intelligence may readily qualify themselves for their performance',
    source: 'First annual message to Congress',
    who: 'President Andrew Jackson',
    institution: 'Miller Center, University of Virginia',
    date: 'December 8, 1829',
    url: 'https://millercenter.org/the-presidency/presidential-speeches/december-8-1829-first-annual-message-congress',
    locator: 'The passage on officeholders',
    claim: 'Jackson argued that ordinary capable people could do government work, so offices should rotate.',
    limits: 'The argument also helped him reward his own supporters.',
  }),
  quote('JA04', 2, {
    text: 'To the victor belong the spoils',
    source: 'Slogan for the spoils system',
    who: 'A common expression of the era',
    institution: 'OpenStax, Rice University',
    date: 'Nineteenth century',
    url: 'https://openstax.org/books/us-history/pages/10-1-a-new-political-style-from-john-quincy-adams-to-andrew-jackson',
    locator: 'Section on democratic reforms',
    claim: 'The phrase names the idea that winners may take government jobs.',
    limits: 'It is a slogan later attached to the practice, not a policy statement by Jackson.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  JA03: q('JA03', 1, sources[0]),
  JA04: q('JA04', 2, sources[1]),
  'ja2-1': c(
    'ja2-1',
    3,
    'OpenStax. U.S. History, 10.2: The Rise of American Democracy.',
    'The Rise of American Democracy',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'After revelations of fraud, including 300,000 dollars missing from the Treasury, Jackson removed almost half of appointed civil officers and put in his own choices. Posts such as postmaster went to loyalists. One Jackson appointee in New York took over 1 million dollars. Margaret Eaton, wife of Secretary of War John Eaton, was shunned by other cabinet wives, and the dispute divided the administration. Van Buren sided with the Eatons and became close to Jackson, who relied on informal advisers called the Kitchen Cabinet.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/10-2-the-rise-of-american-democracy',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'ja2-2': c(
    'ja2-2',
    4,
    'Andrew Jackson, First Annual Message to Congress, December 8, 1829.',
    'First annual message',
    'Miller Center, University of Virginia',
    'Presidential Speeches',
    'Jackson said that long terms in office breed indifference and corruption, that the duties of office are simple enough for people of intelligence, and that no one has a right to a post.',
    'The text of a presidential message.',
    'https://millercenter.org/the-presidency/presidential-speeches/december-8-1829-first-annual-message-congress',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'ja2-3': c(
    'ja2-3',
    5,
    'The American Yawp. Democracy in America.',
    'Democracy in America',
    'The American Yawp',
    'Stanford University Press, open textbook',
    'Cabinet wives, including Vice President Calhoun’s wife, refused to visit Margaret Eaton, and the affair led to the breakup of Jackson’s cabinet. Jackson used the veto often, and opponents portrayed him as a tyrant, King Andrew the First.',
    'A college textbook chapter written by historians.',
    'https://www.americanyawp.com/text/09-democracy-in-america/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
