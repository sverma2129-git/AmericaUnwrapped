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
      'The goals: family, education, land and pay.',
      'The help: the Freedmen’s Bureau, set up in 1865.',
      'The law: the 13th Amendment ended slavery but gave no land or vote.',
    ],
    keyTerms: [
      { id: 'rc-juneteenth', term: 'Juneteenth', definition: 'June 19, when enslaved people in Texas learned they were free in 1865.', significance: 'It is now a national holiday.', examTip: 'It came after the Emancipation Proclamation, when the army could enforce it.' },
      { id: 'rc-bureau', term: 'Freedmen’s Bureau', imageId: 'freedmens-bureau-print', definition: 'A federal agency that helped freed people and poor refugees.', significance: 'It gave food, care, schools and help with contracts.', examTip: 'Use it as an example of new federal power.' },
      { id: 'rc-field-order', term: 'Special Field Order No. 15', definition: 'Sherman’s order setting aside coastal land for freed families.', significance: 'It raised hopes for forty acres.', examTip: 'Note that Johnson reversed it.' },
      { id: 'rc-thirteenth', term: '13th Amendment', definition: 'The change to the Constitution that ended slavery.', significance: 'It covered the whole country.', examTip: 'It allowed forced labor as punishment for a crime.' },
    ],
  },
  quiz: [
    { id: 'rc1-q1', question: 'What does Juneteenth mark?', options: ['The day Congress passed the 14th Amendment', 'News of freedom reaching Texas', 'The day Lee surrendered to Grant', 'The first vote by Black men'], correctIndex: 1, rationale: 'The order was issued in Texas on June 19, 1865.', citationRef: 'rc1-1' },
    { id: 'rc1-q2', question: 'What did Jourdon Anderson ask his old owner to send?', options: ['A written pardon', 'Land in Tennessee', 'Train tickets home for his whole family', 'Back wages'], correctIndex: 3, rationale: 'He asked for pay for the years he had served.', citationRef: 'RC02' },
    { id: 'rc1-q3', question: 'What did many freed people of all ages do after the war?', options: ['Went to school', 'Moved to Europe to find new work', 'Joined the Confederate army', 'Sold their land to the government'], correctIndex: 0, rationale: 'Schools opened and children and adults came to learn.', citationRef: 'rc1-4' },
    { id: 'rc1-q4', question: 'Which was a job of the Freedmen’s Bureau?', options: ['Running the national banks and printing paper money', 'Drafting soldiers for a new war in the West', 'Helping with work contracts', 'Choosing the next president'], correctIndex: 2, rationale: 'It supervised contracts between planters and freed people.', citationRef: 'rc1-2' },
    { id: 'rc1-q5', question: 'What did Sherman’s order promise freed families?', options: ['A yearly cash payment', 'Plots of up to forty acres', 'Free passage to any northern city they chose', 'Seats in Congress'], correctIndex: 1, rationale: 'It set aside coastal land in small plots.', citationRef: 'RC04' },
  ],
  flashcards: [
    { id: 'rc1-fc1', term: 'Freedpeople', imageId: 'freedwomen-sewing', definition: 'People who had been freed from slavery.', significance: 'About four million in the South.' },
    { id: 'rc1-fc2', term: 'General Order No. 3', definition: 'The order announcing freedom in Texas.', significance: 'It is the source of Juneteenth.' },
    { id: 'rc1-fc3', term: 'Jourdon Anderson', definition: 'A freed man who wrote to his old owner in 1865.', significance: 'He asked for back pay and schooling for his children.' },
    { id: 'rc1-fc4', term: 'Forty acres', definition: 'The size of plot promised in Sherman’s order.', significance: 'It became a symbol of a broken promise.' },
  ],
};
