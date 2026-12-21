import { ChapterStudyData } from '@/types/study';

export const CARTER_STUDY_DATA: ChapterStudyData = {
  chapterId: 'watergate-carter-hostages',
  bigQuestion: 'Did Carter fail, or were the problems too big?',
  whyItMatters:
    'Carter won a peace deal at Camp David and lost the confidence of voters at home. The hostage crisis and inflation shaped how Americans saw him.',
  whatYouWillLearn: [
    'What Carter achieved at Camp David in 1978.',
    'What Carter said in his July 1979 speech about a crisis of confidence.',
    'How the Iran hostage crisis unfolded, from November 4, 1979 to January 20, 1981.',
  ],
  briefing: {
    summary:
      'In September 1978, Carter brought Sadat and Begin together at Camp David, and Egypt and Israel concluded a peace treaty in March 1979. In July 1979, Carter said the country faced a crisis of confidence. On November 4, 1979, Iranian students seized the U.S. embassy in Tehran. The final number of hostages held was 52. A rescue attempt in April 1980 failed and eight crewmen died. The hostages were released on January 20, 1981, after 444 days.',
    examTakeaways: [
      'Camp David: Egypt and Israel agreed on a framework for peace in September 1978.',
      'The speech: Carter said on July 15, 1979 that the country faced a crisis of confidence.',
      'The hostages: 52 Americans were held for 444 days, and a rescue attempt in April 1980 failed.',
    ],
    keyTerms: [
      {
        id: 'camp-david',
        term: 'Camp David Accords',
        imageId: 'camp-david-sadat-begin-1978',
        definition: 'Agreements signed in September 1978 by Carter, Sadat and Begin. They set up a framework for the March 1979 peace treaty between Israel and Egypt.',
        significance: 'It was Carter’s biggest foreign policy success.',
        examTip: 'Name the three leaders.',
      },
      {
        id: 'crisis-of-confidence',
        term: 'Crisis of confidence speech',
        definition: 'Carter’s address of July 15, 1979, in which he said “It is a crisis of confidence.” It is often called the malaise speech.',
        significance: 'It showed how deep the loss of trust had become.',
        examTip: 'He never used the word malaise.',
      },
      {
        id: 'hostage-crisis',
        term: 'Iran hostage crisis',
        definition: 'The seizure of the U.S. embassy in Tehran on November 4, 1979. Fifty-two Americans were held for 444 days.',
        significance: 'It hurt Carter in the 1980 election.',
        examTip: 'The hostages were released on January 20, 1981.',
      },
      {
        id: 'eagle-claw',
        term: 'Desert One rescue attempt',
        imageId: 'desert-one-wrecks-1980',
        definition: 'A U.S. military attempt to free the hostages in April 1980. It was cancelled after two aircraft collided and eight crewmen were killed.',
        significance: 'Carter said, “The responsibility is fully my own.”',
        examTip: 'It was a failure, not a rescue.',
      },
    ],
  },
  quiz: [
    {
      id: 'w6-q1',
      question: 'What did the Camp David Accords set up?',
      options: [
        'A framework for a peace treaty between Israel and Egypt',
        'A U.S. embargo on Iran',
        'A new Department of Energy',
        'A plan to end the Cold War',
      ],
      correctIndex: 0,
      rationale: 'The accords, signed in September 1978, led to the Israel–Egypt treaty of March 1979.',
      citationRef: 'w6-1',
    },
    {
      id: 'w6-q2',
      question: 'What was Carter’s main claim in his July 15, 1979 speech?',
      options: [
        'That the economy had recovered',
        'That the country faced a crisis of confidence',
        'That the hostages would be freed',
        'That the Soviet Union had attacked',
      ],
      correctIndex: 1,
      rationale: 'He said, “It is a crisis of confidence.” The speech is often called the malaise speech, but the word is not in it.',
      citationRef: 'WG24',
    },
    { id: 'w6-q3', question: 'Which earlier U.S. policy helps explain why Iranian students seized the American embassy in 1979?', options: ['The Camp David deal between Israel and Egypt', 'Years of U.S. backing for the shah', 'The U.S. embargo on Iranian oil in 1973', 'U.S. arms sales to Iraq during its war with Iran'], correctIndex: 1, rationale: 'The United States had long backed the shah, and Carter had praised him in January 1978. After Iranians overthrew the shah, students seized the embassy on November 4, 1979.', citationRef: 'w6-2' },
    {
      id: 'w6-q4',
      question: 'What happened to the April 1980 rescue attempt?',
      options: [
        'It freed the hostages',
        'It was cancelled after two aircraft collided and eight crewmen were killed',
        'It captured the Iranian leaders',
        'It ended with a peace treaty',
      ],
      correctIndex: 1,
      rationale: 'Carter said on April 25 that he had decided to attempt the rescue and to cancel it. He took responsibility.',
      citationRef: 'w6-4',
    },
    {
      id: 'w6-q6',
      question: 'In his July 1979 speech, Carter said the words above. What did he mean?',
      quoteId: 'WG24',
      options: [
        'The country had run out of oil',
        'Americans had lost faith in their future and leaders',
        'Banks across the country were about to fail',
        'The Soviets had taken the lead in nuclear arms',
      ],
      correctIndex: 1,
      rationale: 'He spoke about a loss of confidence, not one shortage.',
      citationRef: 'WG24',
    },
    { id: 'w6-s1', question: 'What did Carter say the country faced, beyond a single shortage?', quoteId: 'WG24', options: ['A crisis of confidence', 'A failure of the banks', 'A defeat in war', 'A loss of the oil fields'], correctIndex: 0, rationale: 'He spoke about a loss of confidence, not one shortage.', citationRef: 'WG24' },
    { id: 'w6-q7', question: 'Carter said the words above, but people later called it the malaise speech. What does that show about using labels for sources?', quoteId: 'WG24', options: ['Carter used the word malaise several times in the speech itself', 'A later nickname may not match the words actually spoken', 'Newspapers printed the full text under that title', 'The speech was never actually given on television'], correctIndex: 1, rationale: 'Carter never used the word malaise in the speech. A label that others attach later can shape how a source is remembered, so historians go back to the words themselves.', citationRef: 'WG24' },
  ],
  flashcards: [
    {
      id: 'w6-fc1',
      term: 'Camp David Accords',
      imageId: 'camp-david-sadat-begin-1978',
      definition: 'The September 1978 agreements between Israel and Egypt, signed by Begin and Sadat with Carter.',
      significance: 'They led to a peace treaty in March 1979.',
    },
    {
      id: 'w6-fc2',
      term: 'Crisis of confidence speech',
      definition: 'Carter’s July 15, 1979 address about a crisis that struck at the national will.',
      significance: 'It is often called the malaise speech.',
    },
    {
      id: 'w6-fc3',
      term: 'Iran hostage crisis',
      definition: 'Fifty-two Americans were held in Tehran for 444 days, from November 4, 1979 to January 20, 1981.',
      significance: 'It helped Reagan win in 1980.',
    },
    {
      id: 'w6-fc4',
      term: 'Desert One',
      imageId: 'desert-one-wrecks-1980',
      definition: 'The April 1980 rescue attempt that failed in the Iranian desert.',
      significance: 'Eight crewmen died.',
    },
  ],
};
