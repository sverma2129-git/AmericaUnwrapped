import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// The American Revolution, Chapter 1.

const PROC = 'https://avalon.law.yale.edu/18th_century/proc1763.asp';
const PONTIAC = 'https://www.americanyawp.com/reader/colonial-society/pontiac-calls-for-war-1763/';
const OS51 = 'https://openstax.org/books/us-history/pages/5-1-confronting-the-national-debt-the-aftermath-of-the-french-and-indian-war';
const YAWP5 = 'https://www.americanyawp.com/text/05-the-american-revolution/';

export const sources: SourceRegistryEntry[] = [
  quote('RV01', 1, {
    text: 'Most immediately, the American Revolution resulted directly from attempts to reform the British Empire after the Seven Years’ War.',
    source: 'The American Revolution',
    who: 'The American Yawp',
    institution: 'Stanford University Press, open textbook',
    date: 'Online edition, read December 18, 2026',
    url: YAWP5,
    locator: 'The first sentence of the section on the causes of the Revolution',
    type: 'SCHOLARLY_SECONDARY_SOURCE',
    claim: 'The authors argue that the nearest cause of the Revolution was Britain’s effort to reorganize its empire after 1763.',
    limits: 'This is the judgment of a textbook’s authors. The same chapter also describes long-term causes, such as colonial habits of self-government.',
  }),
  quote('RV02', 1, {
    text: 'This land, where you live, I have made for you and not for others. How comes it that you suffer the whites on your lands?',
    source: 'Pontiac Calls for War',
    who: 'Pontiac, telling the message of the prophet Neolin',
    institution: 'The American Yawp Reader',
    date: '1763',
    url: PONTIAC,
    locator: 'Near the end of the passage, in the words of the Master of Life',
    claim: 'Pontiac, an Ottawa war chief, used the teachings of the prophet Neolin to call Native nations to drive out Europeans.',
    limits: 'The speech reaches us through a written account by Europeans, printed in English translation in 1907, so these may not be the exact words spoken.',
  }),
  quote('RV03', 1, {
    text: 'all our loving Subjects from making any Purchases or Settlements whatever, or taking Possession of any of the Lands above reserved',
    source: 'The Royal Proclamation',
    who: 'King George III',
    institution: 'Avalon Project, Yale Law School',
    date: 'October 7, 1763',
    url: PROC,
    locator: 'The part that begins “And We do hereby strictly forbid”',
    claim: 'The king forbade his subjects to buy or settle land that the Proclamation reserved for Native nations.',
    limits: 'An order from London did not mean settlers obeyed it. Many crossed the line anyway.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  RV01: q('RV01', 1, sources[0]),
  RV02: q('RV02', 2, sources[1]),
  RV03: q('RV03', 3, sources[2]),
  'rv1-1': c(
    'rv1-1', 4,
    'OpenStax. U.S. History, 5.1: Confronting the National Debt.',
    'Confronting the National Debt', 'OpenStax, Rice University', 'U.S. History, open textbook',
    'Colonists celebrated the British victory of 1763. The war had nearly doubled Britain’s debt, from £75 million in 1756 to £133 million in 1763, and interest took over half of the national budget. Britain kept 10,000 troops in North America. Pontiac’s Rebellion drew on the teachings of the Delaware prophet Neolin and included sieges of Fort Detroit and Fort Pitt. In December 1763 the Paxton Boys, Scots-Irish men from the Pennsylvania frontier, killed six Conestoga at home and then the other fourteen, who were being held in Lancaster for their protection. Benjamin Franklin condemned the killings, and no one was ever named. The Proclamation of 1763 forbade settlement west of a line along the Appalachian Mountains, and settlers resented it. George Grenville became prime minister in 1763. The Currency Act of 1764 banned new colonial paper money. The Sugar Act of 1764 cut the duty on molasses from six pence to three but enforced it harder, using vice-admiralty courts without juries.',
    'A college textbook summary.',
    OS51, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'rv1-2': c(
    'rv1-2', 5,
    'The American Yawp. The American Revolution.',
    'The American Revolution', 'The American Yawp', 'Stanford University Press, open textbook',
    'In the 1760s most colonists were proud to be British. Their elected assemblies had long taxed residents and managed spending, and they believed Britain’s loose control, called salutary neglect, had helped them grow. After the Seven Years’ War, Britain faced new costs to defend its empire and tried to tighten control over the colonies. George III forbade settlement west of the Appalachians to limit costly wars with Native Americans. The Sugar Act tried to stop smuggling by cutting the duty in half and enforcing it, with smugglers tried without juries. The Currency Act restricted paper money when coins were scarce and a recession had begun. Some colonists began to fear a pattern of more taxes and less liberty.',
    'A college textbook chapter written by historians.',
    YAWP5, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
