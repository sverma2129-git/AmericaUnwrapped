import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Contact and colonies, Chapter 7.

const LOCKE = 'https://www.gutenberg.org/cache/epub/7370/pg7370.txt';
const OS41 = 'https://openstax.org/books/us-history/pages/4-1-charles-ii-and-the-restoration-colonies';
const OS42 = 'https://openstax.org/books/us-history/pages/4-2-the-glorious-revolution-and-the-english-empire';
const YAWP2 = 'https://www.americanyawp.com/text/02-colliding-cultures/';
const YAWP3 = 'https://www.americanyawp.com/text/03-british-north-america/';

export const sources: SourceRegistryEntry[] = [
  quote('CO09', 7, {
    text: 'The great and chief end, therefore, of men’s uniting into commonwealths, and putting themselves under government, is the preservation of their property.',
    source: 'Second Treatise of Government',
    who: 'John Locke',
    institution: 'Project Gutenberg',
    date: '1690',
    url: LOCKE,
    locator: 'Chapter 9, section 124',
    claim: 'Locke argued that people form governments to protect their property, which he defined as their lives, liberties and estates.',
    limits: 'By property Locke meant life, liberty and estates together, as he says in the section just before. He wrote partly to defend the overthrow of James II.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  CO09: q('CO09', 1, sources[0]),
  'co7-1': c(
    'co7-1', 2,
    'OpenStax. U.S. History, 4.1: Charles II and the Restoration Colonies.',
    'Charles II and the Restoration Colonies', 'OpenStax, Rice University', 'U.S. History, open textbook',
    'England’s 1651 ordinance and the 1660 Navigation Act required colonial trade to go in English ships, with English captains and mostly English crews. Enumerated goods, including sugar, tobacco, indigo, rice, molasses and naval stores, could be shipped only to England or its colonies. The 1663 Staple Act barred colonists from importing goods not made in England. The 1696 Navigation Act created the Board of Trade and vice-admiralty courts that tried customs violators without juries. Under Robert Walpole (1721–1742), who believed trade did best with few restrictions, Britain enforced the laws loosely, a policy historians call salutary neglect. New England, with its many locally built trading ships, benefited most. Because Britain did not enforce the 1733 Molasses Act, New England sailors smuggled molasses from the French and Dutch islands.',
    'A college textbook summary.',
    OS41, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'co7-2': c(
    'co7-2', 3,
    'OpenStax. U.S. History, 4.2: The Glorious Revolution and the English Empire.',
    'The Glorious Revolution and the English Empire', 'OpenStax, Rice University', 'U.S. History, open textbook',
    'James II, a Catholic who became king in 1685, modeled his rule on Louis XIV of France. In 1686 he created the Dominion of New England, joining the New England colonies under one governor, Sir Edmund Andros; New York and New Jersey were added in 1688. Andros questioned land titles, charged new fees, enforced the Navigation Acts against a trade based largely on smuggling, and set up Church of England worship in Boston. In late 1688 English leaders drove out James, and William and Mary took the throne in 1689. That year Bostonians overthrew the Dominion and jailed Andros. The 1689 Bill of Rights limited the monarch’s power and protected Parliament’s free speech and regular elections, the right to petition, and trial by jury. The 1689 Toleration Act allowed Protestant dissenters to worship but not Catholics. John Locke’s Two Treatises of Government (1690) called government a contract to protect life, liberty and property and rejected the divine right of kings.',
    'A college textbook summary.',
    OS42, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'co7-3': c(
    'co7-3', 4,
    'The American Yawp. British North America.',
    'British North America', 'The American Yawp', 'Stanford University Press, open textbook',
    'Before the 1650s England largely left its colonies alone. After Charles I was executed in 1649, Parliament passed the Navigation Act of 1651, aimed at Dutch shippers. After Charles II returned in 1660, England founded new colonies, passed more Navigation Acts and created the Lords of Trade and Plantations. James II created the Dominion of New England in 1686, partly to counter French Canada, and colonists resented losing their separate colonies. Its governor, Sir Edmund Andros, stirred fears of arbitrary power when he forced colonists into military service against Native Americans in Maine in early 1687. In the Glorious Revolution of 1688–1689, colonists in Massachusetts, New York and Maryland overthrew their governments, and the Dominion collapsed.',
    'A college textbook chapter written by historians.',
    YAWP3, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'co7-4': c(
    'co7-4', 5,
    'The American Yawp. Colliding Cultures.',
    'Colliding Cultures', 'The American Yawp', 'Stanford University Press, open textbook',
    'France founded Port Royal in 1603 and Quebec in 1608 under Samuel de Champlain. New France ran on the fur trade and depended on cooperation with Native peoples; few French people settled there, and non-Catholics were barred. Jesuit priests lived among Native peoples rather than in walled missions. Many French traders married Native women, and their children became known as Métis. The Huron allied closely with the French, and many converted, but disease and war devastated them.',
    'A college textbook chapter written by historians.',
    YAWP2, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'co7-5': c(
    'co7-5', 6,
    'John Locke. Second Treatise of Government (1690), chapter 19, section 222.',
    'Second Treatise of Government', 'Project Gutenberg', 'Project Gutenberg ebook 7370',
    'Locke argued that when lawmakers try to take away people’s property or make them slaves, they break the trust placed in them; power then returns to the people, who may set up a new government to protect their safety.',
    'A summary of Locke’s argument, not a quotation.',
    LOCKE, 'PRIMARY_SOURCE',
  ),
};
