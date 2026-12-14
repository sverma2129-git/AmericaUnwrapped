import { ChapterStudyData } from '@/types/study';

export const PE_WOMEN_STUDY_DATA: ChapterStudyData = {
  chapterId: 'progressive-women',
  bigQuestion: 'How did women change reform and politics?',
  whyItMatters: 'The 18th and 19th Amendments are key turning points of the period.',
  whatYouWillLearn: ['What women’s clubs did.', 'Why prohibition passed.', 'How women won the vote.'],
  briefing: {
    summary: 'Women formed clubs and the WCTU. The Anti-Saloon League helped pass the 18th Amendment in 1919. Six western states let women vote by 1911. Picketers were jailed in 1917. The 19th Amendment was ratified in 1920.',
    examTakeaways: ['The groups: clubs and the WCTU.', 'The ban: the 18th Amendment.', 'The vote: the 19th Amendment.'],
    keyTerms: [
      {
        id: 'pe-wctu',
        term: 'Woman’s Christian Temperance Union',
        imageId: 'carrie-nation',
        definition: 'A women’s group founded in 1874 to fight alcohol.',
        significance: 'It became a large political force.',
        examTip: 'Link it to Frances Willard.',
      },
      {
        id: 'pe-prohibition',
        term: 'Prohibition',
        definition: 'The ban on making and selling alcohol.',
        significance: 'The 18th Amendment made it national.',
        examTip: 'It began in January 1920.',
      },
      {
        id: 'pe-suffrage',
        term: 'Suffrage',
        imageId: 'suffrage-parade',
        definition: 'The right to vote.',
        significance: 'Women fought for it for decades.',
        examTip: 'The 19th Amendment won it in 1920.',
      },
      {
        id: 'pe-nwp',
        term: 'National Woman’s Party',
        imageId: 'silent-sentinels',
        definition: 'Alice Paul’s group that marched and picketed.',
        significance: 'It used bold protest.',
        examTip: 'Contrast it with quieter groups.',
      },
    ],
  },
  quiz: [
    { id: 'pe2-q1', question: 'When was the Woman’s Christian Temperance Union founded?', options: ['1893', '1874', '1919', '1848'], correctIndex: 1, rationale: 'It grew under Frances Willard. The Anti-Saloon League came in 1893.', citationRef: 'pe2-2' },
    { id: 'pe2-q2', question: 'What did the 18th Amendment do?', options: ['Banned making and selling alcohol', 'Gave women the vote', 'Allowed an income tax', 'Let voters elect their senators directly'], correctIndex: 0, rationale: 'National prohibition began in January 1920.', citationRef: 'pe2-4' },
    { id: 'pe2-q3', question: 'Where did women first win the vote?', options: ['In New England', 'In the South', 'In western states', 'In the big Midwestern states'], correctIndex: 2, rationale: 'By 1911 six western states let women vote.', citationRef: 'pe2-5' },
    { id: 'pe2-q4', question: 'What did Alice Paul’s group do starting in 1917?', options: ['Led a boycott of the war', 'Founded the WCTU', 'Formed a new party in Ohio', 'Picketed the White House'], correctIndex: 3, rationale: 'Over 150 were jailed.', citationRef: 'pe2-5' },
    { id: 'pe2-q5', question: 'Which state’s vote ratified the 19th Amendment in 1920?', options: ['New York', 'Tennessee', 'Wyoming', 'Kentucky'], correctIndex: 1, rationale: 'Tennessee was the 36th state to ratify.', citationRef: 'pe2-6' },
    { id: 'pe2-q6', question: 'Rose Schneiderman said the words above in 1912. What did she mean?', quoteId: 'PE05', options: ['Workers should grow their own food in city gardens', 'Women should leave factory jobs and go home', 'Working women needed decent lives, not just wages', 'Flowers should be sold in factories'], correctIndex: 2, rationale: 'Bread stood for wages, and roses for a life worth living.', citationRef: 'PE05' },
    { id: 'pe2-q7', question: 'How did some white suffragists try to win Southern support?', options: ['By promising to end segregation in the South once they won', 'By backing the 15th Amendment', 'By asking Black women to lead the movement', 'By saying white women’s votes would offset Black votes'], correctIndex: 3, rationale: 'The movement was divided over race.', citationRef: 'pe2-7' },
  ],
  flashcards: [
    { id: 'pe2-fc1', term: 'Frances Willard', definition: 'Leader of the WCTU.', significance: 'She took up many reforms.' },
    { id: 'pe2-fc2', term: 'Alice Paul', definition: 'Leader of the National Woman’s Party.', significance: 'She used marches and pickets.' },
    {
      id: 'pe2-fc3',
      term: 'Anti-Saloon League',
      definition: 'A group that fought for prohibition.',
      significance: 'It pressed lawmakers on one issue.',
    },
    {
      id: 'pe2-fc4',
      term: 'Rose Schneiderman',
      definition: 'A labor leader for working women.',
      significance: 'She asked for bread and roses.',
    },
  ],
};
