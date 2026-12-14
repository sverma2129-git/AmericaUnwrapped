import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// The Progressive Era, Chapters 1 and 2.

const ADDAMS = 'https://www.gutenberg.org/cache/epub/1325/pg1325.txt';
const AMEND19 = 'https://www.archives.gov/milestone-documents/19th-amendment';
const ASL = 'https://www.encyclopedia.com/history/united-states-and-canada/us-history/anti-saloon-league';
const HINE = 'https://www.archives.gov/education/lessons/hine-photos';
const MUCKRAKE = 'https://www.americanrhetoric.com/speeches/teddyrooseveltmuckrake.htm';
const PROHIB = 'https://www.encyclopedia.com/history/united-states-and-canada/us-history/prohibition';
const STEFFENS = 'https://www.gutenberg.org/cache/epub/54710/pg54710.txt';
const SUFFRAGE = 'https://www.archives.gov/education/lessons/woman-suffrage';
const YAWP20 = 'https://www.americanyawp.com/text/20-the-progressive-era/';

export const sources: SourceRegistryEntry[] = [
  quote('PE01', 1, {
    text: 'The misgovernment of the American people is misgovernment by the American people.',
    source: 'The Shame of the Cities',
    who: 'Lincoln Steffens',
    institution: 'Project Gutenberg',
    date: '1904',
    url: STEFFENS,
    locator: 'Introduction',
    claim: 'A muckraker’s claim that voters shared the blame for corrupt city government.',
    limits: 'Steffens wrote to stir readers, and he chose cities with the worst records.',
  }),
  quote('PE02', 1, {
    text: 'the dependence of classes on each other is reciprocal',
    source: 'Twenty Years at Hull-House',
    who: 'Jane Addams',
    institution: 'Project Gutenberg',
    date: '1910',
    url: ADDAMS,
    locator: 'Chapter 5',
    claim: 'Addams explained why she opened a settlement house among Chicago’s poor.',
    limits: 'Addams wrote this memoir twenty years later, and it presents her work in a good light.',
  }),
  quote('PE03', 1, {
    text: 'The men with the muck rakes are often indispensable to the well being of society',
    source: 'The Man with the Muck-Rake',
    who: 'Theodore Roosevelt',
    institution: 'American Rhetoric',
    date: 'April 14, 1906',
    url: MUCKRAKE,
    locator: 'Speech text',
    claim: 'The president who named the muckrakers praised them but warned them not to go too far.',
    limits: 'A transcript; Roosevelt used the name partly as a criticism.',
  }),
  quote('PE04', 2, {
    text: 'The right of citizens of the United States to vote shall not be denied or abridged by the United States or by any State on account of sex.',
    source: 'Nineteenth Amendment',
    who: 'United States Congress',
    institution: 'National Archives',
    date: 'June 4, 1919',
    url: AMEND19,
    locator: 'Transcript',
    claim: 'The amendment that barred denying the vote because of sex.',
    limits: 'The amendment did not stop states from keeping most Black women in the South from voting.',
  }),
  quote('PE05', 2, {
    text: 'The worker must have bread, but she must have roses, too.',
    source: 'Speech quoted in The American Yawp',
    who: 'Rose Schneiderman',
    institution: 'The American Yawp',
    date: '1912',
    url: YAWP20,
    locator: 'Section III',
    type: 'SCHOLARLY_SECONDARY_SOURCE',
    claim: 'A labor leader said working women wanted a decent life, not just survival.',
    limits: 'The words reach us through a textbook.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  PE01: q('PE01', 1, sources[0]),
  PE02: q('PE02', 2, sources[1]),
  PE03: q('PE03', 3, sources[2]),
  PE04: q('PE04', 1, sources[3]),
  PE05: q('PE05', 2, sources[4]),
  'pe1-1': c('pe1-1', 4, 'The American Yawp. The Progressive Era.', 'The Progressive Era', 'The American Yawp', 'Stanford University Press, open textbook', 'Reporters whom Theodore Roosevelt called muckrakers exposed corruption and poverty in magazines such as McClure’s. Jacob Riis’s 1890 book helped bring housing reform to New York and other cities.', 'A college textbook summary.', YAWP20, 'SCHOLARLY_SECONDARY_SOURCE'),
  'pe1-2': c('pe1-2', 5, 'The American Yawp. The Progressive Era.', 'The Progressive Era', 'The American Yawp', 'Stanford University Press, open textbook', 'The social gospel urged Christians to save society, not only souls. Charles Sheldon’s 1896 novel In His Steps asked readers what Jesus would do. Walter Rauschenbusch preached the social gospel after serving a church in Hell’s Kitchen.', 'A college textbook summary.', YAWP20, 'SCHOLARLY_SECONDARY_SOURCE'),
  'pe1-3': c('pe1-3', 6, 'The American Yawp. The Progressive Era.', 'The Progressive Era', 'The American Yawp', 'Stanford University Press, open textbook', 'Jane Addams and Ellen Gates Starr founded Hull House in Chicago in 1889. It ran a nursery, a kindergarten and classes. Florence Kelley and Addams pushed for laws limiting the hours of women and children.', 'A college textbook summary.', YAWP20, 'SCHOLARLY_SECONDARY_SOURCE'),
  'pe1-4': c('pe1-4', 7, 'Jane Addams, Twenty Years at Hull-House.', 'Twenty Years at Hull-House', 'Jane Addams', 'Project Gutenberg', 'Addams and Ellen Gates Starr moved into Hull-House on September 18, 1889.', 'Addams’s own memoir, written in 1910.', ADDAMS, 'PRIMARY_SOURCE'),
  'pe1-5': c('pe1-5', 8, 'National Archives. Photographs of Lewis Hine.', 'Photographs of Lewis Hine: Documentation of Child Labor', 'National Archives', 'Educator resources', 'Child laborers rarely went to school; many were underweight, got work-related diseases and had high accident rates from fatigue. In 1904 reformers founded the National Child Labor Committee to end child labor. Lewis Hine, a New York City schoolteacher, quit teaching to photograph for the committee. He photographed children working in mines, mills and canneries, sometimes tricking his way into factories, and documented each photo with facts. In 1912 a federal Children’s Bureau was established.', 'A teaching page.', HINE),
  'pe1-6': c('pe1-6', 9, 'Encyclopaedia Britannica. Ida Tarbell.', 'Ida Tarbell', 'Encyclopaedia Britannica', 'britannica.com', 'Tarbell grew up in the Pennsylvania oil region, where her father’s business fell prey to John D. Rockefeller’s Standard Oil Company. From November 1902 to October 1904 she published 19 articles in McClure’s as The History of the Standard Oil Company, showing how the company used monopolistic and corrupt practices. The series came out as a book in 1904. It led to the 1906 federal suit against Standard Oil under the Sherman Antitrust Act, and in 1911 Standard Oil was ordered to give up its major holdings, 33 companies in all.', 'A reference entry.', 'https://www.britannica.com/biography/Ida-Tarbell', 'SCHOLARLY_SECONDARY_SOURCE'),
  'pe1-7': c('pe1-7', 10, 'The American Yawp. The Progressive Era.', 'The Progressive Era', 'The American Yawp', 'Stanford University Press, open textbook', 'As cities grew and inequality widened, reformers used books and mass-circulation magazines to expose poverty and corruption, and the muckrakers confirmed what many Americans already suspected about runaway wealth and crooked politics. Jacob Riis documented New York slums with photographs in How the Other Half Lives (1890), and his book helped spread the idea that society shared responsibility for poverty. The social gospel grew in response to the problems of industrial cities and urged Christians to challenge unfair social and economic systems and help the poor. Jane Addams modeled Hull House on London’s Toynbee Hall, a settlement house where reformers lived among poor neighbors and offered them services; Hull House also ran clubs for children and events for the neighborhood.', 'A college textbook summary.', YAWP20, 'SCHOLARLY_SECONDARY_SOURCE'),
  'pe2-1': c('pe2-1', 3, 'The American Yawp. The Progressive Era.', 'The Progressive Era', 'The American Yawp', 'Stanford University Press, open textbook', 'Women’s clubs spread in the 1890s. The General Federation of Women’s Clubs formed in 1890 and the National Association of Colored Women in 1896. Few clubs were open to both Black and white women.', 'A college textbook summary.', YAWP20, 'SCHOLARLY_SECONDARY_SOURCE'),
  'pe2-2': c('pe2-2', 4, 'The American Yawp. The Progressive Era.', 'The Progressive Era', 'The American Yawp', 'Stanford University Press, open textbook', 'The Woman’s Christian Temperance Union, founded in 1874, grew under Frances Willard into a large political group. It worked for many reforms, but its main cause was ending the sale of alcohol.', 'A college textbook summary.', YAWP20, 'SCHOLARLY_SECONDARY_SOURCE'),
  'pe2-3': c('pe2-3', 5, 'Dictionary of American History. Anti-Saloon League.', 'Anti-Saloon League', 'Encyclopedia.com', 'Dictionary of American History, via Encyclopedia.com', 'The Anti-Saloon League began in Ohio in 1893 and became national in 1895. It was an early single-issue pressure group, and from 1913 it led the fight for a prohibition amendment.', 'A reference summary.', ASL),
  'pe2-4': c('pe2-4', 6, 'Encyclopedia.com. Prohibition.', 'Prohibition', 'Encyclopedia.com', 'Encyclopedia.com', 'Congress passed a prohibition amendment in early 1918. It was ratified as the Eighteenth Amendment on January 16, 1919, and national prohibition began on January 17, 1920.', 'A reference summary.', PROHIB),
  'pe2-5': c('pe2-5', 7, 'The American Yawp. The Progressive Era.', 'The Progressive Era', 'The American Yawp', 'Stanford University Press, open textbook', 'By 1911 six western states let women vote. Alice Paul’s National Woman’s Party marched, and from January 1917 its members picketed the White House; over 150 were jailed. Wilson backed a suffrage amendment in January 1918.', 'A college textbook summary.', YAWP20, 'SCHOLARLY_SECONDARY_SOURCE'),
  'pe2-6': c('pe2-6', 8, 'National Archives. Woman Suffrage and the 19th Amendment.', 'Woman Suffrage and the 19th Amendment', 'National Archives', 'Educator resources', 'Congress passed the suffrage amendment in 1919. In 1920 Tennessee became the 36th state to ratify it, which made it part of the Constitution.', 'A teaching page.', SUFFRAGE),
  'pe2-7': c('pe2-7', 9, 'The American Yawp. The Progressive Era.', 'The Progressive Era', 'The American Yawp', 'Stanford University Press, open textbook', 'Some white suffragists argued that votes for white women would counter Black voters. The suffrage movement was not united on race.', 'A college textbook summary.', YAWP20, 'SCHOLARLY_SECONDARY_SOURCE'),
  'pe2-8': c('pe2-8', 10, 'The American Yawp. The Progressive Era.', 'The Progressive Era', 'The American Yawp', 'Stanford University Press, open textbook', 'Black women’s clubs worked for racial uplift, civil rights for all Black Americans and equal rights for women; Mary Church Terrell helped found the National Association of Colored Women. Reformers blamed alcohol for domestic abuse, poverty, crime and disease, and the WCTU called it a home wrecker. Under Frances Willard the WCTU also fought urban poverty and backed the eight-hour day and child labor laws; by the 1890s it was the largest women’s group in the country and endorsed suffrage. Many suffragists argued women’s votes would clean up politics. Western states gave women the vote first, where politicians were open to new ideas. The Women’s Trade Union League, formed in 1903, saw the vote as a way to help working women; Rose Schneiderman spoke for it in 1912. The National American Woman Suffrage Association worked for both state laws and a federal amendment, while Alice Paul’s National Woman’s Party marched and picketed.', 'A college textbook summary.', YAWP20, 'SCHOLARLY_SECONDARY_SOURCE'),
};
