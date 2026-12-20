import type { ApExam } from '@/types/unit';
import type { DbqPrompt, PresidencySummary, TurningPoint, WritingPrompt } from '@/types/studyGuide';

/** The study guide groups this unit by era. */
export const PRESIDENCIES: PresidencySummary[] = [
  {
    id: 'sx-era-frontier',
    name: 'New Frontier (1960–1963)',
    doctrine: 'Serve the nation',
    keyActions: 'Crisis abroad and slow reform at home framed a hopeful start.',
    turningPoint: 'The missile crisis of 1962.',
    examPitfall: 'Reform was mostly stalled.',
  },
  {
    id: 'sx-era-reform',
    name: 'Great reform (1963–1966)',
    doctrine: 'Widen opportunity',
    keyActions: 'Protest and law changed rights and fought poverty.',
    turningPoint: 'The Civil Rights Act passes in 1964.',
    examPitfall: 'Inequality did not end.',
  },
  {
    id: 'sx-era-turmoil',
    name: 'Turmoil (1965–1968)',
    doctrine: 'Challenge the order',
    keyActions: 'War, riots and killings divided the country.',
    turningPoint: 'King is killed in 1968.',
    examPitfall: 'Not everyone joined the protests.',
  },
  {
    id: 'sx-era-after',
    name: 'Claims and backlash (1968–1975)',
    doctrine: 'New rights, new politics',
    keyActions: 'New groups claimed rights while many voters turned right.',
    turningPoint: 'Nixon wins in 1968.',
    examPitfall: 'Activism did not stop.',
  },
];

export const TURNING_POINTS: TurningPoint[] = [
  {
    date: '1960',
    event: 'Sit-ins',
    significance: 'Students sit at a counter.',
    chapterId: 'sixties-marches',
    presidencyId: 'sx-era-frontier',
    highlight: true,
  },
  {
    date: '1961',
    event: 'Freedom Rides',
    significance: 'Buses head south.',
    chapterId: 'sixties-marches',
    presidencyId: 'sx-era-frontier',
    highlight: true,
  },
  {
    date: '1962',
    event: 'Missile crisis',
    significance: 'War is near.',
    chapterId: 'sixties-frontier',
    presidencyId: 'sx-era-frontier',
    highlight: true,
  },
  {
    date: '1963',
    event: 'March on Washington',
    significance: 'Crowds demand rights.',
    chapterId: 'sixties-marches',
    presidencyId: 'sx-era-frontier',
    highlight: true,
  },
  {
    date: '1963',
    event: 'Kennedy shot',
    significance: 'Johnson takes office.',
    chapterId: 'sixties-frontier',
    presidencyId: 'sx-era-frontier',
    highlight: true,
  },
  {
    date: '1964',
    event: 'Civil Rights Act',
    significance: 'Bias is banned.',
    chapterId: 'sixties-voting',
    presidencyId: 'sx-era-reform',
    highlight: true,
  },
  {
    date: '1965',
    event: 'Voting Rights Act',
    significance: 'The vote is protected.',
    chapterId: 'sixties-voting',
    presidencyId: 'sx-era-reform',
    highlight: true,
  },
  {
    date: '1965',
    event: 'Medicare',
    significance: 'Care for older people.',
    chapterId: 'sixties-great-society',
    presidencyId: 'sx-era-reform',
    highlight: true,
  },
  {
    date: '1968',
    event: 'King killed',
    significance: 'A nation mourns.',
    chapterId: 'sixties-fracture',
    presidencyId: 'sx-era-turmoil',
    highlight: true,
  },
  {
    date: '1968',
    event: 'Nixon wins',
    significance: 'Voters seek order.',
    chapterId: 'sixties-backlash',
    presidencyId: 'sx-era-after',
    highlight: true,
  },
  { date: '1969', event: 'Stonewall', significance: 'Gay activism grows.', chapterId: 'sixties-movements', presidencyId: 'sx-era-after' },
  {
    date: '1972',
    event: 'Equal Rights Amendment',
    significance: 'Sent to the states.',
    chapterId: 'sixties-movements',
    presidencyId: 'sx-era-after',
  },
];

export const WRITING_PRACTICE: WritingPrompt[] = [
  {
    question: 'How did the Cold War shape the Kennedy years?',
    chapterId: 'sixties-frontier',
    include: ['Cuba', 'Space', 'Reform'],
    sample: 'Crises abroad took attention while reform stalled.',
  },
  {
    question: 'Why did direct action work?',
    chapterId: 'sixties-marches',
    include: ['Sit-ins', 'Rides', 'March'],
    sample: 'It drew attention and pressed leaders.',
  },
  {
    question: 'How did protest become law?',
    chapterId: 'sixties-voting',
    include: ['Selma', 'Vote', 'Act'],
    sample: 'Violence and organizing built support for new laws.',
  },
  {
    question: 'What did the Great Society try to do?',
    chapterId: 'sixties-great-society',
    include: ['Poverty', 'Health', 'Rights'],
    sample: 'It widened federal help and court protections.',
  },
  {
    question: 'Why did the country divide?',
    chapterId: 'sixties-fracture',
    include: ['War', 'Riots', 'Loss'],
    sample: 'War, discrimination and killings deepened conflict.',
  },
  {
    question: 'How did new movements borrow from civil rights?',
    chapterId: 'sixties-movements',
    include: ['Women', 'Native', 'Gay'],
    sample: 'They used protest to demand equality.',
  },
  {
    question: 'Why did many voters turn to Nixon?',
    chapterId: 'sixties-backlash',
    include: ['Order', 'Suburbs', 'South'],
    sample: 'Unrest and change made order appealing.',
  },
];

export const DBQ_PROMPTS: DbqPrompt[] = [
  {
    number: 1,
    theme: 'Civil rights',
    prompt: 'Evaluate the extent to which the civil rights movement changed the United States from 1960 to 1968.',
    thesis: 'Protest won major laws, but violence and inequality showed deep limits.',
    evidence: ['Protest', 'Law', 'Vote', 'Limits'],
    commonErrors: ['Only naming King', 'Skipping laws', 'Claiming the end of racism'],
    documents: [
      { citationId: 'SX12' },
      { citationId: 'SX05' },
      { citationId: 'SX03' },
      { citationId: 'SX04' },
      { citationId: 'SX07' },
      { imageId: 'march' },
      { imageId: 'selma' },
    ],
  },
  {
    number: 2,
    theme: 'Federal power',
    prompt: 'Evaluate the extent to which the federal government’s role grew in the 1960s.',
    thesis: 'Washington took on health, schools and rights, which drew a conservative response.',
    evidence: ['Laws', 'Courts', 'Poverty', 'Critics'],
    commonErrors: ['Ignoring opponents', 'Mixing up dates', 'Listing only'],
    documents: [
      { citationId: 'SX01' },
      { citationId: 'SX05' },
      { citationId: 'SX06' },
      { citationId: 'SX10' },
      { citationId: 'SX13' },
      { imageId: 'signing' },
      { imageId: 'appalachia' },
    ],
  },
  {
    number: 3,
    theme: 'Movements',
    prompt: 'Evaluate the extent to which new movements changed American society from 1960 to 1975.',
    thesis: 'Many groups claimed equality, gaining attention and some change while meeting resistance.',
    evidence: ['Students', 'Women', 'Native', 'Backlash'],
    commonErrors: ['Treating all alike', 'Skipping backlash', 'Forgetting context'],
    documents: [
      { citationId: 'SX02' },
      { citationId: 'SX08' },
      { citationId: 'SX09' },
      { citationId: 'SX14' },
      { citationId: 'SX13' },
      { imageId: 'now' },
      { imageId: 'chicago' },
    ],
  },
];

/** Practice in the AP exam format used from May 2027. */
export const AP_EXAM: ApExam = {
  saqs: [
    {
      kind: 'saq',
      source: 'secondary',
      citationIds: ['SX12'],
      intro: 'Use the historians’ claim and your knowledge.',
      parts: [
        { label: 'a', prompt: 'Briefly explain the claim.', model: 'Sit-ins sought power and dignity.' },
        { label: 'b', prompt: 'Briefly explain ONE piece of evidence for it.', model: 'Students moved into wider organizing.' },
        { label: 'c', prompt: 'Briefly explain ONE result.', model: 'New laws on civil rights.' },
      ],
    },
    {
      kind: 'saq',
      source: 'primary',
      citationIds: ['SX07'],
      intro: 'Use the report and your knowledge.',
      parts: [
        { label: 'a', prompt: 'Briefly describe the warning.', model: 'The nation was splitting by race.' },
        { label: 'b', prompt: 'Briefly explain ONE cause.', model: 'Discrimination and poverty.' },
        { label: 'c', prompt: 'Briefly explain ONE response to unrest.', model: 'A turn toward law and order.' },
      ],
    },
    {
      kind: 'saq',
      source: 'visual',
      imageId: 'march',
      intro: 'Use the photograph and your knowledge.',
      parts: [
        { label: 'a', prompt: 'Briefly describe what the image shows.', model: 'A huge crowd in Washington.' },
        { label: 'b', prompt: 'Briefly explain ONE goal of the gathering.', model: 'Jobs and freedom, and civil rights laws.' },
        { label: 'c', prompt: 'Briefly explain ONE later result.', model: 'The Civil Rights Act of 1964.' },
      ],
    },
  ],
  leq: {
    kind: 'leq',
    intro: 'From 1960 to 1975, reform and unrest remade American life.',
    prompt: 'Evaluate the extent to which the 1960s marked a turning point for equality.',
    reasoning: 'Change and continuity',
    scaffold: [
      { label: 'Thesis', hint: 'Say how sharp.' },
      { label: 'Context', hint: 'The 1950s movement.' },
      { label: 'Change', hint: 'Laws and movements.' },
      { label: 'Continuity', hint: 'Inequality and backlash.' },
      { label: 'Complexity', hint: 'Compare groups.' },
    ],
  },
};
