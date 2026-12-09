import { ChapterStudyData } from '@/types/study';

export const END_STUDY_DATA: ChapterStudyData = {
  chapterId: 'rc-end',
  bigQuestion: 'Why did Reconstruction end, and what lasted?',
  whyItMatters: 'The end of Reconstruction led to segregation, and its amendments later helped break it.',
  whatYouWillLearn: ['Why Northern support faded.', 'How 1876 was settled.', 'What survived.'],
  briefing: {
    summary:
      'Depression and scandal weakened the Republicans, and the Court narrowed new rights. The 1876 election was disputed. Hayes won through a commission and removed troops in 1877. Black rights were stripped away, but the amendments remained.',
    examTakeaways: [
      'The causes: Southern resistance and fading Northern will.',
      'The turn: the disputed 1876 election and 1877.',
      'The legacy: the 14th and 15th Amendments lasted.',
    ],
    keyTerms: [
      { id: 'rc-panic', term: 'Panic of 1873', definition: 'A financial crash that began a long depression.', significance: 'It turned Northern attention to the economy.', examTip: 'Use it to explain fading support.' },
      { id: 'rc-slaughter', term: 'Slaughter-House Cases', definition: '1873 rulings that read part of the 14th Amendment narrowly.', significance: 'Most civil rights were left to states.', examTip: 'Pair with Cruikshank.' },
      { id: 'rc-1877', term: 'Compromise of 1877', imageId: 'electoral-commission-1877', definition: 'The name often given to the deal that settled the 1876 election.', significance: 'Hayes became president and troops pulled back.', examTip: 'Historians debate how much of a deal there was.' },
      { id: 'rc-hayes', term: 'Rutherford B. Hayes', imageId: 'hayes-inauguration-1877', definition: 'President from 1877 to 1881.', significance: 'He removed the troops.', examTip: 'His hopes for equal rights did not come true.' },
    ],
  },
  quiz: [
    { id: 'rc7-q1', question: 'What weakened Republican support in the North after 1873?', options: ['A war with a European power', 'A new law that ended the income tax', 'A depression and scandals', 'The loss of California to Mexico'], correctIndex: 2, rationale: 'Voters turned to economic worries.', citationRef: 'rc7-1' },
    { id: 'rc7-q2', question: 'What did the Supreme Court do to the 1875 Civil Rights Act?', options: ['Struck it down in 1883', 'Expanded it to cover all private homes', 'Upheld every part of it', 'Sent it back to the states for a new vote'], correctIndex: 0, rationale: 'It ruled that Congress had gone too far.', citationRef: 'rc7-3' },
    { id: 'rc7-q3', question: 'How was the 1876 election settled?', options: ['The two candidates agreed to share the office', 'A special commission gave it to Hayes', 'A second national election was held in spring', 'The army chose the winner'], correctIndex: 1, rationale: 'Congress set up the commission in 1877.', citationRef: 'rc7-4' },
    { id: 'rc7-q4', question: 'What happened after Democrats pledged to respect Black rights?', options: ['The pledges were written into the Constitution', 'The army returned to enforce each of them', 'Black voting rose for twenty more years', 'The pledges were soon broken'], correctIndex: 3, rationale: 'Without troops, no one enforced them.', citationRef: 'RC22' },
    { id: 'rc7-q5', question: 'What from Reconstruction stayed in the Constitution?', options: ['The Black Codes', 'The 14th and 15th Amendments', 'The army districts', 'The Freedmen’s Bureau'], correctIndex: 1, rationale: 'Later generations used them to win rights.', citationRef: 'RC23' },
  ],
  flashcards: [
    { id: 'rc7-fc1', term: 'Samuel Tilden', definition: 'The Democratic candidate in 1876.', significance: 'He won the popular vote and lost the office.' },
    { id: 'rc7-fc2', term: 'Electoral Commission', imageId: 'electoral-commission-1877', definition: 'The group that decided the disputed votes.', significance: 'It gave Hayes the presidency.' },
    { id: 'rc7-fc3', term: 'Redemption', definition: 'White Democrats’ name for taking back control of Southern states.', significance: 'It ended Republican rule there.' },
    { id: 'rc7-fc4', term: 'Jim Crow', definition: 'The system of segregation that grew after Reconstruction.', significance: 'It lasted into the 1960s.' },
  ],
};
