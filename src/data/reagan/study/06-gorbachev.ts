import { ChapterStudyData } from '@/types/study';

export const GORBACHEV_STUDY_DATA: ChapterStudyData = {
  chapterId: 'reagan-gorbachev',
  bigQuestion: 'Who made the thaw happen?',
  whyItMatters: 'The change from walkouts in 1983 to summits in 1985 and 1986 is one of the fastest turns of the Cold War.',
  whatYouWillLearn: [
    'Why Gorbachev wanted calmer relations.',
    'What happened at Geneva and Reykjavik.',
    'How historians weigh the roles of both leaders.',
  ],
  briefing: {
    summary:
      'Relations were at their worst in 1983. Gorbachev became Soviet leader in March 1985 and wanted to reform his country, which meant spending less on the military. He met Reagan in Geneva in 1985 and in Reykjavik in 1986, where they discussed abolishing all nuclear weapons.',
    examTakeaways: [
      'Gorbachev’s reforms made him want arms talks.',
      'Reagan was willing to negotiate with him.',
      'Reykjavik showed how far the talks could go.',
    ],
    keyTerms: [
      { id: 'gorbachev', term: 'Mikhail Gorbachev', imageId: 'reagan-gorbachev-geneva-1985', definition: 'Leader of the Soviet Union from March 1985.', significance: 'His reforms changed the Cold War.', examTip: 'Use him as a cause of the thaw.' },
      { id: 'perestroika', term: 'Perestroika', definition: 'Gorbachev’s plan to restructure the Soviet economy.', significance: 'It required lower military spending.', examTip: 'Pair it with glasnost, meaning openness.' },
      { id: 'summit', term: 'Summit', definition: 'A meeting between the leaders of two countries.', significance: 'Reagan and Gorbachev held four.', examTip: 'Name Geneva and Reykjavik.' },
      { id: 'reykjavik', term: 'Reykjavik summit', imageId: 'reagan-gorbachev-reykjavik-1986', definition: 'An October 1986 meeting in Iceland.', significance: 'The leaders discussed abolishing all nuclear weapons.', examTip: 'No treaty was signed there.' },
    ],
  },
  quiz: [
    {
      id: 'r6-q1',
      question: 'What marked U.S.-Soviet relations in fall 1983?',
      options: [
        'The two sides signed a new arms treaty',
        'They agreed to remove every missile from Europe',
        'Gorbachev visited the White House for a week',
        'Soviet negotiators walked out of talks',
      ],
      correctIndex: 3,
      rationale: 'Tension was at its peak for Reagan’s first term.',
      citationRef: 'r6-1',
    },
    {
      id: 'r6-q2',
      question: 'Why did Gorbachev want to lower tension with the United States?',
      options: [
        'To free resources for reform at home',
        'To prepare the Soviet army for a new war in Europe',
        'To give up leadership of the Communist Party at once',
        'To sell American goods in Moscow stores',
      ],
      correctIndex: 0,
      rationale: 'Reform needed less military spending and less tension.',
      citationRef: 'RG42',
    },
    { id: 'r6-q3', question: 'What did Reagan and Gorbachev’s first meeting, in Geneva, accomplish?', options: ['It produced a treaty that ended the arms race', 'It built trust, though it settled little', 'It ended in a walkout by the Soviet negotiators', 'It created a joint plan for missile defense in space'], correctIndex: 1, rationale: 'The first meeting did not settle the big questions. The two leaders began to know each other, and that trust made a real treaty possible later.', citationRef: 'RG35' },
    {
      id: 'r6-q4',
      question: 'What did the leaders discuss at Reykjavik?',
      options: [
        'Dividing Berlin into new zones',
        'Joining NATO and the Warsaw Pact into one',
        'Abolishing all nuclear weapons',
        'Ending trade between the two countries',
      ],
      correctIndex: 2,
      rationale: 'They discussed ending all nuclear weapons, although no deal was signed there.',
      citationRef: 'RG34',
    },
    {
      id: 'r6-q5',
      question: 'Which does the State Department history say about the two leaders?',
      options: [
        'Reagan refused to negotiate at any summit',
        'Gorbachev took the initiative and Reagan was ready',
        'Neither leader wanted a personal relationship',
        'The summits were run only by the generals',
      ],
      correctIndex: 1,
      rationale: 'The history credits Gorbachev with the first move and Reagan with readiness.',
      citationRef: 'RG43',
    },
    {
      id: 'r6-q6',
      question: 'According to the State Department historians above, who made the first moves toward ending the arms race?',
      quoteId: 'RG43',
      options: [
        'Reagan alone, through military pressure',
        'Congress, by cutting defense spending',
        'The United Nations, by ordering talks',
        'Gorbachev, though Reagan was ready to talk',
      ],
      correctIndex: 3,
      rationale: 'Both leaders mattered, but Gorbachev took the initiative.',
      citationRef: 'RG43',
    },
    { id: 'r6-s1', question: 'What does the passage say about Reagan?', quoteId: 'RG43', options: ['He had refused every offer to talk', 'He was well prepared to negotiate', 'He wanted to leave the talks to Congress', 'He took the first step toward talks'], correctIndex: 1, rationale: 'It says that although Gorbachev took the initiative, Reagan was well prepared to adopt a policy of negotiations.', citationRef: 'RG43' },
    { id: 'r6-q7', question: 'These historians work for the U.S. State Department. Why is it notable that they credit Gorbachev with the first moves?', quoteId: 'RG43', options: ['The State Department is required to praise Soviet leaders', 'It shows the Soviets wrote this history', 'An official U.S. source gives the rival leader credit', 'It proves Reagan opposed every summit'], correctIndex: 2, rationale: 'An American government office has reasons to credit its own president. When it gives Gorbachev the initiative anyway, that judgment carries extra weight.', citationRef: 'RG43' },
  ],
  flashcards: [
    { id: 'r6-fc1', term: 'Mikhail Gorbachev', imageId: 'reagan-gorbachev-geneva-1985', definition: 'Soviet leader from 1985.', significance: 'Reformer and negotiator.' },
    { id: 'r6-fc2', term: 'Perestroika', definition: 'Restructuring of the Soviet economy.', significance: 'It drove his need for arms talks.' },
    { id: 'r6-fc3', term: 'Geneva summit', definition: 'First meeting, November 1985.', significance: 'It started the relationship.' },
    { id: 'r6-fc4', term: 'Reykjavik summit', imageId: 'reagan-gorbachev-reykjavik-1986', definition: 'Meeting in Iceland, October 1986.', significance: 'Talk of ending nuclear weapons.' },
  ],
};
