import { ChapterStudyData } from '@/types/study';

export const TURNING_POINT_STUDY_DATA: ChapterStudyData = {
  chapterId: 'cw-turning-point',
  bigQuestion: 'When did the war turn, and who paid for it at home?',
  whyItMatters: 'The summer of 1863 shows victory on the battlefield and anger in the streets at once.',
  whatYouWillLearn: ['What happened at Gettysburg and Vicksburg.', 'Why the draft caused riots.', 'What Lincoln said at Gettysburg.'],
  briefing: {
    summary:
      'In July 1863, the Union won at Gettysburg and took Vicksburg. The draft set off riots in New York. Women took on new work and cared for the wounded. In November, Lincoln gave the Gettysburg Address.',
    examTakeaways: [
      'The east: Lee lost at Gettysburg in July 1863 and never invaded the North again.',
      'The west: Vicksburg fell a day later, which gave the Union the whole Mississippi River.',
      'The meaning: at Gettysburg, Lincoln tied the war to liberty and equality.',
    ],
    keyTerms: [
      { id: 'gettysburg', term: 'Gettysburg', imageId: 'gettysburg-dead-1863', definition: 'A battle in Pennsylvania in July 1863 that lasted three days.', significance: 'Lee lost and never invaded the North again. It was the bloodiest battle of the war.', examTip: 'Pair it with Vicksburg, which fell to Grant on July 4, 1863.' },
      { id: 'vicksburg', term: 'Vicksburg', definition: 'A city on the Mississippi River that Grant captured after a 47-day siege.', significance: 'The Union now held the whole river, and the Confederacy was cut in two.', examTip: 'Pair it with Gettysburg in the same week to explain the turning point of the war.' },
      { id: 'draft', term: 'Draft', imageId: 'draft-riot-1863', definition: 'A system that makes people serve in the army.', significance: 'A man could pay 300 dollars to send someone in his place, which made poorer men angry.', examTip: 'Link it to the New York riots of July 1863, when mobs attacked Black residents.' },
      { id: 'address', term: 'Gettysburg Address', definition: 'Lincoln’s short speech at a soldiers’ cemetery in November 1863.', significance: 'Lincoln said the war was a test of a nation based on liberty and equality.', examTip: 'Connect it to the Declaration of Independence, which Lincoln quoted.' },
    ],
  },
  quiz: [
    { id: 'cw6-q1', question: 'What was the result at Gettysburg in July 1863?', options: ['Lee’s army had to retreat to Virginia', 'Lee’s army went on to capture Harrisburg, Pennsylvania', 'Meade’s army was forced back to Washington', 'The two armies agreed to a summer truce'], correctIndex: 0, rationale: 'The battle ended Lee’s invasion of the North.', citationRef: 'cw6-1' },
    { id: 'cw6-q2', question: 'Why did the fall of Vicksburg matter?', options: ['It was the capital of the Confederate government', 'It opened the way for Sherman to take Atlanta', 'It gave the Union control of the Mississippi River', 'It held the last open Confederate port on the Atlantic coast'], correctIndex: 2, rationale: 'Union boats could now use the whole river. The Confederacy was split, with Texas, Arkansas and most of Louisiana cut off from the rest.', citationRef: 'CW27' },
    { id: 'cw6-q3', question: 'Under the 1863 draft law, what could a drafted man do with $300?', options: ['Buy a western farm under the Homestead Act', 'Pay for a substitute to serve in his place', 'Earn a pardon for serving the Confederacy', 'Choose to serve only near his own home'], correctIndex: 1, rationale: 'The law let a drafted man pay 300 dollars for someone to go in his place. Poor men couldn’t afford that, so they called it a rich man’s war and a poor man’s fight.', citationRef: 'cw6-2' },
    { id: 'cw6-q4', question: 'What did Clara Barton do during the war?', options: ['She led the women’s rights meeting at Seneca Falls', 'She cared for wounded soldiers near the battlefields', 'She ran a hospital ship for the Confederate navy', 'She wrote Uncle Tom’s Cabin to rally the North'], correctIndex: 1, rationale: 'She brought supplies and care to the field. Seneca Falls was led by Stanton and Mott, and Harriet Beecher Stowe wrote Uncle Tom’s Cabin.', citationRef: 'cw6-4' },
    { id: 'cw6-q5', question: 'Which idea opens the Gettysburg Address?', quoteId: 'CW28', options: ['Government should rest on states’ rights', 'The Union is older than the states', 'The war must punish the South', 'All men are created equal'], correctIndex: 3, rationale: 'Lincoln reached back to the Declaration of Independence.', citationRef: 'CW28' },
    { id: 'cw6-q6', question: 'The closing words of the Gettysburg Address, above, show that Lincoln saw the war as', quoteId: 'CW29', options: ['a test of whether democracy could survive', 'a fight over tariffs and trade', 'a war to protect Northern trade with Europe', 'a contest between two state governments'], correctIndex: 0, rationale: 'He tied the war to whether government by the people would last.', citationRef: 'CW29' },
    { id: 'cw6-s1', question: 'At which battle was Lincoln speaking?', quoteId: 'CW29', options: ['Gettysburg', 'Bull Run', 'Shiloh', 'Antietam'], correctIndex: 0, rationale: 'He spoke in November 1863 to honor those who died at Gettysburg, where Lee’s army was forced to retreat in July.', citationRef: 'CW29' },
    { id: 'cw6-s2', question: 'Which victory in the same month gave the Union control of the Mississippi River?', quoteId: 'CW29', options: ['Fort Sumter', 'Vicksburg', 'Savannah', 'Appomattox'], correctIndex: 1, rationale: 'The fall of Vicksburg split the South in two.', citationRef: 'CW29' },
    { id: 'cw6-q7', question: 'This engraving shows the New York draft riots of July 1863. What do the riots most directly show?', imageId: 'draft-riot-1863', options: ['Strong Northern support for emancipation', 'Anger at the draft mixed with racism in the North', 'Confederate raiders had reached New York City by sea', 'Most Northerners were eager to join the army'], correctIndex: 1, rationale: 'White mobs angry about the draft attacked Black New Yorkers and burned the Colored Orphan Asylum.', citationRef: 'cw6-3' },
  ],
  flashcards: [
    { id: 'cw6-fc1', term: 'Ulysses S. Grant', definition: 'The Union general who took Vicksburg.', significance: 'Lincoln later put Grant in charge of all Union armies.' },
    { id: 'cw6-fc2', term: 'Draft riots', imageId: 'draft-riot-1863', definition: 'Days of mob violence in New York City in July 1863, set off by the draft.', significance: 'Mobs lynched at least eleven Black New Yorkers and burned an orphanage.' },
    { id: 'cw6-fc3', term: 'Clara Barton', definition: 'A nurse who carried supplies to battlefields and cared for the wounded.', significance: 'Barton later founded the American Red Cross.' },
    { id: 'cw6-fc4', term: 'Homestead Act', definition: 'An 1862 law that offered free western land to settlers.', significance: 'Congress could pass it because Southern members had left.' },
  ],
};
