import { ChapterStudyData } from '@/types/study';

export const TRIBES_STUDY_DATA: ChapterStudyData = {
  chapterId: 'west-tribes',
  bigQuestion: 'What did expansion cost Native nations?',
  whyItMatters: 'Two events anchor this chapter: the Dawes Act of 1887 and the killing of more than 250 Lakotas at Wounded Knee in 1890.',
  whatYouWillLearn: ['How war and the loss of bison hit the Plains.', 'What the Dawes Act did.', 'How Native people held on.'],
  briefing: {
    summary: 'Soldiers massacred a village at Sand Creek in 1864. The bison were nearly wiped out. Gold in the Black Hills broke a treaty and led to war. The Dawes Act of 1887 divided tribal land. In 1890 soldiers killed more than 250 Lakotas at Wounded Knee.',
    examTakeaways: [
      'The force: war, massacres and the killing of the bison pushed nations onto reservations.',
      'The policy: the Dawes Act split up tribal land, and boarding schools banned Native languages.',
      'The survival: Native peoples kept working to hold on to their cultures.',
    ],
    keyTerms: [
      {
        id: 'we-dawes',
        term: 'Dawes Act',
        definition: 'The 1887 law that split tribal land into plots for single families.',
        significance: 'Land left over was sold to white settlers, so Native nations lost a great deal of it.',
        examTip: 'Its goal was assimilation. It’s also called the Dawes Severalty Act or the General Allotment Act.',
      },
      {
        id: 'we-assimilation',
        term: 'Assimilation',
        imageId: 'carlisle-students',
        definition: 'Making a group give up its own ways and take on another group’s.',
        significance: 'Officials wanted Native people to farm, speak English and live like white Americans.',
        examTip: 'Use boarding schools as your example. They banned Native languages and religions.',
      },
      {
        id: 'we-wounded-knee',
        term: 'Wounded Knee',
        definition: 'The 1890 massacre of more than 250 Lakotas by soldiers in South Dakota.',
        significance: 'Many of the dead were women and children, and it’s often called the end of the Plains wars.',
        examTip: 'Link it to the Ghost Dance, which officials feared would lead to a revolt.',
      },
      {
        id: 'we-bighorn',
        term: 'Little Bighorn',
        definition: 'An 1876 battle in Montana in which Lakota and Cheyenne warriors destroyed Custer’s force.',
        significance: 'The army struck back hard and forced most of them onto reservations.',
        examTip: 'Explain the cause: gold miners had broken the treaty by entering the Black Hills.',
      },
    ],
  },
  quiz: [
    { id: 'we6-q1', question: 'What happened at Sand Creek in 1864?', options: ['The Lakota defeated Custer’s command', 'Soldiers killed at least 150 Cheyennes and Arapahos', 'The Nez Perce surrendered to the army', 'Soldiers killed many Lakotas after the Ghost Dance spread'], correctIndex: 1, rationale: 'Colorado volunteers killed them, most of them women, children and older people.', citationRef: 'we6-1' },
    { id: 'we6-q2', question: 'What broke the 1868 treaty in the Black Hills?', options: ['Miners rushed in after gold was found in 1874', 'The Lakota sold the land to the railroad', 'Congress gave the land to homesteaders in 1862', 'The army built a fort there to protect a trail'], correctIndex: 0, rationale: 'Gold was confirmed in 1874, and miners moved in.', citationRef: 'we6-3' },
    { id: 'we6-q3', question: 'Where were the Nez Perce trying to go in 1877?', options: ['Mexico', 'Oregon', 'Canada', 'Alaska'], correctIndex: 2, rationale: 'They fled the army and tried to reach Canada.', citationRef: 'we6-4' },
    { id: 'we6-q4', question: 'What did the Dawes Act of 1887 do?', options: ['Gave each Native nation full and lasting control of its land', 'Moved every Native nation to Oklahoma', 'Made all Native Americans citizens at once', 'Broke reservations into plots for individual families'], correctIndex: 3, rationale: 'Land left over was sold as surplus.', citationRef: 'we6-5' },
    { id: 'we6-q5', question: 'What did Indian boarding schools forbid?', options: ['Reading and writing in English', 'Native languages and religions', 'Farm and trade classes', 'Sports and music'], correctIndex: 1, rationale: 'The schools did teach English, farming and trades. They punished children for speaking their own languages or keeping their religions, because the goal was to erase Native cultures.', citationRef: 'we6-6' },
    { id: 'we6-q6', question: 'Richard Henry Pratt, who ran the Carlisle school, said the words above. What was his goal?', quoteId: 'WE12', options: ['To train Native students as soldiers', 'To protect Native languages from dying out', 'To erase Native cultures through schooling', 'To send students home as leaders of Native ways'], correctIndex: 2, rationale: 'He wanted students to give up Native ways entirely.', citationRef: 'WE12' },
    { id: 'we6-s1', question: 'What did Indian boarding schools forbid?', quoteId: 'WE12', options: ['Reading in English', 'Farm classes', 'Native languages and religions', 'Music and sports'], correctIndex: 2, rationale: 'The goal of the schools was to erase Native cultures. Children were taught English and farm work and were punished for speaking their own languages.', citationRef: 'WE12' },
    { id: 'we6-s2', question: 'Which law of 1887 also pushed Native families toward individual land ownership?', quoteId: 'WE12', options: ['The Dawes Act', 'The Homestead Act', 'The Exclusion Act', 'The Pacific Railway Act'], correctIndex: 0, rationale: 'The Dawes Act broke reservations into plots for individual families.', citationRef: 'WE12' },
    { id: 'we6-q7', question: 'This photograph shows bison skulls waiting to be ground for fertilizer. How did the bison’s near-destruction affect Plains nations?', imageId: 'bison-skulls', options: ['It took away their main source of food', 'It gave them new land to farm', 'It had little effect on their way of life', 'It let them sell more hides to the army'], correctIndex: 0, rationale: 'Army leaders saw that killing the bison would starve Plains nations onto reservations.', citationRef: 'we6-2' },
  ],
  flashcards: [
    { id: 'we6-fc1', term: 'Allotment', definition: 'Dividing land into plots and giving them to single owners.', significance: 'The Dawes Act used it to break up land that tribes had held together.' },
    {
      id: 'we6-fc2',
      term: 'Ghost Dance',
      definition: 'A religious movement that promised the dead and the buffalo would return.',
      significance: 'Officials feared it and sent troops, which led to the massacre at Wounded Knee.',
    },
    { id: 'we6-fc3', term: 'Chief Joseph', definition: 'A Nez Perce leader whose people tried to reach safety in Canada in 1877.', significance: 'The army caught them near the border, and Joseph surrendered.' },
    {
      id: 'we6-fc4',
      term: 'Bison',
      definition: 'The large animal that gave Plains nations much of their food.',
      significance: 'Hunters nearly wiped it out, and army leaders knew that would starve their enemies.',
    },
  ],
};
