import { ChapterStudyData } from '@/types/study';

export const EMANCIPATION_STUDY_DATA: ChapterStudyData = {
  chapterId: 'cw-emancipation',
  bigQuestion: 'Who freed the enslaved?',
  whyItMatters: 'Emancipation turned a war to save the Union into a war that would end slavery.',
  whatYouWillLearn: ['How escapes changed army policy.', 'What the proclamation did.', 'How Black soldiers served.'],
  briefing: {
    summary:
      'Enslaved people fled to Union lines from 1861. In 1863, the Emancipation Proclamation declared people in rebel areas free. It did not end all slavery. About 179,000 Black men served in the army. They won equal pay in 1864.',
    examTakeaways: [
      'The order: it covered areas in rebellion, not the loyal border states.',
      'The change: freedom became a goal of the war.',
      'The service: Black soldiers made up about a tenth of the Union army.',
    ],
    keyTerms: [
      { id: 'contraband', term: 'Contraband of war', imageId: 'freedom-seekers-1862', definition: 'The army’s name for people who escaped to Union lines.', significance: 'It let officers refuse to return them.', examTip: 'Note that the term treated people as property.' },
      { id: 'emancipation', term: 'Emancipation Proclamation', imageId: 'emancipation-reading', definition: 'Lincoln’s 1863 order declaring people in rebel areas free.', significance: 'It made freedom a war aim.', examTip: 'It did not end all slavery.' },
      { id: 'usct', term: 'United States Colored Troops', imageId: 'colored-infantry-1864', definition: 'The army’s Black regiments, organized from 1863.', significance: 'They added many soldiers to the Union.', examTip: 'Mention unequal pay until 1864.' },
      { id: 'fifty-fourth', term: '54th Massachusetts', definition: 'A well-known Black regiment.', significance: 'It attacked Fort Wagner in 1863.', examTip: 'Use it as evidence of service.' },
    ],
  },
  quiz: [
    { id: 'cw5-q1', question: 'What did General Butler do with the three men at Fortress Monroe?', options: ['He sent them back under the law of 1850', 'He kept them as contraband of war', 'He paid their owners and then set them free at once', 'He sent them north to settle on western land'], correctIndex: 1, rationale: 'He would not return them to the Confederacy.', citationRef: 'cw5-1' },
    { id: 'cw5-q2', question: 'When did the Emancipation Proclamation take effect?', options: ['On the day the war began at Fort Sumter in 1861', 'On the day Lee surrendered to Grant in April 1865', 'On the day the 13th Amendment was ratified', 'On January 1, 1863'], correctIndex: 3, rationale: 'Lincoln issued it on New Year’s Day, 1863.', citationRef: 'CW22' },
    { id: 'cw5-q3', question: 'What was one limit of the proclamation?', options: ['It left slavery in the loyal border states', 'It did not let Black men serve in either the army or navy', 'It applied only to states that had stayed in the Union', 'It ended after one year unless Congress renewed it'], correctIndex: 0, rationale: 'It covered only areas in rebellion.', citationRef: 'cw5-2' },
    { id: 'cw5-q4', question: 'What did Douglass urge Black men to do?', options: ['Move west and claim farms under the Homestead Act', 'Wait until the war ended before asking for any rights', 'Join the fight', 'Leave the country'], correctIndex: 2, rationale: 'His appeal told them to fly to arms.', citationRef: 'CW24' },
    { id: 'cw5-q5', question: 'What unfair treatment did Black soldiers face at first?', options: ['They were not allowed to join any army unit until 1865', 'They were paid less than white soldiers', 'They could serve only in the navy and never on land', 'They had to buy their way in with a fee of $300'], correctIndex: 1, rationale: 'Congress granted equal pay in 1864.', citationRef: 'cw5-3' },
  ],
  flashcards: [
    { id: 'cw5-fc1', term: 'Emancipation', definition: 'Being set free from slavery.', significance: 'It became a war aim in 1863.' },
    { id: 'cw5-fc2', term: 'Benjamin Butler', definition: 'The general who kept escaped people at Fortress Monroe.', significance: 'His choice spread across the army.' },
    { id: 'cw5-fc3', term: 'Colored Troops', imageId: 'colored-infantry-1864', definition: 'Black regiments in the Union army.', significance: 'About 179,000 men served.' },
    { id: 'cw5-fc4', term: 'Border states', definition: 'Loyal slave states.', significance: 'The proclamation did not cover them.' },
  ],
};
