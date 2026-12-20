import type { ApExam } from '@/types/unit';
import type { DbqPrompt, PresidencySummary, TurningPoint, WritingPrompt } from '@/types/studyGuide';

/** The study guide groups this unit by era. */
export const PRESIDENCIES: PresidencySummary[] = [
  {
    id: 'ja-era-mass-politics',
    name: 'Mass politics (1824–1829)',
    doctrine: 'More voters, new parties',
    keyActions: 'States dropped property rules and parties organized to win the larger electorate.',
    turningPoint: 'The election of 1828.',
    examPitfall: 'The growth mostly reached white men.',
  },
  {
    id: 'ja-era-jackson-power',
    name: 'Jackson’s power (1829–1836)',
    doctrine: 'A strong president',
    keyActions: 'Jackson used removals, vetoes and threats of force, and moved against the bank.',
    turningPoint: 'The bank veto of 1832.',
    examPitfall: 'He defended federal law against South Carolina but not for the Cherokee.',
  },
  {
    id: 'ja-era-removal-era',
    name: 'Removal (1830–1839)',
    doctrine: 'Land over treaty rights',
    keyActions: 'Federal policy forced southeastern nations west despite a court ruling.',
    turningPoint: 'The Trail of Tears.',
    examPitfall: 'Worcester did not stop removal.',
  },
  {
    id: 'ja-era-two-parties',
    name: 'Two parties (1834–1842)',
    doctrine: 'Panic and competition',
    keyActions: 'Whigs and Democrats competed through a depression, while excluded groups protested.',
    turningPoint: 'The election of 1840.',
    examPitfall: 'High turnout did not mean rights for all.',
  },
];

export const TURNING_POINTS: TurningPoint[] = [
  {
    date: '1825',
    event: 'House picks Adams',
    significance: 'Jackson’s side calls it a corrupt bargain.',
    chapterId: 'jackson-democracy',
    presidencyId: 'ja-era-mass-politics',
  },
  {
    date: '1828',
    event: 'Jackson wins',
    significance: 'A new party takes power.',
    chapterId: 'jackson-democracy',
    presidencyId: 'ja-era-mass-politics',
    highlight: true,
  },
  {
    date: '1829',
    event: 'Rotation in office',
    significance: 'Loyalists take many jobs.',
    chapterId: 'jackson-white-house',
    presidencyId: 'ja-era-jackson-power',
  },
  {
    date: '1830',
    event: 'Indian Removal Act',
    significance: 'Removal becomes law.',
    chapterId: 'jackson-removal',
    presidencyId: 'ja-era-removal-era',
    highlight: true,
  },
  {
    date: '1832',
    event: 'Worcester v. Georgia',
    significance: 'The Court backs the Cherokee.',
    chapterId: 'jackson-removal',
    presidencyId: 'ja-era-removal-era',
    highlight: true,
  },
  {
    date: '1832',
    event: 'Bank veto',
    significance: 'Jackson rejects a new charter.',
    chapterId: 'jackson-bank-war',
    presidencyId: 'ja-era-jackson-power',
    highlight: true,
  },
  {
    date: '1832',
    event: 'Nullification',
    significance: 'South Carolina voids the tariffs.',
    chapterId: 'jackson-nullification',
    presidencyId: 'ja-era-jackson-power',
    highlight: true,
  },
  {
    date: '1833',
    event: 'Compromise and Force Bill',
    significance: 'The crisis eases.',
    chapterId: 'jackson-nullification',
    presidencyId: 'ja-era-jackson-power',
  },
  {
    date: '1834',
    event: 'Whig Party forms',
    significance: 'Jackson’s foes unite.',
    chapterId: 'jackson-whigs',
    presidencyId: 'ja-era-two-parties',
  },
  {
    date: '1837',
    event: 'Panic',
    significance: 'A long slump begins.',
    chapterId: 'jackson-whigs',
    presidencyId: 'ja-era-two-parties',
    highlight: true,
  },
  {
    date: '1838',
    event: 'Trail of Tears',
    significance: 'The Cherokee are forced west.',
    chapterId: 'jackson-removal',
    presidencyId: 'ja-era-removal-era',
    highlight: true,
  },
  {
    date: '1838',
    event: 'Black voting lost',
    significance: 'Pennsylvania limits voting to white men.',
    chapterId: 'jackson-limits',
    presidencyId: 'ja-era-two-parties',
  },
  {
    date: '1840',
    event: 'Log cabin campaign',
    significance: 'The Whigs win.',
    chapterId: 'jackson-whigs',
    presidencyId: 'ja-era-two-parties',
    highlight: true,
  },
];

export const WRITING_PRACTICE: WritingPrompt[] = [
  {
    question: 'Why did voting expand in the 1820s?',
    chapterId: 'jackson-democracy',
    include: ['Property rules', 'New states', 'Parties'],
    sample: 'New states set no property rules, old states followed and parties courted the new voters.',
  },
  {
    question: 'How did Jackson use presidential power?',
    chapterId: 'jackson-white-house',
    include: ['Rotation', 'Veto', 'Critics'],
    sample: 'He removed officials and vetoed bills, and critics said he acted like a king.',
  },
  {
    question: 'What was at stake in nullification?',
    chapterId: 'jackson-nullification',
    include: ['Tariff', 'States’ rights', 'Union'],
    sample: 'A tax dispute became a question of whether a state could refuse federal law.',
  },
  {
    question: 'Why did removal happen despite Worcester?',
    chapterId: 'jackson-removal',
    include: ['Land', 'Court', 'Treaty'],
    sample: 'Georgia and the president pressed ahead and relied on a treaty most Cherokee rejected.',
  },
  {
    question: 'Why did Jackson destroy the bank?',
    chapterId: 'jackson-bank-war',
    include: ['Privilege', 'Biddle', 'Paper money'],
    sample: 'He saw a privilege for the rich and distrusted its director and paper money.',
  },
  {
    question: 'Why did the Whigs win in 1840?',
    chapterId: 'jackson-whigs',
    include: ['Panic', 'Image', 'Organization'],
    sample: 'Hard times hurt Democrats and the Whigs campaigned with symbols and rallies.',
  },
  {
    question: 'How limited was Jacksonian democracy?',
    chapterId: 'jackson-limits',
    include: ['Race', 'Gender', 'Majority'],
    sample: 'Gains for white men came with losses for Black men and no votes for women or Native people.',
  },
];

export const DBQ_PROMPTS: DbqPrompt[] = [
  {
    number: 1,
    theme: 'The growth of democracy',
    prompt: 'Evaluate the extent to which American democracy expanded from 1824 to 1840.',
    thesis: 'Democracy widened greatly for white men through fewer property rules and organized parties, but it narrowed for Black men and ignored women and Native people.',
    evidence: ['Property rules', 'Parties', 'Race', 'Campaigns'],
    commonErrors: ['Saying everyone gained', 'Ignoring exclusion', 'Listing without judging'],
    documents: [
      { citationId: 'JA01' },
      { citationId: 'JA02' },
      { imageId: 'county-election' },
      { citationId: 'JA14' },
      { citationId: 'JA15' },
      { citationId: 'JA13' },
      { imageId: 'log-cabin' },
    ],
  },
  {
    number: 2,
    theme: 'Presidential power',
    prompt: 'Evaluate the extent to which Jackson strengthened federal and presidential power from 1829 to 1837.',
    thesis: 'He strengthened the presidency with removals, vetoes and a threat of force, yet he let Georgia defy a court ruling.',
    evidence: ['Vetoes', 'Nullification', 'Removal', 'Bank'],
    commonErrors: ['Treating him as consistent', 'Forgetting the courts', 'Mixing up the tariff and bank'],
    documents: [
      { citationId: 'JA03' },
      { citationId: 'JA05' },
      { citationId: 'JA06' },
      { citationId: 'JA08' },
      { citationId: 'JA10' },
      { citationId: 'JA11' },
      { imageId: 'king-andrew' },
    ],
  },
  {
    number: 3,
    theme: 'Native nations and removal',
    prompt: 'Evaluate the extent to which the Cherokee were able to resist removal from 1830 to 1839.',
    thesis: 'The Cherokee used courts, a newspaper and petitions with real skill, but federal and state power forced them out.',
    evidence: ['Courts', 'Petitions', 'Treaty', 'Army'],
    commonErrors: ['Treating resistance as only war', 'Saying the Court saved them', 'Forgetting other nations'],
    documents: [
      { citationId: 'JA07' },
      { citationId: 'JA08' },
      { citationId: 'JA09' },
      { imageId: 'removal-map' },
      { imageId: 'john-ross' },
      { citationId: 'JA15' },
      { imageId: 'king-andrew' },
    ],
  },
];

/** Practice in the AP exam format used from May 2027. */
export const AP_EXAM: ApExam = {
  saqs: [
    {
      kind: 'saq',
      source: 'secondary',
      citationIds: ['JA16'],
      intro: 'Read the textbook authors’ claim, then answer (a), (b) and (c).',
      parts: [
        {
          label: 'a',
          prompt: 'Briefly describe the authors’ claim.',
          model: 'They claim 1828 capped a long growth of democracy and ended the politics of deference.',
        },
        { label: 'b', prompt: 'Briefly explain ONE change that supports the claim.', model: 'Many states dropped property rules for white men.' },
        {
          label: 'c',
          prompt: 'Briefly explain ONE fact that limits the claim.',
          model: 'Many free Black men lost the vote and women could not vote.',
        },
      ],
    },
    {
      kind: 'saq',
      source: 'primary',
      citationIds: ['JA06'],
      intro: 'Read the source, then answer (a), (b) and (c).',
      parts: [
        { label: 'a', prompt: 'Briefly describe the warning in the passage.', model: 'Disunion by force is treason.' },
        { label: 'b', prompt: 'Briefly explain ONE event that led to the statement.', model: 'South Carolina declared the federal tariffs void.' },
        { label: 'c', prompt: 'Briefly explain ONE way the crisis ended.', model: 'Congress passed a lower tariff and a Force Bill.' },
      ],
    },
    {
      kind: 'saq',
      source: 'visual',
      imageId: 'bank-monster',
      intro: 'Look at the cartoon, then answer (a), (b) and (c).',
      parts: [
        {
          label: 'a',
          prompt: 'Briefly describe what the cartoon shows.',
          model: 'It shows Jackson fighting a many headed creature that stands for the bank.',
        },
        { label: 'b', prompt: 'Briefly explain ONE reason Jackson opposed the bank.', model: 'He saw it as a privilege for a few rich people.' },
        {
          label: 'c',
          prompt: 'Briefly explain ONE result of the bank war.',
          model: 'Federal deposits moved to state banks and credit became unstable.',
        },
      ],
    },
  ],
  leq: {
    kind: 'leq',
    intro: 'From 1824 to 1840 American politics changed quickly.',
    prompt: 'Evaluate the extent to which Andrew Jackson’s presidency changed American politics from 1829 to 1837.',
    reasoning: 'Change and continuity',
    scaffold: [
      { label: 'Thesis', hint: 'Say how large the change was.' },
      { label: 'Context', hint: 'Rising voting and an elite past.' },
      { label: 'Change', hint: 'Parties, vetoes, removals and the bank.' },
      { label: 'Continuity', hint: 'Slavery, limits and earlier land policy.' },
      { label: 'Complexity', hint: 'Weigh who gained and who lost.' },
    ],
  },
};
