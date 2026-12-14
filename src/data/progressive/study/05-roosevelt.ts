import { ChapterStudyData } from '@/types/study';

export const PE_ROOSEVELT_STUDY_DATA: ChapterStudyData = {
  chapterId: 'progressive-roosevelt',
  bigQuestion: 'What was the Square Deal?',
  whyItMatters: 'Roosevelt changed what Americans expected from the president.',
  whatYouWillLearn: [
    'How Roosevelt dealt with trusts and strikes.',
    'What the 1906 food laws did.',
    'How conservation and preservation differed.',
  ],
  briefing: {
    summary: 'Roosevelt stepped into the 1902 coal strike. His government broke up Northern Securities in 1904. After The Jungle, he signed the Food and Drugs Act in 1906. He protected about 230 million acres. Muir and Pinchot split over Hetch Hetchy.',
    examTakeaways: [
      'The fairness: a square deal for all sides.',
      'The rules: trusts, railroads and food.',
      'The land: conservation and preservation.',
    ],
    keyTerms: [
      {
        id: 'pe-square-deal',
        term: 'Square Deal',
        definition: 'Roosevelt’s idea of fair treatment for business, workers and consumers.',
        significance: 'It described his domestic program.',
        examTip: 'It began with the 1902 coal strike.',
      },
      {
        id: 'pe-food-drugs',
        term: 'Food and Drugs Act',
        definition: 'The 1906 law against unsafe and mislabeled food and drugs.',
        significance: 'It began federal food safety rules.',
        examTip: 'Link it to The Jungle.',
      },
      {
        id: 'pe-conservation',
        term: 'Conservation',
        imageId: 'roosevelt-muir',
        definition: 'Using natural resources wisely for people.',
        significance: 'Pinchot led this side.',
        examTip: 'Contrast it with preservation.',
      },
      {
        id: 'pe-preservation',
        term: 'Preservation',
        imageId: 'hetch-hetchy',
        definition: 'Keeping wild places untouched.',
        significance: 'Muir led this side.',
        examTip: 'Hetch Hetchy is the classic clash.',
      },
    ],
  },
  quiz: [
    { id: 'pe5-q1', question: 'What did Roosevelt call his settlement of the 1902 coal strike?', options: ['The New Freedom', 'A square deal', 'The New Nationalism', 'Dollar diplomacy'], correctIndex: 1, rationale: 'He got owners and the union to accept a commission.', citationRef: 'pe5-1' },
    { id: 'pe5-q2', question: 'Which company did the Court break up in 1904?', options: ['Northern Securities', 'Standard Oil', 'U.S. Steel', 'The American Tobacco Company'], correctIndex: 0, rationale: 'It was a railroad company. Standard Oil was broken up in 1911.', citationRef: 'pe5-1' },
    { id: 'pe5-q3', question: 'Which book helped bring the 1906 food laws?', options: ['How the Other Half Lives', 'Looking Backward', 'The Jungle', 'The Shame of the Cities'], correctIndex: 2, rationale: 'Upton Sinclair’s novel exposed the meatpacking plants.', citationRef: 'pe5-3' },
    { id: 'pe5-q4', question: 'About how much public land did Roosevelt protect?', options: ['About 2 million acres', 'About 23 million acres in all', 'About 2 billion acres', 'About 230 million acres'], correctIndex: 3, rationale: 'He also created the Forest Service in 1905.', citationRef: 'pe5-4' },
    { id: 'pe5-q5', question: 'Who fought the Hetch Hetchy dam?', options: ['Gifford Pinchot', 'John Muir', 'Theodore Roosevelt', 'Ida Tarbell'], correctIndex: 1, rationale: 'Muir wanted wild places kept wild. Pinchot backed the dam.', citationRef: 'pe5-5' },
    { id: 'pe5-q6', question: 'Upton Sinclair described meatpacking in the words above. Which law followed his book?', quoteId: 'PE10', options: ['The Sherman Antitrust Act of 1890', 'The Clayton Act', 'The Meat Inspection Act of 1906', 'The Hepburn Act'], correctIndex: 2, rationale: 'The Jungle helped push the meat law and the Food and Drugs Act through.', citationRef: 'pe5-3' },
    { id: 'pe5-q7', question: 'What does this cartoon say about Standard Oil?', imageId: 'standard-oil-octopus', options: ['It was a small, struggling business', 'It had a grip on government and the economy', 'It was owned by the government', 'It helped consumers by keeping oil prices low'], correctIndex: 1, rationale: 'Its arms wrap around the Capitol and the states.', citationRef: 'pe5-6' },
  ],
  flashcards: [
    { id: 'pe5-fc1', term: 'Upton Sinclair', definition: 'Author of The Jungle.', significance: 'His book led to food laws.' },
    { id: 'pe5-fc2', term: 'Gifford Pinchot', definition: 'Chief of the Forest Service.', significance: 'He backed wise use.' },
    { id: 'pe5-fc3', term: 'John Muir', definition: 'Naturalist and Sierra Club founder.', significance: 'He fought for wild places.' },
    { id: 'pe5-fc4', term: 'Hepburn Act', definition: 'A 1906 railroad law.', significance: 'It let the government set rates.' },
  ],
};
