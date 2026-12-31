import { ChapterStudyData } from '@/types/study';

export const REAGANOMICS_STUDY_DATA: ChapterStudyData = {
  chapterId: 'reagan-reaganomics',
  bigQuestion: 'Did Reaganomics work?',
  whyItMatters: 'The fight over tax cuts, inflation and debt in the 1980s still shapes arguments about the budget.',
  whatYouWillLearn: [
    'How the Federal Reserve and a recession brought inflation down.',
    'Why the national debt grew about three times as large.',
    'What the Tax Reform Act of 1986 changed.',
  ],
  briefing: {
    summary:
      'A recession began in mid-1981, and unemployment reached nearly 11 percent late in 1982. Inflation fell to 5 percent by October 1982. The government ran large deficits, and gross debt grew from about $995 billion in 1981 to about $2.87 trillion in 1989. The 1986 tax law cut the top rate to 28 percent and taxed more kinds of income.',
    examTakeaways: [
      'Inflation: it fell from near 14.5 percent in 1980 to 5 percent in October 1982.',
      'Debt: gross federal debt grew about 2.9 times from 1981 to 1989.',
      'Tax reform: the 1986 law cut the top rate to 28 percent and broadened the base.',
    ],
    keyTerms: [
      { id: 'stagflation-end', term: 'Inflation', definition: 'A general rise in prices, so that money buys less.', significance: 'It was near 14.5 percent in 1980 and fell to 5 percent by October 1982.', examTip: 'Connect it to the 1970s, when prices and unemployment were high at the same time.' },
      { id: 'volcker', term: 'Paul Volcker', imageId: 'reagan-volcker-1981', definition: 'The head of the Federal Reserve who raised interest rates very high to stop rising prices.', significance: 'It worked, but it made the recession of 1981 and 1982 worse.', examTip: 'Don’t give the president all the credit for lower inflation.' },
      { id: 'deficit', term: 'Deficit and debt', definition: 'A deficit is what the government overspends in one year. The debt is the total it owes.', significance: 'Tax cuts and military spending made both grow in the 1980s.', examTip: 'Keep the two words apart. Each year’s deficit adds to the debt.' },
      { id: 'tra-1986', term: 'Tax Reform Act of 1986', imageId: 'tax-reform-signing-1986', definition: 'A law that lowered tax rates but taxed more kinds of income.', significance: 'Both parties backed it, and the top rate fell from 50 percent to 28 percent.', examTip: 'Pair it with the 1981 tax cut, and note that this one brought in about as much money as before.' },
    ],
  },
  quiz: [
    {
      id: 'r2-q1',
      question: 'What did Paul Volcker’s Federal Reserve do to fight inflation?',
      options: [
        'It lowered taxes on workers and companies',
        'It set limits on the price of every good',
        'It kept interest rates high',
        'It stopped printing the dollar altogether',
      ],
      correctIndex: 2,
      rationale: 'High interest rates made borrowing costly, which slowed spending and inflation.',
      citationRef: 'r2-4',
    },
    { id: 'r2-q2', question: 'What was the cost of fighting inflation with high interest rates?', options: ['A deep recession, with nearly 11 percent unemployment', 'Prices rose faster than ever before in the decade', 'The government had to raise income taxes to 70 percent', 'Banks stopped lending money to anyone for two years'], correctIndex: 0, rationale: 'High rates made borrowing costly, and a recession began in mid-1981. Unemployment reached nearly 11 percent late in 1982, but by October inflation had fallen to 5 percent.', citationRef: 'RG07' },
    {
      id: 'r2-q3',
      question: 'What happened to the gross federal debt from 1981 to 1989?',
      options: [
        'It was paid off completely by 1989',
        'It stayed about the same size',
        'It fell by half as taxes rose',
        'It grew about three times as large',
      ],
      correctIndex: 3,
      rationale: 'The debt rose from about $995 billion to about $2.87 trillion.',
      citationRef: 'r2-1',
    },
    {
      id: 'r2-q4',
      question: 'What did the Tax Reform Act of 1986 do?',
      options: [
        'It raised the top rate to 70 percent again',
        'It cut the top rate and taxed more income',
        'It ended the federal income tax for most people',
        'It moved all tax collection to the states',
      ],
      correctIndex: 1,
      rationale: 'The top rate fell to 28 percent, and the tax base was broadened.',
      citationRef: 'RG10',
    },
    { id: 'r2-q6', question: 'The passage above describes the 1986 tax law. How could it lower rates and still bring in about as much money?', quoteId: 'RG10', options: ['By raising the top rate back to 70 percent', 'By taxing more kinds of income', 'By cutting military spending in half', 'By adding a national sales tax'], correctIndex: 1, rationale: 'Congress broadened the tax base, which means more kinds of income were taxed. That made up for the lower rates.', citationRef: 'RG10' },
    { id: 'r2-s1', question: 'From what level to what level did the 1986 law cut the top tax rate?', quoteId: 'RG10', options: ['From 70 percent to 50 percent', 'From 28 percent to 15 percent', 'From 50 percent to 28 percent', 'From 90 percent to 70 percent'], correctIndex: 2, rationale: 'The top rate fell from 50 percent to 28 percent.', citationRef: 'RG10' },
    { id: 'r2-s2', question: 'Who wrote the passage?', quoteId: 'RG10', options: ['A Treasury office that analyzes taxes', 'A union of tax lawyers', 'A newspaper editorial board', 'A committee of Reagan’s critics'], correctIndex: 0, rationale: 'The passage is from a Treasury Office of Tax Analysis working paper.', citationRef: 'RG10' },
    { id: 'r2-q7', question: 'A Federal Reserve bank wrote the passage above in 2000. What does it show about the policies of the 1980s?', quoteId: 'RG11', options: ['The debt of the 1980s was paid off in the 1990s', 'Tax cuts plus higher military spending left a lasting debt', 'The prediction that lower rates would raise more revenue came true', 'Spending cuts at home erased the deficit by 1985'], correctIndex: 1, rationale: 'Reagan cut taxes and asked for far more military spending, and Congress approved both. The gross federal debt grew from about $995 billion in 1981 to about $2.87 trillion in 1989.', citationRef: 'RG11' },
  ],
  flashcards: [
    { id: 'r2-fc1', term: 'Recession of 1981–82', definition: 'A deep slump in the economy that began in mid-1981.', significance: 'Unemployment reached nearly 11 percent late in 1982.' },
    { id: 'r2-fc2', term: 'Paul Volcker', imageId: 'reagan-volcker-1981', definition: 'The head of the Federal Reserve from 1979.', significance: 'Volcker used high interest rates to bring prices under control.' },
    { id: 'r2-fc3', term: 'Deficit', definition: 'The amount a government spends beyond what it takes in during a year.', significance: 'It peaked in 1983 at 6.0 percent of the whole economy.' },
    { id: 'r2-fc4', term: 'Tax Reform Act of 1986', imageId: 'tax-reform-signing-1986', definition: 'A law that lowered tax rates and closed many gaps in the rules.', significance: 'The top rate fell to 28 percent.' },
  ],
};
