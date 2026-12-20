import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Colonial society, Chapter 1.

const INCREASE = 'https://founders.archives.gov/documents/Franklin/01-04-02-0080';
const MITTEL = 'https://archive.org/details/gottliebmittelbe00mitt';
const ELIZA = 'https://www.americanyawp.com/reader/colonial-society/eliza-lucas-letters-1740-1741/';
const OS41 = 'https://openstax.org/books/us-history/pages/4-1-charles-ii-and-the-restoration-colonies';
const OS44 = 'https://openstax.org/books/us-history/pages/4-4-great-awakening-and-enlightenment';
const YAWP4 = 'https://www.americanyawp.com/text/04-colonial-society/';

export const sources: SourceRegistryEntry[] = [
  quote('PV01', 1, {
    text: 'Many parents must sell and trade away their children like so many head of cattle',
    source: 'Journey to Pennsylvania in the Year 1750 (1898 English translation by Carl Theo. Eben)',
    who: 'Gottlieb Mittelberger',
    institution: 'Internet Archive',
    date: 'Published in German in 1756; this translation Philadelphia, 1898',
    url: MITTEL,
    locator: 'The section on how passengers were sold at Philadelphia',
    claim: 'A German who sailed to Pennsylvania in 1750 described how poor immigrants who could not pay their fare were sold into service, and how parents sold their children’s labor.',
    limits: 'Mittelberger wrote after he went home, partly to warn Germans not to emigrate, so he stressed the worst. This is a translation made in 1898.',
  }),
  quote('PV02', 1, {
    text: 'our People must at least be doubled every 20 Years.',
    source: 'Observations Concerning the Increase of Mankind',
    who: 'Benjamin Franklin',
    institution: 'Founders Online, National Archives',
    date: '1751',
    url: INCREASE,
    locator: 'Section 7',
    claim: 'Franklin argued that cheap land let colonists marry young and raise large families, so the colonial population doubled very fast.',
    limits: 'Franklin was guessing from rough figures, not counting. He wrote to persuade British leaders that the colonies would soon be a great source of strength for the empire.',
  }),
  quote('PV12', 1, {
    text: 'Why should Pennsylvania, founded by the English, become a Colony of Aliens, who will shortly be so numerous as to Germanize us instead of our Anglifying them',
    source: 'Observations Concerning the Increase of Mankind',
    who: 'Benjamin Franklin',
    institution: 'Founders Online, National Archives',
    date: '1751',
    url: INCREASE,
    locator: 'Section 23',
    claim: 'Franklin complained that German immigrants in Pennsylvania kept their own language and customs instead of adopting English ones.',
    limits: 'This is one writer’s prejudice, not a description of how German settlers lived.',
  }),
  quote('PV03', 1, {
    text: 'I have the business of 3 plantations to transact, which requires much writing and more business and fatigue of other sorts than you can imagine.',
    source: 'Letter to a friend in London',
    who: 'Eliza Lucas',
    institution: 'The American Yawp Reader',
    date: 'May 2, 1740',
    url: ELIZA,
    locator: 'Fifth paragraph of the letter',
    claim: 'A young daughter of a South Carolina planter described running three plantations while her father was away.',
    limits: 'Eliza Lucas came from a wealthy, slaveholding family. Most colonial women had no such chance, and the enslaved people who did the work on her plantations left no letters here.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  PV01: q('PV01', 1, sources[0]),
  PV02: q('PV02', 2, sources[1]),
  PV12: q('PV12', 3, sources[2]),
  PV03: q('PV03', 4, sources[3]),
  'pv1-1': c(
    'pv1-1', 5,
    'Benjamin Franklin. Observations Concerning the Increase of Mankind (1751).',
    'Observations Concerning the Increase of Mankind', 'Benjamin Franklin', 'Founders Online, National Archives',
    'Franklin wrote that because land was cheap in America, people married earlier and more often than in Europe and had more children. Labor would stay dear, he said, because workers soon left to farm land of their own. He supposed that more than one million English people lived in North America, though fewer than 80,000 had crossed the ocean.',
    'A summary of Franklin’s argument, not a quotation. His numbers were estimates.',
    INCREASE, 'PRIMARY_SOURCE',
  ),
  'pv1-2': c(
    'pv1-2', 6,
    'The American Yawp. Colonial Society.',
    'Colonial Society', 'The American Yawp', 'Stanford University Press, open textbook',
    'Immigrants from other European nations joined Native Americans and enslaved Africans to make an increasingly diverse colonial population. Widely available land and plentiful resources let colonists marry earlier and have more children than Europeans. Under the legal practice of coverture, a married woman lost her political and economic rights to her husband. Waves of German immigrants made Philadelphia a center for German-language printing, and from the mid-1730s Christopher Sauer printed German newspapers and religious books there. Georgia’s trustees first banned slavery, but by 1750 slavery was legal throughout the region.',
    'A college textbook chapter written by historians.',
    YAWP4, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'pv1-3': c(
    'pv1-3', 7,
    'Gottlieb Mittelberger. Journey to Pennsylvania in the Year 1750 (1898 translation).',
    'Journey to Pennsylvania in the Year 1750', 'Gottlieb Mittelberger', 'Internet Archive',
    'Mittelberger traveled to Pennsylvania in 1750 and returned to Germany in 1754. He wrote that the voyage from Europe to Philadelphia took seven to twelve weeks, and that sickness, bad food and foul water killed many passengers. At Philadelphia, passengers who could not pay their fare had to stay on board until buyers paid it. Adults signed on to serve three to six years, and children aged ten to fifteen served until they were twenty-one. Parents often lost track of the children whose service they sold.',
    'A summary of Mittelberger’s account, not a quotation. He wrote to warn other Germans away.',
    MITTEL, 'PRIMARY_SOURCE',
  ),
  'pv1-4': c(
    'pv1-4', 8,
    'OpenStax. U.S. History, 4.1: Charles II and the Restoration Colonies.',
    'Charles II and the Restoration Colonies', 'OpenStax, Rice University', 'U.S. History, open textbook',
    'Philadelphia drew immigrants by the hundreds of thousands, not only from England but from all over Europe. Pennsylvania seemed the best country for poor men and women, many of whom arrived as servants and hoped to own land. Germans and Scots-Irish, families from Scotland and England who had lived in Ireland before moving to America, greatly improved their lot there.',
    'A college textbook summary.',
    OS41, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'pv1-5': c(
    'pv1-5', 9,
    'OpenStax. U.S. History, 4.4: The Great Awakening and the Enlightenment.',
    'The Great Awakening and the Enlightenment', 'OpenStax, Rice University', 'U.S. History, open textbook',
    'James Oglethorpe, a member of Parliament who had seen the misery of debtors’ prisons, asked for a charter for a new colony. George II granted it to Oglethorpe and twenty other trustees in 1732, partly because a British colony would stand as a buffer between South Carolina and Spanish Florida. In 1733 Oglethorpe and 113 settlers arrived on the ship Anne. Over the next decade Parliament paid for 2,500 settlers to move there, making Georgia the only colony funded by the government. Each man received fifty acres, tools and a year of supplies. The trustees banned alcohol and slavery, but settlers from other colonies ignored the bans, and by the 1750s enslaved people grew rice in Georgia.',
    'A college textbook summary.',
    OS44, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'pv1-6': c(
    'pv1-6', 10,
    'The American Yawp Reader. Eliza Lucas Letters, 1740–1741.',
    'Eliza Lucas Letters, 1740–1741', 'The American Yawp Reader', 'Stanford University Press, open reader',
    'Eliza Lucas came from a moderately wealthy South Carolina family and managed its money shrewdly. In 1740 she wrote that she lived seventeen miles from Charles Town and ran her father’s three plantations while he was away. In 1741 she wrote to her father that frost had killed most of her indigo crop, and that she hoped indigo would become valuable if seed could come from the West Indies in time for spring planting.',
    'The editors’ introduction and a summary of the letters.',
    ELIZA, 'PRIMARY_SOURCE',
  ),
};
