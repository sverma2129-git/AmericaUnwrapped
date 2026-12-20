import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Contact and colonies, Chapters 1 and 2.

const DIAZ = 'https://www.gutenberg.org/cache/epub/32474/pg32474.txt';
const JOURNAL = 'https://www.gutenberg.org/cache/epub/18571/pg18571.txt';
const OS11 = 'https://openstax.org/books/us-history/pages/1-1-the-americas';
const OS21 = 'https://openstax.org/books/us-history/pages/2-1-portuguese-exploration-and-spanish-conquest';
const OS24 = 'https://openstax.org/books/us-history/pages/2-4-new-worlds-in-the-americas-labor-commerce-and-the-columbian-exchange';
const OS34 = 'https://openstax.org/books/us-history/pages/3-4-the-impact-of-colonization';
const YAWP1 = 'https://www.americanyawp.com/text/01-the-new-world/';

export const sources: SourceRegistryEntry[] = [
  quote('CO01', 1, {
    text: 'Indeed, many of our men believed what they saw was a mere dream.',
    source: 'The Memoirs of the Conquistador Bernal Diaz del Castillo, Volume 1',
    who: 'Bernal Díaz del Castillo',
    institution: 'Project Gutenberg',
    date: 'Finished February 26, 1568; this translation 1844',
    url: DIAZ,
    locator: 'Chapter 87, the march into the Valley of Mexico',
    claim: 'A Spanish soldier recalled how Cortés’s men reacted when they first saw the cities of the Valley of Mexico in 1519.',
    limits: 'Díaz finished his history in 1568, almost fifty years later, when he was about seventy. He wrote from notes and memory, partly to correct another historian and to claim his place as an eyewitness. This is John Ingram Lockhart’s 1844 English translation.',
  }),
  quote('CO02', 2, {
    text: 'They should be good servants and intelligent, for I observed that they quickly took in what was said to them, and I believe that they would easily be made Christians, as it appeared to me that they had no religion.',
    source: 'Journal of the first voyage, entry for October 12, 1492',
    who: 'Christopher Columbus',
    institution: 'Project Gutenberg, in The Northmen, Columbus and Cabot, 985–1503 (1906)',
    date: 'October 12, 1492',
    url: JOURNAL,
    locator: 'Journal of the First Voyage, Friday, 12th of October',
    claim: 'On the day he landed, Columbus judged the Taíno by how useful they could be as workers and converts.',
    limits: 'The original journal is lost. This text comes from Bartolomé de Las Casas’s shortened copy, in Clements Markham’s English translation.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  CO01: q('CO01', 1, sources[0]),
  'co1-1': c(
    'co1-1', 2,
    'OpenStax. U.S. History, 1.1: The Americas.',
    'The Americas', 'OpenStax, Rice University', 'U.S. History, open textbook',
    'Most Native origin stories say Native nations have always lived in the Americas, while some scholars think people crossed a land bridge from Asia 9,000 to 15,000 years ago or came by water. About 10,000 years ago people began to farm, and maize was domesticated in Mesoamerica by 5000 BCE. The Mexica (Aztec) began Tenochtitlán in 1325; by 1519 it had more than 200,000 people, aqueducts, markets and floating gardens, and took tribute from nearby peoples. Rulers and priests carried out human sacrifice. The Inca built roads across the Andes, kept records with knotted strings called quipu and required labor called the mita. North American societies were mostly smaller. Pueblo peoples built many-storied towns, and Cahokia near St. Louis had more than 10,000 people around 1100 CE. In the eastern woodlands women farmed corn, beans and squash and often chose and advised leaders. Native peoples generally did not own land privately; Europeans saw land as private property.',
    'A college textbook summary.',
    OS11, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'co1-2': c(
    'co1-2', 3,
    'The American Yawp. Indigenous America.',
    'Indigenous America', 'The American Yawp', 'Stanford University Press, open textbook',
    'Native Americans spoke hundreds of languages and built thousands of cultures, some settled and some following seasonal moves. Maize supported the hemisphere’s first settled population around 1200 BCE and spread across North America. Chaco Canyon held as many as 15,000 people between 900 and 1300 CE, and Pueblo Bonito rose five stories; a fifty-year drought began in 1130. Cahokia peaked at 10,000 to 30,000 people; no city north of Mexico matched it until after the American Revolution, and its Monks Mound was larger at the base than the pyramids of Egypt. Seashells traveled more than a thousand miles to reach it, and it collapsed by 1300. Many Native cultures traced family through the mother; among the Lenape a husband joined his wife’s clan, and women held authority over farming and households. The right to use land did not mean the right to own it forever.',
    'A college textbook chapter written by historians.',
    YAWP1, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
  CO02: q('CO02', 1, sources[1]),
  'co2-1': c(
    'co2-1', 2,
    'OpenStax. U.S. History, 2.1: Portuguese Exploration and Spanish Conquest.',
    'Portuguese Exploration and Spanish Conquest', 'OpenStax, Rice University', 'U.S. History, open textbook',
    'In the 1400s Portuguese sailors pushed along the coast of Africa, and by 1492 they had reached its southern tip. Portugal colonized Atlantic islands, joined the African slave trade and used enslaved Africans to grow sugar. Ferdinand and Isabella united Spain and completed the Reconquista in 1492; they wanted to spread Catholicism and gain an edge over Portugal. Experts said Columbus’s estimate of the Atlantic’s width was far too low. He landed in the Bahamas on October 12, 1492, and called the Taíno “Indios.” His 1493 letter, written to win royal favor, spread excitement across Europe. In 1494 the Treaty of Tordesillas drew a north-to-south line; Spain gained lands west of it and Portugal lands east of it, including Brazil. A 1507 map named the land America after Amerigo Vespucci.',
    'A college textbook summary.',
    OS21, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'co2-2': c(
    'co2-2', 3,
    'The American Yawp. Indigenous America.',
    'Indigenous America', 'The American Yawp', 'Stanford University Press, open textbook',
    'Sailing west to Asia would let Europeans avoid Italian or Portuguese middlemen. Columbus underestimated the size of the globe by two thirds; two continents lay in his path, and he landed after two months at sea. The Taíno grew corn, yams and cassava. Columbus returned to Spain with a dozen captured Taíno and promised the crown gold and enslaved workers; his second voyage had seventeen ships and more than a thousand men. Native Americans lacked immunity to smallpox, typhus, influenza, measles and other diseases, and some scholars estimate that as much as 90 percent of the population of the Americas died within a century and a half of contact. American crops reshaped Old World farming and helped set off a worldwide population boom, and horses changed life on the Plains.',
    'A college textbook chapter written by historians.',
    YAWP1, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'co2-3': c(
    'co2-3', 4,
    'OpenStax. U.S. History, 2.4: New Worlds in the Americas.',
    'New Worlds in the Americas: Labor, Commerce, and the Columbian Exchange', 'OpenStax, Rice University', 'U.S. History, open textbook',
    'The Columbian Exchange carried plants, animals and diseases across the Atlantic in both directions. Sugar became the most valuable crop of the Atlantic world. Tobacco, unknown in Europe before 1492, became the first truly global trade good by the 1590s, and Europeans learned to drink chocolate from cacao. On his second voyage Columbus brought pigs, horses, cows and chickens to the Caribbean. Chickenpox, measles, mumps and smallpox killed huge numbers of Native people and wiped out some groups entirely.',
    'A college textbook summary.',
    OS24, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'co2-4': c(
    'co2-4', 5,
    'OpenStax. U.S. History, 3.4: The Impact of Colonization.',
    'The Impact of Colonization', 'OpenStax, Rice University', 'U.S. History, open textbook',
    'Along the New England coast, epidemics from 1616 to 1618 killed 75 percent of the Native people, and in the 1630s half the Huron and Iroquois around the Great Lakes died of smallpox. The old and the young died most, taking knowledge and the future with them. Some Native peoples fought “mourning wars” to take captives who would replace their dead.',
    'A college textbook summary.',
    OS34, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
