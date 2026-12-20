import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Colonial society, Chapter 2.

const EQUIANO = 'https://www.gutenberg.org/cache/epub/15399/pg15399.txt';
const VA1705 = 'https://encyclopediavirginia.org/primary-documents/an-act-concerning-servants-and-slaves-1705/';
const OS43 = 'https://openstax.org/books/us-history/pages/4-3-an-empire-of-slavery-and-the-consumer-revolution';
const YAWP4 = 'https://www.americanyawp.com/text/04-colonial-society/';

export const sources: SourceRegistryEntry[] = [
  quote('PV05', 2, {
    text: 'The closeness of the place, and the heat of the climate, added to the number in the ship, which was so crowded that each had scarcely room to turn himself, almost suffocated us.',
    source: 'The Interesting Narrative of the Life of Olaudah Equiano',
    who: 'Olaudah Equiano',
    institution: 'Project Gutenberg',
    date: '1789',
    url: EQUIANO,
    locator: 'Chapter 2, on the voyage across the Atlantic',
    claim: 'A man who had been carried across the Atlantic as a boy in the 1750s described the crowding and heat below deck on a slave ship.',
    limits: 'Equiano wrote more than thirty years later, as part of the campaign to end the British slave trade. Some scholars have questioned whether he was born in Africa, but his account matches other records of the Middle Passage.',
  }),
  quote('PV04', 2, {
    text: 'if any slave resist his master, or owner, or other person, by his or her order, correcting such slave, and shall happen to be killed in such correction, it shall not be accounted felony',
    source: 'An act concerning Servants and Slaves',
    who: 'Virginia General Assembly',
    institution: 'Encyclopedia Virginia, Virginia Humanities',
    date: 'October 1705',
    url: VA1705,
    locator: 'Section 34, from Hening’s Statutes at Large, volume 3, page 459',
    claim: 'Virginia’s 1705 slave code said that a master who killed an enslaved person while punishing them had committed no felony.',
    limits: 'This is the law as written. It shows what lawmakers allowed, not how often such killings happened.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  PV05: q('PV05', 1, sources[0]),
  PV04: q('PV04', 2, sources[1]),
  'pv2-1': c(
    'pv2-1', 3,
    'OpenStax. U.S. History, 4.3: An Empire of Slavery and the Consumer Revolution.',
    'An Empire of Slavery and the Consumer Revolution', 'OpenStax, Rice University', 'U.S. History, open textbook',
    'Charles II created the Royal African Company, which held a monopoly on the slave trade to the English colonies. Between 1672 and 1713 it bought 125,000 captives on the African coast, and 20 percent of them died on the Middle Passage. The monopoly ended in 1689, after which many more English merchants entered the trade and the number of captives grew sharply. Enslaved Africans built families and communities and kept African customs. Some ran away and formed maroon communities. In September 1739 a literate man named Jemmy, probably from the Kingdom of Kongo, led the Stono Rebellion in South Carolina. Afterward the Negro Act of 1740 barred enslaved people from assembling, growing their own food, learning to write and traveling freely. In New York City, where one in five people was enslaved, thirteen fires in 1741 led to rumors of a slave plot. About two hundred people were arrested. The government executed seventeen people, burning thirteen Black men at the stake, and sold seventy to the West Indies. Little evidence shows that the plot existed.',
    'A college textbook summary.',
    OS43, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'pv2-2': c(
    'pv2-2', 4,
    'The American Yawp. Colonial Society.',
    'Colonial Society', 'The American Yawp', 'Stanford University Press, open textbook',
    'In 1705 Virginia’s House of Burgesses passed its first comprehensive slave code. Enslavers could not be convicted of murder for killing an enslaved person, and a Black Virginian who struck a white colonist would be severely whipped. By 1750 about 100,000 enslaved Africans lived in Virginia, at least 40 percent of its people, and most worked in gangs from dawn to dusk under an overseer or driver. By 1750 South Carolina was the only mainland colony with an enslaved majority. Planters sought Africans who knew how to grow rice, a crop widely grown in West Africa, and many planters lived in Charleston to avoid malaria. Rice plantations often used the task system: once enslaved workers finished set tasks, they could tend their own gardens and trade in markets. New arrivals from Africa kept many African ways alive, in languages such as Gullah and in basket weaving. In the Stono Rebellion of September 1739, about eighty enslaved people marched toward Spanish Florida, where Spain offered freedom at Fort Mose, and killed at least twenty white settlers before the militia defeated them. A 1712 revolt in New York City killed nine white colonists, and twenty-one enslaved people were executed. In New England, Newport alone had at least 150 ships in the slave trade by 1740. By 1758 Pennsylvania Quakers disowned members who traded in slaves.',
    'A college textbook chapter written by historians.',
    YAWP4, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'pv2-3': c(
    'pv2-3', 5,
    'Virginia General Assembly. An act concerning Servants and Slaves (1705), section 4.',
    'An act concerning Servants and Slaves', 'Virginia General Assembly', 'Encyclopedia Virginia, Virginia Humanities',
    'Section 4 of the 1705 law said that servants brought into Virginia who had not been Christians in their native country would be slaves, and could be bought and sold even if they later became Christians. Section 7 barred masters from whipping a Christian white servant naked without a justice’s order.',
    'A summary of the law, not a quotation.',
    VA1705, 'PRIMARY_SOURCE',
  ),
};
