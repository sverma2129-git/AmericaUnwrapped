import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Contact and colonies, Chapters 3 and 4.

const LASCASAS = 'https://www.gutenberg.org/cache/epub/20321/pg20321.txt';
const BACON = 'https://constitution.org/2-Authors/bcp/baconpeo.htm';
const VA1662 = 'https://encyclopediavirginia.org/primary-documents/negro-womens-children-to-serve-according-to-the-condition-of-the-mother-1662/';
const OS21 = 'https://openstax.org/books/us-history/pages/2-1-portuguese-exploration-and-spanish-conquest';
const OS24 = 'https://openstax.org/books/us-history/pages/2-4-new-worlds-in-the-americas-labor-commerce-and-the-columbian-exchange';
const OS31 = 'https://openstax.org/books/us-history/pages/3-1-spanish-exploration-and-colonial-society';
const OS34 = 'https://openstax.org/books/us-history/pages/3-4-the-impact-of-colonization';
const OS33 = 'https://openstax.org/books/us-history/pages/3-3-english-settlements-in-america';
const YAWP1 = 'https://www.americanyawp.com/text/01-the-new-world/';
const YAWP2 = 'https://www.americanyawp.com/text/02-colliding-cultures/';
const YAWP3 = 'https://www.americanyawp.com/text/03-british-north-america/';

export const sources: SourceRegistryEntry[] = [
  quote('CO03', 3, {
    text: 'that of Three Millions of Persons, which lived in Hispaniola itself, there is at present but the inconsiderable remnant of scarce Three Hundred.',
    source: 'A Brief Account of the Destruction of the Indies (1689 English translation)',
    who: 'Bartolomé de Las Casas',
    institution: 'Project Gutenberg',
    date: 'Written 1542; printed in Seville 1552; this translation London, 1689',
    url: LASCASAS,
    locator: 'Opening section, on the island of Hispaniola',
    claim: 'A Spanish priest who had once held Native workers himself told Spain’s rulers that Spanish cruelty had nearly destroyed the people of Hispaniola.',
    limits: 'Las Casas wrote to persuade the crown to change its laws, and his population numbers are estimates. This English translation was printed under an anti-Catholic title, and England used books like it to attack Spain.',
  }),
  quote('CO06', 4, {
    text: 'For haveing, protected, favoured, and Imboldned the Indians against his Majesties loyall subjects',
    source: 'Declaration of the People',
    who: 'Nathaniel Bacon',
    institution: 'Constitution Society',
    date: 'July 30, 1676',
    url: BACON,
    locator: 'Fourth charge against Governor William Berkeley',
    claim: 'Bacon accused Virginia’s governor of protecting Native peoples instead of the colony’s settlers.',
    limits: 'This is a list of charges written to justify a rebellion. Old spellings are kept as printed.',
  }),
  quote('CO10', 4, {
    text: 'Bacon’s Rebellion helped to catalyze the creation of a system of racial slavery in the Chesapeake colonies.',
    source: 'U.S. History, 3.3: English Settlements in America',
    who: 'P. Scott Corbett and others',
    institution: 'OpenStax, Rice University',
    date: '2014',
    url: OS33,
    locator: 'Section on Bacon’s Rebellion',
    type: 'SCHOLARLY_SECONDARY_SOURCE',
    claim: 'The authors of an open college textbook argue that Bacon’s Rebellion sped the shift to racial slavery in Virginia and Maryland.',
    limits: 'This is a textbook summary of an argument many historians make. Other evidence, such as the growing English slave trade after 1672, points to further causes.',
    note: 'Checked against the page named in the source link on December 17, 2026. Nothing changed.',
  }),
  quote('CO07', 4, {
    text: 'all children borne in this country shalbe held bond or free only according to the condition of the mother',
    source: 'Negro womens children to serve according to the condition of the mother (Hening, Statutes at Large, vol. 2, p. 170)',
    who: 'Virginia General Assembly',
    institution: 'Encyclopedia Virginia, Virginia Humanities',
    date: 'December 1662',
    url: VA1662,
    locator: 'Act XII',
    claim: 'Virginia made slavery pass from an enslaved mother to her children, reversing the usual English rule that a child’s status followed the father.',
    limits: 'The law shows what lawmakers decided, not how enslaved people lived or resisted. Old spellings are kept as printed.',
  }),
  quote('CO11', 4, {
    text: 'must work hard both early and late for a mess of water gruel and a mouthful of bread and beef',
    source: 'Indentured Servant’s Letter (1623)',
    who: 'Richard Frethorne',
    institution: 'American History Told by Contemporaries, edited by Dan Allosso',
    date: '1623',
    url: 'https://minnstate.pressbooks.pub/ushistory1/chapter/indentured-servants-letter-1623/',
    locator: 'Letter to his father and mother, on food and work',
    claim: 'An indentured servant in Virginia told his parents that he worked long hours on very little food.',
    limits: 'This is one young man’s account, written to persuade his parents to help him. It was a hard year, soon after the war of 1622.',
    note: 'Checked against the page named in the source link on December 18, 2026. Old spellings are kept as printed.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  CO03: q('CO03', 1, sources[0]),
  'co3-1': c(
    'co3-1', 2,
    'OpenStax. U.S. History, 2.1: Portuguese Exploration and Spanish Conquest.',
    'Portuguese Exploration and Spanish Conquest', 'OpenStax, Rice University', 'U.S. History, open textbook',
    'Hernán Cortés entered Tenochtitlán in 1519 and took the emperor Moctezuma hostage. After the Spanish killed Mexica nobles at a festival, an uprising drove them out. Cortés allied with tens of thousands of Native people who resented Aztec rule; the Tlaxcalans gave as many as 200,000 fighters. Smallpox swept the city during the siege and did more to destroy it than Spanish weapons. The Spanish captured the city in August 1521. Malintzin, a Nahua woman given to Cortés, translated for him. Francisco Pizarro captured the Inca emperor Atahualpa in 1532 and executed him in 1533. Hernando de Soto (1539–1542) and Francisco Vásquez de Coronado (1540–1542) searched North America for gold and found none. Gold and silver from the Americas paid for Spain’s golden age.',
    'A college textbook summary.',
    OS21, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'co3-2': c(
    'co3-2', 3,
    'OpenStax. U.S. History, 2.4: New Worlds in the Americas.',
    'New Worlds in the Americas: Labor, Commerce, and the Columbian Exchange', 'OpenStax, Rice University', 'U.S. History, open textbook',
    'Spain granted encomiendas, legal rights to Native labor, to conquistadors who served the crown; in return the Spanish were to teach Catholicism, but in practice the system was ruthless. Many Native people kept their own beliefs or blended them with Catholicism. Bartolomé de Las Casas, a Dominican friar who had once held an encomienda, freed his Native workers in 1515 and pressed for humane treatment; he lobbied for the New Laws to end Native slavery and the encomienda. His account, written in 1542 and published ten years later, gave rise to the Black Legend, which Spain’s rivals used to justify their own colonies. By the mid-1500s enslaved Africans had become an important labor force. Under mercantilism, nations saw wealth as limited and measured in gold and silver; colonies existed to enrich the home country. The silver mountain at Potosí poured wealth into Spain.',
    'A college textbook summary.',
    OS24, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'co3-3': c(
    'co3-3', 4,
    'OpenStax. U.S. History, 3.1: Spanish Exploration and Colonial Society.',
    'Spanish Exploration and Colonial Society', 'OpenStax, Rice University', 'U.S. History, open textbook',
    'In Spanish colonies the Spanish stood atop the social order, with Native peoples and Africans beneath them; both challenged it. Diseases killed far more Native people than swords. The encomienda was later replaced by the repartimiento, which required Native towns to supply workers. In 1565 Pedro Menéndez founded St. Augustine in Florida, the oldest European settlement in the continental United States. The Timucua fell from about 200,000 people to 50,000 by 1590 and about 1,000 by 1700. Santa Fe was settled in 1610. Franciscan priests demanded that the Pueblo give up their beliefs and took the young from their parents; drought and attacks by Apache and Navajo in the 1670s added to the strain. In 1680 Popé led the Pueblo Revolt, which killed more than 400 Spaniards and drove about 2,000 settlers south. The Spanish returned in 1692.',
    'A college textbook summary.',
    OS31, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'co3-4': c(
    'co3-4', 5,
    'The American Yawp. Indigenous America.',
    'Indigenous America', 'The American Yawp', 'Stanford University Press, open textbook',
    'Cortés besieged Tenochtitlán for 85 days while smallpox spread through the city; the Aztec Empire fell to disease, division and about a thousand European soldiers. Smallpox reached the Inca in 1525 and killed the emperor, setting off a war over who would rule. Francisco Pizarro and 168 men took the Inca capital of Cuzco in 1533.',
    'A college textbook chapter written by historians.',
    YAWP1, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'co3-5': c(
    'co3-5', 6,
    'The American Yawp. Colliding Cultures.',
    'Colliding Cultures', 'The American Yawp', 'Stanford University Press, open textbook',
    'In 1598 Juan de Oñate led about 400 settlers, soldiers and missionaries into New Mexico. When the people of Acoma Pueblo resisted, his soldiers killed nearly half of its roughly 1,500 people and punished the survivors harshly. Santa Fe, founded in 1610, became the first permanent European settlement in the Southwest. The Pueblo population fell from as many as 60,000 in 1600 to about 17,000 in 1680.',
    'A college textbook chapter written by historians.',
    YAWP2, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'co3-6': c(
    'co3-6', 7,
    'The American Yawp. British North America.',
    'British North America', 'The American Yawp', 'Stanford University Press, open textbook',
    'Franciscan friars burned Pueblo sacred objects and punished Pueblo religious leaders. Popé, who had been arrested and whipped for sorcery five years before, led the 1680 revolt, which killed 400 Spaniards, including 21 Franciscan priests, and drove 2,000 settlers out of New Mexico. The authors call it perhaps the greatest act of Native resistance in North American history.',
    'A college textbook chapter written by historians.',
    YAWP3, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
  CO06: q('CO06', 1, sources[1]),
  CO07: q('CO07', 2, sources[3]),
  CO10: q('CO10', 7, sources[2]),
  CO11: q('CO11', 8, sources[4]),
  'co4-1': c(
    'co4-1', 3,
    'The American Yawp. Colliding Cultures.',
    'Colliding Cultures', 'The American Yawp', 'Stanford University Press, open textbook',
    'English merchants used joint-stock companies, the ancestors of modern corporations, to found colonies. The Virginia Company’s settlers sailed forty miles up the James River in 1607 and settled at Jamestown, on a peninsula with poor soil and brackish water; most were gentlemen unprepared for the work. Powhatan led nearly 10,000 Algonquian-speaking people who grew corn, beans and squash. During the starving time of 1609–1610 all but sixty settlers died, and by 1616, 80 percent of English migrants to Jamestown had died. In 1614 Pocahontas, Powhatan’s daughter, married John Rolfe. In 1616 Rolfe, using tobacco strains from Trinidad and Guiana, planted Virginia’s first tobacco crop, and exports soared. Most new settlers were young men who came as indentured servants, working for a set number of years in return for their passage. The 1618 headright gave fifty acres to each migrant and fifty more for each passage a settler paid. In 1619 the House of Burgesses, made up of white landowners, first met, and a ship sold twenty Africans to the colonists. On March 22, 1622, Opechancanough’s warriors killed more than 350 colonists, a third of the colony. The first Africans in Virginia could sometimes earn their freedom; Anthony Johnson, from Angola, finished his term and became a prosperous planter.',
    'A college textbook chapter written by historians.',
    YAWP2, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'co4-2': c(
    'co4-2', 4,
    'The American Yawp. British North America.',
    'British North America', 'The American Yawp', 'Stanford University Press, open textbook',
    'Maryland was granted to Cecilius Calvert, Lord Baltimore, who hoped for profit and a haven for fellow Catholics; Protestant and Catholic settlers arrived in 1634, and the colony prospered from tobacco. In the 1660s Virginia and Barbados passed laws making people of African descent slaves for life, and a 1662 Virginia law made a child’s status follow the mother. In 1675–1676 a quarrel with the Doeg grew into war with the Susquehannock. Colonists were pushing onto frontier lands. Governor William Berkeley chose to build forts, which angered frontier settlers, who chose Nathaniel Bacon to lead them. Bacon attacked friendly Native peoples as well as enemies, and accused Berkeley of favoring a small circle and protecting Native peoples. White servants and enslaved Black people fought in both armies after promises of freedom. Bacon died of disease in the fall of 1676, and the rebels surrendered in January 1677. Afterward, Virginia’s leaders improved the lot of poor white colonists while planters turned to enslaved African labor.',
    'A college textbook chapter written by historians.',
    YAWP3, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'co4-3': c(
    'co4-3', 5,
    'OpenStax. U.S. History, 3.4: The Impact of Colonization.',
    'The Impact of Colonization', 'OpenStax, Rice University', 'U.S. History, open textbook',
    'England had no slavery at home, and early English colonists relied on indentured servants; by the late 1600s the Chesapeake relied on enslaved Africans. In 1672 the crown gave the Royal African Company a monopoly on carrying enslaved Africans to English colonies; it carried about 350,000 people over four decades. The English wrote chattel slavery, in which people were owned as property for life, into colonial law. Slavery in West Africa had often been temporary and was usually not passed to children.',
    'A college textbook summary.',
    OS34, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'co4-4': c(
    'co4-4', 6,
    'OpenStax. U.S. History, 3.3: English Settlements in America.',
    'English Settlements in America', 'OpenStax, Rice University', 'U.S. History, open textbook',
    'The Virginia Company of London was a joint-stock company in which investors put up the money and took the risk in hope of profit; Jamestown’s settlers looked for gold instead of growing food. The Powhatan were a confederacy of about thirty Algonquian groups. In 1613 colonists captured Pocahontas, the daughter of the Powhatan leader, and she married John Rolfe; the marriage helped end the First Anglo-Powhatan War in 1614. Virginia began exporting tobacco to England in 1614, which saved the colony. Some 100,000 indentured servants, mostly poor young men, came to the Chesapeake in the 1600s; they usually served five to seven years and could have their terms lengthened as punishment. In 1622 the Powhatan killed almost 350 English, about a third of the settlers, and the English answered by destroying Powhatan villages. English planters on Barbados switched to sugar in the 1640s and came to rely on enslaved Africans; slavery took hold there before it did in the Chesapeake. King Charles I granted Maryland to the Calvert family in 1634, and Cecilius Calvert meant it as a refuge for English Catholics. Bacon’s Rebellion drew Black and white Virginians, especially former indentured servants, who believed the governor blocked their access to frontier land. Bacon led his followers to Jamestown, drove out Governor Berkeley and burned the town; he died of dysentery late in 1676. Afterward wealthy Virginians, alarmed that Black and white servants had joined forces, replaced indentured servants with enslaved Africans, and by 1700 slavery was the main labor system in Virginia and Maryland.',
    'A college textbook summary.',
    OS33, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
