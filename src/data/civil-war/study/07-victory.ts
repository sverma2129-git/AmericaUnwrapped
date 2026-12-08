import { ChapterStudyData } from '@/types/study';

export const VICTORY_STUDY_DATA: ChapterStudyData = {
  chapterId: 'cw-victory',
  bigQuestion: 'What did the Union win, and at what cost?',
  whyItMatters: 'The war ended slavery and the claim that states could leave, and left hard questions about rights.',
  whatYouWillLearn: ['How the war ended.', 'What Lincoln hoped for.', 'What changed for good.'],
  briefing: {
    summary:
      'Sherman took Atlanta in 1864, and Lincoln won again. Lee surrendered in April 1865. Booth killed Lincoln days later. The 13th Amendment ended slavery in December. About 620,000 soldiers had died.',
    examTakeaways: [
      'The method: Union armies struck soldiers and supplies together.',
      'The peace: Grant let Lee’s soldiers go home.',
      'The change: the 13th Amendment ended slavery across the country.',
    ],
    keyTerms: [
      { id: 'march', term: 'March to the Sea', imageId: 'sherman-railroad-1864', definition: 'Sherman’s march from Atlanta to the coast.', significance: 'It wrecked supplies the South needed.', examTip: 'Use it as an example of hard war.' },
      { id: 'second-inaugural', term: 'Second Inaugural Address', imageId: 'second-inaugural-1865', definition: 'Lincoln’s March 1865 speech.', significance: 'It named slavery as the cause of the war.', examTip: 'Compare it with his 1862 letter to Greeley.' },
      { id: 'appomattox', term: 'Appomattox', definition: 'Where Lee surrendered to Grant.', significance: 'It led to the end of the war.', examTip: 'Other armies surrendered later.' },
      { id: 'thirteenth', term: '13th Amendment', definition: 'The change to the Constitution that ended slavery.', significance: 'It covered the whole country.', examTip: 'Note the exception for punishment of crime.' },
    ],
  },
  quiz: [
    { id: 'cw7-q1', question: 'What did Sherman do after taking Atlanta?', options: ['He went home and gave up command of his army', 'He turned north to defend the city of Washington', 'He marched to the sea', 'He made peace'], correctIndex: 2, rationale: 'His army wrecked railroads and supplies on the way.', citationRef: 'cw7-1' },
    { id: 'cw7-q2', question: 'What did Lincoln call for in his second inaugural?', options: ['Harsh punishment for everyone who had fought for the South', 'Charity for all', 'A second term limit written into the Constitution', 'A new war to take more land from Mexico'], correctIndex: 1, rationale: 'He asked for malice toward none.', citationRef: 'CW32' },
    { id: 'cw7-q3', question: 'What did Grant’s terms allow Lee’s soldiers to do?', options: ['Keep fighting if they moved to another state', 'Choose a new government for the Confederacy', 'Join the Union army at a higher rank at once', 'Go home'], correctIndex: 3, rationale: 'They could return home if they kept their paroles.', citationRef: 'CW33' },
    { id: 'cw7-q4', question: 'Who shot Lincoln?', options: ['John Wilkes Booth', 'Jefferson Davis, the Confederate president', 'Preston Brooks of South Carolina', 'John Brown, the abolitionist'], correctIndex: 0, rationale: 'Booth was an actor who backed the South.', citationRef: 'cw7-1' },
    { id: 'cw7-q5', question: 'What did the 13th Amendment do?', options: ['It gave all men the right to vote in every election', 'It made everyone born in the country a citizen', 'It ended slavery', 'It banned secret societies'], correctIndex: 2, rationale: 'It was ratified in December 1865.', citationRef: 'CW34' },
  ],
  flashcards: [
    { id: 'cw7-fc1', term: 'William T. Sherman', definition: 'The Union general who took Atlanta.', significance: 'He led the March to the Sea.' },
    { id: 'cw7-fc2', term: 'Appomattox', imageId: 'appomattox-surrender-print', definition: 'The site of Lee’s surrender.', significance: 'April 9, 1865.' },
    { id: 'cw7-fc3', term: 'John Wilkes Booth', definition: 'Lincoln’s assassin.', significance: 'He struck five days after the surrender.' },
    { id: 'cw7-fc4', term: '13th Amendment', definition: 'The amendment ending slavery.', significance: 'Ratified in December 1865.' },
  ],
};
