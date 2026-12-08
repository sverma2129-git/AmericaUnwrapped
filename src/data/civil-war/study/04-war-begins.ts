import { ChapterStudyData } from '@/types/study';

export const WAR_BEGINS_STUDY_DATA: ChapterStudyData = {
  chapterId: 'cw-war-begins',
  bigQuestion: 'What was each side fighting for at the start?',
  whyItMatters: 'The war’s first goals were narrower than the ones it ended with.',
  whatYouWillLearn: ['How the war began.', 'Why it did not end quickly.', 'What Lincoln said the goal was.'],
  briefing: {
    summary:
      'The Confederacy fired on Fort Sumter in April 1861. Lincoln called for troops, and more states left. The South won at Bull Run. Shiloh and Antietam brought terrible losses in 1862. Lincoln said saving the Union came first.',
    examTakeaways: [
      'The start: Confederate guns opened fire on Fort Sumter.',
      'The balance: the North had more people and industry.',
      'The aim: at first, the Union fought to restore the country.',
    ],
    keyTerms: [
      { id: 'fort-sumter', term: 'Fort Sumter', imageId: 'fort-sumter-1861', definition: 'A federal fort in Charleston harbor.', significance: 'The war began there.', examTip: 'The date is April 1861.' },
      { id: 'bull-run', term: 'First Battle of Bull Run', definition: 'The first major battle, in Virginia.', significance: 'A Confederate win ended hopes of a short war.', examTip: 'Also called First Manassas.' },
      { id: 'antietam', term: 'Antietam', definition: 'A September 1862 battle in Maryland.', significance: 'It ended Lee’s invasion.', examTip: 'Lincoln used it as the moment to announce emancipation.' },
      { id: 'border-states', term: 'Border states', definition: 'Slave states that stayed in the Union.', significance: 'Lincoln needed to keep them loyal.', examTip: 'Use them to explain his caution.' },
    ],
  },
  quiz: [
    { id: 'cw4-q1', question: 'What did Lincoln do after Fort Sumter fell?', options: ['He agreed to let the seven states leave in peace', 'He moved the government to New York for safety', 'He asked Britain to settle the dispute for both sides', 'He called for 75,000 militia'], correctIndex: 3, rationale: 'His April 15 proclamation called up the militia.', citationRef: 'CW17' },
    { id: 'cw4-q2', question: 'What did Lincoln mean by a people’s contest?', options: ['A test of whether government by the people could last', 'A vote in each state on whether to remain in the Union', 'A war to be fought only by volunteers and never by draft', 'A race to settle the western lands with free farmers'], correctIndex: 0, rationale: 'He linked the war to self-government.', citationRef: 'CW18' },
    { id: 'cw4-q3', question: 'What did Bull Run show?', options: ['That the Confederate army would collapse within weeks', 'That the war would be long', 'That neither side was willing to fight in Virginia', 'That the navy would decide the war on its own'], correctIndex: 1, rationale: 'Both sides saw it would be long and bloody.', citationRef: 'cw4-1' },
    { id: 'cw4-q4', question: 'What happened at Antietam?', options: ['Lee captured Washington and held it for a month', 'Grant forced the surrender of Vicksburg after a siege', 'Lee’s invasion was ended', 'The navy sank a fleet'], correctIndex: 2, rationale: 'It ended the invasion of Maryland at great cost.', citationRef: 'cw4-3' },
    { id: 'cw4-q5', question: 'What did Lincoln tell Greeley came first?', options: ['Ending slavery everywhere at once', 'Winning the next election for his party', 'Opening the western lands to new farms', 'Saving the Union'], correctIndex: 3, rationale: 'He called it his paramount object.', citationRef: 'CW20' },
  ],
  flashcards: [
    { id: 'cw4-fc1', term: 'Fort Sumter', imageId: 'fort-sumter-1861', definition: 'Where the first shots were fired.', significance: 'It began the war.' },
    { id: 'cw4-fc2', term: 'Jefferson Davis', definition: 'The Confederate president.', significance: 'He led the South through the war.' },
    { id: 'cw4-fc3', term: 'Shiloh', definition: 'An April 1862 battle in Tennessee.', significance: 'Its losses shocked both sides.' },
    { id: 'cw4-fc4', term: 'Casualties', definition: 'Killed, wounded, captured and missing.', significance: 'The word does not mean deaths alone.' },
  ],
};
