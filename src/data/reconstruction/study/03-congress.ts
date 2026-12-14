import { ChapterStudyData } from '@/types/study';

export const CONGRESS_STUDY_DATA: ChapterStudyData = {
  chapterId: 'rc-congress',
  bigQuestion: 'How did Congress remake citizenship?',
  whyItMatters: 'The 14th Amendment still shapes rights today.',
  whatYouWillLearn: ['What the 14th Amendment says.', 'How army districts worked.', 'Why Johnson was impeached.'],
  briefing: {
    summary:
      'After attacks on Black communities in 1866, Congress wrote the 14th Amendment. It gave citizenship and equal protection. The 1867 Reconstruction Acts set up army districts and required Black male voting. Johnson was impeached and survived by one vote.',
    examTakeaways: [
      'The amendment: citizenship and equal protection.',
      'The acts: five army districts and new state constitutions.',
      'The trial: Johnson stayed in office by one vote.',
    ],
    keyTerms: [
      { id: 'rc-fourteenth', term: '14th Amendment', definition: 'The amendment granting citizenship and equal protection.', significance: 'It limits what states may do.', examTip: 'Link it to Dred Scott.' },
      { id: 'rc-radicals', term: 'Radical Republicans', imageId: 'thaddeus-stevens', definition: 'Republicans who wanted deep change in the South.', significance: 'They pushed for Black voting.', examTip: 'Thaddeus Stevens is a good example.' },
      { id: 'rc-recon-acts', term: 'Reconstruction Acts', definition: '1867 laws that put the South under army districts.', significance: 'They required Black male voting.', examTip: 'Call this Congressional Reconstruction.' },
      { id: 'rc-impeach', term: 'Impeachment', imageId: 'impeachment-trial-1868', definition: 'The House charging an official with wrongdoing.', significance: 'Johnson was the first president to face it.', examTip: 'The House impeaches; the Senate holds the trial.' },
    ],
  },
  quiz: [
    { id: 'rc3-q1', question: 'What happened in Memphis in 1866?', options: ['Black voters elected a new mayor', 'The army sold land to freed families', 'White mobs attacked Black residents', 'Union veterans held a peace rally'], correctIndex: 2, rationale: 'Dozens died and churches and schools burned.', citationRef: 'rc3-1' },
    { id: 'rc3-q2', question: 'Under the 14th Amendment, who became citizens?', quoteId: 'RC09', options: ['People born or naturalized in the United States', 'Only men who had served in the Union army', 'Only people whose parents were already citizens of a state', 'Only people born in the Northern states'], correctIndex: 0, rationale: 'Anyone born or naturalized here, and subject to its laws, became a citizen.', citationRef: 'RC09' },
    { id: 'rc3-q3', question: 'Under the 14th Amendment, what must every state give to each person?', options: ['The right to vote for all men', 'Forty acres for each family', 'Free public schooling', 'Equal protection of the laws'], correctIndex: 3, rationale: 'The vote came with the 15th Amendment, and it covered only men.', citationRef: 'RC10' },
    { id: 'rc3-q4', question: 'What did the Reconstruction Acts require of Southern states?', options: ['Pay the Union’s war debt', 'Let Black men vote', 'Ban all former Confederates', 'Accept Johnson’s plan'], correctIndex: 1, rationale: 'New state governments had to let Black men vote.', citationRef: 'rc3-2' },
    { id: 'rc3-q5', question: 'How did Johnson’s Senate trial end?', options: ['He was removed by a wide margin', 'He resigned before the vote', 'He stayed in office by one vote', 'The House dropped the charges'], correctIndex: 2, rationale: 'The vote was 35 to 19, one short of two thirds.', citationRef: 'rc3-3' },
    { id: 'rc3-q6', question: 'This drawing shows the Senate trying President Johnson in 1868. What set off his impeachment?', imageId: 'impeachment-trial-1868', options: ['He vetoed the 14th Amendment', 'He pardoned Jefferson Davis', 'He ordered all federal troops to leave the South', 'He fired his secretary of war, Edwin Stanton'], correctIndex: 3, rationale: 'He fired Stanton despite the Tenure of Office Act. Presidents cannot veto amendments.', citationRef: 'rc3-3' },
    { id: 'rc3-q7', question: 'How did Congress’s plan for the South differ from Johnson’s?', options: ['It required the South to protect Black rights', 'It pardoned Confederate leaders more quickly', 'It left voting rules to the Southern states', 'It closed the Freedmen’s Bureau and sent the army home'], correctIndex: 0, rationale: 'Congress required new state governments, Black voting and the 14th Amendment.', citationRef: 'rc3-2' },
  ],
  flashcards: [
    { id: 'rc3-fc1', term: 'Equal protection', definition: 'The rule that states must treat people equally under law.', significance: 'It became the basis for later civil rights cases.' },
    { id: 'rc3-fc2', term: 'Thaddeus Stevens', imageId: 'thaddeus-stevens', definition: 'A Radical Republican leader in the House.', significance: 'He pushed the Reconstruction Acts.' },
    { id: 'rc3-fc3', term: 'Tenure of Office Act', definition: 'A law limiting whom the president could fire.', significance: 'Breaking it led to impeachment.' },
    { id: 'rc3-fc4', term: 'Edwin Stanton', definition: 'The secretary of war Johnson fired.', significance: 'His firing set off the crisis.' },
  ],
};
