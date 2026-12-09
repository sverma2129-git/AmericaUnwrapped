import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// The West, Chapters 5 and 6.

const NARA = 'National Archives';
const TWAIN = 'https://www.gutenberg.org/cache/epub/3177/pg3177.txt';
const BIERSTADT = 'https://americanart.si.edu/artist/albert-bierstadt-410';
const SHOW = 'https://centerofthewest.org/learn/western-essays/wild-west-shows/';
const TURNER = 'https://en.wikisource.org/wiki/The_Significance_of_the_Frontier_in_American_History';
const PLAINS = 'https://plainshumanities.unl.edu/encyclopedia/doc/egp.na.001.html';
const WAR = 'https://plainshumanities.unl.edu/encyclopedia/doc/egp.war.001.html';
const BISON = 'https://www.smithsonianmag.com/history/where-the-buffalo-no-longer-roamed-3067904/';
const BIGHORN = 'https://plainshumanities.unl.edu/encyclopedia/doc/egp.war.025.html';
const JOSEPH = 'https://teachingamericanhistory.org/document/i-will-fight-no-more-forever/';
const PRATT = 'https://teachingamericanhistory.org/document/the-advantages-of-mingling-indians-with-whites/';
const DAWES = 'https://www.archives.gov/milestone-documents/dawes-act';
const KNEE = 'https://plainshumanities.unl.edu/encyclopedia/doc/egp.war.056';
const EGP = 'Encyclopedia of the Great Plains';

export const sources: SourceRegistryEntry[] = [
  quote('WE09', 5, {
    text: 'Up to our own day American history has been in a large degree the history of the colonization of the Great West.',
    source: 'The Significance of the Frontier in American History',
    who: 'Frederick Jackson Turner',
    institution: 'Wikisource',
    date: 'July 12, 1893',
    url: TURNER,
    locator: 'Opening section',
    claim: 'Turner’s main claim about the West.',
    limits: 'It gives little room to Native peoples, Mexicans, Asians or women.',
  }),
  quote('WE10', 5, {
    text: 'the frontier has gone, and with its going has closed the first period of American history.',
    source: 'The Significance of the Frontier in American History',
    who: 'Frederick Jackson Turner',
    institution: 'Wikisource',
    date: 'July 12, 1893',
    url: TURNER,
    locator: 'Closing sentence',
    claim: 'Turner said the frontier era had ended.',
    limits: 'Many people kept claiming western land after this date.',
  }),
  quote('WE11', 6, {
    text: 'From where the sun now stands I will fight no more forever.',
    source: 'I Will Fight No More Forever',
    who: 'Chief Joseph',
    institution: 'Teaching American History',
    date: 'October 5, 1877',
    url: JOSEPH,
    locator: 'Closing sentence',
    claim: 'The words reported from Joseph’s surrender.',
    limits: 'Known through a translated version printed later.',
  }),
  quote('WE12', 6, {
    text: 'Kill the Indian in him, and save the man.',
    source: 'The Advantages of Mingling Indians with Whites',
    who: 'Richard Henry Pratt',
    institution: 'Teaching American History',
    date: '1892',
    url: PRATT,
    locator: 'Opening of the speech',
    claim: 'The goal of the boarding school movement, in its founder’s words.',
    limits: 'Pratt’s own view; Native families did not choose this goal.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  WE09: q('WE09', 1, sources[0]),
  WE10: q('WE10', 2, sources[1]),
  'we5-1': c('we5-1', 3, 'Mark Twain. Roughing It.', 'Roughing It', 'Mark Twain', 'Project Gutenberg', 'Twain’s 1872 book told comic stories of his years in Nevada and the Far West.', 'A memoir that stretches the truth for humor.', TWAIN, 'PRIMARY_SOURCE'),
  'we5-2': c('we5-2', 4, 'Smithsonian American Art Museum. Albert Bierstadt.', 'Albert Bierstadt', 'Smithsonian American Art Museum', 'americanart.si.edu', 'Albert Bierstadt first traveled West in 1859. His paintings show an idealized view of the American wilderness, and his work sold for high prices.', 'A short artist biography.', BIERSTADT),
  'we5-3': c('we5-3', 5, 'Buffalo Bill Center of the West. Wild West Shows.', 'Wild West Shows', 'Paul Fees', 'Buffalo Bill Center of the West', 'Buffalo Bill’s Wild West opened in Omaha in 1883 and began a kind of show that thrived for three decades, with riding, shooting, battle scenes and stagecoach attacks.', 'A museum essay.', SHOW),
  'we5-4': c('we5-4', 6, 'Frederick Jackson Turner. The Significance of the Frontier in American History.', 'The Significance of the Frontier', 'Frederick Jackson Turner', 'Wikisource', 'In 1893 Turner argued that the frontier had shaped American character and democracy. He began from a census statement that there was no longer a clear frontier line.', 'The argument itself, not a test of it.', TURNER, 'PRIMARY_SOURCE'),
  WE11: q('WE11', 1, sources[2]),
  WE12: q('WE12', 2, sources[3]),
  'we6-1': c('we6-1', 3, 'Encyclopedia of the Great Plains. War.', 'War', EGP, 'University of Nebraska', 'In 1864 Colorado volunteers massacred at least 150 Southern Cheyennes and Arapahos at Sand Creek, most of them women, children and older people.', 'A survey essay.', WAR),
  'we6-2': c('we6-2', 4, 'Smithsonian Magazine. Where the Buffalo No Longer Roamed.', 'Where the Buffalo No Longer Roamed', 'Smithsonian Magazine', 'smithsonianmag.com', 'Tens of millions of buffalo were nearly wiped out in a slaughter that the railroad made possible. Army leaders targeted the food supply of Plains nations.', 'A magazine article.', BISON),
  'we6-3': c('we6-3', 5, 'Encyclopedia of the Great Plains. Battle of the Little Bighorn.', 'Battle of the Little Bighorn', EGP, 'University of Nebraska', 'Gold was confirmed in the Black Hills in 1874 and miners moved in. In June 1876 Lakota and Cheyenne warriors destroyed Custer’s command. Army reprisals then confined most Lakotas and Cheyennes to the reservation.', 'A reference entry.', BIGHORN),
  'we6-4': c('we6-4', 6, 'Teaching American History. I Will Fight No More Forever.', 'Introduction to Chief Joseph’s surrender', 'Teaching American History', 'teachingamericanhistory.org', 'The Nez Perce were forced from the Wallowa Valley. In 1877 they left their reservation and tried to reach Canada.', 'An editor’s introduction.', JOSEPH),
  'we6-5': c('we6-5', 7, 'National Archives. Dawes Act.', 'Dawes Act', NARA, 'National Archives, Milestone Documents', 'The 1887 law broke reservations held in common into plots for individuals, hoping that Native people would farm and take up white ways.', 'An archive summary and transcript.', DAWES),
  'we6-6': c('we6-6', 8, 'Encyclopedia of the Great Plains. Native Americans.', 'Native Americans', EGP, 'University of Nebraska', 'Leftover reservation land was sold as surplus. Indian boarding schools banned Native languages and religions. Plains peoples kept adapting and working to keep their cultures.', 'A survey essay.', PLAINS),
  'we6-7': c('we6-7', 9, 'Encyclopedia of the Great Plains. Wounded Knee Massacre.', 'Wounded Knee Massacre', EGP, 'University of Nebraska', 'Officials feared the Ghost Dance and troops were sent in. On December 29, 1890, soldiers killed more than 250 Lakotas, many of them women and children.', 'A reference entry.', KNEE),
};
