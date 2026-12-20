import { ChapterStudyData } from '@/types/study';

export const CATTLE_STUDY_DATA: ChapterStudyData = {
  chapterId: 'west-cattle',
  bigQuestion: 'Why did the open range rise and fall?',
  whyItMatters: 'The cattle boom shows how markets and machines remade the West.',
  whatYouWillLearn: ['Why the drives began.', 'Who the cowboys were.', 'Why the boom ended.'],
  briefing: {
    summary: 'Cheap Texas cattle and costly eastern beef started the long drives in 1866. Cowboys drove herds to railroads in Kansas. About one in four cowboys was Black. Barbed wire closed the range, a hard winter struck in 1886 and large ranches took over.',
    examTakeaways: [
      'The start: price gaps and railroads.',
      'The workers: a mixed group, including many Black cowboys.',
      'The end: barbed wire, weather and big ranches.',
    ],
    keyTerms: [
      {
        id: 'we-long-drive',
        term: 'Long drive',
        imageId: 'cowboy-herd',
        definition: 'Moving cattle on foot to a railroad.',
        significance: 'It linked Texas to eastern markets.',
        examTip: 'It lasted about twenty years.',
      },
      {
        id: 'we-open-range',
        term: 'Open range',
        definition: 'Unfenced grassland where herds grazed.',
        significance: 'The cattle boom depended on it.',
        examTip: 'Barbed wire closed it.',
      },
      {
        id: 'we-cow-town',
        term: 'Cattle town',
        definition: 'A town where drives ended and cattle were shipped.',
        significance: 'Abilene and Dodge City grew this way.',
        examTip: 'Use it for new centers of business.',
      },
      {
        id: 'we-barbed-wire',
        term: 'Barbed wire',
        definition: 'Twisted wire with sharp points, used for fences.',
        significance: 'It ended the open range.',
        examTip: 'It also helped farmers.',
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
    { id: 'we4-fc1', term: 'Steer', definition: 'A male cattle raised for beef.', significance: 'Its price was far higher in the East.' },
    {
      id: 'we4-fc2',
      term: 'Abilene',
      definition: 'A Kansas town at the end of the Chisholm Trail.',
      significance: 'Herds were loaded on trains there.',
    },
    { id: 'we4-fc3', term: 'Nat Love', definition: 'A Black cowboy who wrote about his life.', significance: 'His book appeared in 1907.' },
    { id: 'we4-fc4', term: 'Ranch', definition: 'A large farm for raising livestock.', significance: 'Big ranches replaced open range.' },
  ],
};
