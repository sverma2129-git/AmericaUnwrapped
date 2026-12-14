import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Reagan Chapters 3 and 4.

const APP = 'The American Presidency Project, University of California, Santa Barbara';
const EVIL = 'https://www.presidency.ucsb.edu/documents/remarks-the-annual-convention-the-national-association-evangelicals-orlando-florida';
const SDI = 'https://www.reaganlibrary.gov/archives/speech/address-nation-defense-and-national-security';
const LEBANON = 'https://www.presidency.ucsb.edu/documents/address-the-nation-events-lebanon-and-grenada';
const SOVIET = 'https://history.state.gov/milestones/1981-1988/u.s.-soviet-relations';
const ELECTION = 'https://www.archives.gov/electoral-college/1984';
const AD = 'https://www.livingroomcandidate.org/commercials/1984/prouder-stronger-better';
const AIDS = 'https://www.presidency.ucsb.edu/documents/remarks-the-american-foundation-for-aids-research-awards-dinner';
const DRUGS = 'https://www.presidency.ucsb.edu/documents/address-the-nation-the-campaign-against-drug-abuse';
const DRUG_ACT = 'https://www.presidency.ucsb.edu/documents/remarks-signing-the-anti-drug-abuse-act-1986';
const IRCA = 'https://www.reaganlibrary.gov/research/speeches/110686a';
const IRCA_APP = 'https://www.presidency.ucsb.edu/documents/statement-signing-the-immigration-reform-and-control-act-1986';
const OCONNOR = 'https://www.archives.gov/legislative/features/oconnor.html';

export const sources: SourceRegistryEntry[] = [
  quote('RG12', 3, {
    text: 'to ignore the facts of history and the aggressive impulses of an evil empire',
    source: 'Remarks at the Annual Convention of the National Association of Evangelicals in Orlando, Florida',
    who: 'President Ronald Reagan',
    institution: APP,
    date: 'March 8, 1983',
    url: EVIL,
    locator: 'Speech text, the passage on the nuclear freeze',
    claim: 'The passage in which Reagan called the Soviet Union an evil empire.',
    limits: 'A fragment of a long sentence. Reagan was urging church leaders not to treat both sides in the Cold War as equally at fault.',
  }),
  quote('RG13', 3, {
    text: 'to give us the means of rendering these nuclear weapons impotent and obsolete.',
    source: 'Address to the Nation on Defense and National Security',
    who: 'President Ronald Reagan',
    institution: 'Ronald Reagan Presidential Library and Museum',
    date: 'March 23, 1983',
    url: SDI,
    locator: 'Speech text, the call to scientists',
    claim: 'The goal Reagan set for what became the Strategic Defense Initiative.',
    limits: 'The sentence begins by calling on scientists “to turn their great talents now to the cause of mankind and world peace.”',
  }),
  quote('RG14', 3, {
    text: 'These small, peaceful nations needed our help.',
    source: 'Address to the Nation on Events in Lebanon and Grenada',
    who: 'President Ronald Reagan',
    institution: APP,
    date: 'October 27, 1983',
    url: LEBANON,
    locator: 'Speech text, on Grenada',
    claim: 'Reagan’s reason for the invasion of Grenada.',
    limits: 'Reagan’s own explanation. Many other countries, and some Americans, disagreed.',
  }),
  quote('RG15', 3, {
    text: 'More than 200 of the sleeping men were killed in that one hideous, insane attack.',
    source: 'Address to the Nation on Events in Lebanon and Grenada',
    who: 'President Ronald Reagan',
    institution: APP,
    date: 'October 27, 1983',
    url: LEBANON,
    locator: 'Speech text, on the Beirut bombing',
    claim: 'Reagan described the loss of life in the bombing of the Marine barracks.',
    limits: 'Reagan’s figure was rounded in a speech four days after the attack.',
  }),
  quote('RG16', 3, {
    text: 'which Soviet leaders found highly threatening',
    source: 'U.S.-Soviet Relations, 1981–1991',
    who: 'Office of the Historian, U.S. Department of State',
    institution: 'U.S. Department of State, Milestones series',
    date: 'Page read December 6, 2026',
    url: SOVIET,
    locator: 'Paragraph on Reagan’s first term',
    type: 'REFERENCE_SOURCE',
    claim: 'The Soviet leaders saw the Strategic Defense Initiative as a threat.',
    limits: 'The State Department has retired this series and no longer updates it.',
  }),
  quote('RG17', 4, {
    text: 'It’s morning again in America.',
    source: 'Prouder, Stronger, Better (campaign advertisement)',
    who: 'Reagan-Bush ’84',
    institution: 'The Living Room Candidate, Museum of the Moving Image',
    date: 'First aired September 17, 1984',
    url: AD,
    locator: 'Opening line of the ad',
    type: 'CONTEMPORARY_REPORTING',
    claim: 'The opening line of the 1984 Reagan campaign ad known as “Morning in America.”',
    limits: 'A campaign advertisement. It was made to win votes.',
  }),
  quote('RG18', 4, {
    text: 'And this calls for urgency, not panic. It calls for compassion, not blame.',
    source: 'Remarks at the American Foundation for AIDS Research Awards Dinner',
    who: 'President Ronald Reagan',
    institution: APP,
    date: 'May 31, 1987',
    url: AIDS,
    locator: 'Speech text',
    claim: 'How Reagan asked Americans to respond to AIDS in a 1987 speech.',
    limits: 'He spoke years after the first reported cases. Critics said the response was too slow.',
  }),
  quote('RG19', 4, {
    text: 'There’s no moral middle ground.',
    source: 'Address to the Nation on the Campaign Against Drug Abuse',
    who: 'First Lady Nancy Reagan',
    institution: APP,
    date: 'September 14, 1986',
    url: DRUGS,
    locator: 'Nancy Reagan’s part of the joint address',
    claim: 'Nancy Reagan’s message in the national campaign against drugs.',
    limits: 'A political speech. Critics said the campaign relied on punishment more than treatment.',
  }),
  quote('RG20', 4, {
    text: 'Drug abuse is a repudiation of everything America is.',
    source: 'Address to the Nation on the Campaign Against Drug Abuse',
    who: 'President Ronald Reagan',
    institution: APP,
    date: 'September 14, 1986',
    url: DRUGS,
    locator: 'Ronald Reagan’s part of the joint address',
    claim: 'How Reagan framed the drug problem as a threat to the country.',
    limits: 'A political speech.',
  }),
  quote('RG21', 4, {
    text: 'the most comprehensive reform of our immigration laws since 1952.',
    source: 'Remarks on Signing the Immigration Reform and Control Act of 1986',
    who: 'President Ronald Reagan',
    institution: 'Ronald Reagan Presidential Library and Museum',
    date: 'November 6, 1986',
    url: IRCA,
    locator: 'Transcript of the signing remarks',
    claim: 'Reagan called the 1986 immigration law the largest reform since 1952.',
    limits: 'The sentence begins before this phrase. Reagan’s description, not a historian’s.',
  }),
  quote('RG22', 4, {
    text: 'The employer sanctions program is the keystone and major element.',
    source: 'Statement on Signing the Immigration Reform and Control Act of 1986',
    who: 'President Ronald Reagan',
    institution: APP,
    date: 'November 6, 1986',
    url: IRCA_APP,
    locator: 'Signing statement',
    claim: 'The part of the law Reagan called the most important: penalties on employers who hire workers without legal status.',
    limits: 'The statement goes on to describe the legalization program.',
  }),
  quote('RG23', 4, {
    text: 'After the hearings were completed, the full Senate voted to confirm O’Connor on September 21, 1981 by a vote of 99-0.',
    source: 'Sandra Day O’Connor',
    who: 'Center for Legislative Archives, National Archives',
    institution: 'National Archives and Records Administration',
    date: 'Page last reviewed in 2019',
    url: OCONNOR,
    locator: 'Account of the nomination',
    type: 'REFERENCE_SOURCE',
    claim: 'The Senate confirmed Sandra Day O’Connor 99 to 0 on September 21, 1981.',
    limits: 'An archives feature, with no named author.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  RG12: q('RG12', 1, sources[0]),
  RG13: q('RG13', 2, sources[1]),
  RG14: q('RG14', 3, sources[2]),
  RG15: q('RG15', 4, sources[3]),
  RG16: q('RG16', 5, sources[4]),
  RG17: q('RG17', 1, sources[5]),
  RG18: q('RG18', 2, sources[6]),
  RG19: q('RG19', 3, sources[7]),
  RG20: q('RG20', 4, sources[8]),
  RG21: q('RG21', 5, sources[9]),
  RG22: q('RG22', 6, sources[10]),
  RG23: q('RG23', 7, sources[11]),
  'r3-1': c('r3-1', 6, 'Office of the Historian, U.S. Department of State. U.S.-Soviet Relations, 1981–1991.', 'U.S.-Soviet Relations, 1981–1991', 'Office of the Historian, U.S. Department of State', 'U.S. Department of State, Milestones series', 'Reagan called the Soviet Union an “evil empire” and introduced the Strategic Defense Initiative. In fall 1983, Korean Air Lines Flight 007 was shot down, NATO deployed new missiles in Western Europe, and Soviet negotiators walked out of arms talks.', 'The State Department has retired this series and no longer updates it.', SOVIET),
  'r3-2': c('r3-2', 7, 'Vietnam Veterans of Foreign Wars. They came in peace. Richard Camp and Suzanne Pool-Camp. October 21, 2019.', 'They came in peace', 'Richard Camp and Suzanne Pool-Camp', 'Veterans of Foreign Wars', 'The Beirut barracks bombing on October 23, 1983 killed 241 American service members: 220 Marines, 18 sailors and three soldiers.', 'A veterans’ organization article, not a government record.', 'https://www.vfw.org/media-and-events/latest-releases/archives/2019/10/they-came-in-peace', 'LATER_HISTORICAL_ANALYSIS'),
  'r3-3': c('r3-3', 8, 'Reagan, Ronald. Address to the Nation on Events in Lebanon and Grenada. October 27, 1983.', 'Address to the Nation on Events in Lebanon and Grenada', APP, APP, 'About 1,000 Americans were on Grenada, 800 of them medical students. Reagan said six Caribbean states joined by Jamaica and Barbados asked for help, and he ordered ships to the island.', 'Reagan’s own account.', LEBANON, 'PRIMARY_SOURCE'),
  'r3-4': c('r3-4', 9, 'The American Yawp. The Triumph of the Right.', 'The Triumph of the Right', 'The American Yawp', 'Stanford University Press, open textbook', 'Reagan called the Soviet Union an evil empire in 1983 and predicted in 1982 that it would end up on the ash heap of history. Defense spending rose from $171 billion in 1981 to $229 billion in 1985, the highest level since the Vietnam War; Reagan called this peace through strength. The Reagan Doctrine promised aid to anticommunist forces around the world. After INF and START arms talks broke down in 1983, the United States placed Pershing II missiles in Western Europe to counter Soviet SS-20s. Reagan announced the Strategic Defense Initiative in March 1983, a space-based system to shoot down Soviet missiles; critics called it Star Wars, and Secretary of State George Shultz told aides the technology did not exist. A June 1982 nuclear freeze rally drew almost a million people to Central Park in New York. Reagan sent Marines to Beirut in 1982 as peacekeepers after Israel invaded Lebanon; on October 23, 1983, a suicide bomber killed 241 Americans there, and Reagan withdrew the Marines in March 1984. In October 1983, after communists with ties to Cuba took over Grenada, U.S. forces invaded in Operation Urgent Fury and overthrew the government in less than a week. The United States gave more than $4 billion to the government of El Salvador from 1981 to 1990.', 'A college textbook summary.', 'https://www.americanyawp.com/text/29-the-triumph-of-the-right/', 'SCHOLARLY_SECONDARY_SOURCE'),
  'r4-1': c('r4-1', 8, 'National Archives. 1984 Electoral College Results. Page last reviewed December 10, 2019.', '1984 Electoral College Results', 'National Archives and Records Administration', 'National Archives and Records Administration', 'Reagan won 525 electoral votes and Walter Mondale won 13, from Minnesota and the District of Columbia.', 'The page does not state the count of states. Reagan won every state except Minnesota, 49 in all, according to its table.', ELECTION, 'REFERENCE_SOURCE'),
  'r4-2': c('r4-2', 9, 'Centers for Disease Control. Pneumocystis Pneumonia, Los Angeles. Morbidity and Mortality Weekly Report. June 1981.', 'Pneumocystis Pneumonia — Los Angeles', 'Centers for Disease Control', 'Morbidity and Mortality Weekly Report', 'In June 1981, the CDC reported five young men in Los Angeles treated for a rare pneumonia. It was the first published report of what became known as AIDS.', 'The page is dated only by its address, June 1981. The “first published report” description comes from later CDC accounts.', 'https://www.cdc.gov/mmwr/preview/mmwrhtml/june_5.htm', 'PRIMARY_SOURCE'),
  'r4-3': c('r4-3', 10, 'Reagan, Ronald. Remarks on Signing the Anti-Drug Abuse Act of 1986. October 27, 1986.', 'Remarks on Signing the Anti-Drug Abuse Act of 1986', APP, APP, 'Reagan signed the Anti-Drug Abuse Act on October 27, 1986, six weeks after the joint address with Nancy Reagan.', 'Reagan’s remarks, not the law itself.', DRUG_ACT, 'PRIMARY_SOURCE'),
  'r4-4': c('r4-4', 11, 'National Archives. Sandra Day O’Connor. Center for Legislative Archives.', 'Sandra Day O’Connor', 'Center for Legislative Archives', 'National Archives and Records Administration', 'Reagan’s nomination of O’Connor kept his 1980 campaign promise to name the first woman to the Supreme Court.', 'An archives feature, with no named author.', OCONNOR, 'REFERENCE_SOURCE'),
  'r4-5': c('r4-5', 12, 'The American Yawp. The Triumph of the Right.', 'The Triumph of the Right', 'The American Yawp', 'Stanford University Press, open textbook', 'In 1983 a bipartisan commission recommended changes to Social Security, including raising the retirement age gradually from 65 to 67 and raising payroll taxes; Congress passed them. Real disposable income rose 2.5 percent in 1983 and 5.8 percent in 1984, unemployment fell to 7.5 percent in 1984 and inflation fell to 3.5 percent. Reagan called it morning again in America. Walter Mondale, Carter’s vice president, won the 1984 Democratic nomination over Gary Hart and Jesse Jackson and chose Geraldine Ferraro, the first woman on a major party’s presidential ticket. Reagan won 49 of 50 states and 58.8 percent of the vote. The 1986 Immigration Reform and Control Act gave legal status to nearly three million undocumented workers but did not stop new unauthorized migration. Reagan named 368 federal judges and three Supreme Court justices, O’Connor, Scalia and Kennedy; the Senate rejected Robert Bork 58 to 42 in 1987. When AIDS appeared, most victims were gay men; the administration met it with indifference, and gay activists such as Larry Kramer organized their own response, including the Gay Men’s Health Crisis and the AIDS Memorial Quilt, begun in 1985. Surgeon General C. Everett Koop called for more AIDS research money. By 1987 federal AIDS research spending reached $500 million, and Reagan set up a presidential commission on AIDS. By 1984 more women worked outside the home than in it. MTV began in 1981.', 'A college textbook summary.', 'https://www.americanyawp.com/text/29-the-triumph-of-the-right/', 'SCHOLARLY_SECONDARY_SOURCE'),
};
