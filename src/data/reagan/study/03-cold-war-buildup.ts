import { ChapterStudyData } from '@/types/study';

export const BUILDUP_STUDY_DATA: ChapterStudyData = {
  chapterId: 'reagan-cold-war-buildup',
  bigQuestion: 'Did a hard line make the world safer?',
  whyItMatters: 'Reagan’s first term raised the stakes of the Cold War. Relations with the Soviets sank to their lowest point in years, which is why the thaw that began in 1985 stood out.',
  whatYouWillLearn: [
    'Why Reagan called the Soviet Union an evil empire.',
    'What the Strategic Defense Initiative was.',
    'What happened in Beirut and Grenada in October 1983.',
  ],
  briefing: {
    summary:
      'In March 1983, Reagan called the Soviet Union an evil empire and asked for a missile defense. Soviet leaders found it threatening. By the fall, arms talks had broken down. On October 23, a bomb at a Marine barracks in Beirut killed 241 Americans. Days later, U.S. forces invaded Grenada.',
    examTakeaways: [
      'The words: Reagan called the Soviet Union an evil empire and spent far more on defense.',
      'The missile plan: he wanted a shield against nuclear missiles, and Soviet leaders saw it as a threat.',
      'The use of force: Grenada was a quick win, but a bomb in Beirut killed 241 Americans.',
    ],
    keyTerms: [
      { id: 'evil-empire', term: 'Evil empire', definition: 'Reagan’s name for the Soviet Union in a 1983 speech to church leaders.', significance: 'It dropped the careful tone of the 1970s, when the two sides had tried to ease tensions.', examTip: 'Use it to show change. By 1988 Reagan said the words belonged to another era.' },
      { id: 'sdi', term: 'Strategic Defense Initiative', imageId: 'reagan-sdi-speech-1987', definition: 'A research program to stop enemy missiles in flight, often called Star Wars.', significance: 'Soviet leaders found it threatening, though many people doubted that it could work.', examTip: 'Link it to the arms talks that began with Gorbachev in 1985.' },
      { id: 'beirut', term: 'Beirut barracks bombing', imageId: 'beirut-barracks-1983', definition: 'A 1983 truck bombing that killed 241 American service members in Lebanon.', significance: 'Reagan pulled the Marines out a few months later.', examTip: 'Don’t confuse it with the Iran hostage crisis, which ended in 1981.' },
      { id: 'grenada', term: 'Invasion of Grenada', imageId: 'grenada-ch53-1983', definition: 'The 1983 American attack on a small Caribbean island where a group with ties to Cuba had taken power.', significance: 'Reagan said he was protecting American students and nearby countries.', examTip: 'Compare it with Beirut in the same week. One was a quick win, and the other was a costly loss.' },
    ],
  },
  quiz: [
    { id: 'r3-q1', question: 'Reagan gave his evil empire speech to church leaders while a movement for a nuclear freeze was growing. What was he urging them to do?', options: ['Join the freeze movement and march for it in New York', 'Pray for a quick end to the arms talks in Geneva', 'Support a treaty banning all nuclear weapons', 'Refuse to blame both sides equally for the arms race'], correctIndex: 3, rationale: 'In 1982 almost a million people had rallied for a freeze. Reagan urged the church leaders not to treat both sides as equally at fault.', citationRef: 'RG12' },
    {
      id: 'r3-q2',
      question: 'What did the Strategic Defense Initiative aim to do?',
      options: [
        'Stop enemy missiles before they landed',
        'Send more troops to Europe and Asia each year',
        'Remove all nuclear weapons by a treaty at once',
        'Land astronauts on Mars before the Soviets could',
      ],
      correctIndex: 0,
      rationale: 'Reagan asked for a defense that would make nuclear weapons useless.',
      citationRef: 'RG13',
    },
    {
      id: 'r3-q3',
      question: 'What did Soviet negotiators do in fall 1983?',
      options: [
        'They signed a treaty to cut missiles',
        'They walked out of arms talks',
        'They joined NATO as a partner',
        'They agreed to fund the missile defense',
      ],
      correctIndex: 1,
      rationale: 'Talks broke down as the two sides grew more hostile.',
      citationRef: 'r3-1',
    },
    {
      id: 'r3-q4',
      question: 'What happened to U.S. Marines in Beirut in October 1983?',
      options: [
        'They were taken hostage for 444 days by students',
        'A truck bomb hit their barracks',
        'They invaded Grenada from there the same day',
        'They were pulled out before any attack happened',
      ],
      correctIndex: 1,
      rationale: 'The bombing killed 241 American service members.',
      citationRef: 'r3-2',
    },
    {
      id: 'r3-q5',
      question: 'Which reason did Reagan give for the Grenada invasion?',
      options: [
        'The island had attacked an American city',
        'The Soviets had asked the United States to go',
        'Neighbors asked for help and Americans were there',
        'The island held the last Soviet missiles in the region',
      ],
      correctIndex: 2,
      rationale: 'About 800 American medical students were on the island, and neighbors had asked for help.',
      citationRef: 'r3-3',
    },
    {
      id: 'r3-q6',
      question: 'In the 1983 speech above, Reagan called the Soviet Union an evil empire. What did the phrase signal?',
      quoteId: 'RG12',
      options: [
        'A plan to sign arms deals at once',
        'A harder line toward the Soviets',
        'A wish to leave NATO',
        'A cut in military spending',
      ],
      correctIndex: 1,
      rationale: 'It matched his military buildup and tough talk in his first term.',
      citationRef: 'RG12',
    },
    { id: 'r3-s1', question: 'What did Reagan say it was wrong to ignore?', quoteId: 'RG12', options: ['The facts of history and Soviet aggression', 'The cost of the arms race', 'The wishes of the allies', 'The views of Congress'], correctIndex: 0, rationale: 'He warned against ignoring the facts of history and the aggressive impulses of an evil empire.', citationRef: 'RG12' },
    { id: 'r3-q7', question: 'Reagan chose a meeting of evangelical church leaders for the words above. How did the audience shape the speech?', quoteId: 'RG12', options: ['He spoke in technical terms about missile counts', 'He framed the Cold War as a moral struggle', 'He avoided any mention of the Soviet Union', 'He promised to cut the defense budget'], correctIndex: 1, rationale: 'Speaking to religious leaders, Reagan cast the Soviet Union as an evil empire. Moral language fit the audience and made a freeze look like neutrality between good and evil.', citationRef: 'RG12' },
  ],
  flashcards: [
    { id: 'r3-fc1', term: 'Evil empire', definition: 'Reagan’s 1983 name for the Soviet Union.', significance: 'It showed a much harder tone than presidents had used in the 1970s.' },
    { id: 'r3-fc2', term: 'SDI', imageId: 'reagan-sdi-speech-1987', definition: 'A plan to build a defense against nuclear missiles.', significance: 'Critics called it Star Wars because it seemed like science fiction.' },
    { id: 'r3-fc3', term: 'Beirut, 1983', imageId: 'beirut-barracks-1983', definition: 'The place and year a truck bomb hit a Marine barracks in Lebanon.', significance: 'It killed 241 American service members who had been sent as peacekeepers.' },
    { id: 'r3-fc4', term: 'Grenada', imageId: 'grenada-ch53-1983', definition: 'A Caribbean island that American forces invaded in 1983.', significance: 'The fighting ended in less than a week, and most Americans cheered.' },
  ],
};
