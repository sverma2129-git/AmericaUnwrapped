import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Reconstruction Chapter 7.

const HAYES = 'https://avalon.law.yale.edu/19th_century/hayes.asp';
const ELECTION = 'https://millercenter.org/president/hayes/campaigns-and-elections';
const DOMESTIC = 'https://millercenter.org/president/hayes/domestic-affairs';
const SLAUGHTER = 'https://www.law.cornell.edu/supremecourt/text/83/36';
const RIGHTS75 = 'https://history.house.gov/Historical-Highlights/1851-1900/The-Civil-Rights-Act-of-1875/';
const FOURTEENTH = 'https://www.archives.gov/milestone-documents/14th-amendment';
const MILLER = 'Miller Center, University of Virginia';

export const sources: SourceRegistryEntry[] = [
  quote('RC21', 7, {
    text: 'wipe out in our political affairs the color line and the distinction between North and South',
    source: 'Inaugural Address',
    who: 'President Rutherford B. Hayes',
    institution: 'The Avalon Project, Yale Law School',
    date: 'March 5, 1877',
    url: HAYES,
    locator: 'Section on the Southern states',
    claim: 'Hayes promised a united country and equal treatment.',
    limits: 'A promise in a speech, not a record of what happened.',
  }),
  quote('RC22', 7, {
    text: 'white southerners soon broke their promises.',
    source: 'Rutherford B. Hayes: Domestic Affairs',
    who: MILLER,
    institution: 'millercenter.org',
    date: 'Page read December 8, 2026',
    url: DOMESTIC,
    locator: 'The end of Reconstruction',
    type: 'REFERENCE_SOURCE',
    claim: 'Pledges to protect Black rights did not hold.',
    limits: 'A scholarly summary.',
  }),
  quote('RC23', 7, {
    text: 'they effectively articulated arguments and offered dissenting opinions that would be the basis for change in the 20th century.',
    source: '14th Amendment to the U.S. Constitution',
    who: 'National Archives',
    institution: 'National Archives, Milestone Documents',
    date: 'Page read December 8, 2026',
    url: FOURTEENTH,
    locator: 'Last paragraph of the introduction',
    type: 'REFERENCE_SOURCE',
    claim: 'Reconstruction’s arguments mattered again in the next century.',
    limits: 'The Archives’ summary.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  RC21: q('RC21', 1, sources[0]),
  RC22: q('RC22', 2, sources[1]),
  RC23: q('RC23', 3, sources[2]),
  'rc7-1': c('rc7-1', 4, 'Miller Center. Rutherford B. Hayes: Campaigns and Elections.', 'Rutherford B. Hayes: Campaigns and Elections', MILLER, 'millercenter.org', 'A severe economic depression followed the Panic of 1873, and scandals in the Grant administration hurt the Republican Party.', 'A scholarly summary.', ELECTION),
  'rc7-2': c('rc7-2', 5, 'Slaughter-House Cases, 83 U.S. 36.', 'Slaughter-House Cases', 'Supreme Court of the United States', 'Legal Information Institute, Cornell Law School', 'In 1873 the Court read the 14th Amendment’s guarantee of the privileges and immunities of national citizens narrowly, leaving most civil rights to the states.', 'A paraphrase of a long opinion.', SLAUGHTER, 'PRIMARY_SOURCE'),
  'rc7-3': c('rc7-3', 6, 'U.S. House of Representatives. The Civil Rights Act of 1875.', 'The Civil Rights Act of 1875', 'Office of the Historian', 'history.house.gov', 'The 1875 law barred discrimination in public places such as railroads and restaurants. The Supreme Court struck it down in 1883.', 'A short history note.', RIGHTS75),
  'rc7-4': c('rc7-4', 7, 'Miller Center. Rutherford B. Hayes: Campaigns and Elections.', 'Rutherford B. Hayes: Campaigns and Elections', MILLER, 'millercenter.org', 'In 1876 Samuel Tilden led the popular vote by about 250,000 and was one electoral vote short. Both parties claimed Florida, Louisiana and South Carolina, and one Oregon elector was also disputed. A special commission set up in 1877 gave the election to Hayes.', 'A scholarly summary.', ELECTION),
  'rc7-5': c('rc7-5', 8, 'Miller Center. Rutherford B. Hayes: Domestic Affairs.', 'Rutherford B. Hayes: Domestic Affairs', MILLER, 'millercenter.org', 'Hayes removed the federal troops protecting Republican state governments in Louisiana and South Carolina after Democrats pledged to respect Black rights. Over the next two decades, poll taxes, literacy tests, threats and violence kept most Black Southerners from voting.', 'A scholarly summary.', DOMESTIC),
  'rc7-6': c('rc7-6', 9, 'The American Yawp. Reconstruction.', 'Reconstruction', 'The American Yawp', 'Stanford University Press, open textbook', 'Between 1868 and 1877, and especially after the Depression of 1873, economic issues replaced Reconstruction as the main national issue. Only federal troops in key southern cities kept Reconstruction from collapsing quickly. Southern Democrats called Redeemers promised local rule by white Democrats and took back Tennessee, Virginia and Georgia by 1871. In September 1873 the bank Jay Cooke and Company failed, starting a six-year depression; in the South, credit vanished and wages fell. Democrats won the House in the 1874 elections. In January 1874 police broke up more than 7,000 unemployed protesters in New York’s Tompkins Square. In 1875 Mississippi Democrats used the Mississippi Plan, a wave of violence to keep Black men from voting; the governor’s plea for federal help was ignored. Tilden ran on honest government and home rule for the South. A special electoral commission voted eight to seven along party lines for Hayes. In the Compromise of 1877, Democrats accepted Hayes in exchange for removing the remaining troops and economic favors for the South; troops were ordered out in April 1877.', 'A college textbook summary.', 'https://www.americanyawp.com/text/15-reconstruction/', 'SCHOLARLY_SECONDARY_SOURCE'),
  'rc7-7': c('rc7-7', 10, 'Miller Center. Ulysses S. Grant: Domestic Affairs.', 'Ulysses S. Grant: Domestic Affairs', MILLER, 'millercenter.org', 'Grant was a hard-money man who believed the currency should be backed by gold. During the war the government had issued paper money called greenbacks. In 1869 the speculators Jay Gould and James Fisk tried to corner the gold market; on Friday, September 24, 1869, the government sold $4 million in gold to break them, and the crash became known as Black Friday. Grant played no part in the scheme, but it tarnished his administration. During the depression that followed the Panic of 1873, many argued that more money would help, but Grant vetoed the inflation bill, which would have added greenbacks. In 1875 he signed the Specie Resumption Act, which put the currency back on gold and gradually removed greenbacks. The Crédit Mobilier scandal, exposed in 1872, involved railroad companies overcharging the government and bribing officials with company shares. In 1875 Treasury Secretary Benjamin Bristow uncovered the Whiskey Ring, Midwestern distillers who cheated the government of excise taxes with the help of federal agents. Grant himself was never a target of investigation and did not personally benefit from the scandals.', 'A summary by a university center on the presidency.', 'https://millercenter.org/president/grant/domestic-affairs'),
  'rc7-8': c('rc7-8', 11, 'Miller Center. Ulysses S. Grant: Campaigns and Elections.', 'Ulysses S. Grant: Campaigns and Elections', MILLER, 'millercenter.org', 'Grant won the 1868 Republican nomination on the first ballot and easily beat the Democrat Horatio Seymour, helped by newly enfranchised Black voters in some Southern states. In 1872 Republicans unhappy with Grant split off as the Liberal Republicans. They opposed his support for Black civil rights and federal intervention in the South and wanted to replace Reconstruction with local self-government, which meant a return to white rule. They and the Democrats both nominated Horace Greeley, founder of the New York Tribune. Grant won 56 percent to 44 percent and 286 electoral votes to 66.', 'A summary by a university center on the presidency.', 'https://millercenter.org/president/grant/campaigns-and-elections'),
  'rc7-9': c('rc7-9', 12, 'OpenStax. U.S. History, 20.1: Political Corruption in Postbellum America.', 'Political Corruption in Postbellum America', 'OpenStax, Rice University', 'U.S. History, open textbook', 'In the Crédit Mobilier scandal, several congressmen took cash and stock bribes for voting inflated federal funds to build the transcontinental railroad. Republicans relied on the bloody shirt, reminding voters of the terrible toll of the war against the Confederates who now ran as Democrats. Grant used the bloody shirt with great success in 1868, when Republicans attacked the Democrat Horatio Seymour for his sympathy with the New York City draft rioters.', 'A college textbook summary.', 'https://openstax.org/books/us-history/pages/20-1-political-corruption-in-postbellum-america', 'SCHOLARLY_SECONDARY_SOURCE'),
};
