import { ChapterStudyData } from '@/types/study';

export const PEOPLES_STUDY_DATA: ChapterStudyData = {
  chapterId: 'west-peoples',
  bigQuestion: 'Who already lived in the West?',
  whyItMatters: 'The fight over western land was a fight with people who were already there.',
  whatYouWillLearn: ['Who lived in the West.', 'What two treaties promised.', 'How land changed hands.'],
  briefing: {
    summary: 'Native nations lived across the West in many ways. In 1848 the United States took in land from Mexico and promised to protect the people there. Californios lost much land. Hispanos in New Mexico stayed the majority and protested. In 1868 a treaty set land aside for the Sioux.',
    examTakeaways: [
      'The people: Native nations, Californios and Hispanos already lived in the West.',
      'The promise: treaties in 1848 and 1868 said that people could keep their land.',
      'The pattern: newcomers, court costs and taxes took much of that land anyway.',
    ],
    keyTerms: [
      {
        id: 'we-guadalupe',
        term: 'Treaty of Guadalupe Hidalgo',
        definition: 'The 1848 treaty that ended the war with Mexico and gave the United States the Southwest.',
        significance: 'It promised that Mexicans who stayed would keep their freedom and property.',
        examTip: 'Use it to show a broken promise, since many lost their land anyway.',
      },
      {
        id: 'we-californios',
        term: 'Californios',
        definition: 'Spanish-speaking people who had lived in California when it belonged to Mexico.',
        significance: 'Many lost their ranches to squatters, court costs and taxes after 1848.',
        examTip: 'Contrast them with the Hispanos of New Mexico, who stayed the majority there.',
      },
      {
        id: 'we-reservation',
        term: 'Reservation',
        imageId: 'plains-village',
        definition: 'Land set aside for a Native nation, usually much smaller than its homeland.',
        significance: 'It limited where people could live and hunt.',
        examTip: 'Add that the government often made them smaller later, as it did with Lakota land.',
      },
      {
        id: 'we-fort-laramie',
        term: 'Treaty of Fort Laramie',
        definition: 'The 1868 treaty that promised the Lakota a large area, including the Black Hills.',
        significance: 'Miners rushed in after gold was confirmed in 1874, and war followed.',
        examTip: 'Use it as your main example of a treaty the United States broke.',
      },
    ],
  },
  quiz: [
    { id: 'we1-q1', question: 'How did Plains peoples live before the 1860s?', options: ['Mostly in towns built along the railroad lines', 'In many ways: hunting bison, farming and trading', 'Mostly as farmers on land owned by the government', 'Only by following the bison herds, with no farming or trade'], correctIndex: 1, rationale: 'Different nations hunted, farmed, traded and raided.', citationRef: 'we1-1' },
    { id: 'we1-q2', question: 'What did the 1848 treaty promise Mexicans who stayed in the new territory?', quoteId: 'WE01', options: ['Free land in Texas for each family', 'A cash payment for families who moved south to Mexico', 'Protection of their liberty and property', 'Seats in the new state legislatures'], correctIndex: 2, rationale: 'Article IX promised to protect their liberty and property. The promise was often broken.', citationRef: 'WE01' },
    { id: 'we1-q3', question: 'Why did many Californios lose their land?', options: ['Their land grants were hard to prove in court', 'The treaty handed most of their land to the railroads', 'They sold it to buy gold mining claims', 'Congress banned Mexicans from owning land'], correctIndex: 0, rationale: 'Informal grants were hard to prove, and squatters, fees and taxes did the rest.', citationRef: 'we1-2' },
    { id: 'we1-q4', question: 'What did Hispanos in New Mexico do about threats to shared land?', options: ['They moved to Mexico in large numbers', 'They sold the land to the railroads', 'They asked the army to guard it', 'They held mass protest meetings'], correctIndex: 3, rationale: 'They stayed the majority in the territory and organized to keep communal lands.', citationRef: 'we1-3' },
    { id: 'we1-q5', question: 'Who was the land in this 1868 treaty set aside for?', quoteId: 'WE02', options: ['Settlers who would farm the Dakota prairie', 'The Lakota and their allies, for their own use', 'A railroad line across the northern Plains to the Pacific', 'Gold miners in the Black Hills'], correctIndex: 1, rationale: 'The Fort Laramie Treaty promised the land to the Lakota and their allies.', citationRef: 'WE02' },
    { id: 'we1-s1', question: 'Which event broke the promise in this treaty?', quoteId: 'WE02', options: ['A gold rush in the Black Hills after 1874', 'The building of a Texas railroad', 'The Homestead Act of 1862', 'The Chinese Exclusion Act'], correctIndex: 0, rationale: 'Gold was found in the Black Hills in 1874 and miners rushed in, which broke the treaty and led to war.', citationRef: 'WE02' },
    { id: 'we1-s2', question: 'Which 1887 law later divided tribal land into family plots?', quoteId: 'WE02', options: ['The Homestead Act', 'The Dawes Act', 'The Pacific Railway Act', 'The Exclusion Act'], correctIndex: 1, rationale: 'The Dawes Act broke reservations into plots for individual families and sold the surplus.', citationRef: 'WE02' },
    { id: 'we1-q6', question: 'Which best describes the West before 1865?', options: ['An empty land waiting for American settlers to arrive', 'A region settled mainly by former soldiers', 'Home to Native nations and Mexican Americans', 'Land already owned by railroad companies'], correctIndex: 2, rationale: 'The West was already home to many peoples when Americans moved in.', citationRef: 'we1-1' },
  ],
  flashcards: [
    { id: 'we1-fc1', term: 'Hispanos', definition: 'Spanish-speaking people whose families had lived in New Mexico for generations.', significance: 'They stayed the majority and held large meetings to protect village land.' },
    {
      id: 'we1-fc2',
      term: 'Squatter',
      definition: 'A person who settles on land without owning it.',
      significance: 'Many moved onto Californio ranches and wouldn’t leave.',
    },
    {
      id: 'we1-fc3',
      term: 'Black Hills',
      definition: 'Hills in the Dakotas that are sacred to the Lakota.',
      significance: 'The 1868 treaty promised them to the Lakota, but gold brought miners in.',
    },
    { id: 'we1-fc4', term: 'Ceded land', definition: 'Land given up by treaty.', significance: 'Mexico gave up a huge area in 1848, and Native nations were pressed to do the same.' },
  ],
};
