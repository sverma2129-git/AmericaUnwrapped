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
    { id: 'rc3-q1', question: 'What happened in Memphis in 1866?', options: ['Black voters elected the first Black senator', 'The army ran a land sale for freed families', 'White mobs attacked Black residents', 'Johnson signed a treaty'], correctIndex: 2, rationale: 'Dozens died, and churches and schools burned.', citationRef: 'rc3-1' },
    { id: 'rc3-q2', question: 'Under the 14th Amendment, who became citizens?', options: ['People born or naturalized here', 'Only people who owned land before the war', 'Only men who had served in the Union army', 'Only people born in the northern states'], correctIndex: 0, rationale: 'Section 1 sets a national rule.', citationRef: 'RC09' },
    { id: 'rc3-q3', question: 'What must every state give to each person?', options: ['A farm of forty acres', 'A seat on a jury every year', 'Free travel on its railroads', 'Equal protection of the laws'], correctIndex: 3, rationale: 'This clause limits unfair state laws.', citationRef: 'RC10' },
    { id: 'rc3-q4', question: 'What did the Reconstruction Acts require of Southern states?', options: ['To pay the whole cost of the war in gold', 'To let Black men vote', 'To give up their borders', 'To elect Johnson to a second full term'], correctIndex: 1, rationale: 'States also had to approve the 14th Amendment.', citationRef: 'rc3-2' },
    { id: 'rc3-q5', question: 'How did Johnson’s Senate trial end?', options: ['He was removed by a wide margin', 'He resigned before the vote was taken', 'He stayed in office by one vote', 'The Senate refused to hold any trial'], correctIndex: 2, rationale: 'The vote was one short of two thirds.', citationRef: 'rc3-3' },
  ],
  flashcards: [
    { id: 'rc3-fc1', term: 'Equal protection', definition: 'The rule that states must treat people equally under law.', significance: 'It became the basis for later civil rights cases.' },
    { id: 'rc3-fc2', term: 'Thaddeus Stevens', imageId: 'thaddeus-stevens', definition: 'A Radical Republican leader in the House.', significance: 'He pushed the Reconstruction Acts.' },
    { id: 'rc3-fc3', term: 'Tenure of Office Act', definition: 'A law limiting whom the president could fire.', significance: 'Breaking it led to impeachment.' },
    { id: 'rc3-fc4', term: 'Edwin Stanton', definition: 'The secretary of war Johnson fired.', significance: 'His firing set off the crisis.' },
  ],
};
