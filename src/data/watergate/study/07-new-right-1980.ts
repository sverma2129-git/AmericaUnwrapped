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
      {
        id: 'sun-belt',
        term: 'Sun Belt',
        definition: 'The fast-growing Southern and Western states, from Virginia to Southern California.',
        significance: 'As people and jobs moved there from the Rust Belt, the region gained electoral votes and became a base for conservatives.',
        examTip: 'Link it to deindustrialization in the North and the rise of the New Right.',
      },
      {
        id: 'affirmative-action',
        term: 'Affirmative action',
        definition: 'Programs that open jobs and schools to groups that faced discrimination.',
        significance: 'They stirred a white backlash in the 1970s. In Bakke (1978) the Supreme Court upheld affirmative action but struck down racial quotas.',
        examTip: 'Know the Bakke ruling: affirmative action yes, fixed quotas no.',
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
    { id: 'w7-q3', question: 'In his closing statement in the October 1980 debate, what did Reagan ask voters to do?', options: ['Compare the two men’s plans for Social Security', 'Decide which man had more experience abroad', 'Forgive the scandals of the Nixon years', 'Judge Carter by how their own lives had gone'], correctIndex: 3, rationale: 'Reagan asked whether voters were better off than four years earlier. With inflation near 14.5 percent and the hostages still held, the question turned the election into a judgment on Carter’s record.', citationRef: 'WG29' },
    { id: 'w7-q4', question: 'What did the 1980 results show beyond Reagan’s own win?', options: ['Republicans also won control of the Senate', 'Carter won the popular vote but lost the electoral vote', 'An independent candidate won several Southern states', 'Carter carried most of the large Northern states'], correctIndex: 0, rationale: 'Reagan won 489 electoral votes, and Republicans won control of the Senate for the first time since 1955. The win was a party victory, not just a personal one.', citationRef: 'w7-6' },
    { id: 'w7-q5', question: 'Reagan said the words above in his first inaugural address. Which belief did they express?', quoteId: 'WG28', options: ['Big government caused many of the country’s problems', 'Washington should spend far more to end the recession', 'The states should give up power to Washington', 'Government should run the major industries'], correctIndex: 0, rationale: 'Reagan said that in the present crisis government was the problem, not the solution. He had promised to cut government spending and build up the military.', citationRef: 'WG28' },
    { id: 'w7-q8', question: 'Which 1970s voters would most welcome the message above?', quoteId: 'WG28', options: ['Voters who wanted more federal welfare programs', 'Taxpayers who backed limits like Proposition 13', 'Unions that wanted federal wage and price controls', 'Activists who wanted a larger federal role in schools'], correctIndex: 1, rationale: 'Proposition 13 capped property taxes in California in 1978. Voters angry about taxes and prices were the audience for a promise to shrink government.', citationRef: 'WG28' },
    { id: 'w7-s1', question: 'Which two promises did Reagan pair with that message?', quoteId: 'WG28', options: ['Raise taxes and cut the military', 'Expand welfare and end the draft', 'Cut spending and build up the military', 'Break up the banks and end oil imports'], correctIndex: 2, rationale: 'He promised to cut government spending and build up the military.', citationRef: 'WG28' },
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
    { id: 'w7-q9', question: 'How did the Supreme Court rule in the Bakke case of 1978?', options: ['All affirmative action programs had to end at once', 'Colleges had to admit students by test scores alone', 'Busing could no longer be used to integrate schools', 'Quotas were out, but affirmative action could go on'], correctIndex: 3, rationale: 'The medical school at Davis had held 16 seats for minority students. The Court struck down that quota but upheld the principle of affirmative action.', citationRef: 'w7-17' },
    { id: 'w7-q10', question: 'Why did the growth of the Sun Belt help conservatives?', options: ['Its growing states gained votes, and many favored small government', 'Its new factories were run by strong labor unions', 'It drew voters away from the Republicans and toward the Democrats', 'Its states passed laws against busing and the ERA'], correctIndex: 0, rationale: 'Companies moved from the Rust Belt to Southern and Western states with low taxes and few unions. By 1972 those states had more electoral votes than the Northeast and Midwest.', citationRef: 'w7-16' },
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
