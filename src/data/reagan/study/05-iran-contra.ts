import { ChapterStudyData } from '@/types/study';

export const IRAN_CONTRA_STUDY_DATA: ChapterStudyData = {
  chapterId: 'reagan-iran-contra',
  bigQuestion: 'How much did the president know?',
  whyItMatters: 'Iran-Contra tested the limits on secret presidential power that grew after Watergate.',
  whatYouWillLearn: [
    'What Congress banned in Nicaragua.',
    'How arms sales to Iran and money to the contras were linked.',
    'What happened when the secret came out.',
  ],
  briefing: {
    summary:
      'Congress barred support for military operations in Nicaragua. In 1985 and 1986, officials sold weapons to Iran to free hostages, and some money went to the contras. The story broke in November 1986. Reagan admitted in March 1987 that arms had been traded for hostages. An independent counsel charged 14 people, and Bush pardoned six in 1992.',
    examTakeaways: [
      'The law: the Boland Amendment barred military support in Nicaragua.',
      'The scheme: weapons to Iran, with some money sent to the contras.',
      'The result: charges and convictions, followed by six pardons.',
    ],
    keyTerms: [
      { id: 'contras', term: 'Contras', definition: 'Rebels fighting the left-wing government of Nicaragua.', significance: 'The Reagan administration backed them.', examTip: 'Link them to Cold War goals in Central America.' },
      { id: 'boland', term: 'Boland Amendment', definition: 'A law barring intelligence agencies and the Defense Department from supporting military operations in Nicaragua.', significance: 'The money sent to the contras got around it.', examTip: 'Use it as a check by Congress.' },
      { id: 'tower', term: 'Tower Commission', imageId: 'tower-report-1987', definition: 'A board Reagan set up to look into the affair, led by John Tower.', significance: 'It reported in February 1987.', examTip: 'Do not confuse it with the congressional hearings.' },
      { id: 'walsh', term: 'Independent counsel', definition: 'A lawyer appointed to investigate officials outside the usual chain of command.', significance: 'Walsh charged 14 people.', examTip: 'Compare with the Watergate special prosecutor.' },
    ],
  },
  quiz: [
    {
      id: 'r5-q1',
      question: 'What did the Boland Amendment do?',
      options: [
        'It sent military aid to the contras every year',
        'It barred agencies from backing military action in Nicaragua',
        'It ordered the Marines to leave Lebanon within thirty days of an attack',
        'It allowed arms sales to Iran if the president signed a written notice',
      ],
      correctIndex: 1,
      rationale: 'The law barred support for military operations in Nicaragua.',
      citationRef: 'RG24',
    },
    {
      id: 'r5-q2',
      question: 'Why did officials sell weapons to Iran?',
      options: [
        'To help Iran win its war against the Soviet Union and its allies',
        'To pay off a large debt that the United States owed to Iran',
        'To try to free American hostages held in the Middle East',
        'To get cheaper oil',
      ],
      correctIndex: 2,
      rationale: 'The independent counsel describes the sales as efforts to free hostages.',
      citationRef: 'RG25',
    },
    {
      id: 'r5-q3',
      question: 'What did the attorney general announce on November 25, 1986?',
      options: [
        'That no weapons had ever been sent to Iran by anyone',
        'That the hostages had all been freed by a military raid',
        'That the president had ordered the money to be sent',
        'That some arms money had gone to the contras',
      ],
      correctIndex: 3,
      rationale: 'Meese announced that proceeds had been diverted to the contras.',
      citationRef: 'RG29',
    },
    {
      id: 'r5-q4',
      question: 'What did Reagan say in March 1987?',
      options: [
        'The facts showed he had traded arms for hostages',
        'He would resign at the end of the year to protect the office',
        'The story had been made up by a Lebanese magazine',
        'He had never approved any contact with Iran',
      ],
      correctIndex: 0,
      rationale: 'He said the facts and evidence told him it was true.',
      citationRef: 'RG27',
    },
    { id: 'r5-q5', question: 'How did the Iran-Contra affair end?', options: ['Reagan was impeached by the House and resigned in 1988', 'No one proved Reagan knew, and Bush later pardoned six', 'Congress cut off all money for the CIA for ten years', 'Oliver North became national security adviser'], correctIndex: 1, rationale: 'Eleven people were convicted, and two convictions were thrown out. Investigators never proved that Reagan knew money went to the contras, and in 1992 President Bush pardoned six people.', citationRef: 'r5-3' },
    { id: 'r5-q6', question: 'Compare Reagan’s two statements above, from November 1986 and March 1987. What changed between them?', quoteId: 'RG26', pairQuoteId: 'RG27', options: ['The hostages had all been freed by force', 'Congress had just passed the Boland Amendment', 'Evidence showed arms had gone for hostages', 'Reagan had decided to resign from office'], correctIndex: 2, rationale: 'In November Reagan called the charge of trading arms for hostages utterly false. After the Tower board reported, he said the facts and the evidence showed that it was true.', citationRef: 'RG27' },
    { id: 'r5-s1', question: 'Whose report came between the two statements?', quoteId: 'RG26', options: ['The Warren Commission', 'The Kerner Commission', 'The Tower board', 'The Church Committee'], correctIndex: 2, rationale: 'After the Tower board reported, Reagan said the facts and the evidence showed the charge was true.', citationRef: 'RG26' },
    { id: 'r5-q7', question: 'In the second statement Reagan says his heart still tells him he did not trade arms for hostages. What was he trying to do with that wording?', quoteId: 'RG26', pairQuoteId: 'RG27', options: ['To deny every charge the investigators had made against him', 'To admit the facts while keeping his good intentions', 'To blame Congress for the scandal', 'To announce new arms sales to Iran'], correctIndex: 1, rationale: 'Reagan accepted what the evidence showed but said his intentions had been good. The wording admits the deal while defending his character.', citationRef: 'RG27' },
  ],
  flashcards: [
    { id: 'r5-fc1', term: 'Contras', definition: 'Rebels in Nicaragua.', significance: 'Money from the arms sales went to them.' },
    { id: 'r5-fc2', term: 'Boland Amendment', definition: 'A 1984 limit on support for military operations in Nicaragua.', significance: 'It was broken by the scheme.' },
    { id: 'r5-fc3', term: 'Oliver North', definition: 'A Marine officer on the White House staff.', significance: 'He testified at the 1987 hearings.' },
    { id: 'r5-fc4', term: 'Tower Commission', imageId: 'tower-report-1987', definition: 'The board that reviewed the affair.', significance: 'It reported in February 1987.' },
  ],
};
