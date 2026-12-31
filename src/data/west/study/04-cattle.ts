import { ChapterStudyData } from '@/types/study';

export const CATTLE_STUDY_DATA: ChapterStudyData = {
  chapterId: 'west-cattle',
  bigQuestion: 'Why did the open range rise and fall?',
  whyItMatters: 'The cattle boom shows how markets and machines remade the West.',
  whatYouWillLearn: ['Why the drives began.', 'Who the cowboys were.', 'Why the boom ended.'],
  briefing: {
    summary: 'Cheap Texas cattle and costly eastern beef started the long drives in 1866. Cowboys drove herds to railroads in Kansas. About one in four cowboys was Black. Barbed wire closed the range, a hard winter struck in 1886 and large ranches took over.',
    examTakeaways: [
      'The start: a steer worth under 10 dollars in Texas could sell for 86 dollars in Massachusetts.',
      'The workers: about one cowboy in four was Black, and many others were Mexican or Mexican American.',
      'The end: barbed wire, drought and the harsh winter of 1886 to 1887 closed the open range.',
    ],
    keyTerms: [
      {
        id: 'we-long-drive',
        term: 'Long drive',
        imageId: 'cowboy-herd',
        definition: 'Walking large herds of cattle north from Texas to a railroad.',
        significance: 'It got cheap Texas beef to buyers in the East.',
        examTip: 'It lasted only about twenty years, from the mid-1860s to the mid-1880s.',
      },
      {
        id: 'we-open-range',
        term: 'Open range',
        definition: 'Grassland without fences where anyone’s cattle could graze.',
        significance: 'The cattle boom depended on this free grass.',
        examTip: 'Give the reasons it ended: barbed wire, too many cattle, drought and a terrible winter.',
      },
      {
        id: 'we-cow-town',
        term: 'Cattle town',
        definition: 'A town on a railroad where cattle drives ended.',
        significance: 'Cattle were loaded there onto trains headed for Chicago’s meatpacking plants.',
        examTip: 'Use Abilene or Dodge City, both in Kansas.',
      },
      {
        id: 'we-barbed-wire',
        term: 'Barbed wire',
        definition: 'Cheap fence wire with sharp points, patented by Joseph Glidden in 1874.',
        significance: 'Owners used it to close off land and water, which ended the open range.',
        examTip: 'Show both sides: it stopped the cattle drives, but it helped farmers protect their crops.',
      },
    ],
  },
  quiz: [
    { id: 'we4-q1', question: 'Why did cattle drives begin after the Civil War?', options: ['Texas banned cattle ranching after the war', 'A Texas steer sold for far more in Eastern markets', 'The army needed beef for its forts in Mexico', 'Railroads paid ranchers to move their herds out of Texas'], correctIndex: 1, rationale: 'A steer worth under $10 in Texas sold for $86 in Massachusetts.', citationRef: 'we4-1' },
    { id: 'we4-q2', question: 'Where did the Chisholm Trail lead?', options: ['Abilene, Kansas', 'Dodge City, Kansas', 'Omaha, Nebraska', 'Denver, Colorado'], correctIndex: 0, rationale: 'Cattle were loaded on trains at Abilene. Dodge City was the end of a later trail.', citationRef: 'we4-2' },
    { id: 'we4-q3', question: 'Which best describes the real cowboys?', options: ['Nearly all were white men born in Texas', 'Most were former Union army soldiers', 'Most were new European immigrants', 'A mixed group, many Black or Mexican'], correctIndex: 3, rationale: 'Historians estimate about one in four was Black, and many others were Mexican or Mexican American.', citationRef: 'we4-3' },
    { id: 'we4-q4', question: 'What did Joseph Glidden patent in 1874?', options: ['The steel plow', 'The windmill pump', 'Barbed wire', 'The refrigerated railcar'], correctIndex: 2, rationale: 'Fences ended the open range and the long drives.', citationRef: 'we4-4' },
    { id: 'we4-q5', question: 'What helped end the cattle boom?', options: ['A law banning cattle drives', 'The harsh winter of 1886–87', 'A drop in Eastern demand for beef', 'The end of railroad service to Kansas'], correctIndex: 1, rationale: 'Herds died in huge numbers that winter.', citationRef: 'we4-1' },
    { id: 'we4-q6', question: 'Nat Love, a Black cowboy, described a cattle town in the words above. What does his account suggest?', quoteId: 'WE07', options: ['Cattle towns were mostly quiet farming villages', 'Cattle towns were run by the army', 'Cattle towns grew up to serve the trade and its workers', 'Cattle towns banned drinking and gambling from the start'], correctIndex: 2, rationale: 'The towns existed to load cattle and serve the cowboys who brought them.', citationRef: 'WE07' },
    { id: 'we4-s1', question: 'Why did the long cattle drives begin after the Civil War?', quoteId: 'WE07', options: ['Texas banned ranching', 'The army needed beef in Mexico', 'A Texas steer sold for far more in Eastern markets', 'Railroads paid ranchers to leave'], correctIndex: 2, rationale: 'A steer worth under $10 in Texas sold for $86 in Massachusetts.', citationRef: 'WE07' },
    { id: 'we4-s2', question: 'What ended the open range and the long drives?', quoteId: 'WE07', options: ['Barbed wire fences', 'A ban on cattle', 'The end of the railroad', 'A new tax on beef'], correctIndex: 0, rationale: 'Fences closed the range and let farming spread.', citationRef: 'WE07' },
    { id: 'we4-q7', question: 'How did barbed wire change the cattle business?', options: ['It let herds roam freely across the Plains', 'It made the trail drives longer and safer', 'It kept farmers out of cattle country', 'It ended the open range and the long drives'], correctIndex: 3, rationale: 'Fences closed the range and let farming spread.', citationRef: 'we4-4' },
  ],
  flashcards: [
    { id: 'we4-fc1', term: 'Steer', definition: 'A male animal raised for beef.', significance: 'One worth under 10 dollars in Texas could bring 86 dollars in Massachusetts.' },
    {
      id: 'we4-fc2',
      term: 'Abilene',
      definition: 'A Kansas town at the end of the Chisholm Trail.',
      significance: 'Cowboys loaded cattle there onto trains going east.',
    },
    { id: 'we4-fc3', term: 'Nat Love', definition: 'A Black cowboy who wrote a book about his life, published in 1907.', significance: 'Love’s story is evidence that many cowboys were Black.' },
    { id: 'we4-fc4', term: 'Ranch', definition: 'A large farm for raising cattle or other animals.', significance: 'Big fenced ones replaced the open range by the 1890s.' },
  ],
};
