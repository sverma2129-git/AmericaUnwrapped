import { ChapterStudyData } from '@/types/study';

export const PE_MUCKRAKERS_STUDY_DATA: ChapterStudyData = {
  chapterId: 'progressive-muckrakers',
  bigQuestion: 'Who started the push for reform?',
  whyItMatters: 'The muckrakers and reformers began the Progressive Era.',
  whatYouWillLearn: ['What muckrakers did.', 'What the social gospel taught.', 'How Hull House worked.'],
  briefing: {
    summary: 'Muckrakers exposed corruption and poverty in magazines. Ministers preached the social gospel. Jane Addams opened Hull House in Chicago in 1889. In 1904 reformers formed the National Child Labor Committee, and Lewis Hine photographed child workers.',
    examTakeaways: [
      'The reporters: muckrakers exposed problems.',
      'The ministers: the social gospel urged action.',
      'The neighbors: settlement houses served the poor.',
    ],
    keyTerms: [
      {
        id: 'pe-muckraker',
        term: 'Muckraker',
        imageId: 'riis-tenement',
        definition: 'A reporter who exposed corruption or abuse.',
        significance: 'Their stories pushed the public to demand reform.',
        examTip: 'Roosevelt gave them the name in 1906.',
      },
      {
        id: 'pe-social-gospel',
        term: 'Social gospel',
        definition: 'The belief that Christians must work to fix society.',
        significance: 'It brought many churches into reform.',
        examTip: 'Link it to Walter Rauschenbusch.',
      },
      {
        id: 'pe-settlement-house',
        term: 'Settlement house',
        imageId: 'hull-house',
        definition: 'A center where reformers lived among the poor and offered help.',
        significance: 'It trained a generation of reformers.',
        examTip: 'Hull House is the classic example.',
      },
      {
        id: 'pe-nclc',
        term: 'National Child Labor Committee',
        imageId: 'hine-mill-girl',
        definition: 'A group formed in 1904 to end child labor.',
        significance: 'It used photographs to win support.',
        examTip: 'Link it to Lewis Hine.',
      },
      {
        id: 'pe-tarbell',
        term: 'Ida Tarbell',
        definition: 'A muckraker whose 1902–1904 series in McClure’s exposed how Standard Oil beat its rivals.',
        significance: 'Her work led to the 1906 federal suit that broke up Standard Oil in 1911.',
        examTip: 'Pair her with the Sherman Antitrust Act and trust-busting.',
      },
    ],
  },
  quiz: [
    { id: 'pe1-q1', question: 'Who gave the muckrakers their name in 1906?', options: ['Woodrow Wilson', 'Theodore Roosevelt', 'William Howard Taft', 'William Jennings Bryan'], correctIndex: 1, rationale: 'He said they were often needed, though he warned them not to see only filth.', citationRef: 'PE03' },
    { id: 'pe1-q2', question: 'What did the muckrakers do?', options: ['Exposed corruption and poverty in magazines', 'Ran settlement houses for immigrants', 'Led strikes in the coal mines', 'Wrote new laws for state legislatures to pass'], correctIndex: 0, rationale: 'They wrote for magazines such as McClure’s.', citationRef: 'pe1-1' },
    { id: 'pe1-q3', question: 'What did Hull House offer its neighbors?', options: ['Free train tickets west for families who wanted farms', 'Jobs in Chicago factories', 'A nursery, classes and help for immigrant families', 'Loans to new businesses'], correctIndex: 2, rationale: 'Jane Addams and Ellen Gates Starr founded it in 1889.', citationRef: 'pe1-3' },
    { id: 'pe1-q4', question: 'What did the social gospel teach?', options: ['Wealth was a sign of God’s favor', 'Churches should stay out of politics and city life', 'Only the fittest should survive', 'Christians should help fix society, not only souls'], correctIndex: 3, rationale: 'Charles Sheldon’s 1896 novel In His Steps spread the idea.', citationRef: 'pe1-2' },
    { id: 'pe1-q5', question: 'What did Lewis Hine photograph?', options: ['City bosses making deals inside Tammany Hall in New York', 'Children working in mines, mills and canneries', 'Soldiers in the war with Spain', 'Western landscapes for railroads'], correctIndex: 1, rationale: 'He worked for the National Child Labor Committee.', citationRef: 'pe1-5' },
    { id: 'pe1-q6', question: 'Lewis Hine photographed this young spinner in a Georgia cotton mill. What did reformers hope photos like this would do?', imageId: 'hine-mill-girl', options: ['Help the mill owners recruit more young workers', 'Show that mill work was safe', 'Build public support for child labor laws', 'Sell cotton cloth to new buyers'], correctIndex: 2, rationale: 'Reformers used the pictures to show the public what child labor was like.', citationRef: 'pe1-5' },
    { id: 'pe1-q7', question: 'Lincoln Steffens wrote the words above in 1904. Whom did he blame for corrupt city government?', quoteId: 'PE01', options: ['The voters who allowed it', 'Immigrants alone', 'The federal government in Washington', 'Foreign powers'], correctIndex: 0, rationale: 'He said the people themselves let the bosses rule.', citationRef: 'PE01' },
    { id: 'pe1-q8', question: 'What did Ida Tarbell’s articles in McClure’s expose?', options: ['Unsafe meat in Chicago packing plants', 'Unfair methods Standard Oil used against rivals', 'Bribes paid by city bosses in St. Louis', 'Child labor in the cotton mills and coal mines of the South'], correctIndex: 1, rationale: 'Her series ran from 1902 to 1904 and led to the federal suit against Standard Oil. Upton Sinclair wrote about meatpacking, and Lewis Hine photographed child labor.', citationRef: 'pe1-6' },
  ],
  flashcards: [
    {
      id: 'pe1-fc1',
      term: 'Lincoln Steffens',
      definition: 'A muckraker who wrote The Shame of the Cities.',
      significance: 'He exposed city corruption.',
    },
    { id: 'pe1-fc2', term: 'Jane Addams', definition: 'Founder of Hull House in Chicago.', significance: 'She led many reforms.' },
    { id: 'pe1-fc3', term: 'Lewis Hine', definition: 'A photographer of child labor.', significance: 'His pictures moved the public.' },
    { id: 'pe1-fc4', term: 'McClure’s', definition: 'A magazine known for muckraking.', significance: 'It printed many exposés.' },
  ],
};
