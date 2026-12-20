import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Colonial society, Chapter 7.

const ALBANY = 'https://avalon.law.yale.edu/18th_century/albany.asp';
const FRANKLIN = 'https://www.gutenberg.org/cache/epub/20203/pg20203.txt';
const OS45 = 'https://openstax.org/books/us-history/pages/4-5-wars-for-empire';
const YAWP4 = 'https://www.americanyawp.com/text/04-colonial-society/';
const MTV = 'https://www.mountvernon.org/library/digitalhistory/digital-encyclopedia/article/french-and-indian-war';
const STATE_WAR = 'https://history.state.gov/milestones/1750-1775/french-indian-war';
const STATE_ALBANY = 'https://history.state.gov/milestones/1750-1775/albany-plan';
const STATE_PARIS = 'https://history.state.gov/milestones/1750-1775/treaty-of-paris';

export const sources: SourceRegistryEntry[] = [
  quote('PV10', 7, {
    text: 'one general government may be formed in America, including all the said colonies, within and under which government each colony may retain its present constitution',
    source: 'Albany Plan of Union',
    who: 'The Albany Congress',
    institution: 'The Avalon Project, Yale Law School',
    date: 'July 10, 1754',
    url: ALBANY,
    locator: 'Opening paragraph',
    claim: 'The Albany Plan proposed one general government for the colonies while letting each keep its own government.',
    limits: 'This was a proposal. No colonial assembly adopted it, and Britain never acted on it.',
  }),
  quote('PV11', 7, {
    text: 'the assemblies did not adopt it, as they all thought there was too much prerogative in it, and in England it was judg’d to have too much of the democratic.',
    source: 'The Autobiography of Benjamin Franklin',
    who: 'Benjamin Franklin',
    institution: 'Project Gutenberg',
    date: 'Written 1788, describing 1754',
    url: FRANKLIN,
    locator: 'The chapter on the Albany Plan of Union',
    claim: 'Franklin recalled that colonial assemblies rejected his plan as giving the crown too much power, while officials in England thought it gave the people too much.',
    limits: 'Franklin wrote this more than thirty years later, after the Revolution, and he was defending his own plan.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  PV10: q('PV10', 1, sources[0]),
  PV11: q('PV11', 2, sources[1]),
  'pv7-1': c(
    'pv7-1', 3,
    'OpenStax. U.S. History, 4.5: Wars for Empire.',
    'Wars for Empire', 'OpenStax, Rice University', 'U.S. History, open textbook',
    'The French and Indian War (1754–1763), called the Seven Years’ War in Europe, decided the contest between Britain and France in America. Virginia planters facing low tobacco prices formed the Ohio Company of Virginia in 1748, and the crown granted it half a million acres in 1749. France claimed the same land and in 1754 built Fort Duquesne where the Ohio, Monongahela and Allegheny Rivers meet. In May 1754 George Washington, a twenty-two-year-old Virginian whose family helped found the Ohio Company, ordered his men to fire on French soldiers near present-day Uniontown, Pennsylvania. The French and their Native allies forced him to surrender at Fort Necessity that year. In 1755 General Edward Braddock marched about 1,500 British soldiers and Virginia militia toward Fort Duquesne; the French and their Native allies ambushed them, and hundreds died, including Braddock. Britain lost Fort Oswego and Fort William Henry in 1756 and 1757. From 1758 William Pitt poured money into the war, including bounties for colonial recruits. In the 1758 Treaty of Easton, the Iroquois, Delaware and Shawnee sided with Britain in return for disputed land. Britain took Quebec in 1759 and Montreal in 1760. In the Treaty of Paris of 1763 France gave up New France, and Britain also gained French sugar islands, trading posts in India and posts in West Africa. Colonists celebrated their British identity, but the war left Britain deeply in debt.',
    'A college textbook summary.',
    OS45, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'pv7-2': c(
    'pv7-2', 4,
    'Office of the Historian, U.S. Department of State. Albany Plan of Union, 1754.',
    'Albany Plan of Union, 1754', 'Office of the Historian, U.S. Department of State', 'Milestones in the History of U.S. Foreign Relations',
    'The British government ordered the colonies to meet at Albany in 1754, mainly to make a treaty with the Iroquois after talks between New York and the Mohawk broke down. Seven colonies sent commissioners. Benjamin Franklin’s Pennsylvania Gazette printed the Join or Die cartoon, which compared the colonies to the pieces of a snake. The Congress met from June 19, and on July 10, 1754, it adopted a plan for a Grand Council chosen by the colonial assemblies and a President General appointed by the crown. The plan was never carried out, but it was the first important proposal to treat the colonies as one whole under one government.',
    'A short history from the State Department.',
    STATE_ALBANY, 'REFERENCE_SOURCE',
  ),
  'pv7-3': c(
    'pv7-3', 5,
    'Office of the Historian, U.S. Department of State. French and Indian War/Seven Years’ War, 1754–63.',
    'French and Indian War/Seven Years’ War, 1754–63', 'Office of the Historian, U.S. Department of State', 'Milestones in the History of U.S. Foreign Relations',
    'The war pitted France, French colonists and their Native allies against Great Britain, the Anglo-American colonists and the Iroquois Confederacy. A frontier fight in 1754 grew into a full-scale war. General Braddock alienated possible Native allies, colonial leaders failed to cooperate with him, and he was mortally wounded in an ambush near Fort Duquesne on July 13, 1755. After 1757 the war turned in Britain’s favor, and in 1759 British armies conquered Canada. Disputes over frontier policy and the cost of the war later led to colonial discontent and the American Revolution.',
    'A short history from the State Department.',
    STATE_WAR, 'REFERENCE_SOURCE',
  ),
  'pv7-4': c(
    'pv7-4', 6,
    'Office of the Historian, U.S. Department of State. Treaty of Paris, 1763.',
    'Treaty of Paris, 1763', 'Office of the Historian, U.S. Department of State', 'Milestones in the History of U.S. Foreign Relations',
    'After British victories in Canada, India and the Caribbean, King Louis XV of France called for peace talks in March 1762. In the 1763 Treaty of Paris, France gave up all its territory on the North American mainland. Britain gained all French land east of the Mississippi, and Spain gave Florida to Britain in exchange for Cuba, which Britain had captured. French land west of the Mississippi, with New Orleans, went to Spain. France kept its profitable sugar islands of Martinique, Guadeloupe and St. Lucia. Britain had paid for the costly war with debt, and its lenders had begun to doubt that it could pay them back.',
    'A short history from the State Department.',
    STATE_PARIS, 'REFERENCE_SOURCE',
  ),
  'pv7-5': c(
    'pv7-5', 7,
    'George Washington’s Mount Vernon. The French and Indian War. Digital Encyclopedia.',
    'French and Indian War', 'George Washington’s Mount Vernon', 'Digital Encyclopedia of George Washington',
    'At Fort Necessity in July 1754, Washington signed a surrender that unknowingly admitted that his men had killed the French officer Joseph Coulon de Jumonville. He served as an aide to Braddock in 1755 and then commanded Virginia’s forces until 1758. He never won the equal commission in the British army that he sought, and he came to believe that British officers looked down on colonial soldiers. William Pitt took charge of the war effort in 1757. The treaty was signed on February 10, 1763. The war cost Britain heavily, and the taxes it later imposed angered colonists. With France gone, Native nations lost the chance to play one empire against another, and Britain used its control of trade to press them for land.',
    'A short history from the historic site’s encyclopedia.',
    MTV, 'REFERENCE_SOURCE',
  ),
  'pv7-6': c(
    'pv7-6', 8,
    'The American Yawp. Colonial Society.',
    'Colonial Society', 'The American Yawp', 'Stanford University Press, open textbook',
    'In 1759 British general James Wolfe defeated the French general Montcalm on the Plains of Abraham outside Quebec. The British called 1759 the year of miracles. Britain spent more than £140 million on the war and wanted the colonies to share the cost of their own defense. The war drew the colonies closer together; tens of thousands of colonists fought in it.',
    'A college textbook chapter written by historians.',
    YAWP4, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
