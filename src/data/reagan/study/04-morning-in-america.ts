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
      'The election: Reagan won 49 states in 1984 as the economy recovered.',
      'The immigration law: a 1986 act punished some employers and let nearly three million people become legal.',
      'The AIDS crisis: the government did little at first, so gay Americans organized their own help.',
    ],
    keyTerms: [
      { id: 'oconnor', term: 'Sandra Day O’Connor', imageId: 'oconnor-reagan-1981', definition: 'The first woman to serve on the Supreme Court, confirmed in 1981.', significance: 'The Senate approved O’Connor 99 to 0, and Reagan kept a campaign promise.', examTip: 'Balance it with the rest of Reagan’s judges, who were almost all white men.' },
      { id: 'just-say-no', term: 'Just Say No', imageId: 'just-say-no-rally-1986', definition: 'Nancy Reagan’s campaign to get young people to refuse drugs.', significance: 'It was the public face of a drug war that also brought tougher prison terms.', examTip: 'Pair it with the 1986 Anti-Drug Abuse Act.' },
      { id: 'irca', term: 'Immigration Reform and Control Act', imageId: 'irca-signing-1986', definition: 'A 1986 law that punished employers for hiring workers without legal status and let many immigrants become legal.', significance: 'Nearly three million people gained legal status, but unauthorized immigration went on.', examTip: 'Compare it with the 1965 law, which changed who could come.' },
      { id: 'aids', term: 'AIDS', definition: 'A disease, first reported in 1981, that attacks the body’s defenses against illness.', significance: 'The government was slow to act, so gay Americans organized their own help.', examTip: 'Use it to show who was left out of the cheerful mood of the 1980s.' },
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
    { id: 'r4-fc1', term: 'Sandra Day O’Connor', imageId: 'oconnor-reagan-1981', definition: 'The first woman on the Supreme Court.', significance: 'The Senate confirmed O’Connor in 1981 by a vote of 99 to 0.' },
    { id: 'r4-fc2', term: 'Election of 1984', imageId: 'reagan-mondale-call-1984', definition: 'Reagan’s win over Walter Mondale, with 525 electoral votes to 13.', significance: 'Mondale won only Minnesota and the District of Columbia.' },
    { id: 'r4-fc3', term: 'Immigration Reform and Control Act', imageId: 'irca-signing-1986', definition: 'A 1986 law with penalties for employers and a path to legal status.', significance: 'Nearly three million immigrants gained legal status through it.' },
    { id: 'r4-fc4', term: 'AIDS', definition: 'A disease first reported in 1981 that weakens the body’s defenses.', significance: 'Critics said the government acted too slowly because most early victims were gay men.' },
  ],
};
