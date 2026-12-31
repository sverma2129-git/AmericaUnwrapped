import { ChapterStudyData } from '@/types/study';

export const REVOLUTION_STUDY_DATA: ChapterStudyData = {
  chapterId: 'reagan-revolution',
  bigQuestion: 'How much did Reagan change in his first year?',
  whyItMatters: 'Reagan’s first year set the terms of American politics for a long time: lower taxes, doubts about government and a firm line with unions.',
  whatYouWillLearn: [
    'What Reagan said was wrong with the country in 1981.',
    'What happened when he was shot on March 30.',
    'Why the PATCO strike and the tax cut mattered.',
  ],
  briefing: {
    summary:
      'Reagan took office on January 20, 1981 and said government was the problem. He asked Congress for lower spending and lower tax rates. He was shot on March 30 and survived. In August he fired striking air traffic controllers and signed the Economic Recovery Tax Act, which cut the top income tax rate from 70 percent to 50 percent.',
    examTakeaways: [
      'The message: Reagan said that government was the problem and not the solution.',
      'The tax cut: the 1981 law cut the top income tax rate from 70 percent to 50 percent.',
      'The strike: Reagan fired more than 11,000 air traffic controllers who would not go back to work.',
    ],
    keyTerms: [
      { id: 'supply-side', term: 'Supply-side economics', definition: 'The idea that lower tax rates lead people to work and invest more, so the economy grows.', significance: 'Reagan used it to argue for the 1981 tax cut.', examTip: 'Link it to the debt. Supporters said growth would pay for the cuts, but the debt grew fast.' },
      { id: 'erta', term: 'Economic Recovery Tax Act (1981)', imageId: 'reagan-erta-signing-1981', definition: 'The 1981 law that cut the top income tax rate from 70 percent to 50 percent.', significance: 'It was the center of Reagan’s first-year plan.', examTip: 'Use it as evidence of a turn toward lower taxes, and pair it with the 1986 tax law.' },
      { id: 'patco', term: 'PATCO strike', definition: 'A 1981 walkout by federal air traffic controllers, who were not allowed to strike.', significance: 'Reagan fired more than 11,000 of them, which warned other unions.', examTip: 'Use it to discuss how organized labor grew weaker in the 1980s.' },
      { id: 'conservatism', term: 'New conservatism', definition: 'A movement for lower taxes, fewer rules on business, traditional values and a strong military.', significance: 'Reagan’s win in 1980 brought it into the White House.', examTip: 'Trace it back to Barry Goldwater in 1964 and the New Right of the 1970s.' },
    ],
  },
  quiz: [
    {
      id: 'r1-q1',
      question: 'What did Reagan say about government in his inaugural address?',
      options: [
        'In that crisis, government was the problem',
        'Government should run every industry in the country',
        'Government had already solved the crisis',
        'Government should be left to the states alone from now on',
      ],
      correctIndex: 0,
      rationale: 'Reagan said that in the present crisis government was not the solution but the problem.',
      citationRef: 'RG01',
    },
    {
      id: 'r1-q2',
      question: 'What did Reagan ask Congress for on February 18, 1981?',
      options: [
        'A new national health program for every family',
        'Lower spending and lower income tax rates',
        'A national freeze on all wages and prices',
        'A higher top tax rate to balance the budget',
      ],
      correctIndex: 1,
      rationale: 'He asked for lower spending and a 10 percent cut in income tax rates in each of three years.',
      citationRef: 'r1-3',
    },
    {
      id: 'r1-q3',
      question: 'What happened on March 30, 1981?',
      options: [
        'Reagan signed the tax cut at his ranch in California',
        'The air traffic controllers went on strike',
        'Reagan was shot outside a Washington hotel',
        'Reagan spoke to Congress about the economy',
      ],
      correctIndex: 2,
      rationale: 'John Hinckley fired six shots outside the Washington Hilton, and one bullet ricocheted into Reagan.',
      citationRef: 'r1-1',
    },
    {
      id: 'r1-q4',
      question: 'What did Reagan do about the PATCO strike?',
      options: [
        'He met the union’s demands in full',
        'He asked the Supreme Court to decide it',
        'He waited a year before taking any action',
        'He fired the controllers who stayed out',
      ],
      correctIndex: 3,
      rationale: 'He set a 48-hour deadline and then fired more than 11,000 strikers.',
      citationRef: 'r1-4',
    },
    {
      id: 'r1-q5',
      question: 'What happened to the top income tax rate in the 1981 law?',
      options: [
        'It rose from 50 percent to 70 percent',
        'It fell from 70 percent to 50 percent',
        'It fell from 70 percent to 28 percent',
        'It stayed at 70 percent for good',
      ],
      correctIndex: 1,
      rationale: 'The 1981 act lowered the top rate from 70 percent to 50 percent. The 28 percent rate came in 1986.',
      citationRef: 'RG05',
    },
    {
      id: 'r1-q6',
      question: 'Reagan gave the warning above in August 1981. Whom was he speaking to?',
      quoteId: 'RG04',
      options: [
        'Striking autoworkers in Detroit',
        'Federal judges who blocked his tax cut',
        'Soviet diplomats at the United Nations',
        'Striking air traffic controllers',
      ],
      correctIndex: 3,
      rationale: 'They were federal workers on an illegal strike. Those who stayed out lost their jobs.',
      citationRef: 'RG04',
    },
    { id: 'r1-s1', question: 'How long did Reagan give the controllers to return?', quoteId: 'RG04', options: ['One week', '48 hours', 'One month', 'Until the end of the year'], correctIndex: 1, rationale: 'He said those who did not report within 48 hours would lose their jobs.', citationRef: 'RG04' },
    { id: 'r1-q7', question: 'Reagan fired more than 11,000 controllers two days after the warning above. What message did that send beyond the airports?', quoteId: 'RG04', options: ['That federal workers would get raises soon', 'That this president would not back down', 'That he planned to end air travel for a time', 'That unions would help write his budget'], correctIndex: 1, rationale: 'The controllers were federal workers, and Reagan carried out his threat. Unions, Congress and foreign leaders could see that he would not back down.', citationRef: 'RG04' },
  ],
  flashcards: [
    { id: 'r1-fc1', term: 'Economic Recovery Tax Act', imageId: 'reagan-erta-signing-1981', definition: 'The 1981 law that cut income tax rates.', significance: 'The top rate fell from 70 percent to 50 percent.' },
    { id: 'r1-fc2', term: 'PATCO', definition: 'The union of air traffic controllers that went on strike in August 1981.', significance: 'Reagan gave its members 48 hours to return and then fired more than 11,000.' },
    { id: 'r1-fc3', term: 'John Hinckley', definition: 'The man who shot Reagan on March 30, 1981.', significance: 'Reagan recovered, but press secretary James Brady was badly wounded.' },
    { id: 'r1-fc4', term: 'Supply-side economics', definition: 'The idea that lower tax rates help the economy grow.', significance: 'It was the main argument for Reagan’s 1981 tax cut.' },
  ],
};
