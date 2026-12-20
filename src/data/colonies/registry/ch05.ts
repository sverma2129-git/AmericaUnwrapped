import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Contact and colonies, Chapters 5 and 6.

const MAYFLOWER = 'https://avalon.law.yale.edu/17th_century/mayflower.asp';
const WINTHROP = 'https://history.hanover.edu/texts/winthmod.html';
const PENN = 'https://avalon.law.yale.edu/18th_century/pa07.asp';
const OS34 = 'https://openstax.org/books/us-history/pages/3-4-the-impact-of-colonization';
const OS41 = 'https://openstax.org/books/us-history/pages/4-1-charles-ii-and-the-restoration-colonies';
const OS33 = 'https://openstax.org/books/us-history/pages/3-3-english-settlements-in-america';
const YAWP2 = 'https://www.americanyawp.com/text/02-colliding-cultures/';
const YAWP3 = 'https://www.americanyawp.com/text/03-british-north-america/';

export const sources: SourceRegistryEntry[] = [
  quote('CO04', 5, {
    text: 'covenant and combine ourselves together into a civil Body Politick, for our better Ordering and Preservation',
    source: 'The Mayflower Compact',
    who: 'The male passengers of the Mayflower',
    institution: 'The Avalon Project, Yale Law School',
    date: 'November 11, 1620',
    url: MAYFLOWER,
    locator: 'Signed at Cape Cod',
    claim: 'Before landing, the Mayflower’s passengers agreed to form a government and obey the laws it made.',
    limits: 'Only men signed it. It set up self-rule under the king; it did not break from England.',
  }),
  quote('CO05', 5, {
    text: 'For wee must consider that wee shall be as a citty upon a hill. The eies of all people are uppon us.',
    source: 'A Modell of Christian Charity',
    who: 'John Winthrop',
    institution: 'Hanover Historical Texts Project, Hanover College',
    date: '1630',
    url: WINTHROP,
    locator: 'Near the end of the text',
    claim: 'The first governor of Massachusetts Bay told settlers their colony would be a model that the world would watch.',
    limits: 'The 1838 printing says Winthrop wrote it on board the Arbella during the voyage. The text comes from that printing, not his own hand, and it describes his hopes rather than how the colony turned out.',
  }),
  quote('CO08', 6, {
    text: 'no People can be truly happy, though under the greatest Enjoyment of Civil Liberties, if abridged of the Freedom of their Consciences, as to their Religious Profession and Worship',
    source: 'Charter of Privileges Granted by William Penn',
    who: 'William Penn',
    institution: 'The Avalon Project, Yale Law School',
    date: 'October 28, 1701',
    url: PENN,
    locator: 'First article',
    claim: 'Penn’s charter promised Pennsylvanians freedom of worship.',
    limits: 'The same article protected only people who believed in one God, and it let only Christians hold office.',
  }),
  quote('CO12', 6, {
    text: 'Here is liberty of conscience wch is right and reasonable; here ought to be likewise liberty of the body',
    source: 'The Germantown protest against slavery',
    who: 'Francis Daniel Pastorius and three other Quakers',
    institution: 'Wikisource',
    date: '1688',
    url: 'https://en.wikisource.org/wiki/1688_Germantown_Quaker_Petition_Against_Slavery',
    locator: 'Paragraph on color and liberty',
    claim: 'Four Quakers in Pennsylvania argued that a colony that offered freedom of conscience should not hold people in slavery.',
    limits: 'The Quaker meetings did not act on the protest. It shows what a few people argued, not what most colonists believed.',
    note: 'Checked against the page named in the source link on December 18, 2026. Old spellings are kept as printed.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  CO04: q('CO04', 1, sources[0]),
  CO05: q('CO05', 2, sources[1]),
  'co5-1': c(
    'co5-1', 3,
    'The American Yawp. Colliding Cultures.',
    'Colliding Cultures', 'The American Yawp', 'Stanford University Press, open textbook',
    'New England drew families of the middling sort who built towns of independent landholders; its climate and soil made large plantations impractical. Plymouth was founded in 1620, Massachusetts Bay in 1630, and Connecticut and Rhode Island in 1636. Puritans were Calvinists who believed God had chosen, or predestined, who would be saved, stressed Bible reading, and wanted to purify the Church of England. Pilgrims were separatists who left the church and founded Plymouth. Under Charles I, persecuted Puritans began the Great Migration, about 20,000 people to New England between 1630 and 1640. John Winthrop hoped Massachusetts would be a godly community and an example to reformers in England; Puritans did not seek religious toleration. New England was healthy: 21,000 migrants grew to 91,000 people by 1700, while 120,000 English migrants to the Chesapeake left only 85,000 white colonists. Town meetings, where male property holders voted, ran local affairs. Massachusetts banished Anne Hutchinson, Roger Williams and Quakers.',
    'A college textbook chapter written by historians.',
    YAWP2, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'co5-2': c(
    'co5-2', 4,
    'The American Yawp. British North America.',
    'British North America', 'The American Yawp', 'Stanford University Press, open textbook',
    'Roger Williams founded Providence in 1636 after Massachusetts banished him, bargaining with Narragansett leaders for land; Rhode Island offered religious and political freedom and became a haven for Quakers and Jews. The Pequot War of 1636–1637 grew from a rivalry over the fur and wampum trades; Puritan soldiers burned the Pequot town at Mystic, and afterward Massachusetts sold hundreds of Native people into slavery in the West Indies. King Philip’s War (1675–1676) began after Plymouth executed three of Metacom’s men; Metacom was killed in August 1676. In fourteen months 800 to 1,000 English colonists and at least 3,000 Native people died. Native people made up about a quarter of New England’s population in 1670 and about a tenth a decade later.',
    'A college textbook chapter written by historians.',
    YAWP3, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'co5-3': c(
    'co5-3', 5,
    'OpenStax. U.S. History, 3.4: The Impact of Colonization.',
    'The Impact of Colonization', 'OpenStax, Rice University', 'U.S. History, open textbook',
    'Epidemics from 1616 to 1618 killed 75 percent of the Native people of the New England coast. English settlers fenced land as private property, while Native peoples had shared its use. Settlers’ pigs ate the food that deer relied on, and the fur trade wiped out beaver in New England.',
    'A college textbook summary.',
    OS34, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'co5-4': c(
    'co5-4', 6,
    'OpenStax. U.S. History, 3.3: English Settlements in America.',
    'English Settlements in America', 'OpenStax, Rice University', 'U.S. History, open textbook',
    'The Pilgrims insisted on complete separation from the Church of England and lived for a time in the Dutch Republic before founding Plymouth in 1620. The Mayflower, bound for Virginia, landed at Cape Cod, where forty-one men signed the Mayflower Compact. Puritans stressed literacy so that everyone could read the Bible, set up the first printing press in English America in 1636, and allowed church membership only to those who could describe their conversion. Puritans proved as intolerant as the English church. Roger Williams questioned the taking of Native land and argued that the government could not punish people for their beliefs; he was banished and founded Rhode Island. Anne Hutchinson said the colony’s ministers taught a covenant of works rather than grace and claimed direct revelation from God; she was tried, convicted and banished in 1638. In 1621 the Wampanoag under Massasoit made peace with Plymouth. In May 1637 Puritan soldiers massacred several hundred Pequot along the Mystic River. In King Philip’s War (1675–1676), Metacom’s Wampanoag and their allies destroyed half the frontier towns, but the English and their Native allies won and sold many captives into slavery in the West Indies.',
    'A college textbook summary.',
    OS33, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
  CO08: q('CO08', 1, sources[2]),
  CO12: q('CO12', 7, sources[3]),
  'co6-1': c(
    'co6-1', 2,
    'OpenStax. U.S. History, 4.1: Charles II and the Restoration Colonies.',
    'Charles II and the Restoration Colonies', 'OpenStax, Rice University', 'U.S. History, open textbook',
    'After Charles II took the throne in 1660, he granted the Restoration colonies (Carolina, New York, New Jersey and Pennsylvania) to proprietors. Carolina’s 1663 charter went to eight proprietors; planters from Barbados, an English sugar colony already run on slave labor, founded Charles Town in 1670; slavery grew quickly, and in the early 1700s Carolina based its slave laws on Barbados codes. By 1715 South Carolina had a Black majority, and rice and indigo made planters rich. In 1664 England seized New Netherland and renamed it New York for James, Duke of York; New York City was home to many peoples and faiths. In 1681 Charles II granted Pennsylvania to William Penn to pay a debt owed to Penn’s family. Penn was a Quaker; Quakers believed every person had an inner light, rejected worldly rank, and had been executed in Massachusetts. Pennsylvania had no official church. Penn bought land from the Lenni Lenape, and the colony had no early frontier wars. Philadelphia grew quickly, and German and Scots-Irish settlers arrived. Some Quaker merchants traded in enslaved people, while other Quakers opposed slavery.',
    'A college textbook summary.',
    OS41, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'co6-2': c(
    'co6-2', 3,
    'The American Yawp. Colliding Cultures.',
    'Colliding Cultures', 'The American Yawp', 'Stanford University Press, open textbook',
    'Henry Hudson claimed the New York region for the Dutch in 1609, and the Dutch West India Company was founded in 1621. In 1626 Peter Minuit bought Manhattan from the Munsee, who probably understood the deal differently. The Dutch traded for furs, built a fur post at Beverwijck (Albany) allied with the Iroquois, and tried to attract settlers with large estates under the patroon system. By 1660 New Amsterdam had the largest urban enslaved population on the continent. The Dutch tolerated more religions than other colonizers.',
    'A college textbook chapter written by historians.',
    YAWP2, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'co6-3': c(
    'co6-3', 4,
    'The American Yawp. British North America.',
    'British North America', 'The American Yawp', 'Stanford University Press, open textbook',
    'Charles II gave New Jersey, Pennsylvania and the Carolinas to proprietors to repay debts and favors. Penn, a Quaker, meant his colony as a holy refuge for fellow Quakers, and settlers came from many lands, including France, the Netherlands, Germany and Sweden. In 1688 Quakers in Germantown wrote a petition against slavery. Carolina was modeled on Barbados: colonists from Barbados founded Charles Town in 1670, land grants counted enslaved people, and rice and indigo plantations spread. Between 1670 and 1715, traders in the southern colonies enslaved 24,000 to 51,000 Native Americans, many shipped out through Charles Town.',
    'A college textbook chapter written by historians.',
    YAWP3, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
