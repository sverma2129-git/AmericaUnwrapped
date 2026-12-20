import type { ApExam } from '@/types/unit';
import type { DbqPrompt, PresidencySummary, TurningPoint, WritingPrompt } from '@/types/studyGuide';

/** The study guide groups this unit by era. */
export const PRESIDENCIES: PresidencySummary[] = [
  {
    id: 'gz-era-after',
    name: 'After the Cold War (1989–1992)',
    doctrine: 'One great power',
    keyActions: 'The wall fell, the Soviet Union broke apart and a quick war followed.',
    turningPoint: 'The Gulf War of 1991.',
    examPitfall: 'Peace did not arrive everywhere.',
  },
  {
    id: 'gz-era-boom',
    name: 'A global economy (1992–2000)',
    doctrine: 'Trade and technology',
    keyActions: 'Trade pacts and computers reshaped work amid bitter politics.',
    turningPoint: 'NAFTA in 1993.',
    examPitfall: 'Not everyone gained.',
  },
  {
    id: 'gz-era-terror',
    name: 'War and crisis (2001–2008)',
    doctrine: 'Security and collapse',
    keyActions: 'Terror attacks, two wars and a crash shook the country.',
    turningPoint: 'The crash of 2008.',
    examPitfall: 'The wars did not end quickly.',
  },
  {
    id: 'gz-era-change',
    name: 'Change and dispute (2008–2015)',
    doctrine: 'Reform and backlash',
    keyActions: 'New laws and rulings met strong opposition.',
    turningPoint: 'The health law of 2010.',
    examPitfall: 'Agreement did not follow.',
  },
];

export const TURNING_POINTS: TurningPoint[] = [
  {
    date: '1989',
    event: 'Wall opens',
    significance: 'Communism falls in Europe.',
    chapterId: 'global-new-order',
    presidencyId: 'gz-era-after',
    highlight: true,
  },
  {
    date: '1991',
    event: 'Gulf War',
    significance: 'Allies free Kuwait.',
    chapterId: 'global-new-order',
    presidencyId: 'gz-era-after',
    highlight: true,
  },
  {
    date: '1991',
    event: 'Soviet collapse',
    significance: 'The Cold War ends.',
    chapterId: 'global-new-order',
    presidencyId: 'gz-era-after',
    highlight: true,
  },
  {
    date: '1993',
    event: 'NAFTA',
    significance: 'Trade barriers fall.',
    chapterId: 'global-clinton',
    presidencyId: 'gz-era-boom',
    highlight: true,
  },
  { date: '1996', event: 'Welfare law', significance: 'New limits.', chapterId: 'global-clinton', presidencyId: 'gz-era-boom' },
  { date: '1998', event: 'Impeachment', significance: 'Clinton is charged.', chapterId: 'global-digital', presidencyId: 'gz-era-boom' },
  {
    date: '2000',
    event: 'Close election',
    significance: 'Bush beats Gore.',
    chapterId: 'global-digital',
    presidencyId: 'gz-era-boom',
    highlight: true,
  },
  {
    date: '2001',
    event: 'September 11',
    significance: 'Terror attacks.',
    chapterId: 'global-terror',
    presidencyId: 'gz-era-terror',
    highlight: true,
  },
  { date: '2003', event: 'Iraq War', significance: 'Invasion.', chapterId: 'global-terror', presidencyId: 'gz-era-terror', highlight: true },
  {
    date: '2008',
    event: 'Financial crash',
    significance: 'A deep recession.',
    chapterId: 'global-recession',
    presidencyId: 'gz-era-terror',
    highlight: true,
  },
  {
    date: '2010',
    event: 'Health law',
    significance: 'Coverage widens.',
    chapterId: 'global-change',
    presidencyId: 'gz-era-change',
    highlight: true,
  },
  {
    date: '2015',
    event: 'Marriage ruling',
    significance: 'Couples may marry.',
    chapterId: 'global-disputes',
    presidencyId: 'gz-era-change',
    highlight: true,
  },
];

export const WRITING_PRACTICE: WritingPrompt[] = [
  {
    question: 'How did the end of the Cold War change the country’s role?',
    chapterId: 'global-new-order',
    include: ['Wall', 'Soviets', 'Kuwait'],
    sample: 'It became the one great power and used force abroad.',
  },
  {
    question: 'What did Clinton take from both parties?',
    chapterId: 'global-clinton',
    include: ['Trade', 'Welfare', 'Health'],
    sample: 'He backed trade and welfare limits while seeking health reform.',
  },
  {
    question: 'How did the 1990s combine boom and division?',
    chapterId: 'global-digital',
    include: ['Internet', 'Surplus', 'Impeachment'],
    sample: 'Growth came with bitter fights.',
  },
  {
    question: 'How did September 11 change policy?',
    chapterId: 'global-terror',
    include: ['Security', 'Afghanistan', 'Iraq'],
    sample: 'It brought new laws and two wars.',
  },
  {
    question: 'What caused the Great Recession?',
    chapterId: 'global-recession',
    include: ['Loans', 'Banks', 'Rescue'],
    sample: 'Risky lending shook banks and forced a rescue.',
  },
  {
    question: 'What did Obama change, and who objected?',
    chapterId: 'global-change',
    include: ['Stimulus', 'Health', 'Tea Party'],
    sample: 'New laws met a movement for limits.',
  },
  {
    question: 'Why did a diverse nation argue?',
    chapterId: 'global-disputes',
    include: ['Immigration', 'Marriage', 'Climate'],
    sample: 'Groups disagreed about rights and change.',
  },
];

export const DBQ_PROMPTS: DbqPrompt[] = [
  {
    number: 1,
    theme: 'American power',
    prompt: 'Evaluate the extent to which the American role in the world changed from 1989 to 2008.',
    thesis: 'The end of the Cold War left one great power, which then turned to fighting terror.',
    evidence: ['Cold War', 'Force', 'Terror', 'Limits'],
    commonErrors: ['Skipping 1989', 'Treating wars alike', 'Listing only'],
    documents: [
      { citationId: 'GZ01' },
      { citationId: 'GZ03' },
      { citationId: 'GZ05' },
      { citationId: 'GZ06' },
      { citationId: 'GZ07' },
      { imageId: 'wall' },
      { imageId: 'towers' },
    ],
  },
  {
    number: 2,
    theme: 'Economy',
    prompt: 'Evaluate the extent to which globalization changed the American economy from 1989 to 2010.',
    thesis: 'Trade and technology brought growth and risk, ending in a crash and a rescue.',
    evidence: ['Trade', 'Technology', 'Crash', 'Response'],
    commonErrors: ['Ignoring workers', 'Mixing dates', 'One side only'],
    documents: [
      { citationId: 'GZ02' },
      { citationId: 'GZ03' },
      { citationId: 'GZ04' },
      { citationId: 'GZ07' },
      { citationId: 'GZ08' },
      { imageId: 'nafta' },
      { imageId: 'oklahoma' },
    ],
  },
  {
    number: 3,
    theme: 'Belonging',
    prompt: 'Evaluate the extent to which debates about rights and identity shaped politics from 1990 to 2015.',
    thesis: 'Immigration and marriage showed deep disagreement and real change.',
    evidence: ['Immigration', 'Marriage', 'Courts', 'Backlash'],
    commonErrors: ['Speaking for groups', 'Skipping opponents', 'Forgetting context'],
    documents: [
      { citationId: 'GZ08' },
      { citationId: 'GZ09' },
      { citationId: 'GZ10' },
      { citationId: 'GZ03' },
      { citationId: 'GZ06' },
      { imageId: 'citizens' },
      { imageId: 'marriage' },
    ],
  },
];

/** Practice in the AP exam format used from May 2027. */
export const AP_EXAM: ApExam = {
  saqs: [
    {
      kind: 'saq',
      source: 'secondary',
      citationIds: ['GZ07'],
      intro: 'Use the historians’ claim and your knowledge.',
      parts: [
        { label: 'a', prompt: 'Briefly explain the claim.', model: 'The 2008 crisis was very severe.' },
        { label: 'b', prompt: 'Briefly explain ONE piece of evidence for it.', model: 'A large bank failed and Congress approved a rescue.' },
        { label: 'c', prompt: 'Briefly explain ONE result.', model: 'A stimulus or political pushback.' },
      ],
    },
    {
      kind: 'saq',
      source: 'primary',
      citationIds: ['GZ02'],
      intro: 'Use the statement and your knowledge.',
      parts: [
        { label: 'a', prompt: 'Briefly describe the claim.', model: 'The pact would cut trade barriers.' },
        { label: 'b', prompt: 'Briefly explain ONE reason for it.', model: 'A belief that trade brings growth.' },
        { label: 'c', prompt: 'Briefly explain ONE criticism.', model: 'Some workers lost jobs.' },
      ],
    },
    {
      kind: 'saq',
      source: 'visual',
      imageId: 'wall',
      intro: 'Use the photograph and your knowledge.',
      parts: [
        { label: 'a', prompt: 'Briefly describe what the image shows.', model: 'A man breaking off a piece of the Berlin Wall.' },
        { label: 'b', prompt: 'Briefly explain ONE cause.', model: 'Protest and weakening communist rule.' },
        { label: 'c', prompt: 'Briefly explain ONE later result.', model: 'The Soviet Union collapsed.' },
      ],
    },
  ],
  leq: {
    kind: 'leq',
    intro: 'From 1989 to 2015 the world grew more connected.',
    prompt: 'Evaluate the extent to which globalization changed American life.',
    reasoning: 'Change and continuity',
    scaffold: [
      { label: 'Thesis', hint: 'Say how much.' },
      { label: 'Context', hint: 'End of the Cold War.' },
      { label: 'Change', hint: 'Trade, tools and people.' },
      { label: 'Continuity', hint: 'Old debates.' },
      { label: 'Complexity', hint: 'Compare winners and losers.' },
    ],
  },
};
