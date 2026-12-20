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
      { id: 'rc-ten-percent', term: 'Ten Percent Plan', definition: 'Lincoln’s 1863 offer: a state could form a new government once one in ten of its prewar voters swore loyalty.', significance: 'It showed Lincoln wanted a quick, mild return.', examTip: 'Contrast it with the Wade-Davis Bill, which Congress passed in 1864.' },
      { id: 'rc-wade-davis', term: 'Wade-Davis Bill', definition: 'An 1864 plan from Congress that required a majority of white citizens to swear loyalty first.', significance: 'Lincoln’s pocket veto started the fight over who would lead Reconstruction.', examTip: 'A pocket veto means the president let a bill die after Congress adjourned.' },
    ],
  },
  quiz: [
    { id: 'rc2-q1', question: 'How did Johnson treat most Southerners who swore loyalty?', options: ['He sent their leaders to prison', 'He took their land for freed families', 'He pardoned most of them', 'He barred them from voting for life'], correctIndex: 2, rationale: 'His pardons let many planters and Confederate leaders return to power.', citationRef: 'rc2-1' },
    { id: 'rc2-q2', question: 'What did the Black Codes do?', options: ['They gave freed people farmland taken from planters', 'They limited how Black people could live and work', 'They opened public schools to all children', 'They gave Black men the right to vote'], correctIndex: 1, rationale: 'Mississippi’s laws required proof of a job and barred Black residents from renting farmland.', citationRef: 'rc2-2' },
    { id: 'rc2-q3', question: 'In January 1865, what did Douglass ask for Black men at the ballot box?', quoteId: 'RC07', options: ['A reading test for all voters', 'Separate elections for Black voters', 'A delay of ten years before voting', 'To be left alone to vote'], correctIndex: 3, rationale: 'He asked that Black men be allowed to vote undisturbed.', citationRef: 'RC07' },
    { id: 'rc2-q4', question: 'What reason did Johnson give for vetoing the 1866 civil rights bill?', quoteId: 'RC08', options: ['It gave the national government too much power', 'It did not go far enough to protect freed people', 'It cost too much to enforce in the courts', 'It broke a promise he made to the Senate'], correctIndex: 0, rationale: 'He called it a stride toward putting all power in the national government.', citationRef: 'RC08' },
    { id: 'rc2-q5', question: 'What did Congress do after Johnson’s veto?', options: ['It dropped the bill until 1867', 'It passed the bill over his veto', 'It asked the Court to review it first', 'It let each Southern state decide'], correctIndex: 1, rationale: 'It overrode the veto in April 1866.', citationRef: 'rc2-3' },
    { id: 'rc2-q6', question: 'This 1867 drawing shows a freedman’s labor being sold in Florida to pay a fine. Which laws made scenes like this possible?', imageId: 'selling-a-freedman-1867', options: ['The Reconstruction Acts', 'The Freedmen’s Bureau Act', 'The Black Codes', 'The Civil Rights Act of 1866'], correctIndex: 2, rationale: 'Southern Black Codes punished Black workers with fines. This shows what happened when a man could not pay.', citationRef: 'rc2-2' },
    { id: 'rc2-q7', question: 'This 1865 Mississippi law most directly aimed to', quoteId: 'RC05', options: ['give Black workers higher wages', 'keep Black workers on plantations', 'let Black workers buy farmland', 'protect Black workers from fraud'], correctIndex: 1, rationale: 'A worker who quit lost a whole year’s pay, so leaving was very costly.', citationRef: 'RC05' },
    { id: 'rc2-s1', question: 'What name is given to laws like this one?', quoteId: 'RC05', options: ['The Reconstruction Acts', 'The Enforcement Acts', 'The Black Codes', 'The Freedmen’s Laws'], correctIndex: 2, rationale: 'Southern states passed Black Codes that limited how Black people could live and work.', citationRef: 'RC05' },
    { id: 'rc2-s2', question: 'How did Congress respond to such laws?', quoteId: 'RC05', options: ['It passed a civil rights bill and overrode Johnson’s veto in 1866', 'It repealed the 13th Amendment', 'It left each state to decide', 'It ended the Freedmen’s Bureau'], correctIndex: 0, rationale: 'Congress passed a civil rights bill, Johnson vetoed it, and Congress overrode him.', citationRef: 'RC05' },
    { id: 'rc2-q8', question: 'How did the Wade-Davis Bill differ from Lincoln’s Ten Percent Plan?', options: ['It let states return as soon as they asked', 'It required a majority of white citizens to swear loyalty', 'It gave land to every freed family in the South', 'It let former Confederate leaders keep their seats in Congress'], correctIndex: 1, rationale: 'Lincoln asked for one in ten of a state’s prewar voters. Congress wanted a majority of white citizens, and Lincoln pocket vetoed its bill.', citationRef: 'rc2-5' },
  ],
  flashcards: [
    { id: 'rc2-fc1', term: 'Andrew Johnson', imageId: 'andrew-johnson-portrait', definition: 'The president after Lincoln.', significance: 'He clashed with Congress over the South.' },
    { id: 'rc2-fc2', term: 'Pardon', definition: 'Official forgiveness for an offense.', significance: 'Johnson gave thousands.' },
    { id: 'rc2-fc3', term: 'Veto', definition: 'The president’s refusal to sign a bill.', significance: 'Congress can override it.' },
    { id: 'rc2-fc4', term: 'Vagrancy rules', definition: 'Laws punishing people with no proof of work or home.', significance: 'They were used to force Black people to work.' },
  ],
};
