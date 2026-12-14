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
  'ga7-1': c('ga7-1', 3, 'National Archives. Pendleton Act.', 'Pendleton Act', 'National Archives', 'National Archives, Milestone Documents', 'Under the spoils system, officials rewarded political friends with government jobs; as the government grew, job seekers hounded new presidents and appointees had to spend time and money on political work. President Garfield was shot by a disgruntled job seeker. The Pendleton Act made it unlawful to fire covered employees for political reasons. In January 1883 Congress passed the Pendleton Act. It set up hiring by merit, but at first it covered only about 10 percent of 132,000 federal employees.', 'An archive summary.', PENDLETON),
  'ga7-2': c('ga7-2', 4, 'National Archives. Interstate Commerce Act.', 'Interstate Commerce Act', 'National Archives', 'National Archives, Milestone Documents', 'The Interstate Commerce Act of 1887 required railroad rates to be reasonable and just, banned rebates to big shippers and created the first independent federal regulatory commission. It came after the Court ruled in 1886 that only the federal government could regulate interstate rates.', 'An archive summary.', ICC),
  'ga7-3': c('ga7-3', 5, 'The American Yawp. Capital and Labor.', 'Capital and Labor', 'The American Yawp', 'Stanford University Press, open textbook', 'Republicans won all but four of the sixteen presidential elections between the Civil War and the Great Depression. They kept a high protective tariff.', 'A college textbook summary.', YAWP16, 'SCHOLARLY_SECONDARY_SOURCE'),
  'ga7-4': c('ga7-4', 6, 'The American Yawp. Capital and Labor.', 'Capital and Labor', 'The American Yawp', 'Stanford University Press, open textbook', 'The Farmers’ Alliance began in Texas in 1877 and claimed 1.5 million members at its peak. The People’s Party met in Omaha on July 4, 1892. Its candidate James Weaver won over one million votes and 22 electoral votes.', 'A college textbook summary.', YAWP16, 'SCHOLARLY_SECONDARY_SOURCE'),
  'ga7-5': c('ga7-5', 7, 'Encyclopedia.com. Panic of 1893.', 'Panic of 1893', 'Encyclopedia.com', 'Reference entry', 'After the Panic of 1893, over 600 banks and 16,000 businesses failed within the year. Unemployment may have reached 20 percent.', 'A reference summary. Unemployment figures are estimates.', PANIC),
  'ga7-6': c('ga7-6', 8, 'The American Yawp. Capital and Labor.', 'Capital and Labor', 'The American Yawp', 'Stanford University Press, open textbook', 'Bryan, a Nebraska congressman known as a great speaker, toured the country in 1895 and 1896 for free silver; Republicans backed the gold standard and a flat money supply. Bryan spoke last at the July 1896 Democratic convention, and when he finished the hall went wild. Turnout was 79.3 percent of eligible voters. When the Populists also nominated Bryan, their energy moved into the Democratic Party and the movement fractured. Bryan lost again in 1900 and 1908. Bryan wanted free coinage of silver to ease farmers’ debts. In 1896 Democrats nominated him, and the Populists also backed him. Republicans outspent him about five to one, won the Northeast and Great Lakes states, and elected McKinley. Congress passed the Gold Standard Act in 1900.', 'A college textbook summary.', YAWP16, 'SCHOLARLY_SECONDARY_SOURCE'),
  'ga7-7': c('ga7-7', 9, 'The American Yawp. Capital and Labor.', 'Capital and Labor', 'The American Yawp', 'Stanford University Press, open textbook', 'The Colored Farmers’ Alliance had as many as 250,000 members but declined after violent white repression in 1891. Racial division weakened the Populists in the South.', 'A college textbook summary.', YAWP16, 'SCHOLARLY_SECONDARY_SOURCE'),
  'ga7-8': c('ga7-8', 10, 'The American Yawp. Capital and Labor.', 'Capital and Labor', 'The American Yawp', 'Stanford University Press, open textbook', 'Farmers were still a majority of Americans. More and more fell into debt, lost their land and became factory workers or, especially in the South, landless farmworkers. Alliance organizers held camp meetings and started over a thousand newspapers. Alliance cooperatives spread across the South from 1886 to 1892; most failed financially. In 1890 alliance-backed Democrats in the South won four governorships and forty-eight seats in Congress. The Omaha Platform’s preamble was written by Ignatius Donnelly of Minnesota. The platform called for government ownership of the railroads and telegraph, postal savings banks, subtreasury warehouses that would lend to farmers storing crops, the coinage of silver, direct election of senators, the secret ballot and a graduated income tax. In 1894 Populists elected six senators and seven representatives. Southern Democrats answered the Populists with election fraud and race-baiting. The Populist Party proved the most significant third-party movement in American history, and most Omaha Platform policies later became law, laying groundwork for the progressive movement. Farmers faced falling crop prices and rising debt, and they now depended on a national market of rapid price swings and little regulation. They blamed bankers and monopolists. The first Farmers’ Alliance, formed in Texas in 1877, let farmers share machinery, buy in bulk and bargain for better crop prices, and it grew to 40,000 local groups. The Omaha Platform called for government ownership of the railroads and telegraph, postal savings banks, federal warehouses called subtreasuries that would lend farmers money on stored crops, coining silver to raise prices and help debtors, direct election of senators and the secret ballot. Its preamble warned that the work of millions was being stolen to build huge fortunes for a few. Bryan, a Nebraska congressman and famous speaker, worked through the Democratic Party; the Democrats absorbed much of the Populist movement.', 'A college textbook summary.', YAWP16, 'SCHOLARLY_SECONDARY_SOURCE'),
};
