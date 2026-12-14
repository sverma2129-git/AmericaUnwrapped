import { ChapterStudyData } from '@/types/study';

export const GA_BUSINESS_STUDY_DATA: ChapterStudyData = {
  chapterId: 'gilded-business',
  bigQuestion: 'How did big business grow, and who defended it?',
  whyItMatters: 'The trust and its critics shaped laws for the next century.',
  whatYouWillLearn: ['How trusts worked.', 'How wealth was defended.', 'What the Sherman Act did.'],
  briefing: {
    summary: 'Standard Oil formed a trust in 1882. Social Darwinism and Carnegie’s Gospel of Wealth defended great fortunes in different ways. The 1890 Sherman Act banned combinations in restraint of trade, but courts read it narrowly in 1895. U.S. Steel formed in 1901.',
    examTakeaways: [
      'The method: trusts, pools and mergers.',
      'The defense: social Darwinism and the Gospel of Wealth.',
      'The limit: a weak Sherman Act.',
    ],
    keyTerms: [
      {
        id: 'ga-trust',
        term: 'Trust',
        imageId: 'rockefeller-portrait',
        definition: 'A group of companies run by one board of trustees.',
        significance: 'It let a few people control an industry.',
        examTip: 'Standard Oil is the classic example.',
      },
      {
        id: 'ga-social-darwinism',
        term: 'Social Darwinism',
        definition: 'The idea that survival of the fittest applies to society.',
        significance: 'It was used to defend inequality.',
        examTip: 'Do not confuse it with Darwin’s science.',
      },
      {
        id: 'ga-gospel-wealth',
        term: 'Gospel of Wealth',
        imageId: 'carnegie-portrait',
        definition: 'Carnegie’s 1889 idea that the rich must use wealth for the public.',
        significance: 'It defended fortunes but urged giving.',
        examTip: 'Compare it with social Darwinism.',
      },
      {
        id: 'ga-sherman',
        term: 'Sherman Antitrust Act',
        imageId: 'bosses-senate',
        definition: 'The 1890 law against combinations that restrain trade.',
        significance: 'It was the first federal antitrust law.',
        examTip: 'It was weak until the 1900s.',
      },
    ],
  },
  quiz: [
    { id: 'ga2-q1', question: 'How did the Standard Oil Trust work?', options: ['The government ran the oil business', 'Nine trustees ran many oil companies as one', 'Small oil firms shared their profits with workers', 'Oil companies agreed to compete on price'], correctIndex: 1, rationale: 'It formed in 1882 and let a few men run the whole group.', citationRef: 'ga2-2' },
    { id: 'ga2-q2', question: 'What did social Darwinism claim?', options: ['The fittest rise, so government should not help', 'Government must step in to help the poor survive', 'Workers should own the factories they work in together', 'Trusts should be broken up by law'], correctIndex: 0, rationale: 'It applied the idea of survival of the fittest to society.', citationRef: 'ga2-4' },
    { id: 'ga2-q3', question: 'In the essay above, what did Carnegie say the rich should do?', quoteId: 'GA02', options: ['Leave all their wealth to their children', 'Share profits with their workers each year', 'Use their fortunes for the public good', 'Pay much higher taxes to the government'], correctIndex: 2, rationale: 'He gave much of his fortune to libraries and other public causes.', citationRef: 'ga2-5' },
    { id: 'ga2-q4', question: 'What did the Court decide in United States v. E. C. Knight (1895)?', options: ['The sugar trust had to be broken into smaller companies at once', 'States could not regulate sugar prices', 'Unions were trusts under the law', 'Making goods was not commerce, so the law did not reach it'], correctIndex: 3, rationale: 'A company with about 98 percent of sugar refining was left alone.', citationRef: 'ga2-3' },
    { id: 'ga2-q5', question: 'What was U.S. Steel?', options: ['A union of steelworkers', 'The first billion-dollar company', 'A federal steel agency', 'A trust Roosevelt broke up'], correctIndex: 1, rationale: 'J. P. Morgan formed it in 1901.', citationRef: 'ga2-1' },
    { id: 'ga2-q6', question: 'What is the cartoonist’s point in The Bosses of the Senate (1889)?', imageId: 'bosses-senate', options: ['The Senate was breaking up the trusts', 'Workers had too much power in Congress', 'Big trusts controlled the Senate', 'Senators were elected by the people'], correctIndex: 2, rationale: 'Giant money bags tower over the senators, and the doors for the public are shut.', citationRef: 'ga2-2' },
    { id: 'ga2-q7', question: 'The 1890 law above was weak at first mainly because', quoteId: 'GA03', options: ['courts read it narrowly, as in the E. C. Knight case', 'Congress repealed it within a year', 'it applied only to railroads and never to factories or banks', 'presidents refused to sign it'], correctIndex: 0, rationale: 'The Court ruled that manufacturing was not commerce.', citationRef: 'ga2-3' },
  ],
  flashcards: [
    { id: 'ga2-fc1', term: 'Monopoly', definition: 'Control of a market by one firm.', significance: 'Trusts aimed at this.' },
    { id: 'ga2-fc2', term: 'J. P. Morgan', definition: 'A banker who organized huge mergers.', significance: 'He formed U.S. Steel.' },
    {
      id: 'ga2-fc3',
      term: 'Herbert Spencer',
      definition: 'A British writer who spread social Darwinism.',
      significance: 'Many industrialists followed him.',
    },
    { id: 'ga2-fc4', term: 'Merger', definition: 'Two or more firms joining into one.', significance: 'A merger wave hit from 1895 to 1904.' },
  ],
};
