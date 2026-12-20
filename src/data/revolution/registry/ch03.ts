import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// The American Revolution, Chapter 3.

const OS53 = 'https://openstax.org/books/us-history/pages/5-3-the-townshend-acts-and-colonial-protest';
const OS54 = 'https://openstax.org/books/us-history/pages/5-4-the-destruction-of-the-tea-and-the-coercive-acts';
const YAWP5 = 'https://www.americanyawp.com/text/05-the-american-revolution/';

export const sources: SourceRegistryEntry[] = [
  quote('RV07', 3, {
    text: 'any special duties imposed on their exportation to us only, with intention to raise a revenue from us only, are as much taxes upon us, as those imposed by the Stamp Act.',
    source: 'Letters from a Farmer in Pennsylvania, quoted in The American Yawp',
    who: 'John Dickinson',
    institution: 'The American Yawp',
    date: '1767–1768',
    url: YAWP5,
    locator: 'Quoted in the section on the causes of the Revolution',
    claim: 'Dickinson argued that a duty meant to raise money was a tax, just like the Stamp Act.',
    limits: 'Dickinson accepted that Parliament could tax trade in order to regulate it. He wrote to persuade, and he did not call for violence or independence here.',
  }),
  quote('RV08', 3, {
    text: 'Facts are stubborn things; and whatever may be our wishes, our inclinations, or the dictates of our passions, they cannot alter the state of facts and evidence',
    source: 'Argument for the defense in the Boston Massacre trial, quoted in OpenStax U.S. History',
    who: 'John Adams',
    institution: 'OpenStax, Rice University',
    date: '1770',
    url: OS53,
    locator: 'The excerpt from Adams’s closing argument',
    claim: 'Adams asked the jury to judge the soldiers by the evidence, not by the town’s anger.',
    limits: 'Adams was the soldiers’ lawyer, so he presented the evidence in their favor.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  RV07: q('RV07', 1, sources[0]),
  RV08: q('RV08', 2, sources[1]),
  'rv3-1': c(
    'rv3-1', 3,
    'OpenStax. U.S. History, 5.3: The Townshend Acts and Colonial Protest.',
    'The Townshend Acts and Colonial Protest', 'OpenStax, Rice University', 'U.S. History, open textbook',
    'The Townshend Acts of 1767 laid duties on paper, paint, lead, tea and glass, and the money paid royal governors and judges. They allowed writs of assistance, put an American Board of Customs in Boston and added vice-admiralty courts. John Dickinson answered in Letters from a Pennsylvania Farmer, and the Massachusetts Circular Letter of 1768, linked to Samuel Adams, asked other colonies to resist. Colonists boycotted British goods, and women took part. In 1768 Britain sent 4,000 troops to Boston, where off-duty soldiers competed with dockworkers for jobs. On March 5, 1770, soldiers fired on a crowd and killed five people. Crispus Attucks, of Wampanoag and African descent, was the first to die. Paul Revere’s engraving showed soldiers firing on peaceful people. John Adams defended the soldiers; six were acquitted and two were convicted of manslaughter. Lord North repealed every duty except the one on tea.',
    'A college textbook summary.',
    OS53, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'rv3-2': c(
    'rv3-2', 4,
    'The American Yawp. The American Revolution.',
    'The American Revolution', 'The American Yawp', 'Stanford University Press, open textbook',
    'The ideas called republicanism warned that power corrupts and that citizens had to be virtuous, putting the public good first, and watchful against tyranny. Only a small group in Britain held these ideas, but colonists widely accepted them. Resistance to the Townshend Acts was broader and better coordinated than in 1765. People signed lists promising not to buy British goods, women joined spinning clubs and wore homespun, and committees watched for people who broke the agreements. Revere’s engraving did not show the Boston Massacre as it happened; it was propaganda. Parliament repealed the duties except the one on tea, partly to show it still had the right to tax.',
    'A college textbook chapter written by historians.',
    YAWP5, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'rv3-3': c(
    'rv3-3', 5,
    'OpenStax. U.S. History, 5.4: The Destruction of the Tea and the Coercive Acts.',
    'The Destruction of the Tea and the Coercive Acts', 'OpenStax, Rice University', 'U.S. History, open textbook',
    'Colonists drew on John Locke’s ideas about rights and government. In 1772 colonists in Rhode Island burned the British customs ship Gaspée in Narragansett Bay, and a royal commission had the power to send suspects to Britain for trial. Samuel Adams, Joseph Warren and James Otis revived the Boston Committee of Correspondence, and other towns and colonies formed committees to share news.',
    'A college textbook summary.',
    OS54, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
