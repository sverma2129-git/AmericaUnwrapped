import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// The Progressive Era, Chapters 3 and 4.

const AMEND17 = 'https://www.archives.gov/milestone-documents/17th-amendment';
const BALLOT = 'https://ballotpedia.org/History_of_initiative_and_referendum_in_the_U.S.';
const COMMISSION = 'https://www.encyclopedia.com/history/dictionaries-thesauruses-pictures-and-press-releases/commission-government';
const KEATING = 'https://www.archives.gov/milestone-documents/keating-owen-child-labor-act';
const LAFOLLETTE = 'https://www.encyclopedia.com/people/history/us-history-biographies/robert-marion-la-follette';
const NAACP = 'https://www.naacp.org/about/our-history';
const SENATE = 'https://www.senate.gov/artandhistory/history/common/briefing/Direct_Election_Senators.htm';
const SOULS = 'https://www.gutenberg.org/cache/epub/408/pg408.txt';
const YAWP20 = 'https://www.americanyawp.com/text/20-the-progressive-era/';

export const sources: SourceRegistryEntry[] = [
  quote('PE06', 3, {
    text: 'Senators shall be elected by the people of the several States',
    source: 'Seventeenth Amendment',
    who: 'United States Congress',
    institution: 'National Archives',
    date: '1913',
    url: AMEND17,
    locator: 'Joint resolution title',
    claim: 'The amendment moved the choice of senators from state legislatures to voters.',
    limits: 'The title of the resolution, not the full text.',
  }),
  quote('PE07', 3, {
    text: 'the life of men and women is so cheap and property is so sacred',
    source: 'Speech after the Triangle fire, quoted in The American Yawp',
    who: 'Rose Schneiderman',
    institution: 'The American Yawp',
    date: '1911',
    url: YAWP20,
    locator: 'Section II',
    type: 'SCHOLARLY_SECONDARY_SOURCE',
    claim: 'A former Triangle worker blamed the fire on a system that valued property over lives.',
    limits: 'The words reach us through a textbook.',
  }),
  quote('PE08', 4, {
    text: 'The problem of the twentieth century is the problem of the color-line',
    source: 'The Souls of Black Folk',
    who: 'W. E. B. Du Bois',
    institution: 'Project Gutenberg',
    date: '1903',
    url: SOULS,
    locator: 'Chapter 2',
    claim: 'Du Bois named race as the central problem of the new century.',
    limits: 'One scholar’s argument, written to persuade.',
  }),
  quote('PE09', 4, {
    text: 'Persistent manly agitation is the way to liberty.',
    source: 'Niagara Movement declaration, quoted in The American Yawp',
    who: 'Niagara Movement',
    institution: 'The American Yawp',
    date: '1905',
    url: YAWP20,
    locator: 'Section VI',
    type: 'SCHOLARLY_SECONDARY_SOURCE',
    claim: 'Du Bois and his allies called for open, steady protest for equal rights.',
    limits: 'The words reach us through a textbook.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  PE06: q('PE06', 1, sources[0]),
  PE07: q('PE07', 2, sources[1]),
  PE08: q('PE08', 1, sources[2]),
  PE09: q('PE09', 2, sources[3]),
  'pe3-1': c('pe3-1', 3, 'The American Yawp. The Progressive Era.', 'The Progressive Era', 'The American Yawp', 'Stanford University Press, open textbook', 'In 1911 a fire at the Triangle Shirtwaist Factory in New York killed 146 workers, most of them young women. Doors had been locked. The doors had been chained shut to stop unauthorized breaks, the fire ladder collapsed, and women jumped from the ten-story building; 71 workers were injured and 146 died. A year earlier the workers had struck for union recognition, higher wages and better safety, and the owners called in police to break the strike. Owners Max Blanck and Isaac Harris were tried for manslaughter and acquitted after less than two hours. Events like the fire convinced many Americans of the need for reform.', 'A college textbook summary.', YAWP20, 'SCHOLARLY_SECONDARY_SOURCE'),
  'pe3-2': c('pe3-2', 4, 'Dictionary of American History. Commission Government.', 'Commission Government', 'Encyclopedia.com', 'Dictionary of American History, via Encyclopedia.com', 'After a hurricane wrecked Galveston, Texas, in 1900, a small elected commission took over the city in 1901. By the end of 1914, 383 cities used commissions. Reformers then turned to hiring expert city managers.', 'A reference summary.', COMMISSION),
  'pe3-3': c('pe3-3', 5, 'Ballotpedia. History of initiative and referendum in the U.S.', 'History of initiative and referendum', 'Ballotpedia', 'Ballotpedia', 'In 1898 South Dakota became the first state to let voters pass laws by initiative and referendum. Oregon approved both by an 11 to 1 margin in 1902.', 'A nonprofit reference site.', BALLOT),
  'pe3-4': c('pe3-4', 6, 'Encyclopedia.com. Robert Marion La Follette.', 'Robert Marion La Follette', 'Encyclopedia.com', 'Encyclopedia.com', 'Robert La Follette became governor of Wisconsin in 1901. He served in the Senate from 1906 to 1925.', 'A reference summary.', LAFOLLETTE),
  'pe3-7': c('pe3-7', 9, 'Wisconsin Public Radio. How the Primary Election Came to Wisconsin.', 'How the Primary Election Came to Wisconsin', 'Wisconsin Public Radio', 'wpr.org', 'La Follette’s supporters in the legislature forced a referendum on the direct primary. In November 1904, Wisconsin voters approved primary elections for state offices. The first primary was held in 1906.', 'A public radio history feature.', 'https://www.wpr.org/history/how-primary-election-came-wisconsin'),
  'pe3-5': c('pe3-5', 7, 'U.S. Senate. Direct Election of Senators.', 'Direct Election of Senators', 'U.S. Senate', 'Senate Historical Office', 'State legislatures deadlocked 45 times over Senate seats between 1891 and 1905. Oregon began choosing senators by popular vote in 1907. The Seventeenth Amendment was ratified on April 8, 1913.', 'An official history page.', SENATE),
  'pe3-6': c('pe3-6', 8, 'National Archives. Keating-Owen Child Labor Act.', 'Keating-Owen Child Labor Act', 'National Archives', 'Milestone Documents', 'The 1916 Keating-Owen Act limited child labor in goods shipped between states. In 1918 the Supreme Court struck it down in Hammer v. Dagenhart.', 'An archives summary.', KEATING),
  'pe3-8': c('pe3-8', 10, 'Encyclopaedia Britannica. Frederick W. Taylor.', 'Frederick W. Taylor', 'Encyclopaedia Britannica', 'britannica.com', 'Taylor, an engineer, did well-known experiments in shoveling and pig-iron handling at Bethlehem Steel and promoted scientific management. The Principles of Scientific Management was published in 1911, and in 1912 he testified before a special House committee on his system of shop management.', 'A reference entry.', 'https://www.britannica.com/biography/Frederick-W-Taylor', 'SCHOLARLY_SECONDARY_SOURCE'),
  'pe3-9': c('pe3-9', 11, 'Office of the Historian, U.S. Department of State. The Immigration Act of 1924 (The Johnson-Reed Act).', 'The Immigration Act of 1924', 'Office of the Historian, U.S. Department of State', 'U.S. Department of State, Milestones series', 'The Immigration Act of 1917 required immigrants over 16 to pass a reading test in any language, raised the tax on new arrivals and barred people born in an Asiatic Barred Zone, except Japanese and Filipinos. Senator William P. Dillingham, an immigration expert, then proposed quotas of three percent of each nationality’s foreign-born population in the 1910 census, about 350,000 visas a year. Wilson stopped it with a pocket veto, and Congress passed it in a special session called by President Harding in 1921. The 1924 act cut quotas to two percent of the 1890 count and shut out immigrants from Asia.', 'The State Department has retired this series and no longer updates it.', 'https://history.state.gov/milestones/1921-1936/immigration-act'),
  'pe4-1': c('pe4-1', 3, 'The American Yawp. The Progressive Era.', 'The Progressive Era', 'The American Yawp', 'Stanford University Press, open textbook', 'Southern states used poll taxes, literacy tests and white primaries to keep Black men from voting. In 1900 Alabama had 121,159 literate Black men of voting age, but only 3,742 were registered.', 'A college textbook summary.', YAWP20, 'SCHOLARLY_SECONDARY_SOURCE'),
  'pe4-2': c('pe4-2', 4, 'The American Yawp. The Progressive Era.', 'The Progressive Era', 'The American Yawp', 'Stanford University Press, open textbook', 'Booker T. Washington built Tuskegee Institute around job training and wrote Up from Slavery in 1901. He was praised as a leader and criticized for accepting segregation in public.', 'A college textbook summary.', YAWP20, 'SCHOLARLY_SECONDARY_SOURCE'),
  'pe4-3': c('pe4-3', 5, 'The American Yawp. The Progressive Era.', 'The Progressive Era', 'The American Yawp', 'Stanford University Press, open textbook', 'W. E. B. Du Bois became the first Black American to earn a Harvard PhD, in 1895. He attacked Washington in The Souls of Black Folk in 1903 and edited the NAACP magazine The Crisis from 1909 to 1934.', 'A college textbook summary.', YAWP20, 'SCHOLARLY_SECONDARY_SOURCE'),
  'pe4-4': c('pe4-4', 6, 'NAACP. Our History.', 'Our History', 'NAACP', 'NAACP', 'Anti-Black violence, especially lynching, was common, and a deadly race riot in Springfield, Illinois, in 1908 was the tipping point. A group of white reformers issued a call for a meeting on racial justice; some 60 people signed it, released on the centennial of Lincoln’s birth. The NAACP was founded on February 12, 1909. Du Bois, Ida B. Wells-Barnett and Mary Church Terrell signed the call.', 'The organization’s own history.', NAACP),
  'pe4-5': c('pe4-5', 7, 'The American Yawp. The Progressive Era.', 'The Progressive Era', 'The American Yawp', 'Stanford University Press, open textbook', 'Many progressives saw disfranchisement and segregation as reforms. The Supreme Court struck down grandfather clauses in 1915.', 'A college textbook summary.', YAWP20, 'SCHOLARLY_SECONDARY_SOURCE'),
  'pe4-6': c('pe4-6', 8, 'The American Yawp. The Progressive Era.', 'The Progressive Era', 'The American Yawp', 'Stanford University Press, open textbook', 'Between 1895 and 1908 Southern states wrote new constitutions with voting barriers that looked color-blind but let local officials turn away Black voters. Six states added grandfather clauses, which let anyone vote whose grandfather could vote in 1867, so poor white men kept the vote. Each Southern state barred Black voters from the Democratic primary, the only contest that mattered in much of the South. Louisiana had 130,000 Black voters in 1896; only 5,320 voted in 1900. Plessy v. Ferguson (1896) allowed segregation if facilities were separate but equal, which in practice they almost never were. Booker T. Washington was born into slavery in Virginia in 1856. He believed job skills would bring Black Americans economic independence even under Jim Crow, and in his 1895 Atlanta speech he urged them to improve their lives within segregation. White donors such as Andrew Carnegie funded Tuskegee. Du Bois urged Black Americans to make no compromises and to demand equal rights under the law.', 'A college textbook summary.', YAWP20, 'SCHOLARLY_SECONDARY_SOURCE'),
};
