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
      'The east: Gettysburg ended Lee’s push into the North.',
      'The west: Vicksburg gave the Union the Mississippi River.',
      'The meaning: Lincoln tied the war to liberty and equality.',
    ],
    keyTerms: [
      { id: 'gettysburg', term: 'Gettysburg', imageId: 'gettysburg-dead-1863', definition: 'A three-day battle in Pennsylvania in July 1863.', significance: 'It was the bloodiest single battle of the war.', examTip: 'Pair it with Vicksburg.' },
      { id: 'vicksburg', term: 'Vicksburg', definition: 'A river city taken after a 47-day siege.', significance: 'Its fall split the Confederacy.', examTip: 'Grant led the siege.' },
      { id: 'draft', term: 'Draft', imageId: 'draft-riot-1863', definition: 'A system that calls people to serve in the army.', significance: 'The $300 choice caused anger.', examTip: 'Link it to the New York riots.' },
      { id: 'address', term: 'Gettysburg Address', definition: 'Lincoln’s short speech at a soldiers’ cemetery.', significance: 'It linked the war to equality.', examTip: 'Connect it to the Declaration of Independence.' },
    ],
  },
  quiz: [
    { id: 'cw6-q1', question: 'What was the result at Gettysburg?', options: ['Lee had to turn back', 'The Confederates went on to capture Philadelphia', 'The two sides agreed to a truce that lasted a year', 'Grant surrendered a Union army to General Lee'], correctIndex: 0, rationale: 'The battle ended the invasion of the North.', citationRef: 'cw6-1' },
    { id: 'cw6-q2', question: 'Why did Vicksburg matter?', options: ['It was the capital of the Confederacy and held its government', 'It was where the first shots of the whole war were fired', 'It gave the Union the Mississippi River', 'It had gold'], correctIndex: 2, rationale: 'It split the South in two.', citationRef: 'CW27' },
    { id: 'cw6-q3', question: 'What could a drafted man pay $300 for?', options: ['A farm of 160 acres in one of the western territories', 'A pardon for having once fought for the Confederacy', 'A promise that he would serve only near his own home', 'A substitute to serve in his place'], correctIndex: 3, rationale: 'This choice favored men with money.', citationRef: 'cw6-2' },
    { id: 'cw6-q4', question: 'What did Clara Barton do during the war?', options: ['She led a Confederate spy ring based in Richmond', 'She cared for wounded soldiers', 'She commanded a regiment of cavalry in the West', 'She wrote the draft law that Congress passed'], correctIndex: 1, rationale: 'She brought supplies and help to the field.', citationRef: 'cw6-4' },
    { id: 'cw6-q5', question: 'What idea opens the Gettysburg Address?', options: ['All men are created equal', 'The states may leave the Union when they choose', 'The war must be paid for by a tax on the South', 'Settlers should decide about slavery for themselves'], correctIndex: 0, rationale: 'Lincoln reached back to 1776.', citationRef: 'CW28' },
  ],
  flashcards: [
    { id: 'cw6-fc1', term: 'Ulysses S. Grant', definition: 'The Union general who took Vicksburg.', significance: 'He later led all Union armies.' },
    { id: 'cw6-fc2', term: 'Draft riots', imageId: 'draft-riot-1863', definition: 'Violence in New York in July 1863.', significance: 'Black residents were attacked.' },
    { id: 'cw6-fc3', term: 'Clara Barton', definition: 'A relief worker and nurse.', significance: 'She later led the American Red Cross.' },
    { id: 'cw6-fc4', term: 'Homestead Act', definition: 'An 1862 law offering western land to settlers.', significance: 'It shaped western settlement.' },
  ],
};
