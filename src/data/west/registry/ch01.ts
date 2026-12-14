import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// The West, Chapters 1 and 2.

const NARA = 'National Archives';
const GUADALUPE = 'https://www.archives.gov/milestone-documents/treaty-of-guadalupe-hidalgo';
const LARAMIE = 'https://www.archives.gov/milestone-documents/fort-laramie-treaty';
const PLAINS = 'https://plainshumanities.unl.edu/encyclopedia/doc/egp.na.001.html';
const CALIFORNIOS = 'https://calisphere.org/exhibitions/essay/4/californios/';
const JUNTA = 'https://plainshumanities.unl.edu/encyclopedia/doc/egp.pd.030.html';
const EXCLUSION = 'https://www.archives.gov/milestone-documents/chinese-exclusion-act';
const TWAIN = 'https://www.gutenberg.org/cache/epub/3177/pg3177.txt';
const YICKWO = 'https://www.law.cornell.edu/supremecourt/text/118/356';
const STATE = 'https://history.state.gov/milestones/1866-1898/chinese-immigration';
const ROCK = 'https://www.wyohistory.org/encyclopedia/rock-springs-massacre';
const STANFORD = 'https://chineserailroadworkers.stanford.edu/faqs/';
const YAWP17 = 'https://www.americanyawp.com/text/17-conquering-the-west/';
const EGP = 'Encyclopedia of the Great Plains';

export const sources: SourceRegistryEntry[] = [
  quote('WE01', 1, {
    text: 'shall be maintained and protected in the free enjoyment of their liberty and property',
    source: 'Treaty of Guadalupe Hidalgo',
    who: 'United States and Mexico',
    institution: NARA,
    date: '1848',
    url: GUADALUPE,
    locator: 'Article IX',
    claim: 'The treaty promised to protect Mexicans who stayed in the ceded lands.',
    limits: 'A promise on paper; it does not show what happened later.',
  }),
  quote('WE02', 1, {
    text: 'set apart for the absolute and undisturbed use and occupation of the Indians herein named',
    source: 'Treaty of Fort Laramie',
    who: 'United States and Sioux and Arapaho nations',
    institution: NARA,
    date: '1868',
    url: LARAMIE,
    locator: 'Article II',
    claim: 'The treaty set aside land, including the Black Hills, for the Sioux.',
    limits: 'The United States broke this promise within ten years.',
  }),
  quote('WE03', 2, {
    text: 'the coming of Chinese laborers to this country endangers the good order of certain localities',
    source: 'Chinese Exclusion Act',
    who: 'United States Congress',
    institution: NARA,
    date: 'May 6, 1882',
    url: EXCLUSION,
    locator: 'Opening clause',
    claim: 'The reason Congress gave for shutting out Chinese workers.',
    limits: 'The law states a claim; it offers no proof of it.',
  }),
  quote('WE04', 2, {
    text: 'They are quiet, peaceable, tractable, free from drunkenness, and they are as industrious as the day is long.',
    source: 'Roughing It',
    who: 'Mark Twain',
    institution: 'Project Gutenberg',
    date: '1872',
    url: TWAIN,
    locator: 'Chapter 54',
    claim: 'A white writer’s defense of Chinese residents in Nevada.',
    limits: 'Praise that still treats a whole people as one type.',
  }),
  quote('WE05', 2, {
    text: 'with an evil eye and an unequal hand',
    source: 'Yick Wo v. Hopkins',
    who: 'Supreme Court of the United States',
    institution: 'Legal Information Institute',
    date: '1886',
    url: YICKWO,
    locator: 'Opinion of the Court',
    claim: 'A fair-looking law applied unfairly can violate equal protection.',
    limits: 'The ruling did not touch the Exclusion Act.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  WE01: q('WE01', 1, sources[0]),
  WE02: q('WE02', 2, sources[1]),
  'we1-1': c('we1-1', 3, 'Encyclopedia of the Great Plains. Native Americans.', 'Native Americans', EGP, 'University of Nebraska', 'Plains peoples lived in many ways, including bison hunting, farming, trading and raiding. In the 1850s many groups signed treaties that gave up lands and kept small reservations.', 'A survey essay about the Great Plains.', PLAINS),
  'we1-2': c('we1-2', 4, 'Calisphere. Californios.', 'Californios', 'University of California', 'Calisphere exhibition essay', 'California’s Native population fell from about 150,000 in 1848 to 30,000 twelve years later amid Gold Rush violence, and an 1850 state law let white Americans and Californios keep Native people as indentured servants. Eight Californios helped write the 1849 state constitution, but their political power declined with their land. The treaty promised Californios citizenship and property, but informal Mexican land grants were hard to prove. Miners, squatters and settlers overran their land, and fees and taxes ruined many. The Peralta family lost all but 700 of 49,000 acres. A 1850 tax of 20 dollars a month targeted Latin American miners.', 'An exhibition essay.', CALIFORNIOS),
  'we1-3': c('we1-3', 5, 'Encyclopedia of the Great Plains. Junta de Indignación.', 'Junta de Indignación', EGP, 'University of Nebraska', 'Hispanos stayed the majority in New Mexico Territory. They faced pressure to become Americanized and held mass protest meetings, including to keep communal lands.', 'A short entry on one form of protest.', JUNTA),
  'we1-4': c('we1-4', 6, 'The American Yawp. The West.', 'The West', 'The American Yawp', 'Stanford University Press, open textbook', 'Plains peoples moved across the Great Plains in a large yearly cycle to hunt buffalo, raid enemies and trade goods. American settlement, railroad building and mining clashed with that way of life. After the Civil War the federal government pushed harder to confine Native nations on reservations.', 'A college textbook summary.', YAWP17, 'SCHOLARLY_SECONDARY_SOURCE'),
  WE03: q('WE03', 1, sources[2]),
  WE04: q('WE04', 2, sources[3]),
  WE05: q('WE05', 3, sources[4]),
  'we2-1': c('we2-1', 4, 'Office of the Historian. Chinese Immigration and the Chinese Exclusion Acts.', 'Chinese Immigration and the Chinese Exclusion Acts', 'U.S. Department of State', 'history.state.gov, retired article', 'Most Chinese laborers came to send money home to their families and had to repay loans from the merchants who paid their passage, which left them little choice but to accept whatever wages they could get. Some became business owners. Critics spread tales about Chinatowns, and some made openly racist arguments. From the 1850s to the 1870s California required special licenses for Chinese businesses and workers and barred them from citizenship; the 1868 Burlingame Treaty let the federal government undo some of these laws. In 1879 President Hayes vetoed a bill limiting Chinese arrivals to fifteen per ship. Chinese workers came from the 1850s to mine, farm, work in factories and build railroads. Many white workers resented them for working for low pay, and California passed laws aimed at them.', 'A retired summary article.', STATE),
  'we2-2': c('we2-2', 5, 'WyoHistory.org. The Rock Springs Massacre.', 'The Rock Springs Massacre', 'Wyoming State Historical Society', 'WyoHistory.org', 'The Union Pacific owned the Rock Springs coal mines and cut miners’ pay; after strikes in 1875 and 1884 it hired Chinese miners willing to work for less. By 1885 nearly 600 Chinese and 300 white miners worked there. White miners, who had joined the Knights of Labor, resented the low wages. On September 2, 1885, a fight in a mine led a mob of 100 to 150 armed white men to attack Chinatown. In 1885 white miners in Rock Springs killed 28 Chinese and burned their homes. Sixteen miners were arrested and released on bail, but no one was charged. Federal troops stayed for years.', 'A state history article.', ROCK),
  'we2-3': c('we2-3', 6, 'National Archives. Chinese Exclusion Act.', 'Chinese Exclusion Act', NARA, 'National Archives, Milestone Documents', 'The 1882 law banned Chinese laborers for ten years. It was the first major law limiting immigration. Congress extended it in 1892, made it permanent in 1902 and repealed it in 1943.', 'An archive summary and transcript.', EXCLUSION),
  'we2-5': c('we2-5', 8, 'Chinese Railroad Workers in North America Project, Stanford University. Key Questions.', 'Key Questions', 'Stanford University', 'chineserailroadworkers.stanford.edu', 'Between 10,000 and 12,000 Chinese worked on the Central Pacific at any one time. The company kept no record of deaths. Estimates range from 50 to more than 1,000; one 1870 newspaper counted the bones of about 1,200 sent home to China.', 'A research project summary. The true number is unknown.', STANFORD, 'SCHOLARLY_SECONDARY_SOURCE'),
  'we2-4': c('we2-4', 7, 'Legal Information Institute. Yick Wo v. Hopkins.', 'Yick Wo v. Hopkins', 'Supreme Court of the United States', 'law.cornell.edu', 'San Francisco officials refused laundry permits to Chinese owners while granting them to others, and the Court ruled this unequal treatment unconstitutional.', 'The court’s own opinion.', YICKWO, 'PRIMARY_SOURCE'),
};
