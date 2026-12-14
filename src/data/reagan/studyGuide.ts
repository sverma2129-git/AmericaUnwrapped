import type { ApExam } from '@/types/unit';
import type { DbqPrompt, PresidencySummary, TurningPoint, WritingPrompt } from '@/types/studyGuide';

export const PRESIDENCIES: PresidencySummary[] = [
  {
    id: 'reagan',
    name: 'Ronald Reagan (1981–1989)',
    doctrine: 'Smaller government, lower taxes, and strength abroad with room for talks',
    keyActions:
      'Cut income tax rates in 1981 and 1986. Fired striking air traffic controllers. Built up the military and proposed a missile defense. Signed the INF Treaty with Gorbachev in 1987.',
    turningPoint: 'The summits with Gorbachev, which moved relations from walkouts to a treaty.',
    examPitfall:
      'Do not say Reagan took down the Berlin Wall. It opened in November 1989, after Reagan had left office.',
  },
  {
    id: 'bush',
    name: 'George H. W. Bush (1989–1993)',
    doctrine: 'Manage the end of the Cold War carefully',
    keyActions:
      'Was president when the Berlin Wall opened and the Soviet Union ended. Met Gorbachev at Malta in December 1989. Pardoned six people in the Iran-Contra case in 1992.',
    turningPoint: 'The end of the Soviet Union in December 1991.',
    examPitfall: 'Keep the years straight: Bush took office in January 1989, before the wall opened.',
  },
];

export const TURNING_POINTS: TurningPoint[] = [
  { date: 'January 20, 1981', event: 'The inaugural address', significance: 'Reagan says government is the problem in the present crisis.', chapterId: 'reagan-revolution', presidencyId: 'reagan' },
  { date: 'August 1981', event: 'The PATCO strike', significance: 'Reagan fires more than 11,000 controllers and shows he will not back down.', chapterId: 'reagan-revolution', presidencyId: 'reagan' },
  { date: 'August 13, 1981', event: 'The tax cut', significance: 'The top income tax rate falls from 70 percent to 50 percent.', chapterId: 'reagan-revolution', presidencyId: 'reagan', highlight: true },
  { date: 'October 1982', event: 'Inflation breaks', significance: 'Inflation falls to 5 percent after a deep recession.', chapterId: 'reagan-reaganomics', presidencyId: 'reagan' },
  { date: 'March 23, 1983', event: 'Missile defense', significance: 'The Strategic Defense Initiative alarms Soviet leaders.', chapterId: 'reagan-cold-war-buildup', presidencyId: 'reagan' },
  { date: 'November 1984', event: 'Reagan’s landslide', significance: 'He wins 525 electoral votes.', chapterId: 'reagan-morning-in-america', presidencyId: 'reagan' },
  { date: 'November 1986', event: 'Iran-Contra comes out', significance: 'Secret arms sales and money to the contras become public.', chapterId: 'reagan-iran-contra', presidencyId: 'reagan', highlight: true },
  { date: 'November 1985', event: 'Geneva summit', significance: 'Reagan and Gorbachev meet for the first time.', chapterId: 'reagan-gorbachev', presidencyId: 'reagan' },
  { date: 'December 8, 1987', event: 'INF Treaty', significance: 'A class of nuclear missiles is eliminated.', chapterId: 'reagan-cold-war-ends', presidencyId: 'reagan', highlight: true },
  { date: 'November 9, 1989', event: 'The wall opens', significance: 'The divide of Europe begins to end.', chapterId: 'reagan-cold-war-ends', presidencyId: 'bush' },
  { date: 'December 25, 1991', event: 'The Soviet Union ends', significance: 'The Cold War is over.', chapterId: 'reagan-cold-war-ends', presidencyId: 'bush' },
];

export const WRITING_PRACTICE: WritingPrompt[] = [
  {
    question: 'What did Reagan try to do in 1981, and how?',
    chapterId: 'reagan-revolution',
    include: ['The inaugural address', 'The Economic Recovery Tax Act', 'The PATCO firings'],
    sample:
      'Reagan said government was the problem in the present crisis. He asked for lower spending and tax rates, and signed a law that cut the top rate from 70 percent to 50 percent. He also fired striking air traffic controllers, showing a firm stand.',
  },
  {
    question: 'How did inflation and debt change in the 1980s?',
    chapterId: 'reagan-reaganomics',
    include: ['The 1981–82 recession', 'Inflation falling', 'Deficits and debt'],
    sample:
      'A deep recession and high interest rates brought inflation down to 5 percent by October 1982. But the government ran large deficits, and gross debt grew about three times as large between 1981 and 1989.',
  },
  {
    question: 'Why did relations with the Soviet Union grow worse in 1983?',
    chapterId: 'reagan-cold-war-buildup',
    include: ['The evil empire speech', 'The missile defense plan', 'Walkouts from arms talks'],
    sample:
      'Reagan called the Soviet Union an evil empire and proposed a missile defense that Soviet leaders found threatening. In the fall, a Korean airliner was shot down, NATO placed new missiles and Soviet negotiators walked out.',
  },
  {
    question: 'What was Iran-Contra, and why did it matter?',
    chapterId: 'reagan-iran-contra',
    include: ['The Boland Amendment', 'Arms to Iran and money to the contras', 'Reagan’s March 1987 admission'],
    sample:
      'Officials sold weapons to Iran to try to free hostages, and some money went to the contras despite a ban by Congress. In March 1987, Reagan said the facts showed arms had been traded for hostages. Congress had banned the aid, so it tested whether a president could keep it going anyway.',
  },
  {
    question: 'How did the Cold War change from 1985 to 1991?',
    chapterId: 'reagan-cold-war-ends',
    include: ['Gorbachev’s reforms', 'The INF Treaty', 'The fall of the Berlin Wall'],
    sample:
      'Gorbachev wanted reform and calmer relations. He and Reagan signed the INF Treaty in 1987. The Berlin Wall opened in 1989, and the Soviet Union ended in 1991.',
  },
];

export const DBQ_PROMPTS: DbqPrompt[] = [
  {
    number: 1,
    theme: 'Conservatism and government, 1981–1989',
    prompt: 'Evaluate the extent to which the Reagan administration changed the role of the federal government from 1981 to 1989.',
    thesis: 'Reagan shifted taxes and the political tone sharply, but the large programs of the New Deal and Great Society continued.',
    evidence: [
      'The 1981 tax cut and the 1986 Tax Reform Act',
      'The PATCO firings',
      'Gross federal debt growing about 2.9 times from 1981 to 1989',
      'The immigration and drug laws of 1986',
    ],
    commonErrors: ['Saying government got smaller overall', 'Listing events without judging how much changed', 'Ignoring the debt'],
    documents: [{ citationId: 'RG01' }, { citationId: 'RG02' }, { citationId: 'RG04' }, { citationId: 'RG05' }, { citationId: 'RG10' }, { citationId: 'RG11' }, { imageId: 'reagan-volcker-1981' }],
  },
  {
    number: 2,
    theme: 'End of the Cold War, 1981–1991',
    prompt: 'Evaluate the extent to which U.S. policy caused the end of the Cold War.',
    thesis: 'American pressure and willingness to negotiate mattered, but change inside the Soviet Union was essential.',
    evidence: [
      'The Strategic Defense Initiative and the defense buildup',
      'The summits and the INF Treaty',
      'Gorbachev’s reforms and loosened control over Eastern Europe',
      'The opening of the Berlin Wall',
    ],
    commonErrors: ['Giving all credit to one person', 'Mixing up the order of events', 'Forgetting Bush was president in 1989'],
    documents: [{ citationId: 'RG12' }, { citationId: 'RG13' }, { citationId: 'RG33' }, { citationId: 'RG42' }, { citationId: 'RG36' }, { citationId: 'RG38' }, { imageId: 'reagan-gorbachev-reykjavik-1986' }],
  },
  {
    number: 3,
    theme: 'Presidential power, 1973–1992',
    prompt: 'Evaluate the extent to which Iran-Contra showed continuity with the abuses of power exposed in the Watergate era.',
    thesis: 'Both involved secrecy and defiance of limits, but Iran-Contra did not end a presidency and ended with pardons.',
    evidence: [
      'The Boland Amendment',
      'The diversion of arms money announced in November 1986',
      'Walsh’s charges and Bush’s 1992 pardons',
      'Watergate-era reforms such as the War Powers Resolution',
    ],
    commonErrors: ['Saying Reagan was impeached', 'Treating the two scandals as identical', 'Leaving out the congressional ban'],
    documents: [{ citationId: 'WG10' }, { citationId: 'WG19' }, { citationId: 'RG24' }, { citationId: 'RG27' }, { citationId: 'RG31' }, { citationId: 'RG32' }, { imageId: 'tower-report-1987' }],
  },
];

/** Practice in the AP exam format used from May 2027. */
export const AP_EXAM: ApExam = {
  saqs: [
    {
      kind: 'saq',
      source: 'secondary',
      citationIds: ['RG44', 'RG45'],
      intro: 'Read the historian’s argument, then answer (a), (b) and (c).',
      parts: [
        { label: 'a', prompt: 'Briefly describe the two approaches to the Soviet Union that the historians describe.', model: 'Reagan built up American forces, and at the same time he wrote to Soviet leaders asking for talks on arms cuts.' },
        { label: 'b', prompt: 'Briefly explain ONE piece of evidence of Reagan’s pressure on the Soviets.', model: 'In 1983 he called the Soviet Union an evil empire and proposed a missile defense plan people called Star Wars.' },
        { label: 'c', prompt: 'Briefly explain ONE cause of the end of the Cold War other than Reagan’s policies.', model: 'Gorbachev’s reforms, and a Soviet economy too weak to keep up the arms race, mattered as much.' },
      ],
    },
    {
      kind: 'saq',
      source: 'primary',
      citationIds: ['RG01'],
      intro: 'Read the source, then answer (a), (b) and (c).',
      parts: [
        { label: 'a', prompt: 'Briefly describe Reagan’s view of government in 1981.', model: 'He said government was the cause of the country’s problems, not the cure.' },
        { label: 'b', prompt: 'Briefly explain ONE policy that put this view into action.', model: 'The 1981 tax act cut the top income tax rate from 70 to 50 percent.' },
        { label: 'c', prompt: 'Briefly explain ONE way the federal government did not shrink under Reagan.', model: 'Military spending grew, and so did the federal debt.' },
      ],
    },
    {
      kind: 'saq',
      source: 'visual',
      imageId: 'reagan-brandenburg-1987',
      intro: 'Look at the picture, then answer (a), (b) and (c).',
      parts: [
        { label: 'a', prompt: 'Briefly describe the event shown.', model: 'Reagan speaks at the Brandenburg Gate in 1987 with the Berlin Wall behind him.' },
        { label: 'b', prompt: 'Briefly explain ONE reason the Berlin Wall mattered in the Cold War.', model: 'It had split the city since 1961 and stood for the division of Europe between East and West.' },
        { label: 'c', prompt: 'Briefly explain ONE development between 1987 and 1991 that followed.', model: 'The wall opened in November 1989, and the Soviet Union ended in December 1991.' },
      ],
    },
  ],
  leq: {
    kind: 'leq',
    intro: 'From 1945 to 2000, Americans argued over the size and role of the federal government.',
    prompt: 'Evaluate the extent to which the conservative movement changed the role of the federal government from 1945 to 2000.',
    reasoning: 'Continuity and change',
    scaffold: [
      { label: 'Thesis', hint: 'Weigh what conservatives changed against what stayed.' },
      { label: 'Before', hint: 'The New Deal order and the Great Society.' },
      { label: 'Change', hint: 'Reagan’s tax cuts, fewer regulations and the military buildup.' },
      { label: 'Continuity', hint: 'Social Security and Medicare stayed, and deficits grew.' },
      { label: 'Complexity', hint: 'Compare what conservatives promised with what changed.' },
    ],
  },
};
