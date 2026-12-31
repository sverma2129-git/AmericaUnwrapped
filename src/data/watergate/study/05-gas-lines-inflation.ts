import { ChapterStudyData } from '@/types/study';

export const GAS_LINES_STUDY_DATA: ChapterStudyData = {
  chapterId: 'watergate-gas-lines',
  bigQuestion: 'Why did prices and gas lines hurt trust in government?',
  whyItMatters:
    'The oil shocks and inflation of the 1970s hit every household. When Washington could not fix them, many people lost faith in it.',
  whatYouWillLearn: [
    'Why Arab OPEC members placed an oil embargo on the United States in October 1973.',
    'What Nixon, Ford and Carter did about energy.',
    'Why inflation and unemployment both stayed high.',
  ],
  briefing: {
    summary:
      'In October 1973, Arab members of OPEC placed an oil embargo on the United States. Oil prices quadrupled and gas was short. Nixon announced Project Independence, and a national speed limit of 55 miles per hour was adopted. Inflation had been rising since the mid-1960s. In 1979, the Iranian Revolution brought a second shock. Carter created the Department of Energy in 1977. By summer 1980, inflation was near 14.5 percent.',
    examTakeaways: [
      'The embargo: OPEC’s oil embargo began in October 1973 and lasted about five months.',
      'The response: Project Independence, a 55 mph limit and the Department of Energy.',
      'Stagflation: High inflation and weak growth at the same time, near 14.5 percent inflation in summer 1980.',
    ],
    keyTerms: [
      {
        id: 'opec',
        term: 'OPEC',
        imageId: 'gas-shortage-1973',
        definition: 'The Organization of Petroleum Exporting Countries. Its Arab members imposed an oil embargo on the United States in 1973.',
        significance: 'Its actions drove up oil prices around the world.',
        examTip: 'Name the reason: U.S. support for Israel.',
      },
      {
        id: 'stagflation',
        term: 'Stagflation',
        definition: 'A time of high inflation along with weak growth and high unemployment.',
        significance: 'It broke the old rule that more inflation meant fewer jobs lost.',
        examTip: 'Use 1980 numbers: inflation near 14.5 percent, unemployment over 7.5 percent.',
      },
      {
        id: 'project-independence',
        term: 'Project Independence',
        imageId: 'gas-oddeven-1974',
        definition: 'Nixon’s November 1973 plan for the United States to meet its own energy needs by the end of the decade.',
        significance: 'It showed how much the embargo had shaken the country.',
        examTip: 'The goal was not met.',
      },
      {
        id: 'department-of-energy',
        term: 'Department of Energy',
        definition: 'A cabinet department created by the law Carter signed on August 4, 1977. It replaced two earlier energy agencies.',
        significance: 'It was part of a national energy policy.',
        examTip: 'Pair it with the oil crises.',
      },
    ],
  },
  quiz: [
    {
      id: 'w5-q1',
      question: 'Why did Arab OPEC members place an oil embargo on the United States in 1973?',
      options: [
        'To hit back at American support for Israel',
        'To end the Vietnam War',
        'To protest the Watergate scandal',
        'To raise money for the Iranian Revolution',
      ],
      correctIndex: 0,
      rationale: 'The embargo was in retaliation for the U.S. resupply of the Israeli military.',
      citationRef: 'w5-1',
    },
    {
      id: 'w5-q2',
      question: 'What did Nixon announce on November 7, 1973?',
      options: [
        'A plan to ration all gasoline nationwide',
        'Project Independence, a plan for energy self-sufficiency',
        'His resignation from office',
        'A tax on foreign oil',
      ],
      correctIndex: 1,
      rationale: 'He set a goal that by the end of the decade the country would have the potential to meet its own energy needs.',
      citationRef: 'WG21',
    },
    {
      id: 'w5-q3',
      question: 'What was stagflation?',
      options: [
        'High unemployment with falling prices',
        'Rising wages with low inflation',
        'High inflation with weak growth',
        'Low interest rates and strong growth',
      ],
      correctIndex: 2,
      rationale: 'By summer 1980, inflation was near 14.5 percent and unemployment was over 7.5 percent.',
      citationRef: 'WG23',
    },
    {
      id: 'w5-q4',
      question: 'What happened to oil prices after the Iranian Revolution?',
      options: [
        'They fell by half',
        'They stayed the same',
        'They fell, then rose',
        'They more than doubled between April 1979 and April 1980',
      ],
      correctIndex: 3,
      rationale: 'The Federal Reserve’s history says prices more than doubled in that year.',
      citationRef: 'w5-3',
    },
    { id: 'w5-q5', question: 'The Federal Reserve’s historians wrote the words above. Why do they matter for explaining the hard times of the 1970s?', quoteId: 'WG22', options: ['The oil shocks worsened a problem already under way', 'It proves the oil embargo had no effect on prices', 'It shows inflation ended before the oil embargo began', 'It means Carter caused the inflation of the 1960s'], correctIndex: 0, rationale: 'Inflation had been rising since the mid-1960s. The oil shocks of 1973 and 1979 made it worse, but they did not start it.', citationRef: 'WG22' },
    { id: 'w5-q7', question: 'Besides oil, which development helps explain the economic trouble the passage describes?', quoteId: 'WG22', options: ['A nationwide strike that closed American steel mills', 'A Supreme Court ruling that banned new factories', 'New competition from Japan and West Germany', 'The end of all trade with the Soviet Union'], correctIndex: 2, rationale: 'Japan and West Germany had become major makers of cars, steel and electronics. By 1970 the United States was buying more from abroad than it sold.', citationRef: 'WG22' },
    { id: 'w5-s1', question: 'By 1980, how high had inflation climbed?', quoteId: 'WG22', options: ['More than 14 percent', 'About 6 percent', 'About 3 percent', 'More than 30 percent'], correctIndex: 0, rationale: 'Inflation began rising in the mid-1960s and passed 14 percent in 1980.', citationRef: 'WG22' },
    {
      id: 'w5-q6',
      question: 'Nixon set the goal above in November 1973. What crisis was he answering?',
      quoteId: 'WG21',
      options: [
        'The Arab oil embargo',
        'The Watergate hearings',
        'The end of the Vietnam War',
        'A national steel strike',
      ],
      correctIndex: 0,
      rationale: 'Arab members of OPEC cut off oil to the United States in October 1973, and prices soared. Nixon’s Project Independence aimed to end the need for foreign oil.',
      citationRef: 'WG20',
    },
  ],
  flashcards: [
    {
      id: 'w5-fc1',
      term: '1973 oil embargo',
      imageId: 'gas-shortage-1973',
      definition: 'An embargo by Arab OPEC members on oil to the United States, from October 1973 to March 1974.',
      significance: 'Oil prices quadrupled.',
    },
    {
      id: 'w5-fc2',
      term: 'Project Independence',
      definition: 'Nixon’s plan for American energy independence by the end of the decade.',
      significance: 'The goal was not met.',
    },
    {
      id: 'w5-fc3',
      term: 'Stagflation',
      definition: 'High inflation with weak growth and high unemployment.',
      significance: 'It defined the economy of the 1970s.',
    },
    {
      id: 'w5-fc4',
      term: 'Paul Volcker',
      definition: 'Federal Reserve chairman from 1979, who led the Fed’s effort to fight inflation.',
      significance: 'The federal funds rate hit 20 percent in late 1980.',
    },
  ],
};
