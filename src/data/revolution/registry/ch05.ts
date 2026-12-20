import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// The American Revolution, Chapter 5.

const SENSE = 'https://www.gutenberg.org/cache/epub/147/pg147.txt';
const DECL = 'https://www.archives.gov/founding-docs/declaration-transcript';
const OS61 = 'https://openstax.org/books/us-history/pages/6-1-britains-law-and-order-strategy-and-its-consequences';
const YAWP5 = 'https://www.americanyawp.com/text/05-the-american-revolution/';

export const sources: SourceRegistryEntry[] = [
  quote('RV11', 5, {
    text: 'there is something very absurd, in supposing a continent to be perpetually governed by an island.',
    source: 'Common Sense',
    who: 'Thomas Paine',
    institution: 'Project Gutenberg',
    date: 'January 1776',
    url: SENSE,
    locator: 'The section on the present state of American affairs',
    claim: 'Paine argued that it made no sense for a small island to rule a whole continent forever.',
    limits: 'This is a pamphlet written to persuade. Many colonists still hoped to make peace with Britain.',
  }),
  quote('RV12', 5, {
    text: 'all men are created equal, that they are endowed by their Creator with certain unalienable Rights, that among these are Life, Liberty and the pursuit of Happiness.',
    source: 'The Declaration of Independence',
    who: 'The Second Continental Congress',
    institution: 'National Archives',
    date: 'July 4, 1776',
    url: DECL,
    locator: 'Second paragraph',
    claim: 'The Declaration said that all men are created equal and have rights that cannot be taken away.',
    limits: 'Many of the signers held people in slavery, and the new states did not give women, enslaved people or Native nations equal rights.',
  }),
  quote('RV13', 5, {
    text: 'deriving their just powers from the consent of the governed',
    source: 'The Declaration of Independence',
    who: 'The Second Continental Congress',
    institution: 'National Archives',
    date: 'July 4, 1776',
    url: DECL,
    locator: 'Second paragraph',
    claim: 'The Declaration said that a government’s power comes from the agreement of the people it rules.',
    limits: 'Most states limited voting to men who owned property, so consent did not mean that everyone voted.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  RV11: q('RV11', 1, sources[0]),
  RV12: q('RV12', 2, sources[1]),
  RV13: q('RV13', 3, sources[2]),
  'rv5-1': c(
    'rv5-1', 4,
    'OpenStax. U.S. History, 6.1: Britain’s Law-and-Order Strategy and Its Consequences.',
    'Britain’s Law-and-Order Strategy and Its Consequences', 'OpenStax, Rice University', 'U.S. History, open textbook',
    'After Lexington and Concord, militias from across New England besieged Boston. In May 1775 Ethan Allen and Benedict Arnold captured Fort Ticonderoga, and its cannons were later brought to Boston. At Bunker Hill on June 17 the British took the high ground only after the defenders ran out of ammunition, with more than two hundred killed and eight hundred wounded. In August George III declared the colonies in rebellion. Washington used the Ticonderoga cannons to force the British to leave Boston on March 17, 1776. Thomas Paine’s Common Sense, published in January 1776, called the king a royal brute, argued for a republic and was written in plain language. The Declaration of Independence was written mainly by Thomas Jefferson. It listed grievances against the king and was sent to France and Spain in hope of winning their help.',
    'A college textbook summary.',
    OS61, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'rv5-2': c(
    'rv5-2', 5,
    'The American Yawp. The American Revolution.',
    'The American Revolution', 'The American Yawp', 'Stanford University Press, open textbook',
    'When the Second Continental Congress met in May 1775, war had begun. Radical delegates from Massachusetts wanted support for the militia, while many from the middle colonies wanted another try at peace. Congress formed a Continental Army with George Washington in command and also sent the Olive Branch Petition asking the king to restore harmony. The king issued a proclamation against the rebellion instead. On May 10, 1776, Congress called on colonies to set up new governments. On June 7 Richard Henry Lee moved that the colonies were free and independent states. The motion passed 12 to 0 on July 2, with New York not voting, and Congress approved the Declaration on July 4. Jefferson drafted it, with changes by John Adams, Benjamin Franklin and Congress. A passage blaming Britain for the slave trade was removed.',
    'A college textbook chapter written by historians.',
    YAWP5, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
