import { ChapterStudyData } from '@/types/study';

export const PE_WILSON_STUDY_DATA: ChapterStudyData = {
  chapterId: 'progressive-wilson',
  bigQuestion: 'What did Wilson change?',
  whyItMatters: 'The income tax and the Federal Reserve still shape American life.',
  whatYouWillLearn: ['How taxes changed in 1913.', 'What the Federal Reserve does.', 'What Wilson’s reforms left out.'],
  briefing: {
    summary: 'The 16th Amendment allowed an income tax in 1913, and the Underwood tariff added one. The Federal Reserve Act created twelve reserve banks. The FTC and Clayton Act limited business in 1914. Wilson also let his officials segregate federal offices.',
    examTakeaways: [
      'The money: an income tax and lower tariffs.',
      'The banks: the Federal Reserve.',
      'The limits: segregated federal offices.',
    ],
    keyTerms: [
      {
        id: 'pe-16th',
        term: '16th Amendment',
        imageId: 'wilson-congress',
        definition: 'The 1913 amendment allowing a national income tax.',
        significance: 'It gave the government a new source of money.',
        examTip: 'Pair it with the Underwood tariff.',
      },
      {
        id: 'pe-fed',
        term: 'Federal Reserve',
        definition: 'The central bank system created in 1913.',
        significance: 'It manages money and interest rates.',
        examTip: 'Know the twelve regional banks.',
      },
      {
        id: 'pe-clayton',
        term: 'Clayton Antitrust Act',
        definition: 'A 1914 law against unfair business practices.',
        significance: 'It protected unions from antitrust suits.',
        examTip: 'It strengthened the Sherman Act.',
      },
      {
        id: 'pe-ftc',
        term: 'Federal Trade Commission',
        definition: 'A 1914 agency that investigates unfair business practices.',
        significance: 'It enforces fair competition.',
        examTip: 'Link it to the Clayton Act.',
      },
    ],
  },
  quiz: [
    { id: 'pe7-q1', question: 'What did the 16th Amendment allow?', options: ['Votes for women', 'A federal income tax', 'Prohibition', 'Election of senators by voters'], correctIndex: 1, rationale: 'The Underwood Act added a small graduated income tax.', citationRef: 'PE14' },
    { id: 'pe7-q2', question: 'How many regional reserve banks did the Federal Reserve Act create?', options: ['1', '48', '12', '3'], correctIndex: 2, rationale: 'They answered to a board in Washington.', citationRef: 'pe7-2' },
    { id: 'pe7-q3', question: 'What did the Clayton Act say about unions?', options: ['It banned strikes in war industries', 'It set a national minimum wage', 'On paper, it said unions were not trusts', 'It created the Federal Trade Commission'], correctIndex: 2, rationale: 'Courts soon read this narrowly. The FTC came from a separate law.', citationRef: 'pe7-4' },
    { id: 'pe7-q4', question: 'What did the Adamson Act give railroad workers?', options: ['A federal pension', 'The right to strike', 'Free train travel', 'An eight-hour day'], correctIndex: 3, rationale: 'Wilson signed it in 1916.', citationRef: 'pe7-5' },
    { id: 'pe7-q5', question: 'What did Wilson allow in federal offices?', options: ['Women workers', 'Segregation', 'Union organizing', 'Equal pay'], correctIndex: 1, rationale: 'His cabinet segregated offices such as the Post Office and the Treasury.', citationRef: 'pe7-6' },
    { id: 'pe7-q6', question: 'Wilson spoke to Congress in person in April 1913, as shown here. Which law did he push for?', imageId: 'wilson-congress', options: ['The Underwood Tariff, which cut rates', 'The McKinley Tariff, which raised rates', 'The Pure Food and Drug Act', 'The Sherman Antitrust Act'], correctIndex: 0, rationale: 'It made the biggest tariff cuts since the Civil War.', citationRef: 'pe7-1' },
    { id: 'pe7-q7', question: 'Which Wilson reform answered the Panic of 1907?', options: ['The Clayton Act', 'The Adamson Act', 'The Federal Reserve', 'The Federal Trade Commission'], correctIndex: 2, rationale: 'In 1907 J. P. Morgan had to steady the banks because there was no central bank.', citationRef: 'pe7-3' },
  ],
  flashcards: [
    { id: 'pe7-fc1', term: 'Underwood tariff', definition: 'A 1913 law cutting tariffs.', significance: 'It added a small income tax.' },
    { id: 'pe7-fc2', term: 'Adamson Act', definition: 'A 1916 law for railroad workers.', significance: 'It set an eight-hour day.' },
    { id: 'pe7-fc3', term: 'Central bank', definition: 'A bank that manages a nation’s money.', significance: 'The Federal Reserve is one.' },
    { id: 'pe7-fc4', term: 'Price-fixing', definition: 'When rivals agree on prices.', significance: 'The Clayton Act banned it.' },
  ],
};
