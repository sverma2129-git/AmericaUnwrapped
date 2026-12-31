import { ChapterStudyData } from '@/types/study';

export const FREEDOM_STUDY_DATA: ChapterStudyData = {
  chapterId: 'rc-freedom',
  bigQuestion: 'What did freedom need to be real?',
  whyItMatters: 'The choices made in 1865 shaped how free four million people would be.',
  whatYouWillLearn: ['What freed people wanted.', 'What the Freedmen’s Bureau did.', 'What happened to the promise of land.'],
  briefing: {
    summary:
      'Freed people looked for family, opened schools and asked for land. Juneteenth marks the day the news reached Texas. The Freedmen’s Bureau gave food, care and help with contracts. The 13th Amendment ended slavery in December 1865.',
    examTakeaways: [
      'The goals: freed people looked for family, went to school and wanted land and fair pay.',
      'The help: the Freedmen’s Bureau gave out food, ran hospitals and helped start schools.',
      'The law: the 13th Amendment ended slavery in 1865 but gave no land and no vote.',
    ],
    keyTerms: [
      { id: 'rc-juneteenth', term: 'Juneteenth', definition: 'June 19, the day in 1865 when an order told enslaved people in Texas that they were free.', significance: 'It’s now a national holiday.', examTip: 'Use it to show that freedom came only when the army arrived to enforce it.' },
      { id: 'rc-bureau', term: 'Freedmen’s Bureau', imageId: 'freedmens-bureau-print', definition: 'A federal agency that helped freed people and poor refugees after the war.', significance: 'It gave out food, ran hospitals, helped start schools and checked work contracts.', examTip: 'Use it as an example of new federal power. Add that it was too small for its job.' },
      { id: 'rc-field-order', term: 'Special Field Order No. 15', definition: 'Sherman’s January 1865 order that set aside coastal land for freed families.', significance: 'Each family was to have up to forty acres, so many people expected to own land.', examTip: 'Give the ending: Johnson took back most of the land that fall.' },
      { id: 'rc-thirteenth', term: '13th Amendment', definition: 'The 1865 change to the Constitution that ended slavery everywhere in the country.', significance: 'It made permanent what the Emancipation Proclamation had begun.', examTip: 'Note that it allowed forced labor as punishment for a crime.' },
    ],
  },
  quiz: [
    { id: 'rc1-q1', question: 'What does Juneteenth mark?', options: ['News of freedom reaching Texas in June 1865', 'The signing of the Emancipation Proclamation', 'Lee’s surrender to Grant at Appomattox', 'Ratification of the 13th Amendment'], correctIndex: 0, rationale: 'On June 19, 1865, General Granger announced freedom in Galveston, Texas.', citationRef: 'rc1-1' },
    { id: 'rc1-q2', question: 'In his 1865 letter, what did Jourdon Anderson ask his former enslaver to send?', quoteId: 'RC02', options: ['A written pardon from the president', 'The deed to land in Tennessee', 'Back wages for years of work', 'Train fare for his family to return'], correctIndex: 2, rationale: 'He asked for wages for the years his family had worked without pay, as a test of sincerity.', citationRef: 'RC02' },
    { id: 'rc1-q3', question: 'What did many freed people of all ages do after the war?', options: ['They moved north in large numbers at once', 'They signed long contracts with former owners', 'They left the South to settle in Liberia', 'They went to school to learn to read'], correctIndex: 3, rationale: 'Teachers, missionary groups and churches opened schools, and freed people of every age came.', citationRef: 'rc1-4' },
    { id: 'rc1-q4', question: 'Which was a job of the Freedmen’s Bureau?', options: ['Paying former owners for lost property', 'Drafting freed men into the army', 'Helping freed people make work contracts', 'Giving every family forty acres'], correctIndex: 2, rationale: 'It also ran schools and courts. It never had land for every family.', citationRef: 'rc1-2' },
    { id: 'rc1-q5', question: 'What did Sherman’s field order promise freed families?', quoteId: 'RC04', options: ['A yearly payment for their labor', 'Plots of up to forty acres of land', 'Free passage north to any city they chose', 'The right to vote in Georgia'], correctIndex: 1, rationale: 'It set aside coastal land in plots of up to forty acres.', citationRef: 'RC04' },
    { id: 'rc1-s1', question: 'What did Johnson’s policy do with most of this land?', quoteId: 'RC04', options: ['It gave it to freed families for good', 'It sold it to Union veterans', 'It returned most of it to former owners', 'It let the Freedmen’s Bureau keep it'], correctIndex: 2, rationale: 'Johnson’s policy returned most of the coastal land to the planters who had owned it.', citationRef: 'RC04' },
    { id: 'rc1-s2', question: 'How did many freed families end up working land they did not own?', quoteId: 'RC04', options: ['By renting it from the army', 'Through sharecropping', 'By buying it on credit from the state', 'By homesteading in Georgia'], correctIndex: 1, rationale: 'Without land of their own, many families farmed on shares and paid with part of the crop.', citationRef: 'RC04' },
    { id: 'rc1-q6', question: 'This magazine drawing shows the Freedmen’s Bureau standing between white and Black Southerners. What role does it suggest the Bureau played?', imageId: 'freedmens-bureau-print', options: ['Running plantations for their former owners', 'Moving freed families to new homes in the West', 'Collecting Southern taxes for the federal treasury', 'Keeping peace between two groups of Southerners'], correctIndex: 3, rationale: 'The Bureau settled disputes over work and pay between freed people and white landowners.', citationRef: 'rc1-2' },
    { id: 'rc1-q7', question: 'Jourdon Anderson wrote the words above in 1865. Which development do they best reflect?', quoteId: 'RC03', options: ['Freed people’s drive to build schools and learn', 'Planters’ efforts to keep their workers', 'The North’s plan to move freed families out to the West', 'The Black Codes’ limits on Black workers'], correctIndex: 0, rationale: 'Education was one of the first things freed families sought.', citationRef: 'rc1-4' },
  ],
  flashcards: [
    { id: 'rc1-fc1', term: 'Freedpeople', imageId: 'freedwomen-sewing', definition: 'People who had been freed from slavery.', significance: 'There were about four million of them in the South after the war.' },
    { id: 'rc1-fc2', term: 'General Order No. 3', definition: 'The June 1865 order that announced freedom in Texas.', significance: 'Juneteenth marks the day it was read.' },
    { id: 'rc1-fc3', term: 'Jourdon Anderson', definition: 'A freed man in Ohio whose former owner asked him to come back to work.', significance: 'Anderson answered by asking for the wages he was owed for his years in slavery.' },
    { id: 'rc1-fc4', term: 'Forty acres', definition: 'The most land a freed family could get under Sherman’s order.', significance: 'The words came to stand for a promise the government broke.' },
  ],
};
