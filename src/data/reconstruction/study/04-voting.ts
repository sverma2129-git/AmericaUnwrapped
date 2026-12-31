import { ChapterStudyData } from '@/types/study';

export const VOTING_STUDY_DATA: ChapterStudyData = {
  chapterId: 'rc-voting',
  bigQuestion: 'Who got a voice in government?',
  whyItMatters: 'For the first time, large numbers of Black men voted and held office.',
  whatYouWillLearn: ['How Black men took part.', 'What the 15th Amendment did.', 'Why suffragists split.'],
  briefing: {
    summary:
      'Black men voted from 1867 and about 2,000 held office by 1877. Hiram Revels was the first Black senator. The 15th Amendment barred denying the vote because of race. It left out women, and the suffrage movement split in 1869.',
    examTakeaways: [
      'The change: Black men voted, helped write state constitutions and served in Congress.',
      'The limit: the 15th Amendment did not ban poll taxes or reading tests, which states used later.',
      'The split: women’s rights leaders divided in 1869 over an amendment that left women out.',
    ],
    keyTerms: [
      { id: 'rc-fifteenth', term: '15th Amendment', imageId: 'fifteenth-amendment-print', definition: 'The 1870 amendment that says states can’t deny the vote because of race.', significance: 'Black men across the country now had the right to vote on paper.', examTip: 'Know the gaps: it left out women and didn’t ban poll taxes or literacy tests.' },
      { id: 'rc-revels', term: 'Hiram Revels', imageId: 'black-congressmen-1872', definition: 'The first African American senator, from Mississippi.', significance: 'Revels took office in 1870, and more than a thousand Black men held state offices in these years.', examTip: 'Use Revels as evidence that Reconstruction changed who held power.' },
      { id: 'rc-nwsa', term: 'National Woman Suffrage Association', definition: 'A women’s group led by Elizabeth Cady Stanton and Susan B. Anthony, formed in 1869.', significance: 'It opposed the 15th Amendment because the amendment left women out.', examTip: 'Contrast it with Lucy Stone’s group, which supported the amendment.' },
      { id: 'rc-harper', term: 'Frances Ellen Watkins Harper', imageId: 'frances-harper', definition: 'A Black poet and speaker who worked for the rights of both Black people and women.', significance: 'Harper told white women that Black women faced wrongs they didn’t understand.', examTip: 'Use Harper to show that the fight over the vote was about race and sex together.' },
    ],
  },
  quiz: [
    { id: 'rc4-q1', question: 'Which party did Black voters build in the South?', options: ['The Democratic Party', 'The Republican Party', 'The People’s Party', 'The Liberal Republicans'], correctIndex: 1, rationale: 'Black voters were the base of the Republican Party in the South.', citationRef: 'rc4-1' },
    { id: 'rc4-q2', question: 'Who was the first African American senator?', options: ['Blanche K. Bruce', 'Robert Smalls', 'Hiram Revels', 'Joseph Rainey'], correctIndex: 2, rationale: 'Revels took his seat in 1870. Bruce was the second Black senator, and Rainey was the first Black member of the House.', citationRef: 'rc4-2' },
    { id: 'rc4-q3', question: 'The 15th Amendment barred denying the vote because of what?', quoteId: 'RC11', options: ['Race, color or past slavery', 'Sex or marital status', 'Being unable to read or write', 'Owning no property'], correctIndex: 0, rationale: 'It left out sex, so women still could not vote. It also did not ban literacy tests.', citationRef: 'RC11' },
    { id: 'rc4-s1', question: 'Who was still left out by this amendment?', quoteId: 'RC11', options: ['Black men', 'Women', 'Former Confederates', 'Union veterans'], correctIndex: 1, rationale: 'It said nothing about sex, so women could not yet vote, and the suffrage movement split in 1869.', citationRef: 'RC11' },
    { id: 'rc4-s2', question: 'What did the amendment help make possible in the South?', quoteId: 'RC11', options: ['The end of the Republican Party', 'About 2,000 Black men holding office by 1877', 'The return of the Black Codes', 'Federal land for freed families'], correctIndex: 1, rationale: 'Black men voted from 1867 and many held office, including Hiram Revels, the first Black senator.', citationRef: 'RC11' },
    { id: 'rc4-q4', question: 'What did Frances Harper mean by the words above?', quoteId: 'RC13', options: ['Women should stop asking for the right to vote', 'Only the states could settle questions of rights', 'The war had already settled every question of rights', 'Black women faced harms that white women overlooked'], correctIndex: 3, rationale: 'She spoke of the wrongs Black women suffered, not only rights they lacked.', citationRef: 'RC13' },
    { id: 'rc4-q5', question: 'Why did Stanton and Anthony oppose the 15th Amendment?', options: ['It let former Confederates vote again', 'It left women out', 'It gave Congress control of elections', 'It required voters to own property'], correctIndex: 1, rationale: 'Stanton also used racist arguments against Black men voting before educated white women.', citationRef: 'rc4-3' },
    { id: 'rc4-q6', question: 'This 1872 print shows the first Black members of Congress. What made their election possible?', imageId: 'black-congressmen-1872', options: ['A Supreme Court ruling in 1857', 'The end of the Freedmen’s Bureau', 'Black men’s new right to vote in the South', 'A deal between the two parties after the 1876 election'], correctIndex: 2, rationale: 'Black men voted under the Reconstruction Acts and the 15th Amendment.', citationRef: 'rc4-1' },
    { id: 'rc4-q7', question: 'Why did the 15th Amendment split the women’s movement?', options: ['Leaders split over backing a vote for Black men first', 'Most women opposed voting rights for anyone', 'Lucy Stone wanted women to win the vote before Black men did', 'Congress had already given women the vote'], correctIndex: 0, rationale: 'Stone’s group backed the amendment. Stanton and Anthony fought it.', citationRef: 'rc4-3' },
  ],
  flashcards: [
    { id: 'rc4-fc1', term: 'Suffrage', definition: 'The right to vote.', significance: 'Black men won it during Reconstruction, and women had to wait until 1920.' },
    { id: 'rc4-fc2', term: 'State constitutional conventions', definition: 'Meetings that wrote new plans of government for Southern states.', significance: 'Black delegates took part in 1868, and the new constitutions set up public schools.' },
    { id: 'rc4-fc3', term: 'Lucy Stone', definition: 'A women’s rights leader who supported the 15th Amendment.', significance: 'Stone helped found a second suffrage group after the movement split in 1869.' },
    { id: 'rc4-fc4', term: 'Poll tax', definition: 'A fee a person must pay in order to vote.', significance: 'The 15th Amendment didn’t ban it, and Southern states later used it against Black voters.' },
  ],
};
