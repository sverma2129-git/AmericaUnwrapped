import type { ApExam } from '@/types/unit';
import type { DbqPrompt, PresidencySummary, TurningPoint, WritingPrompt } from '@/types/studyGuide';

/** The study guide groups this unit by era. */
export const PRESIDENCIES: PresidencySummary[] = [
  {
    id: 'nd-era-collapse',
    name: 'Collapse (1929–1933)',
    doctrine: 'Wait for recovery',
    keyActions: 'Prices, banks and jobs fell while business and charity were asked to help.',
    turningPoint: 'The market crashes in October 1929.',
    examPitfall: 'The crash was not the only cause.',
  },
  {
    id: 'nd-era-first-deal',
    name: 'First New Deal (1933–1934)',
    doctrine: 'Stop the panic',
    keyActions: 'Banks were checked and new agencies gave work and farm payments.',
    turningPoint: 'The bank holiday of March 1933.',
    examPitfall: 'It did not end the slump.',
  },
  {
    id: 'nd-era-second-deal',
    name: 'Second New Deal (1935–1936)',
    doctrine: 'Build security',
    keyActions: 'Pensions, work programs and labor rights widened federal duties.',
    turningPoint: 'Social Security passes in 1935.',
    examPitfall: 'Some workers were left out.',
  },
  {
    id: 'nd-era-slowdown',
    name: 'Limits (1937–1939)',
    doctrine: 'Hold the gains',
    keyActions: 'A court fight and a new slump slowed reform.',
    turningPoint: 'The court plan fails in 1937.',
    examPitfall: 'The programs did not vanish.',
  },
];

export const TURNING_POINTS: TurningPoint[] = [
  {
    date: '1929',
    event: 'Stock crash',
    significance: 'Prices collapse in October.',
    chapterId: 'new-deal-crash',
    presidencyId: 'nd-era-collapse',
    highlight: true,
  },
  { date: '1930', event: 'High tariff', significance: 'World trade shrinks.', chapterId: 'new-deal-crash', presidencyId: 'nd-era-collapse' },
  {
    date: '1931',
    event: 'Drought begins',
    significance: 'The plains dry out.',
    chapterId: 'new-deal-hard-times',
    presidencyId: 'nd-era-collapse',
    highlight: true,
  },
  {
    date: '1932',
    event: 'Bonus Army',
    significance: 'Troops clear the veterans’ camp.',
    chapterId: 'new-deal-hoover',
    presidencyId: 'nd-era-collapse',
    highlight: true,
  },
  {
    date: '1932',
    event: 'Roosevelt elected',
    significance: 'Voters choose change.',
    chapterId: 'new-deal-hoover',
    presidencyId: 'nd-era-collapse',
    highlight: true,
  },
  {
    date: '1933',
    event: 'Bank holiday',
    significance: 'Banks close and are checked.',
    chapterId: 'new-deal-hundred-days',
    presidencyId: 'nd-era-first-deal',
    highlight: true,
  },
  {
    date: '1933',
    event: 'Hundred days',
    significance: 'Many new agencies appear.',
    chapterId: 'new-deal-hundred-days',
    presidencyId: 'nd-era-first-deal',
    highlight: true,
  },
  {
    date: '1935',
    event: 'Social Security',
    significance: 'Pensions and jobless pay begin.',
    chapterId: 'new-deal-second',
    presidencyId: 'nd-era-second-deal',
    highlight: true,
  },
  {
    date: '1935',
    event: 'Wagner Act',
    significance: 'Unions win legal protection.',
    chapterId: 'new-deal-second',
    presidencyId: 'nd-era-second-deal',
    highlight: true,
  },
  {
    date: '1937',
    event: 'Court plan',
    significance: 'The plan to add justices fails.',
    chapterId: 'new-deal-limits',
    presidencyId: 'nd-era-slowdown',
    highlight: true,
  },
  {
    date: '1937',
    event: 'Recession',
    significance: 'Spending cuts bring a new slump.',
    chapterId: 'new-deal-limits',
    presidencyId: 'nd-era-slowdown',
  },
  {
    date: '1938',
    event: 'Wage law',
    significance: 'A floor is set for pay and hours.',
    chapterId: 'new-deal-limits',
    presidencyId: 'nd-era-slowdown',
  },
];

export const WRITING_PRACTICE: WritingPrompt[] = [
  {
    question: 'Why did the crash turn into a long slump?',
    chapterId: 'new-deal-crash',
    include: ['Debt', 'Banks', 'Tariff'],
    sample: 'Debt, failing banks and lost trade spread the damage.',
  },
  {
    question: 'Who suffered most, and why?',
    chapterId: 'new-deal-hard-times',
    include: ['Jobs', 'Dust', 'Race'],
    sample: 'Loss was wide, and discrimination made it worse for some.',
  },
  {
    question: 'How did culture respond to hard times?',
    chapterId: 'new-deal-culture',
    include: ['Movies', 'Steinbeck', 'Lange'],
    sample: 'It offered escape and also showed suffering.',
  },
  {
    question: 'What did Hoover do, and why did it fail to satisfy?',
    chapterId: 'new-deal-hoover',
    include: ['Charity', 'Loans', 'Veterans'],
    sample: 'He relied on private action and loans, with little direct aid.',
  },
  {
    question: 'What did the hundred days change?',
    chapterId: 'new-deal-hundred-days',
    include: ['Banks', 'Work', 'Farms'],
    sample: 'Washington acted fast and took new roles.',
  },
  {
    question: 'Why did a second New Deal follow?',
    chapterId: 'new-deal-second',
    include: ['Critics', 'Courts', 'Unions'],
    sample: 'Pressure from critics and court losses pushed new laws.',
  },
  {
    question: 'Where did the New Deal fall short?',
    chapterId: 'new-deal-limits',
    include: ['Court', 'Recession', 'Race'],
    sample: 'It did not end the slump and left many out.',
  },
];

export const DBQ_PROMPTS: DbqPrompt[] = [
  {
    number: 1,
    theme: 'The role of government',
    prompt: 'Evaluate the extent to which the New Deal changed the role of the federal government.',
    thesis: 'The New Deal gave Washington lasting duties for jobs, savings and security, though private ownership remained.',
    evidence: ['Banks', 'Work', 'Security', 'Labor'],
    commonErrors: ['Ignoring Hoover’s loans', 'Treating all programs as one', 'Skipping the limits'],
    documents: [
      { citationId: 'ND05' },
      { citationId: 'ND06' },
      { citationId: 'ND07' },
      { citationId: 'ND09' },
      { citationId: 'ND11' },
      { imageId: 'fireside' },
      { imageId: 'social-security' },
    ],
  },
  {
    number: 2,
    theme: 'Hard times',
    prompt: 'Evaluate the extent to which the Great Depression affected Americans unequally.',
    thesis: 'Loss was broad, but race, region and type of work shaped how hard it fell.',
    evidence: ['Unemployment', 'Dust', 'Race', 'Women'],
    commonErrors: ['Assuming equal suffering', 'Ignoring deportation', 'Listing without argument'],
    documents: [
      { citationId: 'ND02' },
      { citationId: 'ND11' },
      { citationId: 'ND12' },
      { citationId: 'ND14' },
      { imageId: 'migrant-mother' },
      { imageId: 'breadline' },
      { imageId: 'scottsboro' },
    ],
  },
  {
    number: 3,
    theme: 'Debating the New Deal',
    prompt: 'Evaluate the extent to which critics shaped New Deal policy.',
    thesis: 'Critics on both sides mattered, and pressure for more help shaped the laws of 1935.',
    evidence: ['Right', 'Left', 'Courts', 'Labor'],
    commonErrors: ['Naming only one side', 'Ignoring the courts', 'Forgetting voters'],
    documents: [
      { citationId: 'ND05' },
      { citationId: 'ND08' },
      { citationId: 'ND09' },
      { citationId: 'ND10' },
      { citationId: 'ND15' },
      { imageId: 'long' },
      { imageId: 'court-bill' },
    ],
  },
];

/** Practice in the AP exam format used from May 2027. */
export const AP_EXAM: ApExam = {
  saqs: [
    {
      kind: 'saq',
      source: 'secondary',
      citationIds: ['ND01'],
      intro: 'Use the historians’ claim and your knowledge.',
      parts: [
        { label: 'a', prompt: 'Briefly explain the claim.', model: 'The crash did not by itself cause the Depression.' },
        { label: 'b', prompt: 'Briefly explain ONE piece of evidence for it.', model: 'Few households owned stock, and banks and trade failed.' },
        { label: 'c', prompt: 'Briefly explain ONE result of the slump.', model: 'Mass joblessness led to new federal programs.' },
      ],
    },
    {
      kind: 'saq',
      source: 'primary',
      citationIds: ['ND11'],
      intro: 'Use the speech and your knowledge.',
      parts: [
        { label: 'a', prompt: 'Briefly describe the problem named.', model: 'Much of the nation lacked housing, clothing and food.' },
        { label: 'b', prompt: 'Briefly explain ONE program meant to help.', model: 'Social Security, work relief or wage rules.' },
        { label: 'c', prompt: 'Briefly explain ONE obstacle to further reform.', model: 'The court fight or the 1937 recession.' },
      ],
    },
    {
      kind: 'saq',
      source: 'visual',
      imageId: 'migrant-mother',
      intro: 'Use the photograph and your knowledge.',
      parts: [
        { label: 'a', prompt: 'Briefly describe what the image shows.', model: 'A worried mother with her children.' },
        { label: 'b', prompt: 'Briefly explain ONE cause of the migration it records.', model: 'Drought, dust and farm losses.' },
        { label: 'c', prompt: 'Briefly explain ONE effect such images had.', model: 'They built public support for help.' },
      ],
    },
  ],
  leq: {
    kind: 'leq',
    intro: 'From 1929 to 1939, Americans argued about what Washington owed them.',
    prompt: 'Evaluate the extent to which the New Deal marked a turning point in American government.',
    reasoning: 'Change and continuity',
    scaffold: [
      { label: 'Thesis', hint: 'Say how sharp the turn was.' },
      { label: 'Context', hint: 'Limited government before.' },
      { label: 'Change', hint: 'Security and labor rights.' },
      { label: 'Continuity', hint: 'Private ownership and unequal treatment.' },
      { label: 'Complexity', hint: 'Weigh short and long term.' },
    ],
  },
};
