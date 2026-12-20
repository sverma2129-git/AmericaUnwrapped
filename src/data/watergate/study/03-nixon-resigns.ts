import { ChapterStudyData } from '@/types/study';

export const RESIGNATION_STUDY_DATA: ChapterStudyData = {
  chapterId: 'watergate-resignation',
  bigQuestion: 'Why did Nixon resign?',
  whyItMatters:
    'A court order, a House vote and a tape of his own voice ended the Nixon presidency. It showed that the law applied to a president, and it left many people doubting their leaders.',
  whatYouWillLearn: [
    'What the Supreme Court decided in United States v. Nixon on July 24, 1974.',
    'How the House Judiciary Committee voted on articles of impeachment.',
    'What happened between August 5 and August 9, 1974.',
  ],
  briefing: {
    summary:
      'On July 24, 1974, the Supreme Court ruled that Nixon had to hand over his tapes. On July 27, the House Judiciary Committee voted 27 to 11 for an article of impeachment, and two more followed. On August 5, Nixon released the June 23, 1972 transcripts and admitted they were at variance with his earlier statements. He announced his resignation on August 8, left office on August 9, and Gerald Ford became president.',
    examTakeaways: [
      'The ruling: In United States v. Nixon, the Court held that a president has no absolute privilege against a criminal trial.',
      'The vote: The House Judiciary Committee approved three articles of impeachment in late July 1974. The full House never voted.',
      'The end: Nixon released the June 23 tape on August 5, announced his resignation on August 8, and left office on August 9.',
    ],
    keyTerms: [
      {
        id: 'united-states-v-nixon',
        term: 'United States v. Nixon (1974)',
        imageId: 'nixon-transcripts-1974',
        definition: 'A Supreme Court case decided on July 24, 1974. It held that a president’s general claim of privilege must give way to the need for evidence in a criminal trial.',
        significance: 'It forced Nixon to hand over the tapes, including the June 23 recording.',
        examTip: 'Link it to the separation of powers and checks and balances.',
      },
      {
        id: 'impeachment',
        term: 'Impeachment',
        definition: 'The House’s power to charge a federal official with serious misconduct. The Senate then holds a trial.',
        significance: 'The House Judiciary Committee voted for three articles against Nixon, who resigned before the full House voted.',
        examTip: 'Be clear that Nixon was never impeached by the full House.',
      },
      {
        id: 'smoking-gun',
        term: 'The June 23 tape',
        imageId: 'nixon-haldeman-1972',
        definition: 'A recording of Nixon agreeing to have the CIA ask the FBI to stop its Watergate investigation. He released the transcripts on August 5, 1974.',
        significance: 'It proved the president had joined the cover-up, and he resigned four days later.',
        examTip: 'Pair it with his August 29, 1972 public denial.',
      },
      {
        id: 'resignation',
        term: 'Nixon’s resignation',
        imageId: 'ford-east-room-1974',
        definition: 'On August 8, 1974, Nixon announced he would resign. It took effect at noon on August 9, and Gerald Ford took the oath.',
        significance: 'It was the first resignation of a president in U.S. history.',
        examTip: 'Do not say he was convicted or removed. He resigned.',
      },
    ],
  },
  quiz: [
    {
      id: 'w3-q1',
      question: 'What did the Supreme Court decide in United States v. Nixon (1974)?',
      options: [
        'Presidents may never claim executive privilege',
        'A president’s privilege must give way to evidence needed in a criminal trial',
        'The House alone decides whether tapes become public',
        'Congress may remove a president without a vote',
      ],
      correctIndex: 1,
      rationale: 'The Court held that a general claim of privilege cannot beat the need for evidence in a pending criminal trial. It did not say presidents may never claim privilege.',
      citationRef: 'WG10',
    },
    {
      id: 'w3-q2',
      question: 'What did the House Judiciary Committee do in late July 1974?',
      options: [
        'It voted to convict Nixon',
        'It cleared Nixon of all charges',
        'It voted on articles of impeachment',
        'It asked Nixon to resign',
      ],
      correctIndex: 2,
      rationale: 'The committee approved Article I, on obstruction of justice, by 27 to 11 on July 27. It adopted two more articles on July 29 and 30. The full House never voted.',
      citationRef: 'w3-4',
    },
    {
      id: 'w3-q3',
      question: 'What did Nixon admit on August 5, 1974?',
      options: [
        'That he had ordered the break-in',
        'That he had paid the burglars',
        'That he would not obey the Court',
        'That the June 23 tapes conflicted with some of his earlier statements',
      ],
      correctIndex: 3,
      rationale: 'He said portions of the June 23 tapes were at variance with certain of his previous statements. He did not say he ordered the break-in.',
      citationRef: 'WG11',
    },
    { id: 'w3-q4', question: 'Why did Nixon resign instead of waiting for a vote in the full House?', options: ['The Supreme Court ordered him to leave office', 'Voters had signed petitions to recall him', 'He no longer had enough support in Congress', 'The Senate had already voted to convict him'], correctIndex: 2, rationale: 'After the June 23 transcripts came out, Republican leaders met Nixon in the Oval Office. The next night he said he no longer had enough support in Congress to keep going.', citationRef: 'w3-7' },
    {
      id: 'w3-q5',
      question: 'Why was the Court’s ruling so important to ending Nixon’s presidency?',
      options: [
        'It cancelled the 1972 election results',
        'It forced him to turn over the tapes, including June 23',
        'It named a new special prosecutor',
        'It voted to impeach him',
      ],
      correctIndex: 1,
      rationale: 'The ruling left Nixon no legal way to keep the tapes secret. Twelve days later he released the June 23 transcripts.',
      citationRef: 'w3-1',
    },
    {
      id: 'w3-q6',
      question: 'In United States v. Nixon (1974), quoted above, what did the Court decide?',
      quoteId: 'WG10',
      options: [
        'The president could keep any record secret',
        'Congress could not impeach a sitting president',
        'Nixon had to turn over the tapes',
        'The tapes belonged to the Senate committee',
      ],
      correctIndex: 2,
      rationale: 'Executive privilege did not cover evidence needed in a criminal trial.',
      citationRef: 'WG10',
    },
    { id: 'w3-q7', question: 'Why did the ruling above matter beyond Nixon’s own case?', quoteId: 'WG10', options: ['It gave Congress the power to try presidents in court', 'It set a limit on executive privilege for later presidents', 'It ended the separation of powers between the branches', 'It allowed presidents to destroy any recordings they had made'], correctIndex: 1, rationale: 'The Court held that no president has an absolute privilege to withhold evidence needed in a criminal trial. Later presidents could still claim privilege, but not without limits.', citationRef: 'WG10' },
  ],
  flashcards: [
    {
      id: 'w3-fc1',
      term: 'United States v. Nixon',
      imageId: 'nixon-transcripts-1974',
      definition: 'The July 24, 1974 Supreme Court case that ordered Nixon to hand over tapes.',
      significance: 'It limited executive privilege.',
    },
    {
      id: 'w3-fc2',
      term: 'Articles of impeachment',
      definition: 'The charges the House Judiciary Committee approved in July 1974: obstruction of justice, abuse of power, and contempt of Congress.',
      significance: 'The full House never voted on them.',
    },
    {
      id: 'w3-fc3',
      term: 'August 9, 1974',
      imageId: 'ford-east-room-1974',
      definition: 'The day Nixon left office and Gerald Ford took the oath as president.',
      significance: 'The first time a president resigned.',
    },
    {
      id: 'w3-fc4',
      term: 'Gerald Ford',
      imageId: 'ford-oath-burger-1974',
      definition: 'Vice president after Agnew resigned, and president after Nixon resigned.',
      significance: 'He was the only president never elected to the presidency or vice presidency. He pardoned Nixon a month later.',
    },
  ],
};
