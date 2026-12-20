import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Colonial society, Chapter 6.

const ALIBAMO = 'https://www.americanyawp.com/reader/colonial-society/alibamo-mingo-choctaw-leader-reflects-on-the-british-and-french-1765/';
const OS45 = 'https://openstax.org/books/us-history/pages/4-5-wars-for-empire';
const YAWP4 = 'https://www.americanyawp.com/text/04-colonial-society/';
const MTV = 'https://www.mountvernon.org/library/digitalhistory/digital-encyclopedia/article/french-and-indian-war';
const STATE = 'https://history.state.gov/milestones/1750-1775/french-indian-war';

export const sources: SourceRegistryEntry[] = [
  quote('PV09', 6, {
    text: 'I and my Men have used the Guns of France these Eighty Winters Back',
    source: 'Speech to British officials',
    who: 'Alibamo Mingo, a Choctaw leader',
    institution: 'The American Yawp Reader',
    date: '1765',
    url: ALIBAMO,
    locator: 'Second paragraph of the speech',
    claim: 'A Choctaw leader recalled that his people had traded with and been armed by the French for generations.',
    limits: 'British officials wrote down and translated the speech after France had left. The leader was speaking to his new British partners and chose his words with care.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  PV09: q('PV09', 1, sources[0]),
  'pv6-1': c(
    'pv6-1', 2,
    'OpenStax. U.S. History, 4.5: Wars for Empire.',
    'Wars for Empire', 'OpenStax, Rice University', 'U.S. History, open textbook',
    'Generations of colonists grew up with war. Armies fought in the summer and went to winter quarters in the fall. Each imperial war had an American and a European name. King William’s War (1688–1697) was fought mostly between New England and New France and ended with no clear winner. In Queen Anne’s War (1702–1713), Britain fought France and Spain in Florida, New England and Canada; France lost Acadia and Newfoundland, but the English failed to take Quebec. In 1704 French soldiers and Native allies, Catholic Mohawks and Abenaki, raided Deerfield, Massachusetts, killed scores of people and took 112 prisoners. One captive, the minister’s seven-year-old daughter Eunice Williams, grew up among the Mohawks, married a Mohawk man and refused to return. The War of Jenkins’ Ear (1739–1742), between Britain and Spain, was fought over Georgia and trade; Georgia remained British as a buffer against Spanish Florida. In King George’s War (1744–1748), New England forces took the French fortress of Louisbourg on Cape Breton Island in 1745, but Britain handed it back to France in the 1748 Treaty of Aix-la-Chapelle.',
    'A college textbook summary.',
    OS45, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'pv6-2': c(
    'pv6-2', 3,
    'The American Yawp. Colonial Society.',
    'Colonial Society', 'The American Yawp', 'Stanford University Press, open textbook',
    'Of the eighty-seven years from the Glorious Revolution in 1688 to the American Revolution in 1775, Britain was at war with France and its Native allies for thirty-seven. American militiamen fought in all these wars. French-allied Native raiders struck towns on the New England frontier, burned houses and crops and took captives to Quebec; some were ransomed, and others became Catholics and stayed in New France. War with Catholic France drew Britons on both sides of the ocean together around Protestantism, and missionary groups founded around 1700 tried to convert Native Americans and limit Jesuit conversions.',
    'A college textbook chapter written by historians.',
    YAWP4, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'pv6-3': c(
    'pv6-3', 4,
    'George Washington’s Mount Vernon. The French and Indian War. Digital Encyclopedia.',
    'French and Indian War', 'George Washington’s Mount Vernon', 'Digital Encyclopedia of George Washington',
    'The French and Indian War was one of a series of French and British conflicts from 1689 to 1815. Between 1700 and 1750 the French populations of Canada and Louisiana grew, pushing settlement toward the Ohio Valley, and France built military and trade ties with many Native nations. Before the war, the rivalry between Britain and France let Native nations play the two empires against each other and control trade with them.',
    'A short history from the historic site’s encyclopedia.',
    MTV, 'REFERENCE_SOURCE',
  ),
  'pv6-4': c(
    'pv6-4', 5,
    'Office of the Historian, U.S. Department of State. French and Indian War/Seven Years’ War, 1754–63.',
    'French and Indian War/Seven Years’ War, 1754–63', 'Office of the Historian, U.S. Department of State', 'Milestones in the History of U.S. Foreign Relations',
    'In 1753 Britain held the thirteen colonies up to the Appalachian Mountains. Beyond lay New France, a large, thinly settled colony that stretched from Louisiana through the Mississippi Valley and the Great Lakes to Canada. The Iroquois Confederacy controlled most of upstate New York and parts of northern Pennsylvania. The border between French and British lands was poorly defined, and the French built forts in the disputed upper Ohio Valley.',
    'A short history from the State Department.',
    STATE, 'REFERENCE_SOURCE',
  ),
  'pv6-5': c(
    'pv6-5', 6,
    'The American Yawp Reader. Alibamo Mingo, Choctaw Leader, Reflects on the British and French, 1765.',
    'Alibamo Mingo Reflects on the British and French', 'The American Yawp Reader', 'Stanford University Press, open reader',
    'After the Seven Years’ War, France left North America, and its Native allies had to adjust quickly. Alibamo Mingo said the French had supplied his people generously and that he expected the British to be just as generous if they wanted his people’s friendship. He said he had not been consulted about the land that had been ceded.',
    'The editors’ introduction and a summary of the speech.',
    ALIBAMO, 'PRIMARY_SOURCE',
  ),
};
