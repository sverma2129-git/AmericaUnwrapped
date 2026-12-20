import type { ApExam } from '@/types/unit';
import type { DbqPrompt, PresidencySummary, TurningPoint, WritingPrompt } from '@/types/studyGuide';

/** The study guide groups this unit by era. */
export const PRESIDENCIES: PresidencySummary[] = [
  {
    id: 'kw-era-split',
    name: 'Containment (1945–1949)',
    doctrine: 'Hold the line',
    keyActions: 'Aid and an alliance aimed to stop Soviet power from spreading.',
    turningPoint: 'The Truman Doctrine of 1947.',
    examPitfall: 'It did not mean open war with the Soviets.',
  },
  {
    id: 'kw-era-hot',
    name: 'War and fear (1950–1954)',
    doctrine: 'Fight and search',
    keyActions: 'War in Korea and charges of disloyalty raised alarm.',
    turningPoint: 'North Korea attacks in 1950.',
    examPitfall: 'Fear did not stop all criticism.',
  },
  {
    id: 'kw-era-boom',
    name: 'Affluence (1945–1960)',
    doctrine: 'Build and buy',
    keyActions: 'Suburbs, births and screens reshaped daily life.',
    turningPoint: 'Levittown opens in 1947.',
    examPitfall: 'Many did not share in it.',
  },
  {
    id: 'kw-era-rights',
    name: 'Civil rights (1946–1957)',
    doctrine: 'Challenge segregation',
    keyActions: 'Courts and boycotts attacked unfair rules.',
    turningPoint: 'Brown is decided in 1954.',
    examPitfall: 'Change was slow and resisted.',
  },
];

export const TURNING_POINTS: TurningPoint[] = [
  {
    date: '1947',
    event: 'Truman Doctrine',
    significance: 'Aid for Greece and Turkey.',
    chapterId: 'cold-war-containment',
    presidencyId: 'kw-era-split',
    highlight: true,
  },
  {
    date: '1947',
    event: 'Hollywood hearings',
    significance: 'Ten refuse to testify.',
    chapterId: 'cold-war-red-scare',
    presidencyId: 'kw-era-hot',
    highlight: true,
  },
  {
    date: '1948',
    event: 'Berlin airlift',
    significance: 'Planes supply the city.',
    chapterId: 'cold-war-containment',
    presidencyId: 'kw-era-split',
    highlight: true,
  },
  {
    date: '1949',
    event: 'NATO',
    significance: 'A defense pact forms.',
    chapterId: 'cold-war-containment',
    presidencyId: 'kw-era-split',
    highlight: true,
  },
  { date: '1950', event: 'Korea', significance: 'War breaks out.', chapterId: 'cold-war-korea', presidencyId: 'kw-era-hot', highlight: true },
  {
    date: '1950',
    event: 'McCarthy',
    significance: 'Charges begin.',
    chapterId: 'cold-war-red-scare',
    presidencyId: 'kw-era-hot',
    highlight: true,
  },
  {
    date: '1954',
    event: 'Brown',
    significance: 'School segregation is ruled unfair.',
    chapterId: 'cold-war-courts',
    presidencyId: 'kw-era-rights',
    highlight: true,
  },
  {
    date: '1954',
    event: 'Censure',
    significance: 'The Senate condemns McCarthy.',
    chapterId: 'cold-war-red-scare',
    presidencyId: 'kw-era-hot',
  },
  {
    date: '1955',
    event: 'Montgomery',
    significance: 'The boycott begins.',
    chapterId: 'cold-war-montgomery',
    presidencyId: 'kw-era-rights',
    highlight: true,
  },
  {
    date: '1956',
    event: 'Highways',
    significance: 'A road system is funded.',
    chapterId: 'cold-war-affluence',
    presidencyId: 'kw-era-boom',
    highlight: true,
  },
  {
    date: '1957',
    event: 'Sputnik',
    significance: 'The Soviets launch a satellite.',
    chapterId: 'cold-war-korea',
    presidencyId: 'kw-era-hot',
    highlight: true,
  },
  {
    date: '1957',
    event: 'Little Rock',
    significance: 'Troops protect students.',
    chapterId: 'cold-war-courts',
    presidencyId: 'kw-era-rights',
    highlight: true,
  },
];

export const WRITING_PRACTICE: WritingPrompt[] = [
  {
    question: 'Why did the United States try to contain the Soviets?',
    chapterId: 'cold-war-containment',
    include: ['Europe', 'Aid', 'NATO'],
    sample: 'Leaders feared Soviet growth and used aid and alliance.',
  },
  {
    question: 'How did Korea change policy?',
    chapterId: 'cold-war-korea',
    include: ['War', 'Arms', 'Warning'],
    sample: 'It turned containment into combat and a buildup.',
  },
  {
    question: 'Why did the Red Scare spread?',
    chapterId: 'cold-war-red-scare',
    include: ['Spies', 'Charges', 'Fear'],
    sample: 'Real spying and reckless accusers fed fear.',
  },
  {
    question: 'Who gained from prosperity?',
    chapterId: 'cold-war-affluence',
    include: ['GI Bill', 'Suburbs', 'Race'],
    sample: 'Many gained, but rules excluded some.',
  },
  {
    question: 'How did youth culture challenge elders?',
    chapterId: 'cold-war-culture',
    include: ['Music', 'Screen', 'Norms'],
    sample: 'New sounds crossed lines and drew criticism.',
  },
  {
    question: 'What could courts do, and what not?',
    chapterId: 'cold-war-courts',
    include: ['Brown', 'Speed', 'Troops'],
    sample: 'They set the law, but enforcement took force.',
  },
  {
    question: 'Why did the boycott succeed?',
    chapterId: 'cold-war-montgomery',
    include: ['Women', 'Walking', 'Courts'],
    sample: 'Local organization and a court ruling together.',
  },
];

export const DBQ_PROMPTS: DbqPrompt[] = [
  {
    number: 1,
    theme: 'Containment',
    prompt: 'Evaluate the extent to which containment shaped American policy from 1947 to 1961.',
    thesis: 'Containment guided aid, war and arms, though leaders also worried about the cost.',
    evidence: ['Aid', 'War', 'Arms', 'Warning'],
    commonErrors: ['Starting at Korea', 'Treating it as only military', 'Ignoring allies'],
    documents: [
      { citationId: 'KW01' },
      { citationId: 'KW02' },
      { citationId: 'KW03' },
      { citationId: 'KW04' },
      { citationId: 'KW08' },
      { imageId: 'airlift' },
      { imageId: 'korea' },
    ],
  },
  {
    number: 2,
    theme: 'Liberty and fear',
    prompt: 'Evaluate the extent to which the Cold War limited freedom at home.',
    thesis: 'Fear narrowed speech for some years, but critics and courts pushed back.',
    evidence: ['Hearings', 'Charges', 'Critics', 'Censure'],
    commonErrors: ['Saying no spies existed', 'Skipping resistance', 'Listing only'],
    documents: [
      { citationId: 'KW04' },
      { citationId: 'KW05' },
      { citationId: 'KW06' },
      { citationId: 'KW07' },
      { citationId: 'KW11' },
      { imageId: 'mccarthy' },
      { imageId: 'rosenbergs' },
    ],
  },
  {
    number: 3,
    theme: 'Civil rights',
    prompt: 'Evaluate the extent to which civil rights activism changed the South from 1946 to 1957.',
    thesis: 'Courts and protest won key rulings, though resistance kept change slow.',
    evidence: ['Courts', 'Protest', 'Federal action', 'Resistance'],
    commonErrors: ['Only Brown', 'Ignoring women', 'Claiming quick success'],
    documents: [
      { citationId: 'KW11' },
      { citationId: 'KW12' },
      { citationId: 'KW13' },
      { citationId: 'KW14' },
      { citationId: 'KW10' },
      { imageId: 'little-rock' },
      { imageId: 'boycott' },
    ],
  },
];

/** Practice in the AP exam format used from May 2027. */
export const AP_EXAM: ApExam = {
  saqs: [
    {
      kind: 'saq',
      source: 'secondary',
      citationIds: ['KW10'],
      intro: 'Use the historians’ claim and your knowledge.',
      parts: [
        { label: 'a', prompt: 'Briefly explain the claim.', model: 'Music weakened racial lines.' },
        { label: 'b', prompt: 'Briefly explain ONE piece of evidence for it.', model: 'White teens sought out Black artists.' },
        { label: 'c', prompt: 'Briefly explain ONE limit of the change.', model: 'Segregation and bias continued.' },
      ],
    },
    {
      kind: 'saq',
      source: 'primary',
      citationIds: ['KW01'],
      intro: 'Use the speech and your knowledge.',
      parts: [
        { label: 'a', prompt: 'Briefly describe the policy.', model: 'Support for free peoples under pressure.' },
        { label: 'b', prompt: 'Briefly explain ONE reason for it.', model: 'Fear of Soviet expansion.' },
        { label: 'c', prompt: 'Briefly explain ONE result.', model: 'Aid, NATO or war in Korea.' },
      ],
    },
    {
      kind: 'saq',
      source: 'visual',
      imageId: 'little-rock',
      intro: 'Use the photograph and your knowledge.',
      parts: [
        { label: 'a', prompt: 'Briefly describe what the image shows.', model: 'Soldiers escorting students.' },
        { label: 'b', prompt: 'Briefly explain ONE cause of the scene.', model: 'State resistance to school integration.' },
        { label: 'c', prompt: 'Briefly explain ONE effect.', model: 'Federal power backed Black rights.' },
      ],
    },
  ],
  leq: {
    kind: 'leq',
    intro: 'From 1945 to 1960, the United States grew richer and more powerful.',
    prompt: 'Evaluate the extent to which the Cold War shaped American life.',
    reasoning: 'Causation',
    scaffold: [
      { label: 'Thesis', hint: 'Say how much it shaped.' },
      { label: 'Context', hint: 'World War II.' },
      { label: 'Abroad', hint: 'Containment and war.' },
      { label: 'Home', hint: 'Fear, science and growth.' },
      { label: 'Complexity', hint: 'Separate other causes.' },
    ],
  },
};
