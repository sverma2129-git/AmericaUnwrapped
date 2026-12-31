import { ChapterStudyData } from '@/types/study';

export const PE_WILSON_STUDY_DATA: ChapterStudyData = {
  chapterId: 'progressive-wilson',
  bigQuestion: 'What did Wilson change?',
  whyItMatters: 'The income tax and the Federal Reserve still shape American life.',
  whatYouWillLearn: ['How taxes changed in 1913.', 'What the Federal Reserve does.', 'What Wilson’s reforms left out.'],
  briefing: {
    summary: 'The 16th Amendment allowed an income tax in 1913, and the Underwood tariff added one. The Federal Reserve Act created twelve reserve banks. The FTC and Clayton Act limited business in 1914. Wilson also let his officials segregate federal offices.',
    examTakeaways: [
      'The money: Wilson cut tariffs and replaced the lost money with an income tax.',
      'The banks: the Federal Reserve gave the country a central bank to help steady the economy.',
      'The limits: Wilson let his cabinet segregate federal offices, and many Black workers were demoted or fired.',
    ],
    keyTerms: [
      {
        id: 'pe-16th',
        term: '16th Amendment',
        imageId: 'wilson-congress',
        definition: 'The 1913 amendment that lets Congress tax people’s incomes.',
        significance: 'It replaced money the government lost when tariffs were cut.',
        examTip: 'Remember that wars later made this tax a main source of federal money.',
      },
      {
        id: 'pe-fed',
        term: 'Federal Reserve',
        definition: 'The central bank system Wilson created in 1913, with twelve regional banks.',
        significance: 'It can change interest rates and the amount of money to steady the economy.',
        examTip: 'Explain the cause: in the Panic of 1907, the country had to depend on J. P. Morgan.',
      },
      {
        id: 'pe-clayton',
        term: 'Clayton Antitrust Act',
        definition: 'A 1914 law that spelled out which business practices were illegal.',
        significance: 'It banned mergers that cut competition and tried to keep unions from being treated as trusts.',
        examTip: 'Pair it with the Sherman Act of 1890, which was too vague to work well.',
      },
      {
        id: 'pe-ftc',
        term: 'Federal Trade Commission',
        definition: 'A federal agency created in 1914 to look into unfair business practices.',
        significance: 'It gave the government a way to watch companies all the time.',
        examTip: 'Group it with the Clayton Act and the Federal Reserve as Wilson’s main reforms.',
      },
    ],
  },
  quiz: [
    { id: 'pe7-q1', question: 'What did the 16th Amendment allow?', options: ['Votes for women', 'A federal income tax', 'Prohibition', 'Election of senators by voters'], correctIndex: 1, rationale: 'The Underwood Act added a small graduated income tax.', citationRef: 'PE14' },
    { id: 'pe7-q2', question: 'What did the Federal Reserve Act give the country?', options: ['A tax on goods from abroad', 'A way to add or remove money', 'A court to break up trusts', 'Insurance for every bank deposit'], correctIndex: 1, rationale: 'In 1907 there was no central bank to step in. The Fed could change interest rates and the money supply.', citationRef: 'pe7-2' },
    { id: 'pe7-q3', question: 'What did the Clayton Act say about unions?', options: ['It banned strikes in war industries', 'It set a national minimum wage', 'On paper, it said unions were not trusts', 'It created the Federal Trade Commission'], correctIndex: 2, rationale: 'Courts soon read this narrowly. The FTC came from a separate law.', citationRef: 'pe7-4' },
    { id: 'pe7-q4', question: 'What did the Adamson Act give railroad workers?', options: ['A federal pension', 'The right to strike', 'Free train travel', 'An eight-hour day'], correctIndex: 3, rationale: 'Railroad unions had threatened a national strike in 1916. Wilson signed the act so that the trains would keep running.', citationRef: 'pe7-5' },
    { id: 'pe7-q5', question: 'Wilson let his cabinet segregate federal offices. What does this show about progressive reform?', options: ['It ended segregation across the South', 'It often helped only white Americans', 'Black reformers led most of its work', 'It left federal offices untouched'], correctIndex: 1, rationale: 'Many Black federal workers were demoted or fired.', citationRef: 'pe7-6' },
    { id: 'pe7-q6', question: 'Wilson spoke to Congress in person in April 1913, as shown here. Which law did he push for?', imageId: 'wilson-congress', options: ['The Underwood Tariff, which cut rates', 'The McKinley Tariff, which raised rates', 'The Pure Food and Drug Act', 'The Sherman Antitrust Act'], correctIndex: 0, rationale: 'It made the biggest tariff cuts since the Civil War.', citationRef: 'pe7-1' },
    { id: 'pe7-q8', question: 'Why did Wilson speak to Congress in person, as no president had since John Adams?', imageId: 'wilson-congress', options: ['The Constitution newly required it', 'Congress had asked him to explain a scandal', 'He could not send written messages', 'To show that he meant to lead'], correctIndex: 3, rationale: 'He went in person to push for lower tariffs and to show he would lead Congress.', citationRef: 'pe7-9' },
    { id: 'pe7-q9', question: 'Lower tariffs created which problem that Wilson’s tariff law also had to solve?', imageId: 'wilson-congress', options: ['A flood of imported food from Europe', 'A sudden drop in farm prices', 'Less money for the government', 'A shortage of factory jobs'], correctIndex: 2, rationale: 'The law added a small income tax, which the 16th Amendment allowed.', citationRef: 'pe7-1' },
    { id: 'pe7-q10', question: 'Which statement best describes the progressives as a group?', options: ['They agreed on race but not on business', 'They split over race, experts and immigration', 'They all wanted to give voters more power', 'They all wanted fewer immigrants and no quotas'], correctIndex: 1, rationale: 'Progressives shared a belief that reform was needed, but they disagreed about race, about who should govern and about immigration.', citationRef: 'pe3-9' },
    { id: 'pe7-q7', question: 'Which Wilson reform answered the Panic of 1907?', options: ['The Clayton Act', 'The Adamson Act', 'The Federal Reserve', 'The Federal Trade Commission'], correctIndex: 2, rationale: 'In 1907 J. P. Morgan had to steady the banks because there was no central bank.', citationRef: 'pe7-3' },
  ],
  flashcards: [
    { id: 'pe7-fc1', term: 'Underwood tariff', definition: 'Wilson’s 1913 law that made the biggest tariff cuts since the Civil War.', significance: 'It added a small income tax to make up for the lost money.' },
    { id: 'pe7-fc2', term: 'Adamson Act', definition: 'A 1916 law that gave railroad workers an eight-hour day.', significance: 'Wilson signed it to prevent a national railroad strike.' },
    { id: 'pe7-fc3', term: 'Central bank', definition: 'A bank that manages a whole country’s money.', significance: 'The United States had none from 1836 until the Federal Reserve in 1913.' },
    { id: 'pe7-fc4', term: 'Price-fixing', definition: 'When companies secretly agree to charge the same amount.', significance: 'It cheats buyers, and the Clayton Act banned some forms of it.' },
  ],
};
