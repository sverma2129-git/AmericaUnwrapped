import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// The Progressive Era, Chapters 5 and 6.

const FDA = 'https://www.fda.gov/about-fda/changes-science-law-and-regulatory-authorities/part-i-1906-food-and-drugs-act-and-its-enforcement';
const JUNGLE = 'https://www.gutenberg.org/cache/epub/140/pg140.txt';
const MCTAFT = 'https://millercenter.org/president/taft/domestic-affairs';
const MCTAFTE = 'https://millercenter.org/president/taft/campaigns-and-elections';
const MCTR = 'https://millercenter.org/president/roosevelt/domestic-affairs';
const MCWILSONE = 'https://millercenter.org/president/wilson/campaigns-and-elections';
const MUIR = 'https://www.gutenberg.org/cache/epub/7091/pg7091.txt';
const NEWFREE = 'https://www.gutenberg.org/cache/epub/14811/pg14811.txt';
const NEWNAT = 'https://teachingamericanhistory.org/document/the-new-nationalism/';
const NPSTR = 'https://www.nps.gov/thro/learn/historyculture/theodore-roosevelt-and-conservation.htm';
const YAWP20 = 'https://www.americanyawp.com/text/20-the-progressive-era/';

export const sources: SourceRegistryEntry[] = [
  quote('PE10', 5, {
    text: 'like some horrible crime committed in a dungeon, all unseen and unheeded',
    source: 'The Jungle',
    who: 'Upton Sinclair',
    institution: 'Project Gutenberg',
    date: '1906',
    url: JUNGLE,
    locator: 'Chapter 3',
    claim: 'A novelist described the hidden work of a Chicago meatpacking plant.',
    limits: 'A novel, though based on Sinclair’s own reporting.',
  }),
  quote('PE11', 5, {
    text: 'Dam Hetch Hetchy! As well dam for water-tanks the people’s cathedrals and churches',
    source: 'The Yosemite',
    who: 'John Muir',
    institution: 'Project Gutenberg',
    date: '1912',
    url: MUIR,
    locator: 'Chapter 16',
    claim: 'A naturalist fought a dam that would flood a valley in Yosemite.',
    limits: 'Muir lost the fight, and other Americans needed the water.',
  }),
  quote('PE12', 6, {
    text: 'The object of government is the welfare of the people.',
    source: 'The New Nationalism',
    who: 'Theodore Roosevelt',
    institution: 'Teaching American History',
    date: 'August 31, 1910',
    url: NEWNAT,
    locator: 'Speech text',
    claim: 'Roosevelt argued that a strong national government should protect ordinary people.',
    limits: 'A campaign-style speech, made as he broke with Taft.',
  }),
  quote('PE13', 6, {
    text: 'private monopoly is indefensible and intolerable',
    source: 'The New Freedom',
    who: 'Woodrow Wilson',
    institution: 'Project Gutenberg',
    date: '1913',
    url: NEWFREE,
    locator: 'Chapter 8',
    claim: 'Wilson argued that monopoly must be ended, not just regulated.',
    limits: 'Wilson’s 1912 speeches, edited into a book.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  PE10: q('PE10', 1, sources[0]),
  PE11: q('PE11', 2, sources[1]),
  PE12: q('PE12', 1, sources[2]),
  PE13: q('PE13', 2, sources[3]),
  'pe5-1': c('pe5-1', 3, 'Miller Center. Theodore Roosevelt: Domestic Affairs.', 'Theodore Roosevelt: Domestic Affairs', 'Miller Center, University of Virginia', 'Presidential history', 'In 1902 Roosevelt stepped into a coal strike and got owners and unions to accept a commission. He called the result a square deal. His administration sued the Northern Securities railroad company, and in 1904 the Supreme Court ordered it broken up.', 'A scholarly summary.', MCTR),
  'pe5-2': c('pe5-2', 4, 'Miller Center. Theodore Roosevelt: Domestic Affairs.', 'Theodore Roosevelt: Domestic Affairs', 'Miller Center, University of Virginia', 'Presidential history', 'The Hepburn Act let the Interstate Commerce Commission set railroad rates. Roosevelt toured the West to pressure the Senate to pass it.', 'A scholarly summary.', MCTR),
  'pe5-3': c('pe5-3', 5, 'FDA. The 1906 Food and Drugs Act and Its Enforcement.', 'Part I: The 1906 Food and Drugs Act', 'U.S. Food and Drug Administration', 'FDA History Office', 'Nearly 100 food and drug bills had failed in Congress since 1879. Roosevelt signed the Food and Drugs Act on June 30, 1906. The Jungle helped push it and a meat inspection law through.', 'An agency history.', FDA),
  'pe5-4': c('pe5-4', 6, 'National Park Service. Theodore Roosevelt and Conservation.', 'Theodore Roosevelt and Conservation', 'National Park Service', 'Theodore Roosevelt National Park', 'Roosevelt protected about 230 million acres of public land. He created the Forest Service in 1905 and 150 national forests, plus 5 national parks and 18 national monuments.', 'A park service history page.', NPSTR),
  'pe5-5': c('pe5-5', 7, 'The American Yawp. The Progressive Era.', 'The Progressive Era', 'The American Yawp', 'Stanford University Press, open textbook', 'John Muir, founder of the Sierra Club, wanted to preserve wild places; Gifford Pinchot wanted resources used wisely. They split over a proposed dam in Yosemite’s Hetch Hetchy Valley, meant to supply water for San Francisco. Congress approved the dam in 1913.', 'A college textbook summary.', YAWP20, 'SCHOLARLY_SECONDARY_SOURCE'),
  'pe5-6': c('pe5-6', 8, 'The American Yawp. The Progressive Era.', 'The Progressive Era', 'The American Yawp', 'Stanford University Press, open textbook', 'Roosevelt thought some trusts were good and some bad, and he preferred regulating big companies to breaking them up. His fame as a trust buster was exaggerated. Taft brought more breakups.', 'A college textbook summary.', YAWP20, 'SCHOLARLY_SECONDARY_SOURCE'),
  'pe5-7': c('pe5-7', 9, 'Miller Center. Theodore Roosevelt: Domestic Affairs.', 'Theodore Roosevelt: Domestic Affairs', 'Miller Center, University of Virginia', 'Presidential history', 'Roosevelt became president in September 1901 after McKinley was assassinated. He saw big business as a natural part of a growing economy but believed government could regulate it to protect the public. Earlier presidents had rarely used the 1890 Sherman Antitrust Act. Northern Securities was a giant railroad combination formed by financiers led by J. P. Morgan. In the 1902 coal strike, the owners refused to negotiate until Roosevelt threatened to have troops seize and run the mines. Railroad rebates let big companies ship goods for much lower rates than smaller companies could get. The Hepburn Act let the Interstate Commerce Commission set railroad shipping rates. Roosevelt read The Jungle, which described rats and spoiled meat ground into sausage, and pushed for the meat inspection and pure food laws. He moved the Forest Service under Gifford Pinchot to the Department of Agriculture and wanted the country to manage its natural resources rather than use them up.', 'A scholarly summary.', MCTR),
  'pe6-1': c('pe6-1', 3, 'Miller Center. William Taft: Domestic Affairs.', 'William Taft: Domestic Affairs', 'Miller Center, University of Virginia', 'Presidential history', 'Taft signed the Payne-Aldrich Tariff, which cut rates only a little. Then he fired chief forester Gifford Pinchot after Pinchot attacked Interior Secretary Richard Ballinger. The fight split Taft and Roosevelt.', 'A scholarly summary.', MCTAFT),
  'pe6-2': c('pe6-2', 4, 'Miller Center. William Taft: Domestic Affairs.', 'William Taft: Domestic Affairs', 'Miller Center, University of Virginia', 'Presidential history', 'Taft’s government brought 99 antitrust cases, more than Roosevelt’s, including the Standard Oil case.', 'A scholarly summary.', MCTAFT),
  'pe6-3': c('pe6-3', 5, 'Miller Center. William Taft: Campaigns and Elections.', 'William Taft: Campaigns and Elections', 'Miller Center, University of Virginia', 'Presidential history', 'After losing the Republican nomination in 1912, Roosevelt led his followers out and formed the Progressive Party, nicknamed the Bull Moose Party.', 'A scholarly summary.', MCTAFTE),
  'pe6-4': c('pe6-4', 6, 'The American Yawp. The Progressive Era.', 'The Progressive Era', 'The American Yawp', 'Stanford University Press, open textbook', 'Roosevelt’s New Nationalism called for regulating big companies with strong federal power. Wilson’s New Freedom called for helping small business compete. Jane Addams seconded Roosevelt’s nomination in 1912.', 'A college textbook summary.', YAWP20, 'SCHOLARLY_SECONDARY_SOURCE'),
  'pe6-5': c('pe6-5', 7, 'Miller Center. Woodrow Wilson: Campaigns and Elections.', 'Woodrow Wilson: Campaigns and Elections', 'Miller Center, University of Virginia', 'Presidential history', 'In 1912 Wilson won 41.9 percent of the vote and 435 electoral votes. Roosevelt won 27.4 percent, Taft 23 percent and the Socialist Eugene Debs 6 percent.', 'A scholarly summary.', MCWILSONE),
  'pe6-6': c('pe6-6', 8, 'Miller Center. William Taft: Domestic Affairs.', 'William Taft: Domestic Affairs', 'Miller Center, University of Virginia', 'Presidential history', 'Progressives saw high tariffs as the mother of trusts, so Taft’s signing of the Payne-Aldrich Tariff, which made only modest cuts, alienated them. Interior Secretary Richard Ballinger believed Roosevelt had wrongly closed public lands to development and reopened some, including rich coal lands in Alaska. Gifford Pinchot attacked Ballinger in public, and Taft dismissed Pinchot.', 'A scholarly summary.', MCTAFT),
  'pe6-7': c('pe6-7', 9, 'Miller Center. William Taft: Campaigns and Elections.', 'William Taft: Campaigns and Elections', 'Miller Center, University of Virginia', 'Presidential history', 'Roosevelt promoted Taft as his successor in 1908, and Taft vowed to continue Roosevelt’s policies. By 1912 Roosevelt felt betrayed by the firing of Gifford Pinchot, head of the Forest Service and his conservation ally, and by Taft’s suit against U.S. Steel. Roosevelt’s New Nationalism called for direct primaries, graduated income and inheritance taxes, and federal supervision of giant corporations so they served the public interest rather than being broken up. Roosevelt won most of the 1912 primaries, but the Republican National Committee, controlled by Taft supporters, seated mostly Taft delegates, and Taft was nominated. The Democrats nominated Woodrow Wilson, the progressive governor of New Jersey.', 'A scholarly summary.', MCTAFTE),
  'pe6-8': c('pe6-8', 10, 'Miller Center. Woodrow Wilson: Campaigns and Elections.', 'Woodrow Wilson: Campaigns and Elections', 'Miller Center, University of Virginia', 'Presidential history', 'Wilson called his program the New Freedom. Following his adviser Louis Brandeis, he called for breaking up all monopolies to restore competition that would help consumers, and he accepted Brandeis’s argument that big corporations would end up controlling any government that regulated them. Roosevelt wanted the government to act as a trustee that supervised the economy.', 'A scholarly summary.', MCWILSONE),
};
