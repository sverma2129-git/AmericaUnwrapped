import { ChapterStudyData } from '@/types/study';

export const MYTH_STUDY_DATA: ChapterStudyData = {
  chapterId: 'west-myth',
  bigQuestion: 'How did the West become a legend?',
  whyItMatters: 'The legend still shapes how people picture American history.',
  whatYouWillLearn: ['How the West was pictured.', 'What Turner argued.', 'What the legend left out.'],
  briefing: {
    summary: 'Twain told comic western tales in 1872. Bierstadt painted grand, idealized views. Buffalo Bill opened his Wild West show in 1883. In 1893 Turner argued that the frontier had shaped American character and democracy. Later historians noted whom he left out.',
    examTakeaways: [
      'The image: books, paintings and Buffalo Bill’s shows made the West look empty and exciting.',
      'The theory: in 1893 Turner said the frontier had made Americans independent and democratic.',
      'The limit: his story left out Native peoples, Mexicans, Chinese workers and many women.',
    ],
    keyTerms: [
      {
        id: 'we-frontier',
        term: 'Frontier',
        definition: 'The line between settled and unsettled land, as Americans saw it.',
        significance: 'The 1890 census said there was no longer a clear one.',
        examTip: 'Question the word. Native nations and Mexicans already lived on the other side.',
      },
      {
        id: 'we-turner',
        term: 'Frontier thesis',
        imageId: 'frederick-turner',
        definition: 'Frederick Jackson Turner’s 1893 claim that the frontier made Americans independent and democratic.',
        significance: 'It shaped how historians wrote about the West for many years.',
        examTip: 'Give one criticism: it left out Native peoples, Mexicans, Chinese workers and women.',
      },
      {
        id: 'we-wild-west',
        term: 'Wild West show',
        imageId: 'wild-west-poster',
        definition: 'A traveling show with riding, shooting and staged battles.',
        significance: 'It taught audiences to see white settlement as progress and as an adventure.',
        examTip: 'Name Buffalo Bill Cody, whose show opened in 1883.',
      },
      {
        id: 'we-bierstadt',
        term: 'Albert Bierstadt',
        imageId: 'bierstadt-rockies',
        definition: 'A German-born painter of huge, glowing western landscapes.',
        significance: 'The paintings made the West look empty and perfect, waiting for Americans to claim it.',
        examTip: 'Use a Bierstadt painting as a source on what people wanted to believe, not on what was there.',
      },
    ],
  },
  quiz: [
    { id: 'we5-q1', question: 'What was Roughing It?', options: ['A painting of the Rockies by Albert Bierstadt', 'Mark Twain’s comic book about life in the Far West', 'A show about cowboys run by Buffalo Bill', 'A history of the frontier written by Frederick Jackson Turner'], correctIndex: 1, rationale: 'Twain’s 1872 book told comic stories of his years in Nevada.', citationRef: 'we5-1' },
    { id: 'we5-q2', question: 'How did Bierstadt’s paintings show the wilderness?', options: ['As grand and idealized, larger than life', 'As crowded with farms and towns', 'As harsh, dangerous country no settler could survive', 'As empty land ruined by mining'], correctIndex: 0, rationale: 'His idealized views sold for high prices.', citationRef: 'we5-2' },
    { id: 'we5-q3', question: 'What did Buffalo Bill’s Wild West include?', options: ['Lectures on the history of the West', 'Real treaty councils with Native leaders', 'Riding, shooting and staged battles', 'Plays based on Mark Twain’s stories'], correctIndex: 2, rationale: 'The show had trick riding, sharpshooting and staged attacks on stagecoaches. Crowds took it as the real West, though it was a performance.', citationRef: 'we5-3' },
    { id: 'we5-q4', question: 'What did Turner say the frontier had shaped?', options: ['The nation’s banks and factories', 'The country’s ties to Europe', 'The growth of Southern cotton', 'American character and democracy'], correctIndex: 3, rationale: 'He argued the frontier made Americans independent and democratic.', citationRef: 'we5-4' },
    { id: 'we5-q5', question: 'What did Turner say in 1893 about the frontier?', quoteId: 'WE10', options: ['It would last another century', 'It had closed', 'It had moved to Alaska', 'It had never really existed'], correctIndex: 1, rationale: 'He began from a census statement that there was no longer a frontier line.', citationRef: 'WE10' },
    { id: 'we5-s1', question: 'What did Turner say the frontier had shaped?', quoteId: 'WE10', options: ['The nation’s banks', 'American character and democracy', 'The Southern cotton trade', 'The country’s ties to Europe'], correctIndex: 1, rationale: 'He argued that the frontier made Americans independent and democratic.', citationRef: 'WE10' },
    { id: 'we5-s2', question: 'Which people does Turner’s account leave out?', quoteId: 'WE10', options: ['Native nations who already lived in the West', 'Farmers on the Plains', 'Miners at the Comstock', 'Railroad builders'], correctIndex: 0, rationale: 'He told the story from the settlers’ side, and later historians noted whom he left out.', citationRef: 'WE10' },
    { id: 'we5-q6', question: 'This poster advertised Buffalo Bill’s Wild West. How did shows like it shape memory of the West?', imageId: 'wild-west-poster', options: ['They warned Americans against moving west', 'They showed the West as a land of factories', 'They made a dramatic, simplified story of conquest', 'They taught careful history from Native points of view'], correctIndex: 2, rationale: 'Staged battles and stagecoach attacks turned the West into entertainment.', citationRef: 'we5-3' },
    { id: 'we5-q7', question: 'Turner wrote the words above as a historian in 1893. Which people does his view leave out?', quoteId: 'WE09', options: ['Native nations who already lived in the West', 'Farmers who settled the Great Plains', 'Miners who opened silver mines like the Comstock Lode', 'Railroad builders from the East'], correctIndex: 0, rationale: 'He told the story from the settlers’ side. Later historians pointed out that the West was already home to Native nations and Mexicans.', citationRef: 'we5-4' },
  ],
  flashcards: [
    {
      id: 'we5-fc1',
      term: 'Buffalo Bill',
      definition: 'The show name of William Cody, who ran a famous Wild West show.',
      significance: 'His scenes shaped the way later movies showed the West.',
    },
    { id: 'we5-fc2', term: '1893', definition: 'The year Turner gave his talk about the frontier in Chicago.', significance: 'It came three years after the census said the frontier line was gone.' },
    {
      id: 'we5-fc3',
      term: 'Idealize',
      definition: 'To show something as better than it really is.',
      significance: 'Paintings and shows did this to the West.',
    },
    { id: 'we5-fc4', term: 'Census', definition: 'An official count of a country’s people.', significance: 'Turner built his argument on a statement from the one taken in 1890.' },
  ],
};
