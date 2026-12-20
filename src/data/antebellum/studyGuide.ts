import type { ApExam } from '@/types/unit';
import type { DbqPrompt, PresidencySummary, TurningPoint, WritingPrompt } from '@/types/studyGuide';

/** The study guide groups this unit by era. */
export const PRESIDENCIES: PresidencySummary[] = [
  {
    id: 'ab-era-market-growth',
    name: 'A market economy (1790–1840)',
    doctrine: 'Roads, mills and wages',
    keyActions: 'Transport and factories linked regions and changed work.',
    turningPoint: 'The Erie Canal opened in 1825.',
    examPitfall: 'Growth was uneven across regions.',
  },
  {
    id: 'ab-era-immigration',
    name: 'A changing people (1820–1860)',
    doctrine: 'Newcomers and nativists',
    keyActions: 'Millions of Irish and German immigrants arrived and some Americans pushed back.',
    turningPoint: 'The Irish famine years.',
    examPitfall: 'Irish and German settlement differed.',
  },
  {
    id: 'ab-era-cotton-south',
    name: 'The cotton South (1793–1860)',
    doctrine: 'Cotton and slavery',
    keyActions: 'Cotton made planters rich and deepened slavery, while enslaved people built community and resisted.',
    turningPoint: 'Nat Turner’s revolt in 1831.',
    examPitfall: 'Most white families held no one.',
  },
  {
    id: 'ab-era-reform-era',
    name: 'Reform (1826–1848)',
    doctrine: 'Revival and protest',
    keyActions: 'Religious revival fed temperance, asylums, abolition and women’s rights.',
    turningPoint: 'The Seneca Falls convention of 1848.',
    examPitfall: 'Reformers faced strong opposition.',
  },
];

export const TURNING_POINTS: TurningPoint[] = [
  {
    date: '1793',
    event: 'Cotton gin',
    significance: 'Cotton becomes profitable.',
    chapterId: 'antebellum-cotton',
    presidencyId: 'ab-era-cotton-south',
    highlight: true,
  },
  {
    date: '1814',
    event: 'Waltham mill',
    significance: 'Factory work begins to grow.',
    chapterId: 'antebellum-factory',
    presidencyId: 'ab-era-market-growth',
  },
  {
    date: '1825',
    event: 'Erie Canal opens',
    significance: 'East and West are linked.',
    chapterId: 'antebellum-transport',
    presidencyId: 'ab-era-market-growth',
    highlight: true,
  },
  {
    date: '1831',
    event: 'The Liberator',
    significance: 'Immediate abolition is demanded.',
    chapterId: 'antebellum-abolition',
    presidencyId: 'ab-era-reform-era',
    highlight: true,
  },
  {
    date: '1831',
    event: 'Nat Turner’s revolt',
    significance: 'The South tightens control.',
    chapterId: 'antebellum-slavery',
    presidencyId: 'ab-era-cotton-south',
    highlight: true,
  },
  {
    date: '1836',
    event: 'Lowell strike',
    significance: 'Mill women walk out.',
    chapterId: 'antebellum-factory',
    presidencyId: 'ab-era-market-growth',
  },
  {
    date: '1836',
    event: 'Gag rule',
    significance: 'Congress blocks antislavery petitions.',
    chapterId: 'antebellum-abolition',
    presidencyId: 'ab-era-reform-era',
  },
  {
    date: '1843',
    event: 'Dix’s memorial',
    significance: 'A call to care for the ill.',
    chapterId: 'antebellum-reform',
    presidencyId: 'ab-era-reform-era',
  },
  {
    date: '1845',
    event: 'Douglass’s narrative',
    significance: 'A firsthand account of slavery.',
    chapterId: 'antebellum-slavery',
    presidencyId: 'ab-era-cotton-south',
    highlight: true,
  },
  {
    date: '1845',
    event: 'Irish famine flight',
    significance: 'A huge wave of arrivals.',
    chapterId: 'antebellum-people',
    presidencyId: 'ab-era-immigration',
    highlight: true,
  },
  {
    date: '1848',
    event: 'Seneca Falls',
    significance: 'Women claim equality.',
    chapterId: 'antebellum-abolition',
    presidencyId: 'ab-era-reform-era',
    highlight: true,
  },
  {
    date: '1854',
    event: 'Know Nothings rise',
    significance: 'Nativism becomes a party.',
    chapterId: 'antebellum-people',
    presidencyId: 'ab-era-immigration',
  },
];

export const WRITING_PRACTICE: WritingPrompt[] = [
  {
    question: 'Why did immigration rise, and how did Americans respond?',
    chapterId: 'antebellum-people',
    include: ['Famine', 'Settlement', 'Nativism'],
    sample: 'Hunger and chances drew millions, and fear of Catholics fed a nativist party.',
  },
  {
    question: 'How did transport change the economy?',
    chapterId: 'antebellum-transport',
    include: ['Erie Canal', 'Railroads', 'Markets'],
    sample: 'Cheaper shipping made distant trade practical and linked regions.',
  },
  {
    question: 'How did industry change work?',
    chapterId: 'antebellum-factory',
    include: ['Mills', 'Wages', 'Strike'],
    sample: 'Factories broke work into tasks and created wage workers who sometimes struck.',
  },
  {
    question: 'Why was cotton so powerful?',
    chapterId: 'antebellum-cotton',
    include: ['Gin', 'Slave trade', 'Elite'],
    sample: 'The gin and demand made cotton pay, which grew slavery and planter power.',
  },
  {
    question: 'How did enslaved people resist?',
    chapterId: 'antebellum-slavery',
    include: ['Family', 'Daily acts', 'Revolt'],
    sample: 'They kept families and faith, slowed work, escaped and sometimes rebelled.',
  },
  {
    question: 'How did religion shape reform?',
    chapterId: 'antebellum-reform',
    include: ['Revival', 'Temperance', 'Asylums'],
    sample: 'Revival taught that people and society could improve.',
  },
  {
    question: 'How were abolition and women’s rights connected?',
    chapterId: 'antebellum-abolition',
    include: ['Garrison', 'Exclusion', 'Seneca Falls'],
    sample: 'Women barred from antislavery leadership organized for their own rights.',
  },
];

export const DBQ_PROMPTS: DbqPrompt[] = [
  {
    number: 1,
    theme: 'The market revolution',
    prompt: 'Evaluate the extent to which new technology changed American work and trade from 1807 to 1850.',
    thesis: 'Canals, rails and mills changed work and trade greatly in the Northeast and West, while the South stayed tied to farming.',
    evidence: ['Canals', 'Mills', 'Wages', 'South'],
    commonErrors: ['Treating all regions alike', 'Listing inventions only', 'Ignoring workers'],
    documents: [
      { citationId: 'AB03' },
      { imageId: 'canal-boats' },
      { citationId: 'AB04' },
      { imageId: 'lowell-mills' },
      { citationId: 'AB05' },
      { citationId: 'AB07' },
      { imageId: 'cotton-plantation' },
    ],
  },
  {
    number: 2,
    theme: 'Slavery and its defenders',
    prompt: 'Evaluate the extent to which southern society depended on slavery from 1830 to 1860.',
    thesis: 'Cotton wealth, planter power and racial rank all rested on slavery, even though most white families held no one.',
    evidence: ['Cotton', 'Planters', 'Resistance', 'Defense'],
    commonErrors: ['Calling all whites planters', 'Ignoring resistance', 'Trusting proslavery claims'],
    documents: [
      { citationId: 'AB07' },
      { citationId: 'AB08' },
      { citationId: 'AB09' },
      { citationId: 'AB10' },
      { imageId: 'douglass-young' },
      { imageId: 'turner-capture' },
      { imageId: 'cotton-plantation' },
    ],
  },
  {
    number: 3,
    theme: 'Reform movements',
    prompt: 'Evaluate the extent to which reform movements challenged American society from 1830 to 1850.',
    thesis: 'Temperance and asylums improved parts of society, while abolition and women’s rights challenged its basic order.',
    evidence: ['Revival', 'Temperance', 'Abolition', 'Women'],
    commonErrors: ['Grouping all reformers together', 'Skipping opposition', 'Forgetting religion'],
    documents: [
      { citationId: 'AB11' },
      { citationId: 'AB12' },
      { citationId: 'AB13' },
      { citationId: 'AB14' },
      { imageId: 'drunkards-progress' },
      { imageId: 'garrison-portrait' },
      { imageId: 'camp-revival' },
    ],
  },
];

/** Practice in the AP exam format used from May 2027. */
export const AP_EXAM: ApExam = {
  saqs: [
    {
      kind: 'saq',
      source: 'secondary',
      citationIds: ['AB02'],
      intro: 'Read the textbook authors’ claim, then answer (a), (b) and (c).',
      parts: [
        { label: 'a', prompt: 'Briefly describe the authors’ claim.', model: 'Nativists feared Catholics and wanted to limit immigration.' },
        { label: 'b', prompt: 'Briefly explain ONE cause of the large immigration.', model: 'Famine in Ireland or economic chances in America.' },
        { label: 'c', prompt: 'Briefly explain ONE political result.', model: 'The Know Nothings formed a party.' },
      ],
    },
    {
      kind: 'saq',
      source: 'primary',
      citationIds: ['AB10'],
      intro: 'Read the source, then answer (a), (b) and (c).',
      parts: [
        { label: 'a', prompt: 'Briefly describe the change the writer describes.', model: 'He moved from submission to resistance.' },
        { label: 'b', prompt: 'Briefly explain ONE form of resistance.', model: 'Slowing work or escaping.' },
        { label: 'c', prompt: 'Briefly explain ONE response by southern leaders to revolt.', model: 'They tightened laws and control.' },
      ],
    },
    {
      kind: 'saq',
      source: 'visual',
      imageId: 'drunkards-progress',
      intro: 'Look at the print, then answer (a), (b) and (c).',
      parts: [
        { label: 'a', prompt: 'Briefly describe what the print shows.', model: 'It shows a man’s steps from a first drink to ruin.' },
        { label: 'b', prompt: 'Briefly explain ONE reason reformers opposed drink.', model: 'They saw it harming families and work.' },
        { label: 'c', prompt: 'Briefly explain ONE other reform of the era.', model: 'Asylum reform, abolition or women’s rights.' },
      ],
    },
  ],
  leq: {
    kind: 'leq',
    intro: 'From 1820 to 1860 American society changed in many ways.',
    prompt: 'Evaluate the extent to which the market revolution changed American society from 1820 to 1860.',
    reasoning: 'Change and continuity',
    scaffold: [
      { label: 'Thesis', hint: 'Say how large the change was.' },
      { label: 'Context', hint: 'A mostly farm and household economy.' },
      { label: 'Change', hint: 'Transport, mills, immigration, classes.' },
      { label: 'Continuity', hint: 'Slavery and farming persist.' },
      { label: 'Complexity', hint: 'Compare North and South.' },
    ],
  },
};
