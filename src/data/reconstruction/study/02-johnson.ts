import { ChapterStudyData } from '@/types/study';

export const JOHNSON_STUDY_DATA: ChapterStudyData = {
  chapterId: 'rc-johnson',
  bigQuestion: 'Who should decide how the South came back?',
  whyItMatters: 'The fight between Johnson and Congress set the course of Reconstruction.',
  whatYouWillLearn: ['How Johnson’s plan worked.', 'What the Black Codes did.', 'Why Congress overrode a veto.'],
  briefing: {
    summary:
      'Johnson let Southern states return quickly and pardoned thousands. The new governments passed Black Codes that limited work and movement. Congress passed a civil rights bill. Johnson vetoed it, and Congress overrode him in 1866.',
    examTakeaways: [
      'The plan: easy pardons and a fast return.',
      'The reaction: Black Codes tied workers to employers.',
      'The clash: Congress overrode Johnson’s veto.',
    ],
    keyTerms: [
      { id: 'rc-presidential', term: 'Presidential Reconstruction', imageId: 'andrew-johnson-portrait', definition: 'Johnson’s plan to restore Southern states on easy terms.', significance: 'It put many old leaders back in power.', examTip: 'Contrast it with the plan Congress passed in 1867.' },
      { id: 'rc-black-codes', term: 'Black Codes', imageId: 'selling-a-freedman-1867', definition: 'Southern laws of 1865 and 1866 that limited Black freedom.', significance: 'They pushed Congress to act.', examTip: 'Give one rule, such as losing pay for quitting.' },
      { id: 'rc-civil-rights-66', term: 'Civil Rights Act of 1866', definition: 'A law making people born in the country citizens.', significance: 'It passed over a veto.', examTip: 'American Indians were left out.' },
      { id: 'rc-override', term: 'Override', definition: 'Passing a bill again with two thirds of each house after a veto.', significance: 'It let Congress beat the president.', examTip: 'Use 1866 as the example.' },
    ],
  },
  quiz: [
    { id: 'rc2-q1', question: 'How did Johnson treat most Southerners who swore loyalty?', options: ['He pardoned them', 'He sent them to prison for several years', 'He took away their right to vote for life', 'He made them move to the West'], correctIndex: 0, rationale: 'A pardon restored their rights.', citationRef: 'rc2-1' },
    { id: 'rc2-q2', question: 'What did the Black Codes do?', options: ['Gave freed people free land in every state', 'Opened public schools to all children', 'Limited how Black people could work', 'Ended slavery'], correctIndex: 2, rationale: 'They tied workers to employers and limited renting.', citationRef: 'rc2-2' },
    { id: 'rc2-q3', question: 'What did Douglass want for Black men at the ballot box?', options: ['A reading test before they could vote', 'To be left alone to vote', 'A separate election held on another day', 'No vote for ten years'], correctIndex: 1, rationale: 'He said not to disturb them.', citationRef: 'RC07' },
    { id: 'rc2-q4', question: 'Why did Johnson veto the civil rights bill?', options: ['He wanted it to cover more people than it did', 'He said it cost too much to run the courts', 'He was waiting for the next election to pass', 'He said it gave the nation too much power'], correctIndex: 3, rationale: 'He called it a stride toward centralization.', citationRef: 'RC08' },
    { id: 'rc2-q5', question: 'What did Congress do after the veto?', options: ['It dropped the bill', 'It passed the bill again over his veto', 'It asked the Supreme Court to rewrite it', 'It sent the question to the Southern states'], correctIndex: 1, rationale: 'This is called an override.', citationRef: 'rc2-3' },
  ],
  flashcards: [
    { id: 'rc2-fc1', term: 'Andrew Johnson', imageId: 'andrew-johnson-portrait', definition: 'The president after Lincoln.', significance: 'He clashed with Congress over the South.' },
    { id: 'rc2-fc2', term: 'Pardon', definition: 'Official forgiveness for an offense.', significance: 'Johnson gave thousands.' },
    { id: 'rc2-fc3', term: 'Veto', definition: 'The president’s refusal to sign a bill.', significance: 'Congress can override it.' },
    { id: 'rc2-fc4', term: 'Vagrancy rules', definition: 'Laws punishing people with no proof of work or home.', significance: 'They were used to force Black people to work.' },
  ],
};
