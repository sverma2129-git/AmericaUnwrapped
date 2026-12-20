import { ChapterStudyData } from '@/types/study';

export const GA_INDUSTRY_STUDY_DATA: ChapterStudyData = {
  chapterId: 'gilded-industry',
  bigQuestion: 'What made the new economy?',
  whyItMatters: 'Industrial growth set up every other change of the era.',
  whatYouWillLearn: ['How railroads made one market.', 'What new technology did.', 'Why the age was called gilded.'],
  briefing: {
    summary: 'Railroad mileage tripled in the twenty years after 1861. Factories made goods in huge numbers, and Edison’s Pearl Street station opened in 1882. By 1900 the United States led the world in manufacturing. The richest 1 percent held about a fourth of the wealth in 1890.',
    examTakeaways: [
      'The rails: a national market built with government aid.',
      'The machines: mass production and electric power.',
      'The gap: great fortunes and deep poverty.',
    ],
    keyTerms: [
      {
        id: 'ga-gilded-age',
        term: 'Gilded Age',
        definition: 'The period from about 1870 to 1900, named by Twain and Warner.',
        significance: 'The name points to wealth covering deep problems.',
        examTip: 'Use it for the whole era of industrial growth.',
      },
      {
        id: 'ga-mass-production',
        term: 'Mass production',
        imageId: 'steel-mill',
        definition: 'Making goods in huge numbers with machines and divided tasks.',
        significance: 'It made goods cheaper and firms bigger.',
        examTip: 'Link it to railroads and national markets.',
      },
      {
        id: 'ga-national-market',
        term: 'National market',
        definition: 'One market where goods are sold across the country.',
        significance: 'Railroads made it possible.',
        examTip: 'Chicago meatpacking is a good example.',
      },
      {
        id: 'ga-pearl-street',
        term: 'Pearl Street station',
        imageId: 'edison-lab',
        definition: 'Edison’s 1882 electric power plant in Manhattan.',
        significance: 'It began the age of electric power.',
        examTip: 'Use it for Topic 6.5.',
      },
      {
        id: 'ga-bessemer',
        term: 'Bessemer process',
        definition: 'A method of making steel in large amounts at low cost, used along with the open-hearth process.',
        significance: 'Cheap steel built railroads, bridges and skyscrapers and made the United States the top steel producer by 1910.',
        examTip: 'Use it to explain why steel became the backbone of industry, and link it to Carnegie.',
      },
    ],
  },
  quiz: [
    { id: 'ga1-q1', question: 'What happened to railroad mileage after 1861?', options: ['It doubled by 1865 and then stopped growing', 'It tripled in twenty years, then tripled again', 'It shrank as canals and steamboats took over shipping', 'It grew only in the Northeast'], correctIndex: 1, rationale: 'It tripled in twenty years and tripled again over the next forty.', citationRef: 'ga1-1' },
    { id: 'ga1-q2', question: 'What did McCormick’s reaper factory show?', options: ['Factories now made machines on a huge scale', 'Farm machines were still made one at a time by hand', 'Farmers had stopped buying machines', 'Most factories had moved to the South'], correctIndex: 0, rationale: 'It made 21,000 machines in 1880 and over 100,000 a year by 1889.', citationRef: 'ga1-3' },
    { id: 'ga1-q3', question: 'How did electricity change cities after 1882?', options: ['Most of their factories closed at night', 'They lost people to the farms', 'They spread out and grew taller', 'They stopped burning coal'], correctIndex: 2, rationale: 'Electric streetcars let cities spread out, and electric elevators let them grow up.', citationRef: 'ga1-2' },
    { id: 'ga1-q4', question: 'What does gilded mean?', options: ['Made of solid gold all the way through', 'Run by guilds of skilled workers', 'Owned by the government', 'Covered with a thin layer of gold'], correctIndex: 3, rationale: 'Twain’s label suggested a shiny surface over deep problems.', citationRef: 'ga1-5' },
    { id: 'ga1-q5', question: 'What puzzle did Henry George describe in 1879?', quoteId: 'GA01', options: ['Why so many factories were moving to the South', 'Why poverty grew alongside progress', 'Why prices rose so quickly', 'Why immigrants left the cities'], correctIndex: 1, rationale: 'He asked why so much new wealth left so many people poor.', citationRef: 'GA01' },
    { id: 'ga1-s1', question: 'About how much of the nation’s wealth did the richest 1 percent hold in 1890?', quoteId: 'GA01', options: ['About a fourth', 'About a tenth', 'About a half', 'About a fiftieth'], correctIndex: 0, rationale: 'The richest 1 percent held about a fourth of the wealth, which is the kind of gap George described.', citationRef: 'GA01' },
    { id: 'ga1-s2', question: 'How does the word gilded fit the puzzle George describes?', quoteId: 'GA01', options: ['It means solid gold throughout', 'It means a shiny surface over deep problems', 'It means run by guilds', 'It means owned by the government'], correctIndex: 1, rationale: 'Twain’s label suggested a thin layer of gold over deep problems such as poverty and unequal wealth.', citationRef: 'GA01' },
    { id: 'ga1-q6', question: 'This picture shows workers beside a huge steel ingot at Carnegie Steel. Which change does it best show?', imageId: 'steel-mill', options: ['Industry grew to a huge scale', 'Most work moved back to farms', 'Skilled crafts replaced factories', 'Steel lost out to iron and wood'], correctIndex: 0, rationale: 'Giant plants made goods in amounts no workshop could.', citationRef: 'ga1-3' },
    { id: 'ga1-q7', question: 'What did the Bessemer and open-hearth processes change?', options: ['They let workers make steel by hand in small shops', 'They made iron stronger than steel for the first time', 'They moved steelmaking from Pennsylvania to Britain', 'They made steel cheap enough to use in huge amounts'], correctIndex: 3, rationale: 'Output rose from 13,000 tons in 1860 to 10 million in 1900, and the price fell more than 80 percent.', citationRef: 'ga1-7' },
  ],
  flashcards: [
    {
      id: 'ga1-fc1',
      term: 'Railroad land grants',
      definition: 'Land given by governments to build railroads.',
      significance: 'They helped make a national network.',
    },
    {
      id: 'ga1-fc2',
      term: 'Henry George',
      definition: 'An economist who wrote Progress and Poverty in 1879.',
      significance: 'He asked why poverty grew with progress.',
    },
    {
      id: 'ga1-fc3',
      term: 'Chicago',
      definition: 'The meatpacking and rail hub of the Midwest.',
      significance: 'It linked farms to eastern markets.',
    },
    { id: 'ga1-fc4', term: 'Electric elevator', definition: 'A lift powered by electricity.', significance: 'It helped cities build up.' },
  ],
};
