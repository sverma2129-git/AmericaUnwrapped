import type { ApExam } from '@/types/unit';
import type { DbqPrompt, PresidencySummary, TurningPoint, WritingPrompt } from '@/types/studyGuide';

/** The study guide groups this unit by era. */
export const PRESIDENCIES: PresidencySummary[] = [
  {
    id: 'tw-era-boom-years',
    name: 'The boom (1920–1929)',
    doctrine: 'Make more, buy more',
    keyActions: 'Mass production, credit and ads filled homes with cars and machines.',
    turningPoint: 'The Model T falls to 300 dollars.',
    examPitfall: 'Farmers did not share it.',
  },
  {
    id: 'tw-era-new-culture',
    name: 'New culture (1920–1929)',
    doctrine: 'New freedoms, new voices',
    keyActions: 'Films, radio, flappers and Harlem changed taste and identity.',
    turningPoint: 'Lindbergh flies to Paris in 1927.',
    examPitfall: 'Change had limits.',
  },
  {
    id: 'tw-era-backlash',
    name: 'Backlash (1915–1927)',
    doctrine: 'Defend the old ways',
    keyActions: 'Quota laws, the Klan, prohibition and the Scopes trial answered change.',
    turningPoint: 'The 1924 quota law passes.',
    examPitfall: 'Not every rural person joined it.',
  },
  {
    id: 'tw-era-business-rule',
    name: 'Republican rule (1921–1929)',
    doctrine: 'Business first',
    keyActions: 'Tax cuts and light regulation went with good times and scandal.',
    turningPoint: 'Hoover wins in 1928.',
    examPitfall: 'Confidence hid weak spots.',
  },
];

export const TURNING_POINTS: TurningPoint[] = [
  {
    date: '1920',
    event: 'Harding elected',
    significance: 'Voters choose normalcy.',
    chapterId: 'twenties-republicans',
    presidencyId: 'tw-era-business-rule',
    highlight: true,
  },
  {
    date: '1920',
    event: 'Women vote',
    significance: 'The Nineteenth Amendment is ratified.',
    chapterId: 'twenties-new-woman',
    presidencyId: 'tw-era-new-culture',
    highlight: true,
  },
  {
    date: '1921',
    event: 'First quotas',
    significance: 'Congress limits immigration by nation.',
    chapterId: 'twenties-nativism',
    presidencyId: 'tw-era-backlash',
    highlight: true,
  },
  {
    date: '1924',
    event: 'National Origins Act',
    significance: 'The limits tighten.',
    chapterId: 'twenties-nativism',
    presidencyId: 'tw-era-backlash',
    highlight: true,
  },
  {
    date: '1925',
    event: 'The New Negro',
    significance: 'Locke names a new spirit.',
    chapterId: 'twenties-new-negro',
    presidencyId: 'tw-era-new-culture',
    highlight: true,
  },
  {
    date: '1925',
    event: 'Scopes trial',
    significance: 'Faith and science collide.',
    chapterId: 'twenties-culture-war',
    presidencyId: 'tw-era-backlash',
    highlight: true,
  },
  {
    date: '1927',
    event: 'Lindbergh flies',
    significance: 'A hero for the age.',
    chapterId: 'twenties-mass-culture',
    presidencyId: 'tw-era-new-culture',
  },
  {
    date: '1927',
    event: 'Sacco and Vanzetti die',
    significance: 'A disputed case ends.',
    chapterId: 'twenties-nativism',
    presidencyId: 'tw-era-backlash',
  },
  {
    date: '1927',
    event: 'Credit buying',
    significance: 'Most cars are bought on time.',
    chapterId: 'twenties-boom',
    presidencyId: 'tw-era-boom-years',
    highlight: true,
  },
  {
    date: '1927',
    event: 'The talkies',
    significance: 'Movies gain sound.',
    chapterId: 'twenties-mass-culture',
    presidencyId: 'tw-era-new-culture',
  },
  {
    date: '1928',
    event: 'Hoover wins',
    significance: 'Republicans hold the White House.',
    chapterId: 'twenties-republicans',
    presidencyId: 'tw-era-business-rule',
    highlight: true,
  },
  {
    date: '1929',
    event: 'Cars everywhere',
    significance: 'Over 23 million are on the road.',
    chapterId: 'twenties-boom',
    presidencyId: 'tw-era-boom-years',
  },
];

export const WRITING_PRACTICE: WritingPrompt[] = [
  {
    question: 'Why did the economy grow, and for whom?',
    chapterId: 'twenties-boom',
    include: ['Ford', 'Credit', 'Farmers'],
    sample: 'Mass production and credit drove buying, but farmers and many workers lagged.',
  },
  {
    question: 'How did mass media change culture?',
    chapterId: 'twenties-mass-culture',
    include: ['Film', 'Radio', 'Heroes'],
    sample: 'Shared shows and stars built a more national culture.',
  },
  {
    question: 'How far did women’s lives change?',
    chapterId: 'twenties-new-woman',
    include: ['Flappers', 'Eastman', 'Pay'],
    sample: 'Manners and work changed, but equality lagged.',
  },
  {
    question: 'What did the Harlem Renaissance express?',
    chapterId: 'twenties-new-negro',
    include: ['Migration', 'Locke', 'Garvey'],
    sample: 'A new pride, with rival plans for the future.',
  },
  {
    question: 'How did nativism shape policy?',
    chapterId: 'twenties-nativism',
    include: ['Quotas', 'Sacco', 'Klan'],
    sample: 'Fear of difference produced quota laws and fed the Klan.',
  },
  {
    question: 'Why did prohibition and evolution divide people?',
    chapterId: 'twenties-culture-war',
    include: ['Speakeasy', 'Scopes', 'Bryan'],
    sample: 'They set older rural values against city ways.',
  },
  {
    question: 'What did Republican leaders stand for?',
    chapterId: 'twenties-republicans',
    include: ['Normalcy', 'Business', 'Hoover'],
    sample: 'Calm, tax cuts and limited government.',
  },
];

export const DBQ_PROMPTS: DbqPrompt[] = [
  {
    number: 1,
    theme: 'A culture divided',
    prompt: 'Evaluate the extent to which conflict between old and new values shaped American society in the 1920s.',
    thesis: 'Conflict over immigration, faith, liquor and manners shaped the decade, though many people moved between both worlds.',
    evidence: ['Quotas', 'Klan', 'Flappers', 'Scopes'],
    commonErrors: ['Treating rural people as one group', 'Ignoring shared consumer culture', 'Listing events without argument'],
    documents: [
      { citationId: 'TW09' },
      { citationId: 'TW10' },
      { citationId: 'TW06' },
      { imageId: 'scopes' },
      { citationId: 'TW12' },
      { citationId: 'TW05' },
      { imageId: 'klan-march' },
    ],
  },
  {
    number: 2,
    theme: 'New identities',
    prompt: 'Evaluate the extent to which women and Black Americans claimed new roles in the 1920s.',
    thesis: 'Both claimed a stronger public voice, but law, pay and prejudice kept real limits.',
    evidence: ['Suffrage', 'Harlem', 'Garvey', 'Work'],
    commonErrors: ['Ignoring continuity', 'Treating groups as one voice', 'Skipping migration'],
    documents: [
      { citationId: 'TW05' },
      { citationId: 'TW06' },
      { citationId: 'TW07' },
      { imageId: 'harlem' },
      { citationId: 'TW08' },
      { imageId: 'flapper' },
      { citationId: 'TW02' },
    ],
  },
  {
    number: 3,
    theme: 'The consumer economy',
    prompt: 'Evaluate the extent to which the prosperity of the 1920s was broadly shared.',
    thesis: 'Prosperity was real but uneven, and it leaned on credit.',
    evidence: ['Production', 'Credit', 'Policy', 'Farmers'],
    commonErrors: ['Assuming all gained', 'Forgetting debt', 'Ignoring government policy'],
    documents: [
      { citationId: 'TW01' },
      { citationId: 'TW02' },
      { imageId: 'model-t' },
      { imageId: 'soap-ad' },
      { citationId: 'TW15' },
      { citationId: 'TW16' },
      { imageId: 'assembly-line' },
    ],
  },
];

/** Practice in the AP exam format used from May 2027. */
export const AP_EXAM: ApExam = {
  saqs: [
    {
      kind: 'saq',
      source: 'secondary',
      citationIds: ['TW02'],
      intro: 'Use the historians’ claim and your knowledge.',
      parts: [
        { label: 'a', prompt: 'Briefly explain ONE group the claim covers.', model: 'Farmers, minorities or union workers.' },
        { label: 'b', prompt: 'Briefly explain ONE piece of evidence for the prosperity others saw.', model: 'Rising car and appliance buying.' },
        { label: 'c', prompt: 'Briefly explain ONE later result of weak spots.', model: 'They deepened the slump after 1929.' },
      ],
    },
    {
      kind: 'saq',
      source: 'primary',
      citationIds: ['TW07'],
      intro: 'Use the essay and your knowledge.',
      parts: [
        { label: 'a', prompt: 'Briefly describe the change the author sees.', model: 'A new confidence among Black Americans.' },
        { label: 'b', prompt: 'Briefly explain ONE cause.', model: 'Migration to northern cities and postwar riots.' },
        { label: 'c', prompt: 'Briefly explain ONE later effect.', model: 'It fed later civil rights activism.' },
      ],
    },
    {
      kind: 'saq',
      source: 'visual',
      imageId: 'klan-march',
      intro: 'Use the image and your knowledge.',
      parts: [
        { label: 'a', prompt: 'Briefly describe what the image shows.', model: 'Members of the Klan marching in robes.' },
        { label: 'b', prompt: 'Briefly explain ONE reason for the group’s growth.', model: 'Fear of immigrants and social change.' },
        { label: 'c', prompt: 'Briefly explain ONE reason it declined.', model: 'Scandals and public condemnation.' },
      ],
    },
  ],
  leq: {
    kind: 'leq',
    intro: 'From 1919 to 1929, Americans argued about who belonged and how to live.',
    prompt: 'Evaluate the extent to which the 1920s marked a break with the past in American society.',
    reasoning: 'Change and continuity',
    scaffold: [
      { label: 'Thesis', hint: 'Say how sharp the break was.' },
      { label: 'Context', hint: 'War and reform before.' },
      { label: 'Change', hint: 'Consumption, media, identity.' },
      { label: 'Continuity', hint: 'Nativism and inequality.' },
      { label: 'Complexity', hint: 'Weigh city against country.' },
    ],
  },
};
