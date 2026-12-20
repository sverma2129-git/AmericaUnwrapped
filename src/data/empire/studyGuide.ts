import type { ApExam } from '@/types/unit';
import type { DbqPrompt, PresidencySummary, TurningPoint, WritingPrompt } from '@/types/studyGuide';

/** The study guide groups this unit by era. */
export const PRESIDENCIES: PresidencySummary[] = [
  {
    id: 'em-era-outward-turn',
    name: 'Looking outward (1867–1898)',
    doctrine: 'Navy and markets',
    keyActions: 'Leaders argued for sea power, bases and buyers abroad.',
    turningPoint: 'Hawaii’s queen is overthrown in 1893.',
    examPitfall: 'Many Americans still preferred to stay out.',
  },
  {
    id: 'em-era-war-1898',
    name: 'The war with Spain (1895–1899)',
    doctrine: 'War and treaty',
    keyActions: 'A short war brought Puerto Rico, Guam and the Philippines.',
    turningPoint: 'The Maine explodes in 1898.',
    examPitfall: 'Congress pledged not to take Cuba.',
  },
  {
    id: 'em-era-empire-rule',
    name: 'Ruling an empire (1899–1909)',
    doctrine: 'Force and trade',
    keyActions: 'The nation fought in the Philippines and asked for open trade in China.',
    turningPoint: 'The Open Door notes of 1899.',
    examPitfall: 'The Open Door did not claim Chinese land.',
  },
  {
    id: 'em-era-hemisphere',
    name: 'Power near home (1901–1917)',
    doctrine: 'Police power',
    keyActions: 'Presidents used loans, warships and marines around the Caribbean.',
    turningPoint: 'Panama breaks from Colombia in 1903.',
    examPitfall: 'Taft and Wilson used new words for old habits.',
  },
];

export const TURNING_POINTS: TurningPoint[] = [
  {
    date: '1867',
    event: 'Alaska purchase',
    significance: 'The nation gains a distant territory.',
    chapterId: 'empire-outward',
    presidencyId: 'em-era-outward-turn',
  },
  {
    date: '1890',
    event: 'Mahan on sea power',
    significance: 'A plan for navy and bases.',
    chapterId: 'empire-outward',
    presidencyId: 'em-era-outward-turn',
    highlight: true,
  },
  {
    date: '1893',
    event: 'Hawaii coup',
    significance: 'Planters topple the queen.',
    chapterId: 'empire-outward',
    presidencyId: 'em-era-outward-turn',
    highlight: true,
  },
  {
    date: '1898',
    event: 'The Maine',
    significance: 'Anger pushes toward war.',
    chapterId: 'empire-spanish-war',
    presidencyId: 'em-era-war-1898',
    highlight: true,
  },
  {
    date: '1898',
    event: 'Teller Amendment',
    significance: 'A pledge not to take Cuba.',
    chapterId: 'empire-spanish-war',
    presidencyId: 'em-era-war-1898',
  },
  {
    date: '1898',
    event: 'Treaty of Paris',
    significance: 'An overseas empire begins.',
    chapterId: 'empire-debate',
    presidencyId: 'em-era-war-1898',
    highlight: true,
  },
  {
    date: '1899',
    event: 'Philippine war',
    significance: 'Filipinos fight American rule.',
    chapterId: 'empire-philippines',
    presidencyId: 'em-era-empire-rule',
    highlight: true,
  },
  {
    date: '1899',
    event: 'Open Door notes',
    significance: 'A call for equal trade in China.',
    chapterId: 'empire-asia',
    presidencyId: 'em-era-empire-rule',
    highlight: true,
  },
  {
    date: '1900',
    event: 'Boxer Rebellion',
    significance: 'Troops enter China.',
    chapterId: 'empire-asia',
    presidencyId: 'em-era-empire-rule',
  },
  {
    date: '1903',
    event: 'Panama',
    significance: 'A new nation and a canal zone.',
    chapterId: 'empire-big-stick',
    presidencyId: 'em-era-hemisphere',
    highlight: true,
  },
  {
    date: '1904',
    event: 'Roosevelt Corollary',
    significance: 'A claim to police the region.',
    chapterId: 'empire-big-stick',
    presidencyId: 'em-era-hemisphere',
    highlight: true,
  },
  {
    date: '1915',
    event: 'Haiti occupied',
    significance: 'Marines land under Wilson.',
    chapterId: 'empire-dollars',
    presidencyId: 'em-era-hemisphere',
  },
];

export const WRITING_PRACTICE: WritingPrompt[] = [
  {
    question: 'Why did Americans look abroad after 1867?',
    chapterId: 'empire-outward',
    include: ['Markets', 'Navy', 'Mission'],
    sample: 'Surplus goods, sea power and ideas of destiny all pushed expansion.',
  },
  {
    question: 'What caused the war with Spain?',
    chapterId: 'empire-spanish-war',
    include: ['Revolt', 'Press', 'Maine'],
    sample: 'A brutal war in Cuba, vivid newspapers and the lost ship built pressure.',
  },
  {
    question: 'Why did Americans disagree about the Philippines?',
    chapterId: 'empire-debate',
    include: ['Consent', 'Duty', 'Trade'],
    sample: 'Critics said rule needs consent, while supporters cited duty and strategy.',
  },
  {
    question: 'What did the Philippine war cost?',
    chapterId: 'empire-philippines',
    include: ['Aguinaldo', 'Civilians', 'Critics'],
    sample: 'Three years of fighting killed many, mostly civilians, and drew sharp criticism.',
  },
  {
    question: 'What was the Open Door?',
    chapterId: 'empire-asia',
    include: ['Spheres', 'Trade', 'Boxers'],
    sample: 'It asked for equal access to China so American goods were not shut out.',
  },
  {
    question: 'How did the United States gain the canal?',
    chapterId: 'empire-big-stick',
    include: ['Colombia', 'Revolt', 'Warships'],
    sample: 'Colombia refused, Panama rebelled and American ships kept Colombia back.',
  },
  {
    question: 'How did Taft and Wilson differ?',
    chapterId: 'empire-dollars',
    include: ['Loans', 'Principle', 'Marines'],
    sample: 'Taft stressed money and Wilson morals, but both sent troops.',
  },
];

export const DBQ_PROMPTS: DbqPrompt[] = [
  {
    number: 1,
    theme: 'Why expand',
    prompt: 'Evaluate the extent to which economic motives drove American expansion from 1867 to 1900.',
    thesis: 'Markets mattered a great deal, but naval strategy and ideas of mission worked with them.',
    evidence: ['Markets', 'Navy', 'Mission', 'Critics'],
    commonErrors: ['Naming one cause only', 'Ignoring critics', 'Skipping Hawaii'],
    documents: [
      { citationId: 'EM01' },
      { citationId: 'EM02' },
      { imageId: 'mahan-portrait' },
      { imageId: 'liliuokalani' },
      { citationId: 'EM06' },
      { citationId: 'EM09' },
      { citationId: 'EM05' },
    ],
  },
  {
    number: 2,
    theme: 'Empire and the republic',
    prompt: 'Evaluate the extent to which ruling the Philippines challenged American ideals.',
    thesis: 'Holding the islands without consent clashed with republican ideals, though supporters claimed duty and order.',
    evidence: ['Consent', 'Duty', 'War', 'Critics'],
    commonErrors: ['Treating all critics alike', 'Ignoring Filipinos', 'Trusting claims of duty'],
    documents: [
      { citationId: 'EM04' },
      { citationId: 'EM05' },
      { citationId: 'EM06' },
      { citationId: 'EM07' },
      { citationId: 'EM08' },
      { imageId: 'aguinaldo' },
      { citationId: 'EM03' },
    ],
  },
  {
    number: 3,
    theme: 'Power near home',
    prompt: 'Evaluate the extent to which American policy toward Latin America changed from 1898 to 1917.',
    thesis: 'Intervention grew more open and frequent, though the older wish to keep Europe out continued.',
    evidence: ['Cuba', 'Panama', 'Corollary', 'Wilson'],
    commonErrors: ['Treating each president as separate', 'Ignoring Latin American views', 'Leaving out Europe'],
    documents: [
      { citationId: 'EM11' },
      { citationId: 'EM12' },
      { citationId: 'EM13' },
      { citationId: 'EM14' },
      { imageId: 'big-stick-cartoon' },
      { imageId: 'panama-canal' },
      { citationId: 'EM10' },
    ],
  },
];

/** Practice in the AP exam format used from May 2027. */
export const AP_EXAM: ApExam = {
  saqs: [
    {
      kind: 'saq',
      source: 'secondary',
      citationIds: ['EM09'],
      intro: 'Read the textbook authors’ claim, then answer (a), (b) and (c).',
      parts: [
        { label: 'a', prompt: 'Briefly describe the authors’ claim.', model: 'American firms wanted all of China’s market.' },
        { label: 'b', prompt: 'Briefly explain ONE policy that served that aim.', model: 'The Open Door notes.' },
        { label: 'c', prompt: 'Briefly explain ONE other motive for American power in Asia.', model: 'Naval strategy or balance against Japan.' },
      ],
    },
    {
      kind: 'saq',
      source: 'primary',
      citationIds: ['EM05'],
      intro: 'Read the source, then answer (a), (b) and (c).',
      parts: [
        { label: 'a', prompt: 'Briefly describe the league’s argument.', model: 'Imperialism threatened liberty and led toward militarism.' },
        { label: 'b', prompt: 'Briefly explain ONE event that led to the statement.', model: 'The treaty that gave the nation the Philippines.' },
        { label: 'c', prompt: 'Briefly explain ONE argument made by supporters.', model: 'Duty, trade or strategy.' },
      ],
    },
    {
      kind: 'saq',
      source: 'visual',
      imageId: 'big-stick-cartoon',
      intro: 'Look at the cartoon, then answer (a), (b) and (c).',
      parts: [
        { label: 'a', prompt: 'Briefly describe what the cartoon shows.', model: 'It shows Roosevelt using a large club in the Caribbean.' },
        { label: 'b', prompt: 'Briefly explain ONE policy it refers to.', model: 'The corollary or the action in Panama.' },
        { label: 'c', prompt: 'Briefly explain ONE Latin American concern.', model: 'Loss of control over their own affairs.' },
      ],
    },
  ],
  leq: {
    kind: 'leq',
    intro: 'From 1867 to 1917 the United States grew into a world power.',
    prompt: 'Evaluate the extent to which the war of 1898 was a turning point in American foreign policy.',
    reasoning: 'Change and continuity',
    scaffold: [
      { label: 'Thesis', hint: 'Say how sharp the turn was.' },
      { label: 'Context', hint: 'Westward expansion and earlier Pacific moves.' },
      { label: 'Change', hint: 'Colonies, fleets and wider reach.' },
      { label: 'Continuity', hint: 'Trade interests and earlier expansion.' },
      { label: 'Complexity', hint: 'Compare Asia and Latin America.' },
    ],
  },
};
