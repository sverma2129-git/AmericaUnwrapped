import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// The American Revolution, Chapter 4.

const HEWES = 'https://www.americanyawp.com/reader/the-american-revolution/george-r-t-hewes-a-retrospect-of-the-boston-tea-party-1834/';
const RESOLVES = 'https://avalon.law.yale.edu/18th_century/resolves.asp';
const OS54 = 'https://openstax.org/books/us-history/pages/5-4-the-destruction-of-the-tea-and-the-coercive-acts';
const OS55 = 'https://openstax.org/books/us-history/pages/5-5-disaffection-the-first-continental-congress-and-american-identity';
const OS61 = 'https://openstax.org/books/us-history/pages/6-1-britains-law-and-order-strategy-and-its-consequences';
const YAWP5 = 'https://www.americanyawp.com/text/05-the-american-revolution/';

export const sources: SourceRegistryEntry[] = [
  quote('RV09', 4, {
    text: 'We then were ordered by our commander to open the hatches, and take out all the chests of tea and throw them overboard, and we immediately proceeded to execute his orders',
    source: 'A Retrospect of the Boston Tea-party',
    who: 'George R. T. Hewes',
    institution: 'The American Yawp Reader',
    date: 'Published in 1834',
    url: HEWES,
    locator: 'The account of boarding the ships',
    claim: 'A man who took part described how the men boarded the ships in groups and dumped the tea on command.',
    limits: 'Hewes told the story almost 61 years later, and it probably includes details he heard afterward.',
  }),
  quote('RV10', 4, {
    text: 'That the foundation of English liberty, and of all free government, is a right in the people to participate in their legislative council',
    source: 'Declaration and Resolves of the First Continental Congress',
    who: 'The First Continental Congress',
    institution: 'Avalon Project, Yale Law School',
    date: 'October 14, 1774',
    url: RESOLVES,
    locator: 'The fourth resolution',
    claim: 'Congress argued that because colonists could not be represented in Parliament, their own legislatures had the right to tax them and make their internal laws.',
    limits: 'This was a statement of rights to the British government. The delegates still called themselves loyal subjects.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  RV09: q('RV09', 1, sources[0]),
  RV10: q('RV10', 2, sources[1]),
  'rv4-1': c(
    'rv4-1', 3,
    'OpenStax. U.S. History, 5.4: The Destruction of the Tea and the Coercive Acts.',
    'The Destruction of the Tea and the Coercive Acts', 'OpenStax, Rice University', 'U.S. History, open textbook',
    'The Tea Act of 1773 was meant to rescue the East India Company by letting it sell tea in the colonies directly, so that even with the Townshend duty it cost less than smuggled Dutch tea. Colonial merchants stood to lose business. Ships were turned back or blocked in several ports, but Governor Thomas Hutchinson would not let the ships leave Boston. On December 16, 1773, after a meeting at the Old South Meeting House, men, some disguised as Mohawks, dumped all the tea into the harbor. Not all Patriots approved. In 1774 Parliament passed the Coercive Acts: the Boston Port Act, the Massachusetts Government Act, the Administration of Justice Act and a new Quartering Act. The Quebec Act of the same year enlarged Quebec and tolerated Catholics. Colonists called the laws the Intolerable Acts, and punishing one colony roused the others.',
    'A college textbook summary.',
    OS54, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'rv4-2': c(
    'rv4-2', 4,
    'OpenStax. U.S. History, 5.5: The First Continental Congress and American Identity.',
    'Disaffection: The First Continental Congress and American Identity', 'OpenStax, Rice University', 'U.S. History, open textbook',
    'The First Continental Congress met in Philadelphia from September 5 to October 26, 1774, with delegates from every colony except Georgia. Joseph Galloway proposed an elected council and a president general named by the king. The Congress backed a halt to imports from Britain, exports to Britain and the use of British goods, and it sent a petition to the king. Local committees enforced the Continental Association, which also banned horse races, cockfights and theater. Colonies began to raise militias. The delegates still called themselves British subjects.',
    'A college textbook summary.',
    OS55, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'rv4-3': c(
    'rv4-3', 5,
    'OpenStax. U.S. History, 6.1: Britain’s Law-and-Order Strategy and Its Consequences.',
    'Britain’s Law-and-Order Strategy and Its Consequences', 'OpenStax, Rice University', 'U.S. History, open textbook',
    'General Thomas Gage arrived in Boston in May 1774 as royal governor with several regiments. The Suffolk Resolves rejected the Coercive Acts and called for militias. Gage raided towns to seize guns and powder, and militias called minutemen formed to respond quickly. On April 19, 1775, he sent troops to seize munitions at Concord, with orders from London to arrest Samuel Adams and John Hancock. Riders warned the countryside, and militiamen fought the troops at Lexington and Concord and ambushed them on the way back to Boston. Seventy-three British soldiers and forty-nine Patriots died during the retreat. No one knows who fired the first shot.',
    'A college textbook summary.',
    OS61, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'rv4-4': c(
    'rv4-4', 6,
    'The American Yawp. The American Revolution.',
    'The American Revolution', 'The American Yawp', 'Stanford University Press, open textbook',
    'Merchants resented the East India Company’s monopoly, but wider resistance to the Tea Act was about principle: buying the tea meant paying the duty and accepting Parliament’s right to tax. The Coercive Acts did not isolate Massachusetts. Other colonies sent food to Boston, Virginia’s House of Burgesses called for a day of prayer and fasting, and patriots formed a Provincial Congress and took over local governments. Throughout 1774 committees and unofficial assemblies took the powers of royal governments. Some colonists, such as merchants who traded with Britain, Anglican clergy and royal officials, began to fear that resistance was aimed at independence.',
    'A college textbook chapter written by historians.',
    YAWP5, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
