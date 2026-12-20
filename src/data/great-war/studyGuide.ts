import type { ApExam } from '@/types/unit';
import type { DbqPrompt, PresidencySummary, TurningPoint, WritingPrompt } from '@/types/studyGuide';

/** The study guide groups this unit by era. */
export const PRESIDENCIES: PresidencySummary[] = [
  {
    id: 'gw-era-neutral-years',
    name: 'Neutrality (1914–1917)',
    doctrine: 'Stay out, keep trading',
    keyActions: 'Wilson kept the country out while trade and submarines drew it closer.',
    turningPoint: 'The Lusitania is sunk in 1915.',
    examPitfall: 'Neutral did not mean cut off.',
  },
  {
    id: 'gw-era-war-effort',
    name: 'War effort (1917–1918)',
    doctrine: 'Mobilize everyone',
    keyActions: 'A draft, federal boards and publicity put the nation on a war footing.',
    turningPoint: 'Congress declares war in April 1917.',
    examPitfall: 'Much food saving was by choice.',
  },
  {
    id: 'gw-era-peace-fight',
    name: 'The peace (1918–1920)',
    doctrine: 'A league for peace',
    keyActions: 'Wilson sought a new order, and the Senate refused to join it.',
    turningPoint: 'The Senate rejects the treaty.',
    examPitfall: 'The armistice was not the treaty.',
  },
  {
    id: 'gw-era-unrest',
    name: 'Unrest (1918–1920)',
    doctrine: 'Fear and reaction',
    keyActions: 'Flu, strikes, riots and raids led many to want calm.',
    turningPoint: 'The Red Summer of 1919.',
    examPitfall: 'Racial violence did not begin with the war.',
  },
];

export const TURNING_POINTS: TurningPoint[] = [
  {
    date: '1914',
    event: 'War in Europe',
    significance: 'The great powers fight.',
    chapterId: 'war-neutrality',
    presidencyId: 'gw-era-neutral-years',
  },
  {
    date: '1915',
    event: 'Lusitania',
    significance: 'Americans die at sea.',
    chapterId: 'war-neutrality',
    presidencyId: 'gw-era-neutral-years',
    highlight: true,
  },
  {
    date: '1917',
    event: 'Zimmermann telegram',
    significance: 'A secret offer angers the public.',
    chapterId: 'war-entry',
    presidencyId: 'gw-era-neutral-years',
    highlight: true,
  },
  {
    date: '1917',
    event: 'Declaration of war',
    significance: 'The country joins the Allies.',
    chapterId: 'war-entry',
    presidencyId: 'gw-era-war-effort',
    highlight: true,
  },
  {
    date: '1917',
    event: 'Selective Service',
    significance: 'A draft builds the army.',
    chapterId: 'war-over-there',
    presidencyId: 'gw-era-war-effort',
  },
  {
    date: '1918',
    event: 'Sedition Act',
    significance: 'Speech is restricted.',
    chapterId: 'war-dissent',
    presidencyId: 'gw-era-war-effort',
    highlight: true,
  },
  {
    date: '1918',
    event: 'Fourteen Points',
    significance: 'A plan for peace.',
    chapterId: 'war-peace',
    presidencyId: 'gw-era-peace-fight',
    highlight: true,
  },
  {
    date: '1918',
    event: 'Armistice',
    significance: 'Fighting stops.',
    chapterId: 'war-over-there',
    presidencyId: 'gw-era-war-effort',
    highlight: true,
  },
  {
    date: '1919',
    event: 'Schenck ruling',
    significance: 'The Court sets a danger test.',
    chapterId: 'war-dissent',
    presidencyId: 'gw-era-unrest',
    highlight: true,
  },
  { date: '1919', event: 'Red Summer', significance: 'Riots sweep cities.', chapterId: 'war-aftermath', presidencyId: 'gw-era-unrest' },
  {
    date: '1920',
    event: 'Treaty fails',
    significance: 'The country stays out of the League.',
    chapterId: 'war-peace',
    presidencyId: 'gw-era-peace-fight',
    highlight: true,
  },
  { date: '1920', event: 'Harding elected', significance: 'Voters choose calm.', chapterId: 'war-aftermath', presidencyId: 'gw-era-unrest' },
];

export const WRITING_PRACTICE: WritingPrompt[] = [
  {
    question: 'Why was it hard to stay neutral?',
    chapterId: 'war-neutrality',
    include: ['Trade', 'Submarines', 'Deaths'],
    sample: 'Trade tied the country to the war, and attacks at sea killed Americans.',
  },
  {
    question: 'What brought the country into the war?',
    chapterId: 'war-entry',
    include: ['U-boats', 'Telegram', 'Ideals'],
    sample: 'Attacks and the offer to Mexico turned opinion, and Wilson framed a cause.',
  },
  {
    question: 'How did the army grow and fight?',
    chapterId: 'war-over-there',
    include: ['Draft', 'Pershing', 'Argonne'],
    sample: 'A draft built a large army that helped end the war in 1918.',
  },
  {
    question: 'How did the war change work?',
    chapterId: 'war-home-front',
    include: ['Boards', 'Women', 'Migration'],
    sample: 'Federal boards managed supply, and new workers filled jobs.',
  },
  {
    question: 'How were critics treated?',
    chapterId: 'war-dissent',
    include: ['Laws', 'Debs', 'Schenck'],
    sample: 'Speech laws jailed critics, and the Court upheld one conviction.',
  },
  {
    question: 'Why did the Senate reject the treaty?',
    chapterId: 'war-peace',
    include: ['League', 'Lodge', 'Wilson'],
    sample: 'Many feared Article X, and Wilson would not compromise.',
  },
  {
    question: 'What made 1919 so troubled?',
    chapterId: 'war-aftermath',
    include: ['Prices', 'Riots', 'Red Scare'],
    sample: 'Inflation, race violence and fear of radicals struck together.',
  },
];

export const DBQ_PROMPTS: DbqPrompt[] = [
  {
    number: 1,
    theme: 'Entering the war',
    prompt: 'Evaluate the extent to which German actions caused American entry into World War I.',
    thesis: 'Submarine attacks and the offer to Mexico mattered most, though trade and ideals also shaped the choice.',
    evidence: ['Neutrality', 'Submarines', 'Telegram', 'Ideals'],
    commonErrors: ['Naming one cause only', 'Ignoring trade', 'Trusting the war message alone'],
    documents: [
      { citationId: 'GW01' },
      { citationId: 'GW02' },
      { citationId: 'GW03' },
      { imageId: 'zimmermann' },
      { citationId: 'GW04' },
      { citationId: 'GW05' },
      { imageId: 'lusitania' },
    ],
  },
  {
    number: 2,
    theme: 'Liberty in wartime',
    prompt: 'Evaluate the extent to which the war restricted civil liberties at home.',
    thesis: 'Laws, trials and public pressure cut free speech sharply, though critics kept speaking.',
    evidence: ['Laws', 'Court', 'Critics', 'Publicity'],
    commonErrors: ['Ignoring the court', 'Treating all critics alike', 'Forgetting public pressure'],
    documents: [
      { citationId: 'GW10' },
      { citationId: 'GW11' },
      { citationId: 'GW12' },
      { imageId: 'uncle-sam' },
      { imageId: 'debs-speech' },
      { citationId: 'GW04' },
      { citationId: 'GW16' },
    ],
  },
  {
    number: 3,
    theme: 'The home front',
    prompt: 'Evaluate the extent to which the war changed American society from 1917 to 1920.',
    thesis: 'The war brought new jobs and federal power, but many changes faded and old conflicts grew.',
    evidence: ['Government', 'Women', 'Migration', 'Conflict'],
    commonErrors: ['Assuming gains lasted', 'Skipping race', 'Ignoring the flu'],
    documents: [
      { citationId: 'GW08' },
      { citationId: 'GW09' },
      { imageId: 'food-poster' },
      { imageId: 'women-workers' },
      { citationId: 'GW15' },
      { citationId: 'GW16' },
      { imageId: 'flu-ward' },
    ],
  },
];

/** Practice in the AP exam format used from May 2027. */
export const AP_EXAM: ApExam = {
  saqs: [
    {
      kind: 'saq',
      source: 'secondary',
      citationIds: ['GW09'],
      intro: 'Read the textbook authors’ claim, then answer (a), (b) and (c).',
      parts: [
        { label: 'a', prompt: 'Briefly describe the authors’ claim.', model: 'War opened new job opportunities for women.' },
        { label: 'b', prompt: 'Briefly explain ONE limit on that change.', model: 'Many lost jobs when men returned.' },
        { label: 'c', prompt: 'Briefly explain ONE other group whose work changed.', model: 'Black migrants found industrial jobs.' },
      ],
    },
    {
      kind: 'saq',
      source: 'primary',
      citationIds: ['GW04'],
      intro: 'Read the source, then answer (a), (b) and (c).',
      parts: [
        { label: 'a', prompt: 'Briefly describe the aim Wilson states.', model: 'To make the world safe for democracy.' },
        { label: 'b', prompt: 'Briefly explain ONE event behind the speech.', model: 'Submarine attacks or the telegram.' },
        { label: 'c', prompt: 'Briefly explain ONE criticism of the aim.', model: 'Democracy was limited at home.' },
      ],
    },
    {
      kind: 'saq',
      source: 'visual',
      imageId: 'uncle-sam',
      intro: 'Look at the poster, then answer (a), (b) and (c).',
      parts: [
        { label: 'a', prompt: 'Briefly describe what the poster asks.', model: 'It asks viewers to join the army.' },
        { label: 'b', prompt: 'Briefly explain ONE way the government raised an army.', model: 'The draft or volunteering.' },
        { label: 'c', prompt: 'Briefly explain ONE other use of publicity.', model: 'Selling bonds or saving food.' },
      ],
    },
  ],
  leq: {
    kind: 'leq',
    intro: 'From 1914 to 1920 the United States moved from neutrality to war and back toward caution.',
    prompt: 'Evaluate the extent to which World War I changed the role of the federal government.',
    reasoning: 'Change and continuity',
    scaffold: [
      { label: 'Thesis', hint: 'Say how large the change was.' },
      { label: 'Context', hint: 'Progressive reform before the war.' },
      { label: 'Change', hint: 'Draft, boards, speech laws.' },
      { label: 'Continuity', hint: 'Wartime agencies were later shut.' },
      { label: 'Complexity', hint: 'Connect to later crises.' },
    ],
  },
};
