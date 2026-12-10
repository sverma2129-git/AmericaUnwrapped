import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// The Gilded Age, Chapters 3 and 4.

const ELLIS = 'https://www.nps.gov/elis/learn/historyculture/ellis-island-chronology.htm';
const LAZARUS = 'https://www.nps.gov/stli/learn/historyculture/colossus.htm';
const YAWP16 = 'https://www.americanyawp.com/text/16-industrial-america/';
const YAWP18 = 'https://www.americanyawp.com/text/18-industrial-america';

export const sources: SourceRegistryEntry[] = [
  quote('GA04', 3, {
    text: 'a rifle diet for a few days and see how they like that kind of bread',
    source: 'Remark about striking workers, quoted in The American Yawp',
    who: 'Thomas A. Scott',
    institution: 'The American Yawp',
    date: '1877',
    url: YAWP16,
    locator: 'Section I',
    type: 'SCHOLARLY_SECONDARY_SOURCE',
    claim: 'A railroad president’s answer to workers who protested pay cuts.',
    limits: 'The words reach us through a textbook; the original newspaper was not checked.',
  }),
  quote('GA05', 4, {
    text: 'Give me your tired, your poor, Your huddled masses yearning to breathe free',
    source: 'The New Colossus',
    who: 'Emma Lazarus',
    institution: 'National Park Service',
    date: 'November 2, 1883',
    url: LAZARUS,
    locator: 'Lines 10 to 11',
    claim: 'A poem that gave the Statue of Liberty a message of welcome for immigrants.',
    limits: 'A poet’s ideal. Many immigrants met suspicion and unfair laws.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  GA04: q('GA04', 1, sources[0]),
  GA05: q('GA05', 1, sources[1]),
  'ga3-1': c('ga3-1', 2, 'The American Yawp. Capital and Labor.', 'Capital and Labor', 'The American Yawp', 'Stanford University Press, open textbook', 'In 1877, railroads cut wages and workers struck from Baltimore to St. Louis. Militias fired on crowds, including 11 killed in Baltimore and 20 in Pittsburgh. Federal troops ended the strike. Nearly 100 people died.', 'A college textbook summary.', YAWP16, 'SCHOLARLY_SECONDARY_SOURCE'),
  'ga3-2': c('ga3-2', 3, 'The American Yawp. Capital and Labor.', 'Capital and Labor', 'The American Yawp', 'Stanford University Press, open textbook', 'The Knights of Labor welcomed skilled and unskilled workers and women. It had over 700,000 members by 1886.', 'A college textbook summary.', YAWP16, 'SCHOLARLY_SECONDARY_SOURCE'),
  'ga3-3': c('ga3-3', 4, 'The American Yawp. Capital and Labor.', 'Capital and Labor', 'The American Yawp', 'Stanford University Press, open textbook', 'At Haymarket Square in Chicago in May 1886, a bomb killed seven police officers and police shot into the crowd. Eight anarchists were convicted without direct evidence of the bombing, and four were hanged. The Knights lost members quickly afterward.', 'A college textbook summary.', YAWP16, 'SCHOLARLY_SECONDARY_SOURCE'),
  'ga3-4': c('ga3-4', 5, 'The American Yawp. Capital and Labor.', 'Capital and Labor', 'The American Yawp', 'Stanford University Press, open textbook', 'The American Federation of Labor joined craft unions of skilled workers. It sought practical gains in pay, hours and safety, and tried to avoid strikes.', 'A college textbook summary.', YAWP16, 'SCHOLARLY_SECONDARY_SOURCE'),
  'ga3-5': c('ga3-5', 6, 'The American Yawp. Capital and Labor.', 'Capital and Labor', 'The American Yawp', 'Stanford University Press, open textbook', 'In 1892, steelworkers at Carnegie’s Homestead mill fought hundreds of Pinkerton detectives hired by Henry Clay Frick. The governor then sent the militia, and the union was largely destroyed.', 'A college textbook summary.', YAWP16, 'SCHOLARLY_SECONDARY_SOURCE'),
  'ga3-6': c('ga3-6', 7, 'The American Yawp. Capital and Labor.', 'Capital and Labor', 'The American Yawp', 'Stanford University Press, open textbook', 'In 1894, Pullman cut wages by a quarter but not rents. Eugene Debs’s American Railway Union refused to handle Pullman cars. President Cleveland sent soldiers, a court issued an injunction, and Debs was jailed.', 'A college textbook summary.', YAWP16, 'SCHOLARLY_SECONDARY_SOURCE'),
  'ga3-7': c('ga3-7', 8, 'The American Yawp. Capital and Labor.', 'Capital and Labor', 'The American Yawp', 'Stanford University Press, open textbook', 'A typical industrial worker could expect a month of unemployment each year and worked about sixty hours a week. The last two decades of the 1800s saw over 20,000 strikes and lockouts.', 'A college textbook summary.', YAWP16, 'SCHOLARLY_SECONDARY_SOURCE'),
  'ga4-1': c('ga4-1', 2, 'The American Yawp. Life in Industrial America.', 'Life in Industrial America', 'The American Yawp', 'Stanford University Press, open textbook', 'Between 1870 and 1920, more than 25 million immigrants arrived. Italians, Poles and Eastern European Jews became larger groups than the Irish and Germans. Some fled persecution, such as attacks on Jews in Russia, but work was the strongest pull.', 'A college textbook summary.', YAWP18, 'SCHOLARLY_SECONDARY_SOURCE'),
  'ga4-2': c('ga4-2', 3, 'The American Yawp. Life in Industrial America.', 'Life in Industrial America', 'The American Yawp', 'Stanford University Press, open textbook', 'By 1890 immigrants and their children were about 60 percent of the population in most large northern cities. They built ethnic neighborhoods, mutual aid societies, churches and newspapers in many languages.', 'A college textbook summary.', YAWP18, 'SCHOLARLY_SECONDARY_SOURCE'),
  'ga4-3': c('ga4-3', 4, 'National Park Service. Ellis Island Chronology.', 'Ellis Island Chronology', 'National Park Service', 'nps.gov', 'The immigration station on Ellis Island opened in 1892. Annie Moore of Ireland was the first person processed, and more than 400,000 people passed through by the end of the year.', 'A park chronology.', ELLIS),
  'ga4-4': c('ga4-4', 5, 'National Park Service. The New Colossus.', 'The New Colossus', 'National Park Service', 'Statue of Liberty National Monument', 'Emma Lazarus wrote the poem in 1883. A 1903 bronze plaque with its words sits in the Statue of Liberty’s pedestal.', 'A park page.', LAZARUS),
};
