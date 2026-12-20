import { ChapterStudyData } from '@/types/study';

export const PEOPLES_STUDY_DATA: ChapterStudyData = {
  chapterId: 'west-peoples',
  bigQuestion: 'Who already lived in the West?',
  whyItMatters: 'The fight over western land was a fight with people who were already there.',
  whatYouWillLearn: ['Who lived in the West.', 'What two treaties promised.', 'How land changed hands.'],
  briefing: {
    summary: 'Native nations lived across the West in many ways. In 1848 the United States took in land from Mexico and promised to protect the people there. Californios lost much land. Hispanos in New Mexico stayed the majority and protested. In 1868 a treaty set land aside for the Sioux.',
    examTakeaways: [
      'The people: Native nations, Californios and Hispanos.',
      'The promise: treaties protected land on paper.',
      'The pattern: newcomers, courts and costs took land anyway.',
    ],
    keyTerms: [
      {
        id: 'we-guadalupe',
        term: 'Treaty of Guadalupe Hidalgo',
        definition: 'The 1848 treaty that ended the war with Mexico.',
        significance: 'It moved the border and made new promises.',
        examTip: 'Use it for the origin of Mexican American citizenship.',
      },
      {
        id: 'we-californios',
        term: 'Californios',
        definition: 'Spanish-speaking people who lived in California under Mexico.',
        significance: 'Many lost land after 1848.',
        examTip: 'Pair them with Hispanos in New Mexico.',
      },
      {
        id: 'we-reservation',
        term: 'Reservation',
        imageId: 'plains-village',
        definition: 'Land set aside for a Native nation.',
        significance: 'It limited where people could live and hunt.',
        examTip: 'It was often shrunk later.',
      },
      {
        id: 'we-fort-laramie',
        term: 'Treaty of Fort Laramie',
        definition: 'The 1868 treaty setting aside land for the Sioux.',
        significance: 'Breaking it led to war.',
        examTip: 'Link it to the Black Hills gold rush.',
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
    { id: 'we1-fc1', term: 'Hispanos', definition: 'Spanish-speaking people of New Mexico.', significance: 'They stayed the majority there.' },
    {
      id: 'we1-fc2',
      term: 'Squatter',
      definition: 'A person who settles on land without owning it.',
      significance: 'Squatters overran many Californio ranches.',
    },
    {
      id: 'we1-fc3',
      term: 'Black Hills',
      definition: 'Hills in the Dakotas, sacred to the Lakota.',
      significance: 'The 1868 treaty set them aside.',
    },
    { id: 'we1-fc4', term: 'Ceded land', definition: 'Land given up by treaty.', significance: 'Native nations and Mexico both ceded land.' },
  ],
};
