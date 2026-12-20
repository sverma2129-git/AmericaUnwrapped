import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 5.

export const sources: SourceRegistryEntry[] = [
  quote('NR15', 5, {
    text: 'To take a single step beyond the boundaries thus specially drawn around the powers of Congress, is to take possession of a boundless field of power',
    source: 'Opinion on the constitutionality of a national bank',
    who: 'Thomas Jefferson',
    institution: 'Avalon Project, Yale Law School',
    date: 'February 15, 1791',
    url: 'https://avalon.law.yale.edu/18th_century/bank-tj.asp',
    locator: 'Near the start of the opinion',
    claim: 'Jefferson argued that Congress had only the powers the Constitution gave it.',
    limits: 'Jefferson wrote this as advice to President Washington, who did not follow it.',
  }),
  quote('NR16', 5, {
    text: 'every power vested in a government is in its nature sovereign, and includes, by force of the term, a right to employ all the means requisite',
    source: 'Opinion on the constitutionality of a national bank',
    who: 'Alexander Hamilton',
    institution: 'Avalon Project, Yale Law School',
    date: 'February 23, 1791',
    url: 'https://avalon.law.yale.edu/18th_century/bank-ah.asp',
    locator: 'Near the start of the opinion',
    claim: 'Hamilton argued that a government with a power may use the means needed to carry it out.',
    limits: 'Hamilton wrote this to defend his own proposal.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  NR15: q('NR15', 1, sources[0]),
  NR16: q('NR16', 2, sources[1]),
  'nr5-1': c(
    'nr5-1',
    3,
    'OpenStax. U.S. History, 8.1: Competing Visions: Federalists and Democratic-Republicans.',
    'Competing Visions: Federalists and Democratic-Republicans',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'Washington named Hamilton to the treasury, Jefferson to state, Henry Knox to war and Edmund Randolph as attorney general. A 1789 law set a Supreme Court of six justices, and a tariff raised money. In 1789 the federal debt was over $53 million and the states owed about $25 million. In January 1790 Hamilton proposed paying debts at face value with new bonds and taking over state debts. Speculators had bought many notes cheaply from veterans, and Madison called the plan unfair to them. In a bargain, the capital moved to a site on the Potomac chosen in July 1790. Washington signed the bank law in 1791. Hamilton also proposed a tax on whiskey, tariffs and aid to industry. Madison and Jefferson held that the government had overstepped, and Jefferson favored a nation of farmers. The program restored credit.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/8-1-competing-visions-federalists-and-democratic-republicans',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'nr5-2': c(
    'nr5-2',
    4,
    'The American Yawp. A New Nation.',
    'A New Nation',
    'The American Yawp',
    'Stanford University Press, open textbook',
    'Hamilton wanted to tie the interests of wealthy people to the federal government. Some southern states had already paid their debts and objected to paying again for others. Congress chartered the Bank of the United States for twenty years, with the government holding 20 percent of the stock. By the end of 1794, 98 percent of the domestic debt had been turned into new federal bonds. The whiskey tax fell hardest on western farmers.',
    'A college textbook chapter written by historians.',
    'https://www.americanyawp.com/text/06-a-new-nation/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
