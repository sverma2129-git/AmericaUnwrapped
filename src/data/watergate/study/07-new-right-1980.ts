import { ChapterStudyData } from '@/types/study';

export const NEW_RIGHT_STUDY_DATA: ChapterStudyData = {
  chapterId: 'watergate-new-right',
  bigQuestion: 'Did voters turn right in 1980, or turn against Carter?',
  whyItMatters:
    'The 1980 election was a landslide, but historians still argue about what voters wanted. The answer shapes how the next 40 years are told.',
  whatYouWillLearn: [
    'How conservatives organized in the 1970s: Stop ERA, Proposition 13, and the Moral Majority.',
    'What happened to the Equal Rights Amendment.',
    'How Ronald Reagan won in 1980.',
  ],
  briefing: {
    summary:
      'In the 1970s, conservatives organized around social issues and taxes. Phyllis Schlafly led a campaign against the Equal Rights Amendment, which Congress passed in 1972 and which fell three states short in 1982. California voters passed Proposition 13 in 1978, and the Moral Majority was founded in 1979. In 1980, Reagan beat Carter with 489 electoral votes to 49. Only about a quarter of Americans trusted the government.',
    examTakeaways: [
      'The ERA: Congress passed it in 1972, and it was three states short of ratification when the extended deadline passed in 1982.',
      'The movements: Stop ERA, Proposition 13 and the Moral Majority.',
      'The vote: Reagan won 489 electoral votes to Carter’s 49.',
    ],
    keyTerms: [
      {
        id: 'era',
        term: 'Equal Rights Amendment',
        definition: 'A proposed constitutional amendment on equal rights for women. Congress passed it in 1972, with a seven-year deadline. It was three states short of ratification in 1982.',
        significance: 'It was a central fight between conservatives and liberals in the 1970s.',
        examTip: 'Name Phyllis Schlafly and Stop ERA.',
      },
      {
        id: 'prop-13',
        term: 'Proposition 13',
        definition: 'A 1978 California ballot measure that limited property taxes to 1 percent of a property’s value and limited increases in taxable value.',
        significance: 'It was an early sign of a national tax revolt.',
        examTip: 'Link it to the 1980 Reagan campaign.',
      },
      {
        id: 'moral-majority',
        term: 'Moral Majority',
        definition: 'A political group founded on June 6, 1979 by ministers including Jerry Falwell and Tim LaHaye. It lobbied Congress on issues its members cared about.',
        significance: 'It showed the growth of evangelical political activism.',
        examTip: 'Cite KC-8.3.II.C for the rise of evangelicals.',
      },
      {
        id: 'election-1980',
        term: 'Election of 1980',
        imageId: 'carter-reagan-debate-1980',
        definition: 'Reagan beat Carter with 489 electoral votes to 49. Independent John Anderson won 5,719,437 popular votes and no electoral votes.',
        significance: 'It marked a turn in American politics, though voters had many reasons.',
        examTip: 'Be ready to argue both: a turn right or a vote against Carter.',
      },
    ],
  },
  quiz: [
    {
      id: 'w7-q1',
      question: 'What happened to the Equal Rights Amendment?',
      options: [
        'It was ratified in 1977',
        'It was three states short of ratification when the extended deadline passed in 1982',
        'It was struck down by the Supreme Court',
        'It was never passed by Congress',
      ],
      correctIndex: 1,
      rationale: 'Congress passed it in 1972. Thirty-five of the 38 states needed ratified it.',
      citationRef: 'w7-1',
    },
    {
      id: 'w7-q2',
      question: 'What did California’s Proposition 13 do?',
      options: [
        'Created a state income tax',
        'Raised property taxes',
        'Limited property taxes',
        'Ended all state taxes',
      ],
      correctIndex: 2,
      rationale: 'It limited a property’s tax rate to 1 percent and limited how fast taxable value could rise.',
      citationRef: 'w7-5',
    },
    {
      id: 'w7-q3',
      question: 'What question did Reagan ask voters in his closing statement on October 28, 1980?',
      options: [
        'Do you trust the Soviet Union?',
        'Who do you want as chief justice?',
        'Why did Carter cancel the rescue?',
        'Are you better off than you were 4 years ago?',
      ],
      correctIndex: 3,
      rationale: 'Reagan said, “are you better off than you were 4 years ago?”',
      citationRef: 'WG29',
    },
    {
      id: 'w7-q4',
      question: 'How many electoral votes did Reagan win in 1980?',
      options: [
        '489',
        '297',
        '240',
        '520',
      ],
      correctIndex: 0,
      rationale: 'Reagan won 489 electoral votes to Carter’s 49.',
      citationRef: 'w7-6',
    },
    {
      id: 'w7-q5',
      question: 'What did Reagan say about government in his inaugural address?',
      options: [
        'That government was the problem',
        'That government was the solution',
        'That government should expand',
        'That government should end',
      ],
      correctIndex: 0,
      rationale: 'He said, “government is not the solution to our problem; government is the problem.”',
      citationRef: 'WG28',
    },
    {
      id: 'w7-q6',
      question: 'Reagan asked the question above in the 1980 debate. Why did it work for him?',
      quoteId: 'WG29',
      options: [
        'Carter had raised taxes on every family',
        'The hostages had just come home',
        'Inflation and unemployment were high under Carter',
        'Carter had just ended the draft',
      ],
      correctIndex: 2,
      rationale: 'By the summer of 1980, inflation was near 14.5 percent and unemployment over 7.5 percent.',
      citationRef: 'WG23',
    },
  ],
  flashcards: [
    {
      id: 'w7-fc1',
      term: 'Equal Rights Amendment',
      definition: 'A proposed amendment that Congress passed in 1972 and the states did not ratify in time.',
      significance: 'It fell three states short.',
    },
    {
      id: 'w7-fc2',
      term: 'Phyllis Schlafly',
      definition: 'The conservative activist who formed Stop ERA in 1972.',
      significance: 'She led the campaign against the ERA.',
    },
    {
      id: 'w7-fc3',
      term: 'Moral Majority',
      definition: 'A group founded in 1979 by Jerry Falwell and others to lobby on issues of concern to evangelicals.',
      significance: 'It showed the rise of evangelical politics.',
    },
    {
      id: 'w7-fc4',
      term: 'Election of 1980',
      imageId: 'carter-reagan-debate-1980',
      definition: 'Reagan beat Carter, 489 electoral votes to 49.',
      significance: 'Voters were upset about inflation and the hostages.',
    },
  ],
};
