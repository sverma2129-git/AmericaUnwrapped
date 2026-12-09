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
      'The change: Black men voted and held office.',
      'The limit: the 15th Amendment did not ban taxes or tests.',
      'The split: women’s rights leaders disagreed in 1869.',
    ],
    keyTerms: [
      { id: 'rc-fifteenth', term: '15th Amendment', imageId: 'fifteenth-amendment-print', definition: 'It bars denying the vote because of race.', significance: 'It protected Black men’s vote on paper.', examTip: 'It did not give women the vote.' },
      { id: 'rc-revels', term: 'Hiram Revels', imageId: 'black-congressmen-1872', definition: 'The first African American senator.', significance: 'He took office in 1870.', examTip: 'Use him as evidence of new political roles.' },
      { id: 'rc-nwsa', term: 'National Woman Suffrage Association', definition: 'The group led by Stanton and Anthony.', significance: 'It opposed the 15th Amendment.', examTip: 'Contrast it with Lucy Stone’s group.' },
      { id: 'rc-harper', term: 'Frances Ellen Watkins Harper', imageId: 'frances-harper', definition: 'A Black poet, speaker and reformer.', significance: 'She joined claims of race and sex.', examTip: 'Quote her on rights and wrongs.' },
    ],
  },
  quiz: [
    { id: 'rc4-q1', question: 'Which party did Black voters build in the South?', options: ['The Democratic Party', 'The Whig Party', 'The Know-Nothing Party', 'The Republican Party'], correctIndex: 3, rationale: 'They built it from the ground up.', citationRef: 'rc4-1' },
    { id: 'rc4-q2', question: 'Who was the first African American senator?', options: ['Hiram Revels', 'Frederick Douglass', 'Robert Elliott', 'Joseph Rainey'], correctIndex: 0, rationale: 'He represented Mississippi from 1870.', citationRef: 'rc4-2' },
    { id: 'rc4-q3', question: 'The 15th Amendment barred denying the vote because of what?', options: ['Sex', 'Race', 'Wealth', 'Age'], correctIndex: 1, rationale: 'It named race, color and past slavery.', citationRef: 'RC11' },
    { id: 'rc4-q4', question: 'What did Harper tell the white women at the convention?', options: ['That they should give up asking for the vote', 'That only states could settle questions of rights', 'That she spoke of wrongs while they spoke of rights', 'That the war had settled every question'], correctIndex: 2, rationale: 'Black women faced harms others might not see.', citationRef: 'RC13' },
    { id: 'rc4-q5', question: 'Why did Stanton and Anthony oppose the 15th Amendment?', options: ['It left out women', 'It gave Congress power over state elections', 'It let former Confederates vote again', 'It required every voter to own property'], correctIndex: 0, rationale: 'They would not back an amendment without women.', citationRef: 'rc4-3' },
  ],
  flashcards: [
    { id: 'rc4-fc1', term: 'Suffrage', definition: 'The right to vote.', significance: 'It was at the center of Reconstruction.' },
    { id: 'rc4-fc2', term: 'State constitutional conventions', definition: 'Meetings that wrote new state constitutions.', significance: 'Black delegates took part.' },
    { id: 'rc4-fc3', term: 'Lucy Stone', definition: 'A suffrage leader who backed the 15th Amendment.', significance: 'She helped found a second suffrage group.' },
    { id: 'rc4-fc4', term: 'Poll tax', definition: 'A fee required in order to vote.', significance: 'It was later used to keep people from voting.' },
  ],
};
