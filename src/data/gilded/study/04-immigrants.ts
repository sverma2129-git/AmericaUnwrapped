import { ChapterStudyData } from '@/types/study';

export const GA_IMMIGRANTS_STUDY_DATA: ChapterStudyData = {
  chapterId: 'gilded-immigrants',
  bigQuestion: 'Who were the new immigrants?',
  whyItMatters: 'Immigration reshaped American cities and politics.',
  whatYouWillLearn: ['Why immigrants came.', 'Where they came from.', 'How they built communities.'],
  briefing: {
    summary: 'More than 25 million immigrants arrived from 1870 to 1920. More came from Italy, Poland and eastern Europe than before. Ellis Island opened in 1892. By 1890 immigrants and their children were about 60 percent of most large northern cities.',
    examTakeaways: [
      'The numbers: over 25 million from 1870 to 1920.',
      'The pull: industrial jobs.',
      'The result: ethnic neighborhoods in growing cities.',
    ],
    keyTerms: [
      {
        id: 'ga-new-immigrants',
        term: 'New immigrants',
        imageId: 'immigrant-family',
        definition: 'Immigrants from southern and eastern Europe after about 1880.',
        significance: 'They changed the makeup of cities.',
        examTip: 'Contrast them with Irish and German arrivals.',
      },
      {
        id: 'ga-ellis',
        term: 'Ellis Island',
        imageId: 'ellis-island',
        definition: 'The immigration station in New York harbor, opened in 1892.',
        significance: 'Millions passed through it.',
        examTip: 'Do not confuse it with Angel Island in California.',
      },
      {
        id: 'ga-push-pull',
        term: 'Push and pull factors',
        definition: 'Reasons people leave home and reasons they choose a new place.',
        significance: 'They explain migration.',
        examTip: 'Work was the strongest pull.',
      },
      {
        id: 'ga-ethnic-neighborhood',
        term: 'Ethnic neighborhood',
        imageId: 'mulberry-street',
        definition: 'An area where people from one homeland lived together.',
        significance: 'It helped newcomers adjust.',
        examTip: 'Link it to chain migration.',
      },
      {
        id: 'ga-nativism',
        term: 'Nativism',
        definition: 'Fear and dislike of immigrants, along with a push to keep them out.',
        significance: 'It drove the literacy test of 1917 and the quota laws of the 1920s.',
        examTip: 'Name Josiah Strong and the American Protective Association as examples.',
      },
      {
        id: 'ga-assimilation',
        term: 'Assimilation',
        definition: 'The process of immigrants blending into the culture of their new country.',
        significance: 'Most immigrants both adapted to American life and kept parts of their old culture.',
        examTip: 'Contrast it with nativists who said the new immigrants could not fit in.',
      },
    ],
  },
  quiz: [
    { id: 'ga4-q1', question: 'Why did many young men from Italy and the Balkans come to America?', options: ['To escape a draft into the army', 'To earn money and go home', 'To claim free land in the West', 'To join family already in the cities'], correctIndex: 1, rationale: 'Not all immigrants meant to stay. Many worked a few years and went home to buy land.', citationRef: 'ga4-5' },
    { id: 'ga4-q2', question: 'What was the strongest pull for immigrants?', options: ['Jobs in growing American industries', 'Free land under the Homestead Act', 'The right to vote right away', 'Free passage paid by the government'], correctIndex: 0, rationale: 'Some fled persecution, but work drew the most.', citationRef: 'ga4-1' },
    { id: 'ga4-q3', question: 'What happened to newcomers at Ellis Island after 1892?', options: ['They received free land in the West', 'They swore an oath as new citizens', 'Officials examined each one', 'They had to show a signed job offer'], correctIndex: 2, rationale: 'People with contagious diseases could be held in hospital wards on the island.', citationRef: 'ga4-3' },
    { id: 'ga4-q4', question: 'What did immigrant communities build?', options: ['Separate state governments', 'Their own private railroads', 'Their own militias to guard the neighborhood', 'Churches, newspapers and aid societies'], correctIndex: 3, rationale: 'They built ethnic neighborhoods with mutual aid societies and newspapers in many languages.', citationRef: 'ga4-2' },
    { id: 'ga4-q5', question: 'What did Emma Lazarus’s poem, quoted above, offer?', quoteId: 'GA05', options: ['A warning against new immigrants', 'A welcome to the poor of other lands', 'A promise of free land in the West', 'A call to close the nation’s ports to newcomers'], correctIndex: 1, rationale: 'A 1903 plaque with the poem sits in the Statue of Liberty’s pedestal.', citationRef: 'ga4-4' },
    { id: 'ga4-q6', question: 'This photograph shows an Italian family at Ellis Island. Where did more and more immigrants come from after 1880?', imageId: 'immigrant-family', options: ['Northern Europe and Britain', 'China and Japan', 'Southern and Eastern Europe', 'Mexico and Canada'], correctIndex: 2, rationale: 'Italians, Poles and Eastern European Jews outnumbered the Irish and Germans.', citationRef: 'ga4-1' },
    { id: 'ga4-q7', question: 'Why did the American Protective Association push for a literacy test?', options: ['To help newcomers learn English faster', 'To train new immigrants for factory jobs', 'To cut the number of immigrants coming in', 'To bring more teachers to the cities'], correctIndex: 2, rationale: 'Nativists such as Josiah Strong saw immigrants from southern and eastern Europe as a threat. A reading test would keep many out. Congress passed one in 1917.', citationRef: 'ga4-6' },
  ],
  flashcards: [
    {
      id: 'ga4-fc1',
      term: 'Chain migration',
      definition: 'When immigrants follow family or neighbors who came earlier.',
      significance: 'It built ethnic neighborhoods.',
    },
    {
      id: 'ga4-fc2',
      term: 'Annie Moore',
      definition: 'The first person processed at Ellis Island.',
      significance: 'She came from Ireland in 1892.',
    },
    { id: 'ga4-fc3', term: 'Emma Lazarus', definition: 'The poet of The New Colossus.', significance: 'She wrote it in 1883.' },
    { id: 'ga4-fc4', term: 'Steerage', definition: 'The cheapest space on an ocean ship.', significance: 'Most immigrants traveled this way.' },
  ],
};
