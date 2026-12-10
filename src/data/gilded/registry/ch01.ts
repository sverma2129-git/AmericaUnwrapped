import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// The Gilded Age, Chapters 1 and 2.

const CARNEGIE = 'https://sourcebooks.fordham.edu/halsall/mod/1889carnegie.asp';
const GEORGE = 'https://www.gutenberg.org/cache/epub/55308/pg55308.txt';
const SHERMAN = 'https://www.archives.gov/milestone-documents/sherman-anti-trust-act';
const YAWP16 = 'https://www.americanyawp.com/text/16-industrial-america/';
const YAWP18 = 'https://www.americanyawp.com/text/18-industrial-america';

export const sources: SourceRegistryEntry[] = [
  quote('GA01', 1, {
    text: 'This association of poverty with progress is the great enigma of our times.',
    source: 'Progress and Poverty',
    who: 'Henry George',
    institution: 'Project Gutenberg',
    date: '1879',
    url: GEORGE,
    locator: 'Introduction',
    claim: 'An economist’s puzzle about wealth and want side by side.',
    limits: 'One writer’s view; it does not measure the gap.',
  }),
  quote('GA02', 2, {
    text: 'The problem of our age is the administration of wealth, so that the ties of brotherhood may still bind together the rich and poor in harmonious relationship.',
    source: 'The Gospel of Wealth',
    who: 'Andrew Carnegie',
    institution: 'Fordham University, Internet Modern History Sourcebook',
    date: '1889',
    url: CARNEGIE,
    locator: 'Opening sentence',
    claim: 'Carnegie said the great task of his time was how the rich should use their wealth.',
    limits: 'It is the view of one wealthy man about his own wealth.',
  }),
  quote('GA03', 2, {
    text: 'in restraint of trade or commerce among the several States, or with foreign nations, is hereby declared to be illegal',
    source: 'Sherman Antitrust Act',
    who: 'United States Congress',
    institution: 'National Archives',
    date: 'July 2, 1890',
    url: SHERMAN,
    locator: 'Section 1',
    claim: 'The first federal law against trusts and similar combinations.',
    limits: 'The law did not define its key terms, and the Court read it narrowly at first.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  GA01: q('GA01', 1, sources[0]),
  GA02: q('GA02', 1, sources[1]),
  GA03: q('GA03', 2, sources[2]),
  'ga1-1': c('ga1-1', 2, 'The American Yawp. Life in Industrial America.', 'Life in Industrial America', 'The American Yawp', 'Stanford University Press, open textbook', 'Railroad mileage tripled in the twenty years after 1861 and tripled again over the next four decades. Railroads led to uniform time zones and a national market. Governments gave them hundreds of millions of acres and millions of dollars in bonds.', 'A college textbook summary.', YAWP18, 'SCHOLARLY_SECONDARY_SOURCE'),
  'ga1-2': c('ga1-2', 3, 'The American Yawp. Life in Industrial America.', 'Life in Industrial America', 'The American Yawp', 'Stanford University Press, open textbook', 'Thomas Edison’s Pearl Street station opened in September 1882 and powered a square mile of Manhattan. By mid-1883 he had overseen 330 plants powering over 60,000 lamps. Electric cars let cities build out, and electric elevators let them build up.', 'A college textbook summary.', YAWP18, 'SCHOLARLY_SECONDARY_SOURCE'),
  'ga1-3': c('ga1-3', 4, 'The American Yawp. Capital and Labor.', 'Capital and Labor', 'The American Yawp', 'Stanford University Press, open textbook', 'McCormick’s reaper factory made 21,000 machines in 1880 and over 100,000 a year by 1889. By 1900 the United States led the world in manufacturing, and by 1913 it made one third of the world’s industrial goods.', 'A college textbook summary.', YAWP16, 'SCHOLARLY_SECONDARY_SOURCE'),
  'ga1-4': c('ga1-4', 5, 'The American Yawp. Life in Industrial America.', 'Life in Industrial America', 'The American Yawp', 'Stanford University Press, open textbook', 'Cattle from Kansas depots went to Chicago, where a few large packers made nearly 500 million pounds of dressed beef in 1885. Refrigerated rail cars sent it across the country.', 'A college textbook summary.', YAWP18, 'SCHOLARLY_SECONDARY_SOURCE'),
  'ga1-5': c('ga1-5', 6, 'The American Yawp. Capital and Labor.', 'Capital and Labor', 'The American Yawp', 'Stanford University Press, open textbook', 'The label Gilded Age came from an 1873 novel by Mark Twain and Charles Warner. By one measure, in 1890 the richest 1 percent owned about one fourth of the nation’s assets.', 'A college textbook summary. Wealth figures vary by method.', YAWP16, 'SCHOLARLY_SECONDARY_SOURCE'),
  'ga2-1': c('ga2-1', 3, 'The American Yawp. Capital and Labor.', 'Capital and Labor', 'The American Yawp', 'Stanford University Press, open textbook', 'Corporations let owners limit their risk. Firms formed pools and trusts to avoid competition. From 1895 to 1904 a wave of mergers folded in about 4,000 companies. J. P. Morgan formed U.S. Steel in 1901, the first billion-dollar company.', 'A college textbook summary.', YAWP16, 'SCHOLARLY_SECONDARY_SOURCE'),
  'ga2-2': c('ga2-2', 4, 'National Archives. Sherman Anti-Trust Act.', 'Sherman Anti-Trust Act', 'National Archives', 'National Archives, Milestone Documents', 'The Standard Oil Trust formed on January 2, 1882. Nine trustees ran all its companies. The Sherman Act, signed July 2, 1890, let the government sue trusts, but its words were loose.', 'An archive summary and transcript.', SHERMAN),
  'ga2-3': c('ga2-3', 5, 'National Archives. Sherman Anti-Trust Act.', 'Sherman Anti-Trust Act', 'National Archives', 'National Archives, Milestone Documents', 'In United States v. E. C. Knight (1895), the Court ruled that a company with about 98 percent of sugar refining had not broken the law, because making sugar was not trade.', 'An archive summary and transcript.', SHERMAN),
  'ga2-4': c('ga2-4', 6, 'The American Yawp. Capital and Labor.', 'Capital and Labor', 'The American Yawp', 'Stanford University Press, open textbook', 'Social Darwinism applied the idea of survival of the fittest to society. Herbert Spencer’s books sold nearly 400,000 copies in the United States, and Carnegie, Edison and Rockefeller were among his followers.', 'A college textbook summary.', YAWP16, 'SCHOLARLY_SECONDARY_SOURCE'),
  'ga2-5': c('ga2-5', 7, 'Fordham University. The Gospel of Wealth.', 'The Gospel of Wealth', 'Fordham University, Internet Modern History Sourcebook', 'Internet Modern History Sourcebook', 'Carnegie built his fortune on iron and steel for the railways. He later gave much of it away, most famously by funding libraries.', 'The editor’s note introducing a source.', CARNEGIE),
};
