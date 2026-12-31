import { ChapterStudyData } from '@/types/study';

export const GA_LABOR_STUDY_DATA: ChapterStudyData = {
  chapterId: 'gilded-labor',
  bigQuestion: 'Why did workers organize, and why did they lose?',
  whyItMatters: 'Labor conflict is one of the main themes of the period on the test.',
  whatYouWillLearn: ['What factory work was like.', 'How the Knights and AFL differed.', 'Why the great strikes failed.'],
  briefing: {
    summary: 'Workers put in about sixty hours a week. The Knights of Labor grew to over 700,000 by 1886, and the AFL organized skilled crafts. The strikes of 1877, 1892 and 1894 were broken by militias, troops and courts. Haymarket in 1886 linked unions with violence.',
    examTakeaways: [
      'The conditions: workers put in about sixty hours a week and could still earn too little to live on.',
      'The unions: the Knights took almost all workers, while the AFL took only skilled ones.',
      'The result: troops, private guards and courts broke the great strikes.',
    ],
    keyTerms: [
      {
        id: 'ga-knights',
        term: 'Knights of Labor',
        definition: 'A union that welcomed skilled and unskilled workers, both men and women.',
        significance: 'It had more than 700,000 members in 1886 and shrank fast after the Haymarket bombing.',
        examTip: 'Contrast it with the AFL, which took only skilled craft workers.',
      },
      {
        id: 'ga-afl',
        term: 'American Federation of Labor',
        definition: 'A group of unions for skilled craft workers.',
        significance: 'It lasted because it went after practical goals such as better pay, shorter hours and safety.',
        examTip: 'Name Samuel Gompers, its leader, and contrast it with the Knights of Labor.',
      },
      {
        id: 'ga-haymarket',
        term: 'Haymarket affair',
        imageId: 'haymarket-1886',
        definition: 'A bombing at an 1886 labor rally in Chicago.',
        significance: 'Newspapers tied unions to violence and foreign radicals, and the Knights of Labor shrank.',
        examTip: 'No one learned who threw the bomb, yet eight anarchists were convicted.',
      },
      {
        id: 'ga-pullman',
        term: 'Pullman strike',
        imageId: 'pullman-troops',
        definition: 'An 1894 strike that began when a railroad car company cut pay but not rent.',
        significance: 'Trains stopped across the country until federal troops and a court order broke the strike.',
        examTip: 'Use it to show the government siding with owners. Eugene Debs went to jail.',
      },
      {
        id: 'ga-molly-maguires',
        term: 'Molly Maguires',
        definition: 'A secret group of Irish coal miners in eastern Pennsylvania who used violence against mine owners in the 1870s.',
        significance: 'Detectives exposed them, and ten were hanged in 1877.',
        examTip: 'Use them to show why most workers turned to unions instead of secret violence.',
      },
    ],
  },
  quiz: [
    { id: 'ga3-q1', question: 'Why did wives and children in workers’ families often take jobs?', options: ['Laws required every adult to work', 'One wage often did not cover a family', 'Factories paid women more than men', 'Schools closed during the busy seasons'], correctIndex: 1, rationale: 'A typical worker put in about sixty hours a week and could still earn less than a family needed.', citationRef: 'ga3-7' },
    { id: 'ga3-q2', question: 'What started the Great Railroad Strike of 1877?', options: ['Railroads cut wages', 'Congress banned unions', 'Workers asked for an eight-hour day', 'The Pullman company raised rents'], correctIndex: 0, rationale: 'Workers struck from Baltimore to St. Louis.', citationRef: 'ga3-1' },
    { id: 'ga3-q3', question: 'Who could join the Knights of Labor?', options: ['Only skilled craftsmen, each in a separate trade union', 'Only factory owners and managers', 'Skilled and unskilled workers, including women', 'Only men born in the United States'], correctIndex: 2, rationale: 'It had over 700,000 members by 1886. The AFL later organized skilled workers by craft.', citationRef: 'ga3-2' },
    { id: 'ga3-q4', question: 'What happened after the Haymarket bombing?', options: ['The Knights of Labor grew stronger than ever before that year', 'Congress passed an eight-hour day law', 'The bomb thrower was caught and tried', 'Eight anarchists were convicted, and four were hanged'], correctIndex: 3, rationale: 'No one proved who threw the bomb, and the Knights were blamed.', citationRef: 'ga3-3' },
    { id: 'ga3-q5', question: 'What broke the Pullman strike in 1894?', options: ['A vote by the strikers to go back to work', 'Federal troops and a court order', 'A raise from George Pullman', 'State militia from Michigan'], correctIndex: 1, rationale: 'The government used an injunction and troops against Debs’s union.', citationRef: 'ga3-6' },
    { id: 'ga3-q6', question: 'Hayes wrote the words above in his diary. What had he done to end the strike?', quoteId: 'GA04', options: ['He raised railroad wages', 'He arrested railroad owners', 'He sent federal troops', 'He let the strike run its course'], correctIndex: 2, rationale: 'Federal troops helped put the strike down.', citationRef: 'ga3-1' },
    { id: 'ga3-s1', question: 'What started the strike Hayes refers to?', quoteId: 'GA04', options: ['Railroads cut wages', 'Congress banned unions', 'Workers asked for an eight-hour day', 'Pullman raised rents'], correctIndex: 0, rationale: 'The Great Railroad Strike of 1877 began when railroads cut wages, and workers struck from Baltimore to St. Louis.', citationRef: 'GA04' },
    { id: 'ga3-s2', question: 'Which later strike was also broken by federal troops and a court order?', quoteId: 'GA04', options: ['The Homestead strike of 1892', 'The Pullman strike of 1894', 'The Lowell strike of 1836', 'The Haymarket meeting of 1886'], correctIndex: 1, rationale: 'The government used an injunction and troops against Debs’s union in 1894.', citationRef: 'GA04' },
    { id: 'ga3-q7', question: 'This picture shows Pinkerton guards surrendering to strikers at Homestead in 1892. How did the strike end?', imageId: 'homestead-1892', options: ['State troops came, and the union was broken', 'The workers won higher pay', 'Carnegie sold the mill to the workers who ran it', 'Congress banned private guards'], correctIndex: 0, rationale: 'The governor sent the militia, and the union was largely destroyed.', citationRef: 'ga3-5' },
    { id: 'ga3-q8', question: 'What did the fate of the Molly Maguires teach many workers?', options: ['Secret violence would be met with harsher force', 'Mine owners would raise pay to avoid trouble', 'Courts would protect unions that went on strike', 'Irish miners could win by working with owners'], correctIndex: 0, rationale: 'Owners planted detectives, and ten men were hanged in 1877. Without an organized union behind them, violent protest only brought harsher punishment.', citationRef: 'ga3-10' },
  ],
  flashcards: [
    { id: 'ga3-fc1', term: 'Strike', definition: 'When workers stop working to win their demands.', significance: 'There were more than 20,000 strikes and lockouts from 1880 to 1900.' },
    { id: 'ga3-fc2', term: 'Pinkertons', definition: 'Private guards that companies hired to fight strikes.', significance: 'Workers at Homestead fought them for hours in 1892 and made them surrender.' },
    {
      id: 'ga3-fc3',
      term: 'Injunction',
      definition: 'A court order to stop doing something.',
      significance: 'A court used one in 1894 to end the Pullman strike.',
    },
    {
      id: 'ga3-fc4',
      term: 'Eugene Debs',
      definition: 'The leader of the American Railway Union.',
      significance: 'Debs was jailed after the Pullman strike and later became a Socialist leader.',
    },
  ],
};
