import { ChapterStudyData } from '@/types/study';

export const MOVING_STUDY_DATA: ChapterStudyData = {
  chapterId: 'west-moving',
  bigQuestion: 'What pulled people west?',
  whyItMatters: 'Government land and rail laws shaped who moved and who profited.',
  whatYouWillLearn: ['What the Homestead Act offered.', 'Why Exodusters moved.', 'How mining became big business.'],
  briefing: {
    summary: 'The 1862 Homestead Act offered 160 acres for a small fee and five years of living there. Congress also backed a Pacific railroad, finished in 1869. Black Southerners moved to Kansas, many in 1879. Silver drew miners to Nevada, where large companies took control.',
    examTakeaways: [
      'The land: 160 acres under the Homestead Act.',
      'The rails: land grants and bonds, finished in 1869.',
      'The pattern: rushes turned into company business.',
    ],
    keyTerms: [
      {
        id: 'we-homestead',
        term: 'Homestead Act',
        imageId: 'sod-house-family',
        definition: 'The 1862 law offering public land to settlers.',
        significance: 'It drew many families west.',
        examTip: 'Pair it with the Pacific Railway Act.',
      },
      {
        id: 'we-railway-act',
        term: 'Pacific Railway Act',
        definition: 'The 1862 law backing a railroad to the Pacific.',
        significance: 'It gave land and bonds to companies.',
        examTip: 'A key example of federal aid to business.',
      },
      {
        id: 'we-exodusters',
        term: 'Exodusters',
        imageId: 'nicodemus-town',
        definition: 'Black Southerners who moved to Kansas around 1879.',
        significance: 'They sought land and safety.',
        examTip: 'Link them to the end of Reconstruction.',
      },
      {
        id: 'we-comstock',
        term: 'Comstock Lode',
        imageId: 'comstock-town',
        definition: 'A great silver strike in Nevada.',
        significance: 'It drew a rush and then large companies.',
        examTip: 'Use it for the mining boom pattern.',
      },
    ],
  },
  quiz: [
    { id: 'we3-q1', question: 'What did a homesteader have to do to keep the land?', options: ['Pay $1.25 an acre within one year', 'Live on the land for five years', 'Build a fence around all 160 acres', 'Serve one year in the territorial militia'], correctIndex: 1, rationale: 'The 1862 law gave 160 acres for a small fee and five years of living on the land.', citationRef: 'we3-1' },
    { id: 'we3-q2', question: 'How did Congress help build the Pacific railroad?', options: ['With grants of public land and government bonds', 'By running the railroad as a federal agency for ten years', 'By paying the workers’ wages from taxes', 'By lending the army to lay the track'], correctIndex: 0, rationale: 'The 1862 law gave land and bonds to the companies.', citationRef: 'we3-2' },
    { id: 'we3-q3', question: 'Where did many Exodusters settle after 1879?', options: ['Nebraska', 'Oklahoma', 'Kansas', 'Colorado'], correctIndex: 2, rationale: 'Benjamin Singleton helped settlers go to Kansas, including to Nicodemus.', citationRef: 'we3-4' },
    { id: 'we3-q4', question: 'Why did the Exodusters take their name from the Exodus in the Bible?', options: ['A railroad named Exodus carried them west', 'They had all been born in the same county', 'A Kansas newspaper gave them the name as a joke', 'They saw their move as a flight to freedom'], correctIndex: 3, rationale: 'The name recalls the Israelites’ escape from slavery in Egypt.', citationRef: 'we3-4' },
    { id: 'we3-q5', question: 'Who came to control the Comstock mines?', options: ['Single miners working with pans', 'The territorial government of Nevada', 'The Central Pacific Railroad', 'Bankers and large companies'], correctIndex: 3, rationale: 'Most mining companies never paid their owners a profit.', citationRef: 'we3-5' },
    { id: 'we3-q6', question: 'This photograph shows the joining of the rails at Promontory Summit in 1869. What did the event complete?', imageId: 'golden-spike-1869', options: ['The first rail line linking Texas to Kansas cattle towns', 'The first railroad across the country', 'A railroad from Chicago to New York', 'The first line to cross into Canada'], correctIndex: 1, rationale: 'The Central Pacific met the Union Pacific in Utah.', citationRef: 'we3-3' },
    { id: 'we3-s1', question: 'How did Congress help the companies build this railroad?', imageId: 'golden-spike-1869', options: ['It paid the workers’ wages', 'It ran the railroad as a federal agency', 'It lent the army to lay track', 'It gave land and government bonds'], correctIndex: 3, rationale: 'The 1862 law gave public land and bonds to the companies.' },
    { id: 'we3-s2', question: 'Which two lines met at Promontory Summit?', imageId: 'golden-spike-1869', options: ['The Northern Pacific and the Southern Pacific', 'The Central Pacific and the Union Pacific', 'The Santa Fe and the Chisholm', 'The Erie and the Grand Trunk'], correctIndex: 1, rationale: 'The Central Pacific met the Union Pacific in Utah in 1869.' },
    { id: 'we3-q7', question: 'Nicodemus, Kansas, shown here, was founded by Black settlers. What drew many of them west after 1879?', imageId: 'nicodemus-town', options: ['A chance to escape poverty and violence in the South', 'Gold strikes in the hills near the town', 'Jobs building the transcontinental railroad', 'Free land the Freedmen’s Bureau had promised every family'], correctIndex: 0, rationale: 'Poverty and violence pushed Black Southerners to move to Kansas.', citationRef: 'we3-4' },
  ],
  flashcards: [
    { id: 'we3-fc1', term: 'Public land', definition: 'Land owned by the government.', significance: 'The Homestead Act gave it to settlers.' },
    { id: 'we3-fc2', term: 'Bond', definition: 'A promise to repay borrowed money.', significance: 'Bonds helped pay for the railroad.' },
    { id: 'we3-fc3', term: 'Nicodemus', definition: 'A Black settlement in Kansas.', significance: 'It grew until the railroad passed it by.' },
    { id: 'we3-fc4', term: 'Boomtown', definition: 'A town that grows very fast.', significance: 'Mining strikes made many.' },
  ],
};
