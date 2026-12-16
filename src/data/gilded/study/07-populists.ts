import { ChapterStudyData } from '@/types/study';

export const GA_POPULISTS_STUDY_DATA: ChapterStudyData = {
  chapterId: 'gilded-populists',
  bigQuestion: 'How did politics respond to the new economy?',
  whyItMatters: 'The 1896 election and the Populists bridge to the Progressive Era.',
  whatYouWillLearn: ['What early reform laws did.', 'What Populists wanted.', 'Why 1896 mattered.'],
  briefing: {
    summary: 'The Pendleton Act of 1883 began hiring some federal workers by merit. The Interstate Commerce Act of 1887 regulated railroad rates. The People’s Party formed in 1892. The Panic of 1893 began a deep depression. McKinley beat Bryan in 1896.',
    examTakeaways: [
      'The laws: Pendleton and Interstate Commerce Acts.',
      'The protest: Farmers’ Alliances and the People’s Party.',
      'The result: McKinley and the gold standard win.',
    ],
    keyTerms: [
      {
        id: 'ga-pendleton',
        term: 'Pendleton Act',
        imageId: 'garfield-shooting',
        definition: 'The 1883 law hiring some federal workers by merit.',
        significance: 'It began to end the spoils system.',
        examTip: 'Link it to Garfield’s killing.',
      },
      {
        id: 'ga-icc',
        term: 'Interstate Commerce Act',
        definition: 'The 1887 law on railroad rates.',
        significance: 'It created the first federal regulatory commission.',
        examTip: 'It was weak at first.',
      },
      {
        id: 'ga-populists',
        term: 'People’s Party',
        imageId: 'populist-button',
        definition: 'The farmers’ party formed in 1892.',
        significance: 'It pushed for government action on the economy.',
        examTip: 'Know the Omaha Platform.',
      },
      {
        id: 'ga-free-silver',
        term: 'Free silver',
        imageId: 'bryan-1896',
        definition: 'Coining silver freely to increase the money supply.',
        significance: 'It would help debtors.',
        examTip: 'Central to the 1896 election.',
      },
    ],
  },
  quiz: [
    { id: 'ga7-q1', question: 'What led to the Pendleton Act of 1883?', options: ['A Supreme Court ruling against the spoils system', 'Garfield’s murder by a disappointed job seeker', 'The Panic of 1893', 'The Pullman strike'], correctIndex: 1, rationale: 'The law set up exams for some federal jobs.', citationRef: 'ga7-1' },
    { id: 'ga7-q2', question: 'What did the Interstate Commerce Act of 1887 require?', options: ['Railroad rates had to be reasonable and just', 'Railroads had to be owned by the government', 'Trusts had to be broken up', 'Farmers got free shipping on every railroad line'], correctIndex: 0, rationale: 'It also banned rebates.', citationRef: 'ga7-2' },
    { id: 'ga7-q3', question: 'What did the 1892 People’s Party platform call for?', options: ['Higher tariffs to protect factory goods', 'An end to the federal income tax', 'Government ownership of railroads', 'Keeping gold as the only real money'], correctIndex: 2, rationale: 'It also called for loans to farmers, more silver coins, an income tax and direct election of senators.', citationRef: 'ga7-8' },
    { id: 'ga7-q4', question: 'In the speech above, what was William Jennings Bryan attacking?', quoteId: 'GA12', options: ['High tariffs', 'Free silver', 'Labor unions in the cities', 'The gold standard'], correctIndex: 3, rationale: 'He wanted free coinage of silver to ease farmers’ debts.', citationRef: 'ga7-6' },
    { id: 'ga7-q5', question: 'Who won the 1896 presidential election?', options: ['William Jennings Bryan', 'William McKinley', 'Grover Cleveland', 'James B. Weaver'], correctIndex: 1, rationale: 'McKinley’s win ended the Populist surge.', citationRef: 'ga7-6' },
    { id: 'ga7-q6', question: 'The 1892 platform above spoke mainly for which group?', quoteId: 'GA11', options: ['Bankers in Eastern cities', 'Factory owners and railroad men', 'Farmers in debt and some workers', 'Southern planters who wanted slavery back'], correctIndex: 2, rationale: 'The Farmers’ Alliance helped create the People’s Party.', citationRef: 'ga7-4' },
  ],
  flashcards: [
    {
      id: 'ga7-fc1',
      term: 'Spoils system',
      definition: 'Giving government jobs to party supporters.',
      significance: 'The Pendleton Act began to change it.',
    },
    { id: 'ga7-fc2', term: 'Gold standard', definition: 'Backing money only with gold.', significance: 'McKinley defended it.' },
    { id: 'ga7-fc3', term: 'Omaha Platform', definition: 'The 1892 Populist program.', significance: 'It called for major reforms.' },
    {
      id: 'ga7-fc4',
      term: 'Panic of 1893',
      definition: 'A financial crisis that began a depression.',
      significance: 'It helped the Populists grow.',
    },
  ],
};
