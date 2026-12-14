import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Reagan Chapters 1 and 2.

const APP = 'The American Presidency Project, University of California, Santa Barbara';
const INAUGURAL = 'https://www.presidency.ucsb.edu/documents/inaugural-address-11';
const FEB5 = 'https://www.presidency.ucsb.edu/documents/address-the-nation-the-economy-0';
const FEB18 = 'https://www.presidency.ucsb.edu/documents/address-before-joint-session-the-congress-the-program-for-economic-recovery-0';
const PATCO = 'https://www.presidency.ucsb.edu/node/246781';
const ATTEMPT = 'https://www.reaganlibrary.gov/assassination-attempt-reagan';
const TREASURY = 'https://home.treasury.gov/system/files/131/WP-75.pdf';
const FED_RECESSION = 'https://www.federalreservehistory.org/essays/recession-of-1981-82';
const FED_INFLATION = 'https://www.federalreservehistory.org/essays/great-inflation';
const FRBSF = 'https://www.frbsf.org/research-and-insights/publications/doctor-econ/national-debt-80s/';
const DEBT = 'https://www.govinfo.gov/content/pkg/BUDGET-2002-TAB/html/BUDGET-2002-TAB-9-1.htm';
const DEFICIT = 'https://www.govinfo.gov/content/pkg/BUDGET-2008-TAB/html/BUDGET-2008-TAB-3-2.htm';

export const sources: SourceRegistryEntry[] = [
  quote('RG01', 1, {
    text: 'In this present crisis, government is not the solution to our problem; government is the problem.',
    source: 'Inaugural Address',
    who: 'President Ronald Reagan',
    institution: APP,
    date: 'January 20, 1981',
    url: INAUGURAL,
    locator: 'Inaugural address text',
    claim: 'Reagan’s case for smaller government, made in his first speech as president.',
    limits: 'The sentence begins “In this present crisis.” Reagan was speaking of the economic troubles of 1981, not of all government at all times.',
  }),
  quote('RG02', 1, {
    text: 'I regret to say that we’re in the worst economic mess since the Great Depression.',
    source: 'Address to the Nation on the Economy',
    who: 'President Ronald Reagan',
    institution: APP,
    date: 'February 5, 1981',
    url: FEB5,
    locator: 'Speech text',
    claim: 'How Reagan described the economy when he asked the country to support his plan.',
    limits: 'A political speech. Economists later debated how severe the economy was in early 1981.',
  }),
  quote('RG03', 1, {
    text: 'We can no longer procrastinate and hope that things will get better.',
    source: 'Address Before a Joint Session of the Congress on the Program for Economic Recovery',
    who: 'President Ronald Reagan',
    institution: APP,
    date: 'February 18, 1981',
    url: FEB18,
    locator: 'Speech text',
    claim: 'Reagan’s call for fast action on his tax and budget plan.',
    limits: 'A short line from a long speech. The speech set out the whole plan.',
  }),
  quote('RG04', 1, {
    text: 'if they do not report for work within 48 hours, they have forfeited their jobs and will be terminated.',
    source: 'Remarks and a Question-and-Answer Session With Reporters on the Air Traffic Controllers Strike',
    who: 'President Ronald Reagan',
    institution: APP,
    date: 'August 3, 1981',
    url: PATCO,
    locator: 'Remarks in the Rose Garden',
    claim: 'Reagan’s ultimatum to the striking air traffic controllers.',
    limits: 'The sentence begins with the words “if they do not report.” The words before it, about the strike being illegal, are not quoted.',
  }),
  quote('RG05', 1, {
    text: 'In the Economic Recovery Tax Act of 1981 (ERTA), the top individual income tax rate was reduced from 70 percent to 50 percent.',
    source: 'Working Paper 75, Treasury Office of Tax Analysis',
    who: 'Gerald Auten and Robert Carroll',
    institution: 'U.S. Department of the Treasury, Office of Tax Analysis',
    date: 'March 1998',
    url: TREASURY,
    locator: 'Introduction',
    type: 'LATER_HISTORICAL_ANALYSIS',
    claim: 'The 1981 tax act cut the top rate on income from 70 percent to 50 percent.',
    limits: 'A staff paper. It does not state the position of the Treasury Department.',
  }),
  quote('RG06', 1, {
    text: 'The sixth bullet hit the limousine and ricocheted into President Reagan.',
    source: 'Assassination Attempt on President Reagan',
    who: 'Ronald Reagan Presidential Library and Museum',
    institution: 'Ronald Reagan Presidential Library and Museum',
    date: 'Page dated March 30, 1981',
    url: ATTEMPT,
    locator: 'Account of the shooting',
    type: 'REFERENCE_SOURCE',
    claim: 'The bullet that wounded Reagan hit the limousine first and ricocheted into him.',
    limits: 'The same page says Hinckley fired six shots “all missing the president.” The sixth-bullet sentence is the one that matches the rest of the record.',
  }),
  quote('RG07', 2, {
    text: 'the nearly 11 percent unemployment rate reached late in 1982 remains the apex of the post-World War II era',
    source: 'Recession of 1981–82',
    who: 'Tim Sablik',
    institution: 'Federal Reserve History, Federal Reserve Board',
    date: 'Written as of November 22, 2013',
    url: FED_RECESSION,
    locator: 'Closing paragraph',
    type: 'REFERENCE_SOURCE',
    claim: 'Unemployment reached nearly 11 percent late in 1982, the peak of the postwar era.',
    limits: 'The sentence begins with the word “Indeed.” “Apex” means the highest point.',
  }),
  quote('RG08', 2, {
    text: 'By October 1982, inflation had fallen to 5 percent and long-run interest rates began to decline.',
    source: 'Recession of 1981–82',
    who: 'Tim Sablik',
    institution: 'Federal Reserve History, Federal Reserve Board',
    date: 'Written as of November 22, 2013',
    url: FED_RECESSION,
    locator: 'Section on the recession',
    type: 'REFERENCE_SOURCE',
    claim: 'Inflation fell sharply during the 1981–82 recession.',
    limits: 'A summary by the Federal Reserve’s own historians.',
  }),
  quote('RG09', 2, {
    text: 'By the summer of 1980, inflation was near 14.5 percent, and unemployment was over 7.5 percent.',
    source: 'The Great Inflation',
    who: 'Michael Bryan',
    institution: 'Federal Reserve History, Federal Reserve Board',
    date: 'Written as of November 22, 2013',
    url: FED_INFLATION,
    locator: 'Section on the 1979–1980 recession',
    type: 'REFERENCE_SOURCE',
    claim: 'The economy Reagan inherited had high inflation and high unemployment.',
    limits: 'Summer 1980 figures, before Reagan took office.',
  }),
  quote('RG10', 2, {
    text: 'Congress broadened the tax base and further reduced the top statutory tax rate from 50 percent to 28 percent.',
    source: 'Working Paper 75, Treasury Office of Tax Analysis',
    who: 'Gerald Auten and Robert Carroll',
    institution: 'U.S. Department of the Treasury, Office of Tax Analysis',
    date: 'March 1998',
    url: TREASURY,
    locator: 'Introduction',
    type: 'LATER_HISTORICAL_ANALYSIS',
    claim: 'The Tax Reform Act of 1986 cut the top tax rate to 28 percent and widened the tax base.',
    limits: 'The sentence begins “In the Tax Reform Act of 1986.” A staff paper that does not state Treasury policy.',
  }),
  quote('RG11', 2, {
    text: 'About one-half of the publicly held federal government debt outstanding at the end of 2000 was accumulated in the 1980s.',
    source: 'Dr. Econ: the national debt in the 1980s',
    who: 'Federal Reserve Bank of San Francisco',
    institution: 'Federal Reserve Bank of San Francisco, Dr. Econ',
    date: 'November 1, 2000',
    url: FRBSF,
    locator: 'Answer text',
    type: 'REFERENCE_SOURCE',
    claim: 'Much of the public debt of 2000 was built up during the 1980s.',
    limits: 'This is the debt held by the public, not the gross federal debt.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  RG01: q('RG01', 1, sources[0]),
  RG02: q('RG02', 2, sources[1]),
  RG03: q('RG03', 3, sources[2]),
  RG04: q('RG04', 4, sources[3]),
  RG05: q('RG05', 5, sources[4]),
  RG06: q('RG06', 6, sources[5]),
  RG07: q('RG07', 1, sources[6]),
  RG08: q('RG08', 2, sources[7]),
  RG09: q('RG09', 3, sources[8]),
  RG10: q('RG10', 4, sources[9]),
  RG11: q('RG11', 5, sources[10]),
  'r1-1': c('r1-1', 7, 'Ronald Reagan Presidential Library and Museum. Assassination Attempt on President Reagan. Page dated March 30, 1981.', 'Assassination Attempt on President Reagan', 'Ronald Reagan Presidential Library and Museum', 'Ronald Reagan Presidential Library and Museum', 'Reagan was shot on March 30, 1981, 69 days into his term, outside the Washington Hilton. James Brady was hit first, and Reagan was taken to George Washington Hospital.', 'The page has no named author or date of publication.', ATTEMPT),
  'r1-2': c('r1-2', 8, 'Ronald Reagan Presidential Library and Museum. Photograph C3490-4A, Reagan signs the Economic Recovery Tax Act and budget bill at Rancho del Cielo. August 13, 1981.', 'Reagan signs the Economic Recovery Tax Act', 'Ronald Reagan Presidential Library and Museum', 'Ronald Reagan Presidential Library and Museum', 'Reagan signed the Economic Recovery Tax Act on August 13, 1981, at his ranch in California.', 'The date comes from the Library’s catalog record for the photograph.', 'https://www.reaganlibrary.gov/archives/photo/c03490-01'),
  'r1-3': c('r1-3', 9, 'Reagan, Ronald. Address Before a Joint Session of the Congress on the Program for Economic Recovery. February 18, 1981.', 'Address Before a Joint Session of the Congress on the Program for Economic Recovery', APP, APP, 'Reagan asked Congress for a 10 percent cut in income tax rates in each of three years.', 'A proposal. The law that passed, in August 1981, had a different schedule of cuts.', FEB18, 'PRIMARY_SOURCE'),
  'r1-4': c('r1-4', 10, 'American Bar Association Journal. August 5, 1981: Reagan fires air traffic controllers.', 'August 5, 1981: Reagan fires air traffic controllers', 'ABA Journal', 'American Bar Association', 'The air traffic controllers walked out on August 3, 1981. On August 5, Reagan fired more than 11,000 of them who had stayed on strike.', 'Reports of the exact number differ, from about 11,300 to 11,400.', 'https://www.abajournal.com/magazine/article/august_5_1981_reagan_fires_air_traffic_controllers', 'LATER_HISTORICAL_ANALYSIS'),
  'r2-1': c('r2-1', 6, 'Office of Management and Budget. Historical Tables, Table 7.1, Federal Debt at the End of Year.', 'Federal Debt at the End of Year, 1940–2006', 'U.S. Office of Management and Budget', 'U.S. Government Publishing Office', 'Gross federal debt rose from $994.8 billion in 1981 to $2,868.0 billion in 1989, about 2.9 times as much.', 'Gross debt, in current dollars, at the end of each fiscal year (September 30).', DEBT, 'REFERENCE_SOURCE'),
  'r2-2': c('r2-2', 7, 'Office of Management and Budget. Historical Tables, Table 1.2, Summary of Receipts, Outlays and Surpluses or Deficits as Percentages of GDP.', 'Receipts, Outlays and Surpluses or Deficits as Percentages of GDP', 'U.S. Office of Management and Budget', 'U.S. Government Publishing Office', 'The deficit was 2.6 percent of GDP in 1981 and peaked at 6.0 percent in 1983.', 'Fiscal-year figures.', DEFICIT, 'REFERENCE_SOURCE'),
  'r2-3': c('r2-3', 8, 'Reagan, Ronald. Remarks on Signing the Tax Reform Act of 1986. October 22, 1986.', 'Remarks on Signing the Tax Reform Act of 1986', APP, APP, 'Reagan signed the Tax Reform Act on October 22, 1986.', 'The date is from the title of the page.', 'https://www.presidency.ucsb.edu/documents/remarks-signing-the-tax-reform-act-1986', 'PRIMARY_SOURCE'),
  'r2-4': c('r2-4', 9, 'Sablik, Tim. Recession of 1981–82. Federal Reserve History.', 'Recession of 1981–82', 'Tim Sablik', 'Federal Reserve History', 'Paul Volcker became chairman of the Federal Reserve in August 1979, partly because of his views against inflation.', 'A Federal Reserve history essay.', FED_RECESSION, 'REFERENCE_SOURCE'),
  'r2-5': c('r2-5', 10, 'The American Yawp. The Triumph of the Right.', 'The Triumph of the Right', 'The American Yawp', 'Stanford University Press, open textbook', 'Reagan embraced supply-side economics, the idea that lower personal and corporate tax rates would encourage investment and production; critics said the gains would only trickle down. Economist Arthur Laffer predicted tax revenues would rise. George H. W. Bush had called the theory voodoo economics in the 1980 primaries. After Reagan survived an assassination attempt by John Hinckley on March 30, 1981, public support grew, and in July 1981 Congress passed a tax cut that lowered the top income tax rate from 70 to 50 percent and the bottom rate from 14 to 11 percent. In August 1981 Reagan fired more than 11,000 striking air traffic controllers in the PATCO union, which had endorsed him; union membership in the private workforce fell from 20 percent in 1980 to 12 percent in 1990. Congress approved $1.2 trillion in new military spending, and lower taxes plus higher defense spending made the national debt grow; by the end of his first term it equaled 53 percent of GDP, up from 33 percent in 1981. Interest rates passed 20 percent in June 1981. Congress cut food stamps and Aid to Families with Dependent Children. In 1982 the White House worked with House Speaker Tip O’Neill on a bill that took back $98 billion of the tax cuts. Democrats won 26 House seats in 1982. The 1986 Tax Reform Act cut the top corporate rate from 46 to 34 percent and closed many loopholes, with almost no net change in federal revenue. The trade gap grew from $36 billion in 1980 to $170 billion in 1987, factories in the Northeast and Midwest closed, and farm foreclosures soared. On October 19, 1987, the stock market fell 13 percent. The savings and loan bailout cost $132 billion.', 'A college textbook summary.', 'https://www.americanyawp.com/text/29-the-triumph-of-the-right/', 'SCHOLARLY_SECONDARY_SOURCE'),
};
