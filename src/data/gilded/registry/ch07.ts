import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// The Gilded Age, Chapter 7.

const BRYAN = 'https://en.wikisource.org/wiki/Cross_of_Gold_Speech';
const ICC = 'https://www.archives.gov/milestone-documents/interstate-commerce-act';
const OMAHA = 'https://www.americanyawp.com/reader/gilded-age/the-omaha-platform-of-the-peoples-party-1892/';
const PANIC = 'https://www.encyclopedia.com/history/united-states-and-canada/us-history/panic-1893';
const PENDLETON = 'https://www.archives.gov/milestone-documents/pendleton-act';
const YAWP16 = 'https://www.americanyawp.com/text/16-industrial-america/';

export const sources: SourceRegistryEntry[] = [
  quote('GA11', 7, {
    text: 'we meet in the midst of a nation brought to the verge of moral, political, and material ruin',
    source: 'Omaha Platform of the People’s Party',
    who: 'People’s Party',
    institution: 'The American Yawp',
    date: 'July 4, 1892',
    url: OMAHA,
    locator: 'Preamble',
    claim: 'The Populists’ opening charge against both parties and big business.',
    limits: 'A party platform is a campaign document. It uses strong language.',
  }),
  quote('GA12', 7, {
    text: 'You shall not crucify mankind upon a cross of gold.',
    source: 'Cross of Gold speech',
    who: 'William Jennings Bryan',
    institution: 'Wikisource',
    date: 'July 9, 1896',
    url: BRYAN,
    locator: 'Final sentence',
    claim: 'Bryan’s closing line against the gold standard.',
    limits: 'A convention speech, meant to move a crowd.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  GA11: q('GA11', 1, sources[0]),
  GA12: q('GA12', 2, sources[1]),
  'ga7-1': c('ga7-1', 3, 'National Archives. Pendleton Act.', 'Pendleton Act', 'National Archives', 'National Archives, Milestone Documents', 'President Garfield was shot by a disgruntled job seeker. In January 1883 Congress passed the Pendleton Act. It set up hiring by merit, but at first it covered only about 10 percent of 132,000 federal employees.', 'An archive summary.', PENDLETON),
  'ga7-2': c('ga7-2', 4, 'National Archives. Interstate Commerce Act.', 'Interstate Commerce Act', 'National Archives', 'National Archives, Milestone Documents', 'The Interstate Commerce Act of 1887 required railroad rates to be reasonable and just, banned rebates to big shippers and created the first independent federal regulatory commission. It came after the Court ruled in 1886 that only the federal government could regulate interstate rates.', 'An archive summary.', ICC),
  'ga7-3': c('ga7-3', 5, 'The American Yawp. Capital and Labor.', 'Capital and Labor', 'The American Yawp', 'Stanford University Press, open textbook', 'Republicans won all but four of the sixteen presidential elections between the Civil War and the Great Depression. They kept a high protective tariff.', 'A college textbook summary.', YAWP16, 'SCHOLARLY_SECONDARY_SOURCE'),
  'ga7-4': c('ga7-4', 6, 'The American Yawp. Capital and Labor.', 'Capital and Labor', 'The American Yawp', 'Stanford University Press, open textbook', 'The Farmers’ Alliance began in Texas in 1877 and claimed 1.5 million members at its peak. The People’s Party met in Omaha on July 4, 1892. Its candidate James Weaver won over one million votes and 22 electoral votes.', 'A college textbook summary.', YAWP16, 'SCHOLARLY_SECONDARY_SOURCE'),
  'ga7-5': c('ga7-5', 7, 'Encyclopedia.com. Panic of 1893.', 'Panic of 1893', 'Encyclopedia.com', 'Reference entry', 'After the Panic of 1893, over 600 banks and 16,000 businesses failed within the year. Unemployment may have reached 20 percent.', 'A reference summary. Unemployment figures are estimates.', PANIC),
  'ga7-6': c('ga7-6', 8, 'The American Yawp. Capital and Labor.', 'Capital and Labor', 'The American Yawp', 'Stanford University Press, open textbook', 'Bryan wanted free coinage of silver to ease farmers’ debts. In 1896 Democrats nominated him, and the Populists also backed him. Republicans outspent him about five to one, won the Northeast and Great Lakes states, and elected McKinley. Congress passed the Gold Standard Act in 1900.', 'A college textbook summary.', YAWP16, 'SCHOLARLY_SECONDARY_SOURCE'),
  'ga7-7': c('ga7-7', 9, 'The American Yawp. Capital and Labor.', 'Capital and Labor', 'The American Yawp', 'Stanford University Press, open textbook', 'The Colored Farmers’ Alliance had as many as 250,000 members but declined after violent white repression in 1891. Racial division weakened the Populists in the South.', 'A college textbook summary.', YAWP16, 'SCHOLARLY_SECONDARY_SOURCE'),
};
