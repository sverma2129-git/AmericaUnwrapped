import type { ApExam } from '@/types/unit';
import type { DbqPrompt, PresidencySummary, TurningPoint, WritingPrompt } from '@/types/studyGuide';

/** The study guide groups this unit by era. */
export const PRESIDENCIES: PresidencySummary[] = [
  {
    id: 'nr-era-confederation',
    name: 'States and Confederation (1776–1787)',
    doctrine: 'Power stays close to home',
    keyActions: 'States wrote constitutions, the Articles made a weak Congress, and land ordinances planned new states. Debt and Shays’ Rebellion exposed the weakness.',
    turningPoint: 'Shays’ Rebellion in 1786 and 1787.',
    examPitfall: 'Do not say the Confederation did nothing. The land ordinances lasted.',
  },
  {
    id: 'nr-era-constitution',
    name: 'Making the Constitution (1787–1791)',
    doctrine: 'A stronger union with limits',
    keyActions: 'Delegates compromised over Congress and slavery, states fought over ratification, and ten amendments were added.',
    turningPoint: 'The ratification votes of 1788.',
    examPitfall: 'The word slavery is absent, but the protections are real.',
  },
  {
    id: 'nr-era-federalists',
    name: 'Federalist government (1789–1798)',
    doctrine: 'Building national authority',
    keyActions: 'Hamilton funded the debt and created a bank. Washington put down the Whiskey Rebellion and stayed out of war.',
    turningPoint: 'The bank dispute of 1791.',
    examPitfall: 'Parties were not planned by the Constitution.',
  },
  {
    id: 'nr-era-crisis-1800',
    name: 'Crisis and transfer of power (1798–1801)',
    doctrine: 'Liberty under strain',
    keyActions: 'War with France brought the Alien and Sedition Acts, protests from two states, Gabriel’s plot and the election of 1800.',
    turningPoint: 'Jefferson’s election in 1800.',
    examPitfall: 'The Sedition Act and the First Amendment can both be quoted. Explain the clash.',
  },
];

export const TURNING_POINTS: TurningPoint[] = [
  {
    date: '1776',
    event: 'First state constitutions',
    significance: 'States replace royal government.',
    chapterId: 'new-republic-confederation',
    presidencyId: 'nr-era-confederation',
  },
  {
    date: '1781',
    event: 'Articles of Confederation',
    significance: 'The first national government takes effect.',
    chapterId: 'new-republic-confederation',
    presidencyId: 'nr-era-confederation',
    highlight: true,
  },
  {
    date: '1787',
    event: 'Northwest Ordinance',
    significance: 'A path to statehood is set and slavery barred there.',
    chapterId: 'new-republic-confederation',
    presidencyId: 'nr-era-confederation',
    highlight: true,
  },
  {
    date: '1786–1787',
    event: 'Shays’ Rebellion',
    significance: 'Disorder strengthens calls for change.',
    chapterId: 'new-republic-debts',
    presidencyId: 'nr-era-confederation',
    highlight: true,
  },
  {
    date: '1787',
    event: 'Constitutional Convention',
    significance: 'A new government is drafted.',
    chapterId: 'new-republic-convention',
    presidencyId: 'nr-era-constitution',
    highlight: true,
  },
  {
    date: '1788',
    event: 'Ratification',
    significance: 'Nine states approve the plan.',
    chapterId: 'new-republic-ratification',
    presidencyId: 'nr-era-constitution',
  },
  {
    date: '1791',
    event: 'Bill of Rights',
    significance: 'Individual rights are added.',
    chapterId: 'new-republic-ratification',
    presidencyId: 'nr-era-constitution',
    highlight: true,
  },
  {
    date: '1791',
    event: 'National bank',
    significance: 'Implied powers are put to use.',
    chapterId: 'new-republic-hamilton',
    presidencyId: 'nr-era-federalists',
  },
  {
    date: '1794',
    event: 'Whiskey Rebellion',
    significance: 'Federal law is enforced by force.',
    chapterId: 'new-republic-foreign',
    presidencyId: 'nr-era-federalists',
  },
  {
    date: '1795',
    event: 'Treaty of Greenville',
    significance: 'Much of Ohio is taken from Native nations.',
    chapterId: 'new-republic-foreign',
    presidencyId: 'nr-era-federalists',
  },
  {
    date: '1796',
    event: 'Farewell Address',
    significance: 'Washington warns about parties and alliances.',
    chapterId: 'new-republic-foreign',
    presidencyId: 'nr-era-federalists',
  },
  {
    date: '1798',
    event: 'Alien and Sedition Acts',
    significance: 'Critics of the government are prosecuted.',
    chapterId: 'new-republic-election-1800',
    presidencyId: 'nr-era-crisis-1800',
    highlight: true,
  },
  {
    date: '1800',
    event: 'Election of 1800',
    significance: 'Power moves to the opposing party.',
    chapterId: 'new-republic-election-1800',
    presidencyId: 'nr-era-crisis-1800',
    highlight: true,
  },
];

export const WRITING_PRACTICE: WritingPrompt[] = [
  {
    question: 'Why were the Articles of Confederation written to be weak?',
    chapterId: 'new-republic-confederation',
    include: ['Experience with Britain', 'State sovereignty', 'No power to tax'],
    sample: 'Americans had fought a distant government and trusted their states. The Articles left taxes and most powers with them.',
  },
  {
    question: 'Why did the troubles of the 1780s lead to a convention?',
    chapterId: 'new-republic-debts',
    include: ['Debt', 'Shays’ Rebellion', 'Foreign pressure'],
    sample: 'Congress could not pay debts or enforce treaties, and the rising in Massachusetts made leaders fear disorder.',
  },
  {
    question: 'How did the convention compromise?',
    chapterId: 'new-republic-convention',
    include: ['Great Compromise', 'Three fifths rule', 'Slave trade clause'],
    sample: 'States split the design of Congress, and North and South made bargains that protected slavery.',
  },
  {
    question: 'What did Antifederalists achieve?',
    chapterId: 'new-republic-ratification',
    include: ['Fear of central power', 'Ratification votes', 'Bill of Rights'],
    sample: 'They lost the fight over ratification but won a promise of amendments protecting rights.',
  },
  {
    question: 'Why did Jefferson oppose the national bank?',
    chapterId: 'new-republic-hamilton',
    include: ['Strict construction', 'Agrarian vision', 'Implied powers'],
    sample: 'He held that Congress had only listed powers and feared rule by moneyed interests.',
  },
  {
    question: 'How did foreign affairs divide Americans in the 1790s?',
    chapterId: 'new-republic-foreign',
    include: ['French Revolution', 'Neutrality', 'Jay’s Treaty'],
    sample: 'Federalists leaned toward Britain and Republicans toward France, and Jay’s Treaty sharpened the split.',
  },
  {
    question: 'Why was the election of 1800 significant?',
    chapterId: 'new-republic-election-1800',
    include: ['Sedition Act', 'Tie vote', 'Peaceful transfer'],
    sample: 'After a bitter decade, power passed from one party to another without force.',
  },
];

export const DBQ_PROMPTS: DbqPrompt[] = [
  {
    number: 1,
    theme: 'Weak or wise? Government from 1776 to 1787',
    prompt: 'Evaluate the extent to which the governments formed after independence met the needs of the new nation from 1776 to 1787.',
    thesis: 'They protected local self-government and planned the West well, but they could not raise money or answer crises at home and abroad.',
    evidence: ['State constitutions', 'The land ordinances', 'War debt', 'Shays’ Rebellion'],
    commonErrors: ['Listing weaknesses without judging them', 'Forgetting the West', 'Treating all states as alike'],
    documents: [
      { citationId: 'NR01' },
      { citationId: 'NR02' },
      { citationId: 'NR03' },
      { imageId: 'seven-ranges-plat' },
      { citationId: 'NR05' },
      { imageId: 'shays-shattuck-1787' },
      { citationId: 'NR07' },
    ],
  },
  {
    number: 2,
    theme: 'Federal power, 1787–1791',
    prompt: 'Evaluate the extent to which Americans disagreed about the power of the national government from 1787 to 1791.',
    thesis: 'They agreed the Confederation needed repair but split sharply over how much power to give and how far it reached.',
    evidence: ['The convention', 'Ratification', 'The Bill of Rights', 'The bank'],
    commonErrors: ['Confusing Federalists of 1788 with the later party', 'Skipping slavery', 'Describing without arguing'],
    documents: [
      { citationId: 'NR08' },
      { citationId: 'NR10' },
      { citationId: 'NR11' },
      { citationId: 'NR12' },
      { citationId: 'NR14' },
      { citationId: 'NR15' },
      { citationId: 'NR16' },
    ],
  },
  {
    number: 3,
    theme: 'Parties and liberty, 1794–1801',
    prompt: 'Evaluate the extent to which political conflict in the 1790s threatened the new republic.',
    thesis: 'Conflict over force, foreign policy and speech was severe, yet the parties settled the contest by election.',
    evidence: ['The Whiskey Rebellion', 'The Sedition Act', 'The Kentucky and Virginia resolutions', 'The election of 1800'],
    commonErrors: ['Ignoring the war with France', 'Treating 1800 as inevitable', 'Leaving out who had no voice'],
    documents: [
      { imageId: 'washington-western-army' },
      { citationId: 'NR20' },
      { citationId: 'NR21' },
      { imageId: 'congressional-pugilists' },
      { citationId: 'NR22' },
      { citationId: 'NR23' },
      { citationId: 'NR24' },
    ],
  },
];

/** Practice in the AP exam format used from May 2027. */
export const AP_EXAM: ApExam = {
  saqs: [
    {
      kind: 'saq',
      source: 'secondary',
      citationIds: ['NR25'],
      intro: 'Read the textbook authors’ argument, then answer (a), (b) and (c).',
      parts: [
        {
          label: 'a',
          prompt: 'Briefly describe the authors’ argument about the Constitution.',
          model: 'They argue that it was a disputed plan meant to strengthen the government against internal conflict.',
        },
        {
          label: 'b',
          prompt: 'Briefly explain ONE event before 1787 that supports the argument.',
          model: 'Shays’ Rebellion showed that Congress could not deal with an armed rising.',
        },
        {
          label: 'c',
          prompt: 'Briefly explain ONE way the Constitution remained controversial after 1788.',
          model: 'Americans divided over whether it allowed a national bank.',
        },
      ],
    },
    {
      kind: 'saq',
      source: 'primary',
      citationIds: ['NR13'],
      intro: 'Read the source, then answer (a), (b) and (c).',
      parts: [
        {
          label: 'a',
          prompt: 'Briefly describe the view of human nature in the passage.',
          model: 'People are not good enough to govern or be governed without controls.',
        },
        {
          label: 'b',
          prompt: 'Briefly explain ONE feature of the Constitution that reflects this view.',
          model: 'Three branches can check one another.',
        },
        {
          label: 'c',
          prompt: 'Briefly explain ONE criticism of the Constitution made at the time.',
          model: 'Antifederalists said it lacked a bill of rights to protect individuals.',
        },
      ],
    },
    {
      kind: 'saq',
      source: 'visual',
      imageId: 'washington-western-army',
      intro: 'Look at the picture, then answer (a), (b) and (c).',
      parts: [
        {
          label: 'a',
          prompt: 'Briefly describe what the painting shows.',
          model: 'Washington reviews a large body of troops gathered to march west.',
        },
        {
          label: 'b',
          prompt: 'Briefly explain ONE reason the government gathered such a force.',
          model: 'Farmers in western Pennsylvania had attacked officials over the whiskey tax.',
        },
        {
          label: 'c',
          prompt: 'Briefly explain ONE way this differed from the response to disorder under the Articles.',
          model: 'Under the Articles, Massachusetts had to raise its own force against Shays’ rebels.',
        },
      ],
    },
  ],
  leq: {
    kind: 'leq',
    intro: 'Between 1776 and 1801 Americans built, replaced and tested their national government.',
    prompt: 'Evaluate the extent to which the Constitution changed American government from 1787 to 1801.',
    reasoning: 'Change and continuity',
    scaffold: [
      { label: 'Thesis', hint: 'Say how great the change was and where it stopped.' },
      { label: 'Context', hint: 'The Confederation and its troubles.' },
      { label: 'Change', hint: 'Taxes, an executive, courts and federal force.' },
      { label: 'Continuity', hint: 'State power, limits on voting and slavery.' },
      { label: 'Complexity', hint: 'Show how the meaning of the document was still disputed.' },
    ],
  },
};
