import { ChapterStudyData } from '@/types/study';

export const MORNING_STUDY_DATA: ChapterStudyData = {
  chapterId: 'reagan-morning-in-america',
  bigQuestion: 'Who did morning in America include?',
  whyItMatters: 'The 1980s shaped later debates about drugs, immigration, health and who counts as part of the American story.',
  whatYouWillLearn: [
    'How big Reagan’s 1984 win was.',
    'What the drug war and immigration law did.',
    'How AIDS became a national issue.',
  ],
  briefing: {
    summary:
      'Reagan named Sandra Day O’Connor to the Supreme Court in 1981. In 1984 he won 525 electoral votes. In 1986 he signed a tough drug law and an immigration law that punished unlawful hiring and offered legal status to many. AIDS spread, and critics said the government acted too slowly.',
    examTakeaways: [
      '1984: Reagan won 49 states with a hopeful message.',
      'Immigration: the 1986 law combined penalties on employers with legalization.',
      'AIDS: critics said the response came late.',
    ],
    keyTerms: [
      { id: 'oconnor', term: 'Sandra Day O’Connor', imageId: 'oconnor-reagan-1981', definition: 'The first woman justice on the Supreme Court, confirmed in 1981.', significance: 'Reagan kept a campaign promise.', examTip: 'Use it as an example of change in the courts.' },
      { id: 'just-say-no', term: 'Just Say No', imageId: 'just-say-no-rally-1986', definition: 'Nancy Reagan’s campaign against drug use.', significance: 'It was the public face of the war on drugs.', examTip: 'Pair it with the 1986 drug law.' },
      { id: 'irca', term: 'Immigration Reform and Control Act', imageId: 'irca-signing-1986', definition: 'A 1986 law with penalties for employers and legal status for many immigrants.', significance: 'It was a major change in immigration policy.', examTip: 'Compare it with the 1965 act.' },
      { id: 'aids', term: 'AIDS', definition: 'A disease first reported in 1981 that attacks the immune system.', significance: 'It killed many Americans in the 1980s and led to new activism.', examTip: 'Use it to discuss limits of the era’s confidence.' },
    ],
  },
  quiz: [
    {
      id: 'r4-q1',
      question: 'Who became the first woman on the Supreme Court?',
      options: ['Ruth Bader Ginsburg', 'Sandra Day O’Connor', 'Geraldine Ferraro', 'Nancy Reagan'],
      correctIndex: 1,
      rationale: 'The Senate confirmed O’Connor 99 to 0 on September 21, 1981.',
      citationRef: 'RG23',
    },
    { id: 'r4-q2', question: 'What did Reagan’s 1984 landslide over Walter Mondale show?', options: ['Voters wanted a sharp turn away from his policies', 'The election was too close to call until December', 'Voters rewarded him for the economic recovery', 'Most voters stayed home to protest both parties'], correctIndex: 2, rationale: 'By 1984 unemployment and inflation had both fallen. Reagan won 525 electoral votes to 13, and Mondale carried only Minnesota and the District of Columbia.', citationRef: 'r4-1' },
    { id: 'r4-q3', question: 'How did Reagan answer drug abuse in 1986?', options: ['He made several drugs legal to reduce street crime', 'He left drug policy entirely to the states', 'He cut federal money for police fighting drugs', 'He signed tougher penalties for drug crimes'], correctIndex: 3, rationale: 'Six weeks after the Reagans spoke on television about drugs, he signed the Anti-Drug Abuse Act, which set tougher penalties for drug crimes.', citationRef: 'r4-3' },
    {
      id: 'r4-q4',
      question: 'What did the 1986 immigration law do?',
      options: [
        'It punished unlawful hiring and offered legal status',
        'It closed the border to all new arrivals for five years',
        'It ended all visas for students from abroad',
        'It gave every visitor instant citizenship',
      ],
      correctIndex: 0,
      rationale: 'Employer penalties and legalization were the two main parts.',
      citationRef: 'RG21',
    },
    {
      id: 'r4-q5',
      question: 'What did Reagan ask for in his 1987 speech on AIDS?',
      options: [
        'Panic and quarantine for all',
        'Urgency and compassion',
        'An end to all medical research',
        'Silence until a cure was found',
      ],
      correctIndex: 1,
      rationale: 'He said the moment called for urgency, not panic, and compassion, not blame.',
      citationRef: 'RG18',
    },
    {
      id: 'r4-q6',
      pairQuoteId: 'RG22',
      question: 'Reagan signed the 1986 law described in the passages above. What did it do?',
      quoteId: 'RG21',
      options: [
        'Ended all immigration from Latin America',
        'Created quotas by national origin',
        'Offered legal status and penalized employers',
        'Built a wall along the whole southern border',
      ],
      correctIndex: 2,
      rationale: 'Employer sanctions were the keystone of the law.',
      citationRef: 'RG22',
    },
    { id: 'r4-s1', question: 'About how many people gained legal status under the 1986 law?', quoteId: 'RG21', options: ['About 30,000', 'About 300,000', 'Nearly three million', 'More than thirty million'], correctIndex: 2, rationale: 'Nearly three million people gained legal status.', citationRef: 'RG21' },
    { id: 'r4-q7', question: 'According to the second passage, which part of the law mattered most, and what happened in practice?', quoteId: 'RG21', pairQuoteId: 'RG22', options: ['Legal status; almost all of the applicants were turned away', 'Punishing employers; new unauthorized immigration went on', 'A border wall; it was finished by 1990', 'Visa quotas; they ended all immigration'], correctIndex: 1, rationale: 'Reagan called employer sanctions the keystone of the law. Nearly three million people gained legal status, but the law did not stop new unauthorized immigration.', citationRef: 'RG22' },
  ],
  flashcards: [
    { id: 'r4-fc1', term: 'Sandra Day O’Connor', imageId: 'oconnor-reagan-1981', definition: 'First woman on the Supreme Court.', significance: 'Confirmed in 1981.' },
    { id: 'r4-fc2', term: 'Election of 1984', imageId: 'reagan-mondale-call-1984', definition: 'Reagan beat Walter Mondale, 525 to 13.', significance: 'A landslide.' },
    { id: 'r4-fc3', term: 'Immigration Reform and Control Act', imageId: 'irca-signing-1986', definition: 'Employer penalties and legal status.', significance: 'A major 1986 law.' },
    { id: 'r4-fc4', term: 'AIDS', definition: 'A disease first reported in 1981.', significance: 'Critics said action came too slowly.' },
  ],
};
