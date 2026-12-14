import { ChapterStudyData } from '@/types/study';

export const PE_ELECTION_STUDY_DATA: ChapterStudyData = {
  chapterId: 'progressive-1912',
  bigQuestion: 'Why did the 1912 election matter?',
  whyItMatters: 'The 1912 election is the classic comparison of two Progressive programs.',
  whatYouWillLearn: ['Why Taft and Roosevelt split.', 'How the two programs differed.', 'How Wilson won.'],
  briefing: {
    summary: 'Taft brought 99 antitrust cases but angered progressives over tariffs and Pinchot. Roosevelt laid out the New Nationalism in 1910 and formed the Progressive Party in 1912. Wilson ran on the New Freedom and won with 41.9 percent.',
    examTakeaways: [
      'The split: Taft and Roosevelt.',
      'The choice: New Nationalism or New Freedom.',
      'The result: Wilson wins a four-way race.',
    ],
    keyTerms: [
      {
        id: 'pe-new-nationalism',
        term: 'New Nationalism',
        definition: 'Roosevelt’s plan for a strong government that regulates big business.',
        significance: 'It shaped later reform.',
        examTip: 'Know the 1910 speech.',
      },
      {
        id: 'pe-new-freedom',
        term: 'New Freedom',
        definition: 'Wilson’s plan to break up monopoly and help small business.',
        significance: 'It won in 1912.',
        examTip: 'Wilson later moved closer to Roosevelt.',
      },
      {
        id: 'pe-bull-moose',
        term: 'Bull Moose Party',
        imageId: 'bull-moose',
        definition: 'Roosevelt’s Progressive Party of 1912.',
        significance: 'It split the Republicans.',
        examTip: 'Addams seconded his nomination.',
      },
      {
        id: 'pe-ballinger',
        term: 'Ballinger-Pinchot affair',
        definition: 'The 1910 fight over public land that led Taft to fire Pinchot.',
        significance: 'It split Taft and Roosevelt.',
        examTip: 'Link it to conservation.',
      },
    ],
  },
  quiz: [
    { id: 'pe6-q1', question: 'How many antitrust cases did Taft’s government bring?', options: ['3', '99', '500', 'None'], correctIndex: 1, rationale: 'That was more than Roosevelt’s, including the Standard Oil case.', citationRef: 'pe6-2' },
    { id: 'pe6-q2', question: 'Why did Taft fire Gifford Pinchot?', options: ['He publicly attacked Taft’s interior secretary', 'He ran against Taft in 1912', 'He opposed creating any new national forests in the West', 'He broke up Standard Oil'], correctIndex: 0, rationale: 'The fight split Taft and Roosevelt.', citationRef: 'pe6-1' },
    { id: 'pe6-q3', question: 'What was Roosevelt’s 1912 party called?', options: ['The Republican Party', 'The Liberal Republican Party', 'The Progressive Party', 'The Socialist Party'], correctIndex: 2, rationale: 'People called it the Bull Moose Party.', citationRef: 'pe6-3' },
    { id: 'pe6-q4', question: 'About what share of the popular vote did Wilson win in 1912?', options: ['About 60 percent', 'About 27 percent', 'About 6 percent', 'About 42 percent'], correctIndex: 3, rationale: 'Roosevelt won 27 percent and Debs 6, so the split helped Wilson.', citationRef: 'pe6-5' },
    { id: 'pe6-q5', question: 'Who ran for the Socialists in 1912?', options: ['Robert La Follette', 'Eugene Debs', 'William Jennings Bryan', 'Samuel Gompers'], correctIndex: 1, rationale: 'Debs won about 6 percent.', citationRef: 'pe6-5' },
    { id: 'pe6-q6', question: 'Roosevelt said the words above in his 1910 New Nationalism speech. Which idea fits his program?', quoteId: 'PE12', options: ['Regulate big business with strong federal power', 'Break up every large company into small firms at once', 'Leave business alone', 'Hand power to the states'], correctIndex: 0, rationale: 'He wanted to regulate big companies, not break them all up.', citationRef: 'pe6-4' },
    { id: 'pe6-q7', question: 'How did Wilson’s New Freedom, in the words above, differ from Roosevelt’s plan?', quoteId: 'PE13', options: ['Wilson wanted the government to own and run the biggest trusts', 'Wilson opposed any tariff cuts', 'Wilson wanted to leave trusts alone', 'Wilson wanted to break up monopolies, not regulate them'], correctIndex: 3, rationale: 'Wilson wanted competition restored. Roosevelt wanted strong regulation.', citationRef: 'pe6-4' },
  ],
  flashcards: [
    { id: 'pe6-fc1', term: 'William Howard Taft', definition: 'President from 1909 to 1913.', significance: 'He split with Roosevelt.' },
    { id: 'pe6-fc2', term: 'Eugene Debs', definition: 'Socialist candidate in 1912.', significance: 'He won 6 percent of the vote.' },
    { id: 'pe6-fc3', term: 'Payne-Aldrich Tariff', definition: 'A 1909 tariff with small cuts.', significance: 'It angered progressives.' },
    { id: 'pe6-fc4', term: 'Osawatomie speech', definition: 'Roosevelt’s 1910 New Nationalism speech.', significance: 'It set out his plan.' },
  ],
};
