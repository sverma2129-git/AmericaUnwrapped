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
      'The order: it freed people in areas still in rebellion, but not in the loyal border states.',
      'The change: freedom became a goal of the war, and Black men could join the army.',
      'The service: about 179,000 Black men served, and they were paid less than white soldiers until 1864.',
    ],
    keyTerms: [
      { id: 'contraband', term: 'Contraband of war', imageId: 'freedom-seekers-1862', definition: 'The army’s name for people who escaped slavery and reached Union lines.', significance: 'It let officers refuse to send them back, and thousands more followed.', examTip: 'Point out that the word still treated people as property.' },
      { id: 'emancipation', term: 'Emancipation Proclamation', imageId: 'emancipation-reading', definition: 'Lincoln’s order of January 1, 1863, which declared people in rebel areas free.', significance: 'It made freedom a goal of the war and let Black men join the army.', examTip: 'Know its limits: it left out the loyal border states, and the 13th Amendment ended slavery.' },
      { id: 'usct', term: 'United States Colored Troops', imageId: 'colored-infantry-1864', definition: 'The Union army’s Black regiments, organized from 1863.', significance: 'About 179,000 Black men served, and nearly 40,000 of them died.', examTip: 'Mention unequal pay, which Congress ended in June 1864 after soldiers protested.' },
      { id: 'fifty-fourth', term: '54th Massachusetts', definition: 'A well-known Black regiment that led the attack on Fort Wagner in July 1863.', significance: 'Its courage helped answer people who said Black men would not fight.', examTip: 'Use it as evidence that Black soldiers fought for freedom and citizenship.' },
    ],
  },
  quiz: [
    { id: 'cw5-q1', question: 'What did General Butler do with the three men who escaped to Fortress Monroe?', options: ['He returned them under the 1850 law', 'He kept them as contraband of war', 'He paid their owners for their freedom', 'He sent them to a colony in Liberia'], correctIndex: 1, rationale: 'He would not return them to the Confederacy.', citationRef: 'cw5-1' },
    { id: 'cw5-q2', question: 'When did the Emancipation Proclamation take effect?', options: ['September 22, 1862', 'July 4, 1863', 'December 6, 1865', 'January 1, 1863'], correctIndex: 3, rationale: 'Lincoln announced it in September 1862 and it took effect on New Year’s Day, 1863. December 6, 1865, is when the 13th Amendment was ratified.', citationRef: 'CW22' },
    { id: 'cw5-q3', question: 'What was one limit of the proclamation?', options: ['It left slavery alone in the loyal border states', 'It freed enslaved people only in the Union states', 'It paid owners for each person who was freed', 'It ended after a year unless Congress renewed it'], correctIndex: 0, rationale: 'Lincoln used his war powers, so the order covered only places in rebellion. He also didn’t want to push loyal slave states such as Kentucky toward the Confederacy.', citationRef: 'cw5-2' },
    { id: 'cw5-q4', question: 'In March 1863, what did Frederick Douglass urge Black men to do?', quoteId: 'CW24', options: ['Wait until the war was over', 'Leave for Canada or Haiti', 'Join the Union army and fight', 'Refuse to serve without equal pay'], correctIndex: 2, rationale: 'His appeal told them to fly to arms.', citationRef: 'CW24' },
    { id: 'cw5-s1', question: 'About how many Black men served in the Union army?', quoteId: 'CW24', options: ['About 18,000', 'About 79,000', 'About 179,000', 'About 1,790,000'], correctIndex: 2, rationale: 'About 179,000 Black men served in the army.', citationRef: 'CW24' },
    { id: 'cw5-s2', question: 'Which change in 1864 answered a complaint Black soldiers had raised?', quoteId: 'CW24', options: ['They were allowed to vote', 'Congress granted equal pay', 'They were freed from the draft', 'They were given land'], correctIndex: 1, rationale: 'Black soldiers had been paid less than white soldiers, and Congress granted equal pay in 1864.', citationRef: 'CW24' },
    { id: 'cw5-q5', question: 'What unfair treatment did Black soldiers face at first?', options: ['They could serve only in the navy at first', 'They were paid less than white soldiers', 'They had to pay $300 to join the army', 'They were kept out of all combat duty'], correctIndex: 1, rationale: 'Black soldiers faced the same danger for less money, and some refused their pay in protest. Congress granted them equal pay in 1864.', citationRef: 'cw5-3' },
    { id: 'cw5-q6', question: 'Douglass wrote the line above in 1863. What did he mean?', quoteId: 'CW25', options: ['The war was nearly won, so slavery had already ended everywhere', 'Black soldiers would soon be released from prison', 'The Union army had failed to free anyone', 'The proclamation had begun freedom but not finished it'], correctIndex: 3, rationale: 'The proclamation opened a path to freedom, but slavery still stood in the border states and wherever the Union army had not reached.', citationRef: 'cw5-2' },
    { id: 'cw5-q7', question: 'This 1862 photograph shows people who escaped slavery to Union lines in Virginia. How did escapes like theirs affect the war?', imageId: 'freedom-seekers-1862', options: ['They led the Confederacy to free its enslaved people at once', 'They had little effect until the war ended', 'They pushed the Union toward making freedom a war aim', 'They caused the Union to close its lines to refugees'], correctIndex: 2, rationale: 'Each escape weakened the South and forced Union leaders to decide what freedom meant.', citationRef: 'cw5-1' },
  ],
  flashcards: [
    { id: 'cw5-fc1', term: 'Emancipation', definition: 'Being set free from slavery.', significance: 'It became a goal of the war in 1863.' },
    { id: 'cw5-fc2', term: 'Benjamin Butler', definition: 'The Union general who refused to send back people who escaped to Fortress Monroe.', significance: 'Other officers followed Butler’s choice, and thousands of people reached freedom.' },
    { id: 'cw5-fc3', term: 'Colored Troops', imageId: 'colored-infantry-1864', definition: 'Black regiments in the Union army.', significance: 'About one Union soldier in ten was Black.' },
    { id: 'cw5-fc4', term: 'Border states', definition: 'Slave states that stayed loyal to the Union.', significance: 'Lincoln’s proclamation did not free people held there.' },
  ],
};
