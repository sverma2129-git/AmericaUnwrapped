import { ChapterStudyData } from '@/types/study';

export const PE_ELECTION_STUDY_DATA: ChapterStudyData = {
  chapterId: 'progressive-1912',
  bigQuestion: 'Why did the 1912 election matter?',
  whyItMatters: 'The 1912 election is the classic comparison of two Progressive programs.',
  whatYouWillLearn: ['Why Taft and Roosevelt split.', 'How the two programs differed.', 'How Wilson won.'],
  briefing: {
    summary: 'Taft brought 99 antitrust cases but angered progressives over tariffs and Pinchot. Roosevelt laid out the New Nationalism in 1910 and formed the Progressive Party in 1912. Wilson ran on the New Freedom and won with 41.9 percent.',
    examTakeaways: [
      'The split: Roosevelt left the Republicans to run against Taft, his old friend.',
      'The choice: Roosevelt wanted to control big companies, and Wilson wanted to break them up.',
      'The result: Wilson won with 41.9 percent, because Taft and Roosevelt divided the Republican vote.',
    ],
    keyTerms: [
      {
        id: 'pe-new-nationalism',
        term: 'New Nationalism',
        definition: 'Theodore Roosevelt’s 1910 plan for a strong government that would watch over big business.',
        significance: 'Roosevelt thought giant companies were here to stay, so they should be controlled.',
        examTip: 'Contrast it with Wilson’s New Freedom, which wanted to break them up.',
      },
      {
        id: 'pe-new-freedom',
        term: 'New Freedom',
        definition: 'Woodrow Wilson’s 1912 plan to break up monopolies so that small companies could compete.',
        significance: 'It led to lower tariffs, the Federal Reserve and the Clayton Act.',
        examTip: 'Contrast it with Roosevelt’s New Nationalism. This is the key debate of the 1912 election.',
      },
      {
        id: 'pe-bull-moose',
        term: 'Bull Moose Party',
        imageId: 'bull-moose',
        definition: 'The Progressive Party, which Theodore Roosevelt formed in 1912.',
        significance: 'It split Republican voters, so Wilson won with only 41.9 percent.',
        examTip: 'Use the numbers: Roosevelt and Taft together had more votes than Wilson.',
      },
      {
        id: 'pe-ballinger',
        term: 'Ballinger-Pinchot affair',
        definition: 'A fight over public land that ended with Taft firing Gifford Pinchot in 1910.',
        significance: 'It turned Roosevelt against Taft, his old friend.',
        examTip: 'Use it as a cause of the Republican split in 1912.',
      },
    ],
  },
  quiz: [
    { id: 'pe6-q1', question: 'How did Taft carry on Roosevelt’s reforms?', options: ['He cut the tariff sharply, as promised', 'He brought more antitrust suits', 'He created the national Forest Service', 'He won votes for women nationwide'], correctIndex: 1, rationale: 'His government brought 99 antitrust cases, more than Roosevelt’s. His tariff disappointed progressives.', citationRef: 'pe6-2' },
    { id: 'pe6-q2', question: 'Why did Taft fire Gifford Pinchot?', options: ['He publicly attacked Taft’s interior secretary', 'He ran against Taft in 1912', 'He opposed creating any new national forests in the West', 'He broke up Standard Oil'], correctIndex: 0, rationale: 'Richard Ballinger had reopened public land that Roosevelt had protected. Pinchot attacked him in public, Taft fired Pinchot and Roosevelt felt betrayed.', citationRef: 'pe6-1' },
    { id: 'pe6-q3', question: 'Why did Roosevelt form the Progressive Party in 1912?', options: ['He lost the Democratic primaries to Wilson', 'He lost the Republican nomination to Taft', 'The Socialists asked him to lead their party', 'He wanted to end the two-party system'], correctIndex: 1, rationale: 'He won most primaries, but Taft’s backers controlled the convention.', citationRef: 'pe6-7' },
    { id: 'pe6-q4', question: 'Why did Wilson win in 1912 with less than half the popular vote?', options: ['Debs drew away most of Taft’s voters', 'Turnout fell to its lowest level ever', 'The House of Representatives chose him', 'The Republican vote split in two'], correctIndex: 3, rationale: 'Roosevelt and Taft together outpolled Wilson, but they divided the Republican voters.', citationRef: 'pe6-5' },
    { id: 'pe6-q5', question: 'Wilson, Roosevelt and Debs won about three of every four votes in 1912. What does that show?', options: ['Most wanted business left alone', 'Most voters wanted major reform', 'Most backed the Socialists', 'Most stayed loyal to Taft'], correctIndex: 1, rationale: 'Each of the three promised big changes.', citationRef: 'pe6-5' },
    { id: 'pe6-q6', question: 'Roosevelt said the words above in his 1910 New Nationalism speech. Which idea fits his program?', quoteId: 'PE12', options: ['Regulate big business with strong federal power', 'Break up every large company into small firms at once', 'Leave business alone', 'Hand power to the states'], correctIndex: 0, rationale: 'He wanted to regulate big companies, not break them all up.', citationRef: 'pe6-4' },
    { id: 'pe6-q7', question: 'How did Wilson’s New Freedom, in the words above, differ from Roosevelt’s plan?', quoteId: 'PE13', options: ['Wilson wanted the government to own and run the biggest trusts', 'Wilson opposed any tariff cuts', 'Wilson wanted to leave trusts alone', 'Wilson wanted to break up monopolies, not regulate them'], correctIndex: 3, rationale: 'Wilson wanted competition restored. Roosevelt wanted strong regulation.', citationRef: 'pe6-4' },
    { id: 'pe6-q8', question: 'In the two passages above, Roosevelt and Wilson agreed that', quoteId: 'PE12', pairQuoteId: 'PE13', options: ['big business should be left alone by law', 'the states should handle every reform', 'government should act on big business', 'tariffs on imports should be raised'], correctIndex: 2, rationale: 'Both said big business had too much power. They disagreed about the fix.', citationRef: 'PE12' },
    { id: 'pe6-q9', question: 'The main difference between the two plans was whether to', quoteId: 'PE12', pairQuoteId: 'PE13', options: ['regulate giant firms or break them up', 'raise tariffs or rely on an income tax', 'give women the vote in national elections', 'end segregation in federal offices'], correctIndex: 0, rationale: 'Roosevelt’s New Nationalism would regulate big companies. Wilson’s New Freedom would break up monopolies.', citationRef: 'PE13' },
    { id: 'pe6-q10', question: 'Why should a historian read both passages as campaign arguments?', quoteId: 'PE12', pairQuoteId: 'PE13', options: ['Both were written long after 1912', 'Each was trying to win the same voters', 'Both come from private family letters', 'Neither man had held any public office'], correctIndex: 1, rationale: 'Roosevelt spoke as he broke with Taft, and Wilson’s book collects his 1912 campaign speeches.', citationRef: 'PE13' },
  ],
  flashcards: [
    { id: 'pe6-fc1', term: 'William Howard Taft', definition: 'The president from 1909 to 1913, chosen by Roosevelt to follow him.', significance: 'Taft brought more antitrust cases than Roosevelt but lost the support of progressives.' },
    { id: 'pe6-fc2', term: 'Eugene Debs', definition: 'The Socialist Party’s candidate for president in 1912.', significance: 'Debs won 6 percent of the vote, which shows how many people wanted big changes.' },
    { id: 'pe6-fc3', term: 'Payne-Aldrich Tariff', definition: 'A 1909 law that cut tariffs only a little.', significance: 'Taft signed it, and progressives felt he had let them down.' },
    { id: 'pe6-fc4', term: 'Osawatomie speech', definition: 'The 1910 talk in Kansas where Roosevelt laid out his New Nationalism.', significance: 'Roosevelt said the purpose of government is the welfare of the people.' },
  ],
};
