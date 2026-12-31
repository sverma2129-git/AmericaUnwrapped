import { ChapterStudyData } from '@/types/study';

export const COLD_WAR_ENDS_STUDY_DATA: ChapterStudyData = {
  chapterId: 'reagan-cold-war-ends',
  bigQuestion: 'Why did the Cold War end?',
  whyItMatters: 'The end of the Cold War reshaped the world and left the United States as the strongest power.',
  whatYouWillLearn: [
    'What Reagan said at the Berlin Wall.',
    'What the INF Treaty did.',
    'How the wall opened and the Soviet Union ended.',
  ],
  briefing: {
    summary:
      'In June 1987, Reagan asked Gorbachev to tear down the Berlin Wall. In December they signed the INF Treaty, which removed a class of missiles. The wall opened in November 1989, after Reagan had left office. The Soviet flag came down for the last time on December 25, 1991.',
    examTakeaways: [
      'The INF Treaty of 1987 got rid of a whole class of nuclear missiles in Europe.',
      'The Berlin Wall opened in November 1989, after Reagan had left office.',
      'American pressure helped end the Cold War, but the deepest causes lay inside the Soviet bloc.',
    ],
    keyTerms: [
      { id: 'inf', term: 'INF Treaty', imageId: 'inf-treaty-signing-1987', definition: 'A 1987 agreement that got rid of a whole class of nuclear missiles in Europe.', significance: 'It cut weapons that already existed, which earlier deals had not done.', examTip: 'Contrast it with SALT in the 1970s, which only set limits.' },
      { id: 'brandenburg', term: 'Brandenburg Gate speech', imageId: 'reagan-brandenburg-1987', definition: 'Reagan’s June 1987 speech in West Berlin, in front of the wall.', significance: 'Reagan called on Gorbachev to tear the wall down.', examTip: 'Note the dates: the wall opened in November 1989, after Reagan had left office.' },
      { id: 'berlin-wall', term: 'Berlin Wall', definition: 'The barrier that divided East and West Berlin from 1961 to 1989.', significance: 'Its opening showed that Communist rule in Eastern Europe was falling apart.', examTip: 'Don’t credit one person. Crowds, Gorbachev and changes across Eastern Europe all mattered.' },
      { id: 'soviet-collapse', term: 'End of the Soviet Union', definition: 'The breakup of the Soviet Union into separate countries in December 1991.', significance: 'It ended the Cold War after more than forty years.', examTip: 'Name causes inside the country, such as a weak economy and republics that wanted to leave.' },
    ],
  },
  quiz: [
    {
      id: 'r7-q1',
      question: 'What did Reagan ask Gorbachev to do at the Brandenburg Gate?',
      options: [
        'Tear down the Berlin Wall',
        'Give up all Soviet nuclear weapons that day',
        'Join NATO as a full and equal member',
        'Move the Soviet capital to a new city',
      ],
      correctIndex: 0,
      rationale: 'He said, Mr. Gorbachev, tear down this wall.',
      citationRef: 'RG36',
    },
    {
      id: 'r7-q2',
      question: 'What did the INF Treaty do?',
      options: [
        'It ended all wars between the two countries for good',
        'It removed a class of nuclear missiles',
        'It built a joint missile defense in space',
        'It gave Berlin back to East Germany',
      ],
      correctIndex: 1,
      rationale: 'The treaty got rid of missiles with a middle range, which could hit cities in Europe within minutes. Both countries still kept their longest-range nuclear missiles.',
      citationRef: 'RG38',
    },
    { id: 'r7-q3', question: 'Why did the Berlin Wall open in November 1989?', options: ['Reagan’s 1987 speech ordered East Germany to open it', 'NATO troops crossed into East Berlin and opened it', 'Gorbachev would not send troops to save those regimes', 'The Soviet Union had already broken apart that summer'], correctIndex: 2, rationale: 'Gorbachev had loosened Soviet control over Eastern Europe and made clear he would not send troops. The governments fell one after another, and East German guards opened the crossings.', citationRef: 'r7-3' },
    { id: 'r7-q4', question: 'What was the final result of the changes that began in Eastern Europe?', options: ['The Soviet army retook East Germany in 1990', 'NATO and the Warsaw Pact merged into one alliance', 'Gorbachev became president of a united Europe', 'The Soviet Union itself broke apart in 1991'], correctIndex: 3, rationale: 'Republics inside the Soviet Union broke away. On December 25, 1991, Gorbachev resigned and the Soviet flag came down over the Kremlin for the last time.', citationRef: 'RG40' },
    {
      id: 'r7-q5',
      question: 'How do State Department historians say the Cold War ended?',
      options: [
        'In a nuclear war that lasted several days',
        'Swiftly and nearly entirely peacefully',
        'Slowly, with a new wall built in Europe',
        'With the Soviet Union stronger than before',
      ],
      correctIndex: 1,
      rationale: 'They say it ended swiftly, nearly entirely peacefully and on U.S. terms.',
      citationRef: 'RG39',
    },
    { id: 'r7-q6', question: 'Reagan said the words above in 1987, and the wall opened in 1989. Why is it hard to call the speech the cause?', quoteId: 'RG36', options: ['Gorbachev never heard about the speech at all', 'The wall had been torn down before 1987', 'Reagan took back the words the next day', 'Changes inside the Soviet bloc mattered more'], correctIndex: 3, rationale: 'The wall opened under President Bush, after Gorbachev refused to prop up Eastern Europe’s governments and their own people rose against them. Reagan’s pressure helped, but the deepest causes lay inside the Soviet bloc.' },
    { id: 'r7-s1', question: 'Where did Reagan speak these words in 1987?', quoteId: 'RG36', options: ['At the Brandenburg Gate in West Berlin', 'At the United Nations', 'At the Kremlin in Moscow', 'At the Lincoln Memorial'], correctIndex: 0, rationale: 'He spoke at the Brandenburg Gate in West Berlin on June 12, 1987.', citationRef: 'RG36' },
    { id: 'r7-s2', question: 'Who was president when the wall opened in 1989?', quoteId: 'RG36', options: ['Ronald Reagan', 'Jimmy Carter', 'Gerald Ford', 'George H. W. Bush'], correctIndex: 3, rationale: 'The wall opened under President Bush, after changes inside the Soviet bloc.', citationRef: 'RG36' },
  ],
  flashcards: [
    { id: 'r7-fc1', term: 'Brandenburg Gate speech', imageId: 'reagan-brandenburg-1987', definition: 'Reagan’s 1987 speech at the Berlin Wall.', significance: 'In it Reagan asked Gorbachev to tear down the wall.' },
    { id: 'r7-fc2', term: 'INF Treaty', imageId: 'inf-treaty-signing-1987', definition: 'A 1987 agreement between Reagan and Gorbachev on nuclear missiles.', significance: 'It removed a whole class of them from Europe.' },
    { id: 'r7-fc3', term: 'Fall of the Berlin Wall', definition: 'The night of November 9, 1989, when guards opened the border in Berlin.', significance: 'People could cross freely for the first time in 28 years.' },
    { id: 'r7-fc4', term: 'Soviet collapse', definition: 'The end of the Soviet Union in December 1991.', significance: 'Its republics became separate countries, and the Cold War was over.' },
  ],
};
