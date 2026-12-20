import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// The American Revolution, Chapter 6.

const CRISIS = 'https://www.gutenberg.org/cache/epub/3741/pg3741.txt';
const PARIS = 'https://avalon.law.yale.edu/18th_century/paris.asp';
const OS62 = 'https://openstax.org/books/us-history/pages/6-2-the-early-years-of-the-revolution';
const OS63 = 'https://openstax.org/books/us-history/pages/6-3-war-in-the-south';
const YAWP5 = 'https://www.americanyawp.com/text/05-the-american-revolution/';

export const sources: SourceRegistryEntry[] = [
  quote('RV14', 6, {
    text: 'These are the times that try men’s souls. The summer soldier and the sunshine patriot will, in this crisis, shrink from the service of their country',
    source: 'The American Crisis, Number 1',
    who: 'Thomas Paine',
    institution: 'Project Gutenberg',
    date: 'December 1776',
    url: CRISIS,
    locator: 'The opening sentences',
    claim: 'Paine told Americans that the war had reached a hard time that would show who would stay loyal to the cause.',
    limits: 'Paine wrote to lift spirits during a retreat. It is an appeal, not a report of the army’s condition.',
  }),
  quote('RV15', 6, {
    text: 'For some days past, there has been little less than a famine in camp.',
    source: 'Letter to Governor George Clinton, quoted in OpenStax U.S. History',
    who: 'George Washington',
    institution: 'OpenStax, Rice University',
    date: 'February 16, 1778',
    url: OS62,
    locator: 'The paragraph on Valley Forge',
    claim: 'Washington reported that his army at Valley Forge was close to starving.',
    limits: 'Washington wrote to get help for the army, so he stressed the need.',
  }),
  quote('RV16', 6, {
    text: 'to be free sovereign and independent states',
    source: 'The Treaty of Paris',
    who: 'Great Britain and the United States',
    institution: 'Avalon Project, Yale Law School',
    date: 'September 3, 1783',
    url: PARIS,
    locator: 'Article 1',
    claim: 'Britain accepted the thirteen states as free, sovereign and independent.',
    limits: 'The treaty was between Britain and the United States. Native nations had no part in it.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  RV14: q('RV14', 1, sources[0]),
  RV15: q('RV15', 2, sources[1]),
  RV16: q('RV16', 3, sources[2]),
  'rv6-1': c(
    'rv6-1', 4,
    'OpenStax. U.S. History, 6.2: The Early Years of the Revolution.',
    'The Early Years of the Revolution', 'OpenStax, Rice University', 'U.S. History, open textbook',
    'General William Howe gathered 32,000 troops, beat the Continental Army on Long Island in August 1776 and took New York City. Militias made up most of the Patriot forces in 1775 and 1776 and went home after the summer. Washington crossed the Delaware and captured more than nine hundred Hessians, German soldiers hired by Britain, at Trenton on December 26, 1776, and won again at Princeton on January 3, 1777. Howe took Philadelphia in 1777. A plan to cut off New England failed, and on October 17, 1777, General John Burgoyne surrendered at Saratoga. That victory, the turning point of the war, persuaded France to make an alliance and send money, gunpowder, soldiers and ships. Spain joined the war in 1779. At Valley Forge in 1777 and 1778, soldiers lacked food and supplies, about 2,500 of 11,000 died, and many deserted. Friedrich Wilhelm von Steuben arrived in February 1778 and drilled the army into a stronger force.',
    'A college textbook summary.',
    OS62, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'rv6-2': c(
    'rv6-2', 5,
    'OpenStax. U.S. History, 6.3: War in the South.',
    'War in the South', 'OpenStax, Rice University', 'U.S. History, open textbook',
    'By 1778 the war had stalled, and Britain turned south, expecting help from Loyalists. The British took Savannah in December 1778 and Charleston in 1780, where General Benjamin Lincoln surrendered his whole army. Cornwallis beat General Horatio Gates at Camden in August 1780. Nathanael Greene took command in December 1780, divided his army and wore the British down, and Daniel Morgan won at Cowpens. In September 1781 American and French forces surrounded Cornwallis at Yorktown, while the French fleet of Admiral de Grasse blocked escape by sea. Cornwallis surrendered on October 19, 1781. Franklin, John Adams and John Jay negotiated in Paris. The 1783 treaty recognized independence, set the western boundary at the Mississippi River and gave fishing rights off Newfoundland.',
    'A college textbook summary.',
    OS63, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'rv6-3': c(
    'rv6-3', 6,
    'The American Yawp. The American Revolution.',
    'The American Revolution', 'The American Yawp', 'Stanford University Press, open textbook',
    'In 1776 Britain sent the largest expeditionary force in its history, with thousands of Hessians, and New York gave it a base for controlling the Hudson River. Washington learned that his army could not win head-on battles with British regulars. He avoided fights that risked the whole army, knowing that the war would go on as long as the army survived, however many cities the British held. In the South, fighting between Patriots and Loyalists became a civil war. By 1781 Britain was also fighting France, Spain and the Netherlands, and public support for the war was fading. The war officially ended on September 3, 1783.',
    'A college textbook chapter written by historians.',
    YAWP5, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
