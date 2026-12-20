import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 3.

export const sources: SourceRegistryEntry[] = [
  quote('NR08', 3, {
    text: 'could long subsist without the confidence of the people',
    source: 'James Wilson at the Constitutional Convention',
    who: 'James Wilson',
    institution: 'The American Yawp',
    date: '1787',
    url: 'https://www.americanyawp.com/text/06-a-new-nation/',
    locator: 'The section on the convention',
    claim: 'Wilson argued that a stronger government had to draw its support from the people.',
    limits: 'The words are quoted in a textbook from notes taken at the convention.',
  }),
  quote('NR09', 3, {
    text: 'three fifths of all other Persons',
    source: 'Constitution of the United States',
    who: 'The Constitutional Convention',
    institution: 'National Archives',
    date: 'September 17, 1787',
    url: 'https://www.archives.gov/founding-docs/constitution-transcript',
    locator: 'Article I, Section 2',
    claim: 'The Constitution counted three fifths of enslaved people when seats and direct taxes were shared out.',
    limits: 'The text avoids the words slave and slavery.',
  }),
  quote('NR10', 3, {
    text: 'shall not be prohibited by the Congress prior to the Year one thousand eight hundred and eight',
    source: 'Constitution of the United States',
    who: 'The Constitutional Convention',
    institution: 'National Archives',
    date: 'September 17, 1787',
    url: 'https://www.archives.gov/founding-docs/constitution-transcript',
    locator: 'Article I, Section 9',
    claim: 'Congress could not ban the Atlantic slave trade for twenty years.',
    limits: 'The clause speaks of the migration or importation of persons and does not use the word slave.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  NR08: q('NR08', 1, sources[0]),
  NR09: q('NR09', 2, sources[1]),
  NR10: q('NR10', 3, sources[2]),
  'nr3-1': c(
    'nr3-1',
    4,
    'OpenStax. U.S. History, 7.4: The Constitutional Convention and Federal Constitution.',
    'The Constitutional Convention and Federal Constitution',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'A meeting at Annapolis in 1786 drew delegates from only five states, but it called for another. In February 1787 the Confederation Congress approved the Philadelphia convention. Every state but Rhode Island sent delegates. Fifty-five men met in secret, and James Madison kept careful notes. Two New York delegates left, saying the convention had no authority to draft a new plan. The Virginia Plan called for a two-house legislature with seats by population, a power to overturn state laws, and executive and judicial branches. The New Jersey Plan kept one house with equal votes and added powers to tax imports and regulate trade. Roger Sherman’s Connecticut Compromise gave each state two senators, chosen by state legislatures, and shared House seats by population. Three fifths of enslaved people were counted. South Carolina and Georgia wanted the slave trade left open, and delegates barred a ban before 1808. The Electoral College and Senate elections by legislatures limited direct popular power.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/7-4-the-constitutional-convention-and-federal-constitution',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'nr3-2': c(
    'nr3-2',
    5,
    'The American Yawp. A New Nation.',
    'A New Nation',
    'The American Yawp',
    'Stanford University Press, open textbook',
    'Madison came to Philadelphia intending to write a new constitution, not to patch the Articles, and believed a large republic could work. Delegates settled on a single president chosen by electors. In what was called a dirty compromise, New England accepted twenty more years of the slave trade and southern states accepted easier passage of trade laws. The new government protected slavery. The convention voted down George Mason’s proposal for a bill of rights.',
    'A college textbook chapter written by historians.',
    'https://www.americanyawp.com/text/06-a-new-nation/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
