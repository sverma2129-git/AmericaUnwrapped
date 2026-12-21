import { ChapterStudyData } from '@/types/study';

export const HEARINGS_STUDY_DATA: ChapterStudyData = {
  chapterId: 'watergate-hearings',
  bigQuestion: 'How did investigators get to the truth?',
  whyItMatters:
    'The hearings put Watergate on live television. The discovery of the tapes gave investigators a way to check the witnesses against the president’s own words.',
  whatYouWillLearn: [
    'How the Senate Watergate Committee brought the scandal to the public in 1973.',
    'How Alexander Butterfield revealed the White House taping system.',
    'What happened on October 20, 1973, and why people called it the Saturday Night Massacre.',
  ],
  briefing: {
    summary:
      'In 1973, a Senate committee held televised hearings on Watergate. Within a month, about two thirds of the people who had heard of Watergate believed Nixon took part in the cover-up. John Dean said the president approved a cover-up. On July 16, Alexander Butterfield revealed that Nixon taped his meetings. Nixon refused to hand the tapes over, and on October 20 he had the special prosecutor fired.',
    examTakeaways: [
      'The hearings: The Senate voted 77 to 0 to investigate. Live television carried the hearings in the spring and summer of 1973.',
      'The tapes: On July 16, Butterfield revealed that Nixon taped his meetings. Nixon refused to give them up, citing executive privilege.',
      'The firing: On October 20, Nixon had special prosecutor Archibald Cox fired. The attorney general and his deputy resigned instead of doing it.',
    ],
    keyTerms: [
      {
        id: 'watergate-committee',
        term: 'Senate Watergate Committee',
        imageId: 'watergate-complex-1973',
        definition: 'A special Senate committee created in 1973 to investigate the 1972 presidential campaign. Its televised hearings made Watergate a national story.',
        significance: 'It uncovered the taping system that later brought down the president.',
        examTip: 'Use it as an example of Congress checking the executive branch.',
      },
      {
        id: 'executive-privilege',
        term: 'Executive privilege',
        definition: 'The claim that a president can keep some private talks secret from Congress and the courts.',
        significance: 'Nixon used it to refuse to hand over the tapes. The Supreme Court limited it in 1974.',
        examTip: 'Link it to the separation of powers and to United States v. Nixon.',
      },
      {
        id: 'saturday-night-massacre',
        term: 'Saturday Night Massacre',
        definition: 'The night of October 20, 1973, when Nixon had the special prosecutor fired and the attorney general and deputy attorney general resigned.',
        significance: 'Many people read it as an attempt to block the investigation, and it increased calls for impeachment.',
        examTip: 'Name all three men: Richardson, Ruckelshaus, and Cox.',
      },
      {
        id: 'special-prosecutor',
        term: 'Special prosecutor',
        definition: 'A lawyer named to investigate possible crimes by officials of the executive branch. Archibald Cox was the first Watergate special prosecutor.',
        significance: 'The question of who could fire him became a test of the president’s power.',
        examTip: 'Do not mix up Cox, the special prosecutor, with Judge Sirica, who ran the trial.',
      },
    ],
  },
  quiz: [
    {
      id: 'w2-q1',
      question: 'How did most Americans first learn the details of Watergate in 1973?',
      options: [
        'A Supreme Court ruling that Nixon had broken the law',
        'Televised Senate hearings that began in May',
        'A speech in which Nixon admitted the cover-up',
        'The release of the June 23, 1972 tape transcripts',
      ],
      correctIndex: 1,
      rationale: 'The Senate hearings began on May 17, 1973, and television carried them. Within a month, 97 percent of Americans had heard of Watergate.',
      citationRef: 'w2-1',
    },
    {
      id: 'w2-q2',
      question: 'Why was John Dean’s testimony not enough to prove Nixon’s role?',
      options: [
        'He had never worked at the White House',
        'He said he did not remember any meetings',
        'It was only his word against the president’s',
        'Nixon fired him before he could speak',
      ],
      correctIndex: 2,
      rationale: 'Dean said the president approved a cover-up. Nixon denied it, and no recording had been found yet.',
      citationRef: 'WG08',
    },
    {
      id: 'w2-q3',
      question: 'What did Alexander Butterfield reveal on July 16, 1973?',
      options: [
        'That Nixon recorded his White House meetings',
        'That the CIA had paid the burglars',
        'That Haldeman had destroyed the tapes',
        'That Vice President Agnew would resign',
      ],
      correctIndex: 0,
      rationale: 'The Senate’s history says Butterfield revealed that the president kept a voice-activated tape recorder system.',
      citationRef: 'WG07',
    },
    {
      id: 'w2-q4',
      question: 'What happened to Archibald Cox on October 20, 1973?',
      options: [
        'He was named attorney general',
        'He won a Supreme Court case against Nixon',
        'He resigned to run for the Senate',
        'He was fired after Nixon gave the order',
      ],
      correctIndex: 3,
      rationale: 'Nixon ordered Attorney General Richardson to fire Cox. Richardson and Deputy Attorney General Ruckelshaus resigned. Solicitor General Robert Bork then fired Cox.',
      citationRef: 'w2-4',
    },
    {
      id: 'w2-q5',
      question: 'Why is the Watergate Committee a good example of checks and balances?',
      options: [
        'The president named all its members',
        'It could force the Supreme Court to change a ruling',
        'Congress investigated and challenged the executive branch',
        'It gave the FBI new powers over the president',
      ],
      correctIndex: 2,
      rationale: 'The Senate created the committee, held public hearings, and sued for the tapes. That is Congress limiting the executive.',
      citationRef: 'w2-1',
    },
    {
      id: 'w2-q6',
      question: 'The Senate’s history office describes a July 1973 discovery in the words above. Why did it matter?',
      quoteId: 'WG07',
      options: [
        'It showed the burglars had recorded the Democrats',
        'The tapes could prove or disprove the charges',
        'It ended the hearings at once',
        'It cleared Nixon of all the charges',
      ],
      correctIndex: 1,
      rationale: 'Until then it was Dean’s word against the president’s. Tapes could settle it.',
      citationRef: 'w2-3',
    },
    { id: 'w2-s1', question: 'What did Butterfield reveal in July 1973?', quoteId: 'WG07', options: ['A plan to burn the files', 'A second break-in', 'A list of payments to the burglars', 'A voice-activated taping system in the White House'], correctIndex: 3, rationale: 'He revealed that the president kept a voice-activated tape recorder system.', citationRef: 'WG07' },
    { id: 'w2-q7', question: 'The passage above comes from the Senate’s own history office. What is a limit of using it to learn what Butterfield said?', quoteId: 'WG07', options: ['It was written by Nixon’s lawyers to defend him', 'It sums up his testimony instead of giving his full words', 'It was written in 1973, before most of the facts were known', 'It comes from a newspaper that opposed the hearings'], correctIndex: 1, rationale: 'The Senate history office summarizes the testimony in its own words. To study exactly what Butterfield said, a historian would read the hearing transcript.', citationRef: 'WG07' },
  ],
  flashcards: [
    {
      id: 'w2-fc1',
      term: 'Senate Watergate Committee',
      imageId: 'watergate-complex-1973',
      definition: 'A special Senate committee that held televised hearings on the 1972 campaign in 1973.',
      significance: 'Its hearings revealed the White House taping system.',
    },
    {
      id: 'w2-fc2',
      term: 'John Dean',
      definition: 'Nixon’s White House counsel, who told the committee the president approved a cover-up.',
      significance: 'His testimony set up a test of word against word that the tapes could settle.',
    },
    {
      id: 'w2-fc3',
      term: 'Alexander Butterfield',
      imageId: 'nixon-haldeman-1972',
      definition: 'A former White House aide who told the committee on July 16, 1973 that Nixon taped his meetings.',
      significance: 'The recordings later proved Nixon’s role in the cover-up.',
    },
    {
      id: 'w2-fc4',
      term: 'Saturday Night Massacre',
      definition: 'October 20, 1973: Nixon had special prosecutor Cox fired, and Richardson and Ruckelshaus resigned.',
      significance: 'It made many Americans believe Nixon had something to hide.',
    },
  ],
};
