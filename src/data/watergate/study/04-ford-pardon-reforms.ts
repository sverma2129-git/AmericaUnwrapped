import { ChapterStudyData } from '@/types/study';

export const FORD_REFORMS_STUDY_DATA: ChapterStudyData = {
  chapterId: 'watergate-ford-reforms',
  bigQuestion: 'Did the reforms rebuild trust?',
  whyItMatters:
    'Ford’s pardon and Congress’s new limits on the presidency show two answers to Watergate: move on, or add rules. Trust in government stayed low either way.',
  whatYouWillLearn: [
    'Why Ford pardoned Nixon on September 8, 1974, and what the pardon covered.',
    'What Congress passed after Watergate: the War Powers Resolution, campaign finance and ethics laws, and the Church Committee.',
    'How Carter beat Ford in 1976.',
  ],
  briefing: {
    summary:
      'Gerald Ford became president on August 9, 1974, and pardoned Richard Nixon on September 8. The pardon covered any federal offenses Nixon may have committed from 1969 to 1974. Congress passed the War Powers Resolution in 1973, campaign finance rules in 1974 and the Ethics in Government Act in 1978. The Church Committee reported on abuses by intelligence agencies in 1976. Carter beat Ford that year.',
    examTakeaways: [
      'The pardon: Ford said a fair trial could not begin for a year or more, and called the pardon a matter of conscience.',
      'The reforms: Congress limited troop deployments, campaign money and secret agency abuses.',
      'The vote: Carter won 297 electoral votes to Ford’s 240 in 1976.',
    ],
    keyTerms: [
      {
        id: 'pardon',
        term: 'Pardon of Nixon',
        imageId: 'ford-pardon-signing-1974',
        definition: 'A presidential order forgiving a person for federal offenses. Ford’s covered offenses Nixon “may have committed” from January 20, 1969 through August 9, 1974.',
        significance: 'Nixon was never charged or tried.',
        examTip: 'Be ready to give both sides: a fresh start, or a president escaping a trial.',
      },
      {
        id: 'war-powers',
        term: 'War Powers Resolution (1973)',
        definition: 'A law that requires the president to report to Congress within 48 hours of sending troops into hostilities. After 60 days, troops must come home unless Congress approves.',
        significance: 'It was Congress’s answer to presidents’ use of war powers in Vietnam.',
        examTip: 'Link it to the Gulf of Tonkin Resolution of 1964.',
      },
      {
        id: 'church-committee',
        term: 'Church Committee',
        definition: 'A Senate committee, led by Frank Church, that investigated the CIA, FBI and NSA. It reported in 1976.',
        significance: 'It led to a permanent Senate Select Committee on Intelligence and, in 1978, the Foreign Intelligence Surveillance Act.',
        examTip: 'Use it as an example of Congress checking the executive branch.',
      },
      {
        id: 'fec',
        term: 'Federal Election Commission',
        definition: 'The agency created by the 1974 amendments to the Federal Election Campaign Act to enforce limits on campaign money.',
        significance: 'It was a Watergate-era reform of how campaigns raise money.',
        examTip: 'Pair it with the Ethics in Government Act of 1978.',
      },
    ],
  },
  quiz: [
    { id: 'w4-q1', question: 'Ford’s first words as president were that the long national nightmare was over. What did he mean?', options: ['The scandal that drove Nixon out was over', 'The war in Vietnam had finally come to an end that day', 'The oil embargo against the United States was lifted', 'The economy had recovered from a long recession at last'], correctIndex: 0, rationale: 'Ford took office the day Nixon resigned. He was telling Americans that the crisis over the cover-up and the tapes had ended with a new president.', citationRef: 'WG17' },
    {
      id: 'w4-q2',
      question: 'What did Ford’s Proclamation 4311 do?',
      options: [
        'It named a special prosecutor for Nixon',
        'It ended the Senate Watergate hearings',
        'It cancelled the 1976 election',
        'It pardoned Nixon for offenses he may have committed from 1969 to 1974',
      ],
      correctIndex: 3,
      rationale: 'The proclamation, signed September 8, 1974, gave Nixon a full, free and absolute pardon. Nixon had not been charged.',
      citationRef: 'WG14',
    },
    {
      id: 'w4-q3',
      question: 'What does the War Powers Resolution require of a president who sends troops into hostilities?',
      options: [
        'A report to Congress within 48 hours',
        'A vote by the Senate before any deployment',
        'A treaty with the nation involved',
        'Approval from the Supreme Court',
      ],
      correctIndex: 0,
      rationale: 'The resolution requires a written report to the Speaker of the House and the Senate’s president pro tempore within 48 hours.',
      citationRef: 'WG19',
    },
    { id: 'w4-q4', question: 'Why did Jimmy Carter, a former governor of Georgia, win the 1976 election?', options: ['He promised to pardon Nixon if elected', 'He had served as vice president under Johnson', 'Distrustful voters wanted an honest outsider', 'Ford had ended the draft and lost the military vote'], correctIndex: 2, rationale: 'Trust in the government in Washington had fallen from 77 percent in 1964 to 36 percent in 1974. Carter ran on his own honesty, and his clean image stood in sharp contrast to Nixon.', citationRef: 'w4-6' },
    {
      id: 'w4-q5',
      question: 'Why did the Church Committee matter?',
      options: [
        'It exposed abuses by intelligence agencies and led to new oversight',
        'It impeached President Ford',
        'It created the Federal Election Commission',
        'It ordered Nixon to hand over his tapes',
      ],
      correctIndex: 0,
      rationale: 'The committee found abuses by the CIA, FBI and NSA. The Senate then created a permanent intelligence committee.',
      citationRef: 'w4-2',
    },
    {
      id: 'w4-q6',
      question: 'The 1973 law quoted above most directly aimed to',
      quoteId: 'WG19',
      options: [
        'end the draft and create an all-volunteer army',
        'give the president broad new powers to make war',
        'ban every covert operation the CIA ran abroad',
        'limit a president’s power to send troops into combat',
      ],
      correctIndex: 3,
      rationale: 'The War Powers Resolution made the president report to Congress within 48 hours.',
      citationRef: 'WG19',
    },
    { id: 'w4-q7', question: 'What did the pardon above mean for Nixon?', quoteId: 'WG14', options: ['He could run for president again in 1976', 'He had to repay the government for the tapes', 'He would serve a short term in a federal prison', 'He would never stand trial for Watergate'], correctIndex: 3, rationale: 'The pardon covered any federal offense Nixon may have committed in office. He never faced a trial and never had to admit what he had done.', citationRef: 'WG14' },
    { id: 'w4-s1', question: 'What period did the pardon cover?', quoteId: 'WG14', options: ['Only the night of the break-in', 'Only the 1972 campaign', 'Every crime before 1969', 'Nixon’s time in office, January 1969 to August 1974'], correctIndex: 3, rationale: 'The pardon covered offenses from January 20, 1969 through August 9, 1974.', citationRef: 'WG14' },
    { id: 'w4-q8', question: 'How did the pardon affect Ford politically?', quoteId: 'WG14', options: ['It won him wide praise and an easy victory in the 1976 race', 'It had no effect, since few voters heard of it', 'It led the House to open impeachment hearings on him', 'It became a burden that followed him into the 1976 race'], correctIndex: 3, rationale: 'Democrats won big gains in the congressional elections that fall, and the pardon followed Ford into 1976. He lost a close race to Jimmy Carter.', citationRef: 'WG14' },
  ],
  flashcards: [
    {
      id: 'w4-fc1',
      term: 'Nixon pardon',
      imageId: 'ford-pardon-signing-1974',
      definition: 'The September 8, 1974 order by which Ford forgave Nixon for any federal offenses he may have committed from 1969 to 1974.',
      significance: 'Many Americans argued over whether it was right.',
    },
    {
      id: 'w4-fc2',
      term: 'War Powers Resolution',
      definition: 'A 1973 law making the president report to Congress within 48 hours of sending troops into hostilities.',
      significance: 'It was meant to limit presidents’ war power.',
    },
    {
      id: 'w4-fc3',
      term: 'Church Committee',
      definition: 'A Senate committee that reported in 1976 on abuses by the CIA, FBI and NSA.',
      significance: 'It led to permanent oversight of intelligence agencies.',
    },
    {
      id: 'w4-fc4',
      term: 'Election of 1976',
      definition: 'Carter beat Ford, 297 electoral votes to 240.',
      significance: 'A Washington State elector voted for Ronald Reagan.',
    },
  ],
};
