import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Colonial society, Chapter 3.

const ELIZA = 'https://www.americanyawp.com/reader/colonial-society/eliza-lucas-letters-1740-1741/';
const OS41 = 'https://openstax.org/books/us-history/pages/4-1-charles-ii-and-the-restoration-colonies';
const OS43 = 'https://openstax.org/books/us-history/pages/4-3-an-empire-of-slavery-and-the-consumer-revolution';
const YAWP4 = 'https://www.americanyawp.com/text/04-colonial-society/';

export const sources: SourceRegistryEntry[] = [
  quote('PV13', 3, {
    text: 'I make no doubt indigo will prove a very valuable commodity in time',
    source: 'Letter to her father',
    who: 'Eliza Lucas',
    institution: 'The American Yawp Reader',
    date: 'June 4, 1741',
    url: ELIZA,
    locator: 'Third paragraph of the letter',
    claim: 'A young South Carolina plantation manager predicted that indigo would become a valuable crop, even after frost killed most of her first planting.',
    limits: 'This is a private hope in a family letter, not proof of what happened later. Enslaved workers did the labor on her plantations.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  PV13: q('PV13', 1, sources[0]),
  'pv3-1': c(
    'pv3-1', 2,
    'The American Yawp. Colonial Society.',
    'Colonial Society', 'The American Yawp', 'Stanford University Press, open textbook',
    'Better manufacturing, transport and credit let colonists buy more consumer goods instead of making their own. As incomes rose and prices fell, luxuries became common goods, and buying them became a sign of respectability; historians call this the consumer revolution. Easy credit let families of modest means copy the clothing, food and furniture of the rich, but it also left many colonists in debt. Colonists had little British coin and could not mint their own, so they used barter, wampum and commodity money such as tobacco, and warehouse notes for tobacco passed as money. In 1690 Massachusetts became the first place in the Western world to issue paper money, called bills of credit. Paper money lost value and was often counterfeited, and the Board of Trade restricted it in the Currency Acts of 1751 and 1763. The sugar islands of the Caribbean mattered more to the Crown than the mainland colonies. By 1680 Barbados exported more than all the mainland colonies together. The mainland colonies sold the islands food, livestock and lumber, even house frames, and bought sugar, molasses and mahogany. Britain found its trade laws hard to enforce, and officials estimated that about £700,000 worth of smuggled goods entered the colonies each year. By 1775 one colonist in twenty lived in a city. Philadelphia had about 40,000 people, New York 25,000, Boston 16,000 and Charleston 12,000. City society was layered, from laborers, enslaved and free, through shopkeepers and artisans to merchant elites. Virginia planters used primogeniture and entail to keep great estates whole, so the great planters dominated the Chesapeake.',
    'A college textbook chapter written by historians.',
    YAWP4, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'pv3-2': c(
    'pv3-2', 3,
    'OpenStax. U.S. History, 4.3: An Empire of Slavery and the Consumer Revolution.',
    'An Empire of Slavery and the Consumer Revolution', 'OpenStax, Rice University', 'U.S. History, open textbook',
    'Indentured servitude and slavery helped create a wealthy colonial class, the gentry, who modeled themselves on the English aristocracy and built large mansions to show their status. William Byrd II of Westover, Virginia, a wealthy planter and slaveholder, founded Richmond and kept diaries of a gentleman planter’s life. A growing supply of English goods in the 1700s, called the consumer revolution, linked the colonies to Britain; ordinary settlers bought British goods too, and tea became the drink of the empire. No newspapers were printed in the colonies before 1680, but in the 1700s a flood of books, journals and pamphlets reached readers on both sides of the Atlantic. Cato’s Letters, 144 pamphlets printed from 1720 to 1723, praised English liberty and warned readers to watch for attacks on it.',
    'A college textbook summary.',
    OS43, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'pv3-3': c(
    'pv3-3', 4,
    'OpenStax. U.S. History, 4.1: Charles II and the Restoration Colonies.',
    'Charles II and the Restoration Colonies', 'OpenStax, Rice University', 'U.S. History, open textbook',
    'Under the Navigation Acts, enumerated goods, including sugar, tobacco, indigo, rice, molasses and naval stores, could be shipped only to England or English colonies.',
    'A college textbook summary.',
    OS41, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'pv3-4': c(
    'pv3-4', 5,
    'The American Yawp Reader. Eliza Lucas Letters, 1740–1741.',
    'Eliza Lucas Letters, 1740–1741', 'The American Yawp Reader', 'Stanford University Press, open reader',
    'Eliza Lucas managed her family’s money shrewdly and added to its wealth. In 1740, while her father was away, she ran his three plantations from a home seventeen miles from Charles Town. In June 1741 she wrote that frost had killed most of her indigo before the seed was dry, that fewer than a hundred plants had come up, and that she hoped to get seed from the West Indies in time to plant in late March.',
    'The editors’ introduction and a summary of the letters.',
    ELIZA, 'PRIMARY_SOURCE',
  ),
};
