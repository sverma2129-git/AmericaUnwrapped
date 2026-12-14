import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Reagan Chapter 7.

const APP = 'The American Presidency Project, University of California, Santa Barbara';
const BRANDENBURG = 'https://www.presidency.ucsb.edu/documents/remarks-east-west-relations-the-brandenburg-gate-west-berlin';
const INF_STATE = 'https://2009-2017.state.gov/t/avc/trty/102360.htm';
const SHORT = 'https://history.state.gov/departmenthistory/short-history/gorbachev';
const COLLAPSE = 'https://history.state.gov/milestones/1989-1992/collapse-soviet-union';
const SOVIET = 'https://history.state.gov/milestones/1981-1988/u.s.-soviet-relations';
const BERLIN = 'https://berlin.de/mauer/en/history/opening-of-the-wall';

export const sources: SourceRegistryEntry[] = [
  quote('RG36', 7, {
    text: 'Mr. Gorbachev, tear down this wall!',
    source: 'Remarks on East-West Relations at the Brandenburg Gate in West Berlin',
    who: 'President Ronald Reagan',
    institution: APP,
    date: 'June 12, 1987',
    url: BRANDENBURG,
    locator: 'Speech text',
    claim: 'Reagan’s challenge to the Soviet leader at the Berlin Wall.',
    limits: 'The line follows “Mr. Gorbachev, open this gate!” and is part of a longer speech.',
  }),
  quote('RG37', 7, {
    text: 'Their personal relationship produced its most practical result in December 1987, when the two leaders signed the Intermediate Range Nuclear Forces (INF) Treaty.',
    source: 'Gorbachev and Perestroika',
    who: 'Office of the Historian, U.S. Department of State',
    institution: 'U.S. Department of State, Short History of the Department of State',
    date: 'Page read December 6, 2026',
    url: SHORT,
    locator: 'Paragraph on the summits',
    type: 'REFERENCE_SOURCE',
    claim: 'Reagan and Gorbachev signed the INF Treaty in December 1987.',
    limits: 'The State Department has retired this series and no longer updates it.',
  }),
  quote('RG38', 7, {
    text: 'The treaty, which eliminated an entire class of missiles in Europe, was a milestone in the history of the Cold War.',
    source: 'Gorbachev and Perestroika',
    who: 'Office of the Historian, U.S. Department of State',
    institution: 'U.S. Department of State, Short History of the Department of State',
    date: 'Page read December 6, 2026',
    url: SHORT,
    locator: 'Paragraph on the summits',
    type: 'REFERENCE_SOURCE',
    claim: 'The INF Treaty removed a whole class of missiles from Europe.',
    limits: 'The State Department has retired this series and no longer updates it.',
  }),
  quote('RG39', 7, {
    text: 'the Cold War ended swiftly, nearly entirely peacefully, and on U.S. terms.',
    source: 'U.S.-Soviet Relations, 1981–1991',
    who: 'Office of the Historian, U.S. Department of State',
    institution: 'U.S. Department of State, Milestones series',
    date: 'Page read December 6, 2026',
    url: SOVIET,
    locator: 'Closing paragraph',
    type: 'REFERENCE_SOURCE',
    claim: 'How the State Department’s historians sum up the end of the Cold War.',
    limits: 'One view. Historians disagree about how much credit goes to Reagan, to Gorbachev, and to forces inside the Soviet Union.',
  }),
  quote('RG40', 7, {
    text: 'On December 25, 1991, the Soviet hammer and sickle flag lowered for the last time over the Kremlin',
    source: 'The Collapse of the Soviet Union',
    who: 'Office of the Historian, U.S. Department of State',
    institution: 'U.S. Department of State, Milestones series',
    date: 'Page read December 6, 2026',
    url: COLLAPSE,
    locator: 'Paragraph on the end of the Soviet Union',
    type: 'REFERENCE_SOURCE',
    claim: 'The Soviet flag came down over the Kremlin on December 25, 1991.',
    limits: 'The sentence continues. Some sources give December 26 as the date the Soviet legislature voted the country out of existence.',
  }),
  quote('RG41', 7, {
    text: 'I am very pleased with the action of the United States Senate in consenting to ratification of the INF treaty.',
    source: 'Statement on Senate Ratification of the Intermediate-Range Nuclear Forces Treaty',
    who: 'President Ronald Reagan',
    institution: APP,
    date: 'May 27, 1988',
    url: 'https://www.presidency.ucsb.edu/documents/statement-senate-ratification-the-intermediate-range-nuclear-forces-treaty',
    locator: 'Statement text',
    claim: 'Reagan welcomed the Senate’s approval of the INF Treaty.',
    limits: 'A short statement.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  RG36: q('RG36', 1, sources[0]),
  RG37: q('RG37', 2, sources[1]),
  RG38: q('RG38', 3, sources[2]),
  RG39: q('RG39', 4, sources[3]),
  RG40: q('RG40', 5, sources[4]),
  RG41: q('RG41', 6, sources[5]),
  'r7-1': c('r7-1', 7, 'U.S. Department of State, Office of the Historian. Intermediate-Range Nuclear Forces Treaty. Signed at Washington December 8, 1987.', 'Intermediate-Range Nuclear Forces Treaty', 'U.S. Department of State', 'U.S. Department of State archive', 'The INF Treaty was signed by Reagan and Gorbachev at a summit in Washington on December 8, 1987. The Senate advised ratification on May 27, 1988, and the instruments of ratification were exchanged on June 1, 1988.', 'A State Department treaty page.', INF_STATE, 'REFERENCE_SOURCE'),
  'r7-2': c('r7-2', 8, 'Office of the Historian, U.S. Department of State. The Collapse of the Soviet Union.', 'The Collapse of the Soviet Union', 'Office of the Historian, U.S. Department of State', 'U.S. Department of State, Milestones series', 'Gorbachev’s loosening of Soviet control over Eastern Europe led to the collapse of the Berlin Wall in November 1989. On December 25, 1991, Gorbachev resigned and Boris Yeltsin remained as president of an independent Russia.', 'The State Department has retired this series and no longer updates it.', COLLAPSE, 'REFERENCE_SOURCE'),
  'r7-3': c('r7-3', 9, 'Berlin.de. Opening and fall of the Berlin Wall.', 'Opening and fall of the Berlin Wall', 'Berlin.de, official city portal', 'Land Berlin', 'On the evening of November 9, 1989, an East German official announced new travel rules for East Germans. Crowds gathered at the border crossings, and guards opened them that night.', 'A city history page, not an archive. It places the press conference shortly before 7 p.m.', BERLIN, 'REFERENCE_SOURCE'),
  'r7-4': c('r7-4', 10, 'Office of the Historian, U.S. Department of State. U.S.-Soviet Relations, 1981–1991.', 'U.S.-Soviet Relations, 1981–1991', 'Office of the Historian, U.S. Department of State', 'U.S. Department of State, Milestones series', 'In May 1988, in Red Square in Moscow, Reagan said that the term “evil empire” belonged to “another era.” After the Malta summit with Bush in December 1989, a Gorbachev spokesman said the Cold War had been buried at the bottom of the Mediterranean.', 'The State Department has retired this series and no longer updates it.', SOVIET, 'REFERENCE_SOURCE'),
  'r7-5': c('r7-5', 11, 'The American Yawp. The Triumph of the Right.', 'The Triumph of the Right', 'The American Yawp', 'Stanford University Press, open textbook', 'Reagan mixed tough anticommunist speeches, such as his 1987 speech at the Berlin Wall, with a willingness to negotiate. The most important causes of the Soviet collapse lay inside the Soviet bloc. Dissident groups such as Poland’s Solidarity and East Germany’s New Forum pressed their governments, and in Poland the Catholic Church under Pope John Paul II opposed communism. When Gorbachev made clear he would not send Soviet troops to save them, communist governments fell one by one in 1989 in Poland, Hungary, Czechoslovakia, Romania, Bulgaria and East Germany. Gorbachev’s reforms weakened the Soviet system, and by 1991 the Soviet Union had broken up.', 'A college textbook summary.', 'https://www.americanyawp.com/text/29-the-triumph-of-the-right/', 'SCHOLARLY_SECONDARY_SOURCE'),
};
