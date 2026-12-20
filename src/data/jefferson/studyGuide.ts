import type { ApExam } from '@/types/unit';
import type { DbqPrompt, PresidencySummary, TurningPoint, WritingPrompt } from '@/types/studyGuide';

/** The study guide groups this unit by era. */
export const PRESIDENCIES: PresidencySummary[] = [
  {
    id: 'je-era-jefferson-republic',
    name: 'A republic in motion (1800–1805)',
    doctrine: 'Smaller government, wider voice',
    keyActions: 'Steamboats, mills, cotton and revivals changed society while Jefferson cut government and the Court claimed judicial review.',
    turningPoint: 'Marbury v. Madison in 1803.',
    examPitfall: 'Jefferson did not end slavery.',
  },
  {
    id: 'je-era-expansion',
    name: 'Expansion and war (1803–1815)',
    doctrine: 'Land, neutrality and resistance',
    keyActions: 'The nation bought Louisiana, tried an embargo, fought Tecumseh’s alliance and went to war with Britain.',
    turningPoint: 'The War of 1812.',
    examPitfall: 'The treaty did not end impressment.',
  },
  {
    id: 'je-era-national-economy',
    name: 'National economy (1815–1824)',
    doctrine: 'Bank, courts and canals',
    keyActions: 'Congress and the Marshall Court built national power, and a panic tested it.',
    turningPoint: 'The Panic of 1819.',
    examPitfall: 'A tariff and a bank were disputed.',
  },
  {
    id: 'je-era-new-conflicts',
    name: 'New conflicts (1819–1825)',
    doctrine: 'Slavery and parties',
    keyActions: 'Missouri divided the country by region, Monroe warned Europe and the 1824 election split the Republicans.',
    turningPoint: 'The Missouri Compromise.',
    examPitfall: 'Compromise delayed, it did not solve.',
  },
];

export const TURNING_POINTS: TurningPoint[] = [
  {
    date: '1801',
    event: 'Jefferson’s inaugural',
    significance: 'Power passes peacefully.',
    chapterId: 'jefferson-president',
    presidencyId: 'je-era-jefferson-republic',
    highlight: true,
  },
  {
    date: '1801',
    event: 'Cane Ridge revival',
    significance: 'A great revival spreads.',
    chapterId: 'jefferson-society',
    presidencyId: 'je-era-jefferson-republic',
  },
  {
    date: '1803',
    event: 'Marbury v. Madison',
    significance: 'The Court claims judicial review.',
    chapterId: 'jefferson-president',
    presidencyId: 'je-era-jefferson-republic',
    highlight: true,
  },
  {
    date: '1803',
    event: 'Louisiana Purchase',
    significance: 'The nation doubles.',
    chapterId: 'jefferson-louisiana',
    presidencyId: 'je-era-expansion',
    highlight: true,
  },
  { date: '1807', event: 'Embargo Act', significance: 'Trade is halted.', chapterId: 'jefferson-embargo', presidencyId: 'je-era-expansion' },
  {
    date: '1811',
    event: 'Tippecanoe',
    significance: 'Prophetstown is destroyed.',
    chapterId: 'jefferson-embargo',
    presidencyId: 'je-era-expansion',
  },
  {
    date: '1812',
    event: 'War declared',
    significance: 'The United States fights Britain.',
    chapterId: 'jefferson-embargo',
    presidencyId: 'je-era-expansion',
    highlight: true,
  },
  {
    date: '1815',
    event: 'Battle of New Orleans',
    significance: 'Jackson wins after the treaty.',
    chapterId: 'jefferson-war-of-1812',
    presidencyId: 'je-era-expansion',
    highlight: true,
  },
  {
    date: '1816',
    event: 'Second Bank and tariff',
    significance: 'National economic plans begin.',
    chapterId: 'jefferson-national-market',
    presidencyId: 'je-era-national-economy',
  },
  {
    date: '1819',
    event: 'Panic and McCulloch',
    significance: 'Hard times and a key ruling.',
    chapterId: 'jefferson-national-market',
    presidencyId: 'je-era-national-economy',
    highlight: true,
  },
  {
    date: '1820',
    event: 'Missouri Compromise',
    significance: 'A line is drawn.',
    chapterId: 'jefferson-missouri-monroe',
    presidencyId: 'je-era-new-conflicts',
    highlight: true,
  },
  {
    date: '1823',
    event: 'Monroe Doctrine',
    significance: 'Europe is warned.',
    chapterId: 'jefferson-missouri-monroe',
    presidencyId: 'je-era-new-conflicts',
  },
  {
    date: '1824',
    event: 'Disputed election',
    significance: 'New parties begin to form.',
    chapterId: 'jefferson-missouri-monroe',
    presidencyId: 'je-era-new-conflicts',
    highlight: true,
  },
];

export const WRITING_PRACTICE: WritingPrompt[] = [
  {
    question: 'How did technology begin to change American life?',
    chapterId: 'jefferson-society',
    include: ['Steamboats', 'Mills', 'Cotton gin'],
    sample: 'Steam and mills changed travel and work, while the cotton gin deepened slavery.',
  },
  {
    question: 'Why was Marbury v. Madison important?',
    chapterId: 'jefferson-president',
    include: ['Judges', 'Judicial review', 'Marshall'],
    sample: 'The Court lost the small case but claimed the power to reject unconstitutional laws.',
  },
  {
    question: 'Did Jefferson act against his principles in buying Louisiana?',
    chapterId: 'jefferson-louisiana',
    include: ['Strict construction', 'New Orleans', 'Haiti'],
    sample: 'He doubted his power but acted for the West, which stretched federal authority.',
  },
  {
    question: 'What caused the War of 1812?',
    chapterId: 'jefferson-embargo',
    include: ['Impressment', 'Embargo', 'Tecumseh'],
    sample: 'Sea seizures and frontier conflict together pushed Congress to war.',
  },
  {
    question: 'What did the war change?',
    chapterId: 'jefferson-war-of-1812',
    include: ['Nationalism', 'Federalists', 'Native nations'],
    sample: 'Pride rose, the Federalists fell and Native resistance broke.',
  },
  {
    question: 'How did the Marshall Court shape the economy?',
    chapterId: 'jefferson-national-market',
    include: ['McCulloch', 'Gibbons', 'Contracts'],
    sample: 'Rulings upheld federal power, protected contracts and read commerce broadly.',
  },
  {
    question: 'Why was Missouri so divisive?',
    chapterId: 'jefferson-missouri-monroe',
    include: ['Balance', 'Tallmadge', 'Line'],
    sample: 'A new state raised whether slavery could spread and whether Congress could stop it.',
  },
];

export const DBQ_PROMPTS: DbqPrompt[] = [
  {
    number: 1,
    theme: 'Jefferson and limited government',
    prompt: 'Evaluate the extent to which Jefferson’s government limited federal power from 1801 to 1809.',
    thesis: 'He cut the budget and army but also bought a territory and stopped all trade, so federal power grew in key places.',
    evidence: ['Taxes and army', 'Judges', 'Louisiana', 'The embargo'],
    commonErrors: ['Listing events without judging', 'Ignoring the courts', 'Treating Jefferson as consistent'],
    documents: [
      { citationId: 'JE03' },
      { citationId: 'JE04' },
      { imageId: 'louisiana-map' },
      { citationId: 'JE06' },
      { citationId: 'JE07' },
      { imageId: 'embargo-ograbme' },
      { imageId: 'harrison-peale' },
    ],
  },
  {
    number: 2,
    theme: 'War and Native nations',
    prompt: 'Evaluate the extent to which the War of 1812 changed the position of Native nations from 1809 to 1815.',
    thesis: 'The war destroyed the alliance Tecumseh built and led to great land losses, though the peace treaty promised to restore rights.',
    evidence: ['Tecumseh', 'Tippecanoe', 'Red Sticks', 'Ghent'],
    commonErrors: ['Treating all nations alike', 'Forgetting Britain', 'Skipping the treaty'],
    documents: [
      { citationId: 'JE08' },
      { imageId: 'tenskwatawa' },
      { citationId: 'JE09' },
      { citationId: 'JE10' },
      { citationId: 'JE11' },
      { citationId: 'JE12' },
      { imageId: 'new-orleans-battle' },
    ],
  },
  {
    number: 3,
    theme: 'A national economy',
    prompt: 'Evaluate the extent to which the national government drove economic change from 1815 to 1825.',
    thesis: 'The bank, tariff, courts and roads gave the government a large role, but states and private builders did much of the work.',
    evidence: ['American System', 'Panic', 'Court cases', 'Canals'],
    commonErrors: ['Leaving out the states', 'Mixing up the court cases', 'Ignoring the panic'],
    documents: [
      { citationId: 'JE13' },
      { imageId: 'john-marshall' },
      { citationId: 'JE19' },
      { citationId: 'JE14' },
      { citationId: 'JE15' },
      { imageId: 'erie-canal' },
      { citationId: 'JE16' },
    ],
  },
];

/** Practice in the AP exam format used from May 2027. */
export const AP_EXAM: ApExam = {
  saqs: [
    {
      kind: 'saq',
      source: 'secondary',
      citationIds: ['JE19'],
      intro: 'Read the textbook authors’ claim, then answer (a), (b) and (c).',
      parts: [
        {
          label: 'a',
          prompt: 'Briefly describe the authors’ claim.',
          model: 'They claim the Panic of 1819 was the first depression the American public lived through.',
        },
        {
          label: 'b',
          prompt: 'Briefly explain ONE cause of the panic.',
          model: 'Crop prices fell after a boom fed by easy credit and land speculation.',
        },
        { label: 'c', prompt: 'Briefly explain ONE effect of the panic.', model: 'Farmers lost land and many turned against banks.' },
      ],
    },
    {
      kind: 'saq',
      source: 'primary',
      citationIds: ['JE04'],
      intro: 'Read the source, then answer (a), (b) and (c).',
      parts: [
        { label: 'a', prompt: 'Briefly describe the role the passage gives to judges.', model: 'Judges are to decide what the law says.' },
        {
          label: 'b',
          prompt: 'Briefly explain ONE event that led to the decision.',
          model: 'Adams’s late appointments and Jefferson’s refusal to deliver commissions led to the case.',
        },
        {
          label: 'c',
          prompt: 'Briefly explain ONE later ruling that built on national power.',
          model: 'McCulloch upheld the bank and voided a state tax.',
        },
      ],
    },
    {
      kind: 'saq',
      source: 'visual',
      imageId: 'missouri-map',
      intro: 'Look at the map, then answer (a), (b) and (c).',
      parts: [
        { label: 'a', prompt: 'Briefly describe what the map shows.', model: 'It shows Missouri Territory and the lands around it.' },
        {
          label: 'b',
          prompt: 'Briefly explain ONE reason Missouri’s status was disputed.',
          model: 'Admission would change the balance of slave and free states.',
        },
        {
          label: 'c',
          prompt: 'Briefly explain ONE result of the dispute.',
          model: 'Congress paired Missouri with Maine and drew a line for slavery.',
        },
      ],
    },
  ],
  leq: {
    kind: 'leq',
    intro: 'Between 1800 and 1825 the United States doubled its land, fought Britain and built a national economy.',
    prompt: 'Evaluate the extent to which nationalism changed the United States from 1800 to 1825.',
    reasoning: 'Change and continuity',
    scaffold: [
      { label: 'Thesis', hint: 'Say how strong nationalism became.' },
      { label: 'Context', hint: 'A young republic of regions.' },
      { label: 'Change', hint: 'War pride, bank, courts and Monroe.' },
      { label: 'Continuity', hint: 'Slavery and sectional fights.' },
      { label: 'Complexity', hint: 'Show that pride and division grew together.' },
    ],
  },
};
