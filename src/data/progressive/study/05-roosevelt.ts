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
      'The fairness: Roosevelt made coal owners settle a strike and called the result a square deal.',
      'The rules: Roosevelt sued to break up some trusts, and new laws limited railroad rates and made food safer.',
      'The land: Pinchot wanted nature used wisely, while Muir wanted wild places left alone.',
    ],
    keyTerms: [
      {
        id: 'pe-square-deal',
        term: 'Square Deal',
        definition: 'Theodore Roosevelt’s promise of fair treatment for business, workers and the public.',
        significance: 'It meant the government would step in when one side had too much power.',
        examTip: 'Start with the 1902 coal strike, when Roosevelt made the owners accept a settlement.',
      },
      {
        id: 'pe-food-drugs',
        term: 'Food and Drugs Act',
        definition: 'A 1906 law against unsafe or falsely labeled food and medicine.',
        significance: 'The national government began checking what Americans ate.',
        examTip: 'Link it to Upton Sinclair’s novel The Jungle, which shocked readers that same year.',
      },
      {
        id: 'pe-conservation',
        term: 'Conservation',
        imageId: 'roosevelt-muir',
        definition: 'Using forests, land and water carefully so that they last.',
        significance: 'Gifford Pinchot and Theodore Roosevelt supported it and protected about 230 million acres.',
        examTip: 'Contrast it with preservation, which means leaving wild places alone.',
      },
      {
        id: 'pe-preservation',
        term: 'Preservation',
        imageId: 'hetch-hetchy',
        definition: 'Keeping wild places untouched, with no logging or building.',
        significance: 'John Muir fought for it and founded the Sierra Club.',
        examTip: 'Use the fight over the Hetch Hetchy dam, which Muir lost in 1913.',
      },
    ],
  },
  quiz: [
    { id: 'pe5-q1', question: 'What did Roosevelt mean by a square deal in the 1902 coal strike?', options: ['Full victory for the mine owners', 'Fairness to owners, workers and public', 'Union control of the mines for good', 'Government ownership of all coal mines'], correctIndex: 1, rationale: 'He threatened to take over the mines, and the owners agreed to let a commission settle the strike.', citationRef: 'pe5-1' },
    { id: 'pe5-q2', question: 'How did Roosevelt think government should treat big business?', options: ['Regulate most, break up the bad ones', 'Break up every large company', 'Leave business alone', 'Have the government own the railroads'], correctIndex: 0, rationale: 'He broke up Northern Securities but would rather regulate big firms than destroy them.', citationRef: 'pe5-6' },
    { id: 'pe5-q3', question: 'What was new about the food laws Roosevelt signed in 1906?', options: ['States took over all meat inspection', 'Packers had to inspect their own plants', 'Federal inspectors checked food safety', 'All imported food was banned for good'], correctIndex: 2, rationale: 'The Jungle helped pass them. For the first time the national government checked what Americans ate.', citationRef: 'pe5-3' },
    { id: 'pe5-q4', question: 'What did Roosevelt mean by conservation?', options: ['Leaving every wild place untouched forever', 'Selling public land to new settlers', 'Letting timber companies log freely', 'Using land carefully so it lasts'], correctIndex: 3, rationale: 'He protected about 230 million acres and created the Forest Service.', citationRef: 'pe5-4' },
    { id: 'pe5-q5', question: 'Why did John Muir fight the Hetch Hetchy dam?', options: ['He wanted the water for farms', 'He wanted wild places kept wild', 'He thought the dam cost too much', 'He wanted the valley sold for logging'], correctIndex: 1, rationale: 'Pinchot wanted resources used wisely. Muir wanted them left alone. Congress approved the dam in 1913.', citationRef: 'pe5-5' },
    { id: 'pe5-q10', question: 'Muir compares the valley to cathedrals and churches to argue that', quoteId: 'PE11', options: ['the valley should be logged with great care', 'the dam would cost San Francisco too much', 'wild places are sacred and must stay wild', 'San Francisco needed more churches'], correctIndex: 2, rationale: 'Muir wanted wild places kept wild, with no logging or building at all.', citationRef: 'pe5-5' },
    { id: 'pe5-q11', question: 'Gifford Pinchot would most likely have answered Muir that', quoteId: 'PE11', options: ['no one should ever enter the valley', 'using the valley wisely served more people', 'the government should sell Yosemite to settlers', 'the dam should be built in another state'], correctIndex: 1, rationale: 'Pinchot wanted resources used wisely, and the dam would supply water for San Francisco.', citationRef: 'pe5-5' },
    { id: 'pe5-q12', question: 'What did conservationists like Pinchot and preservationists like Muir agree on?', quoteId: 'PE11', options: ['Nature was worth protecting from overuse', 'All public land should be sold to settlers', 'Dams should be built in every park', 'Logging should be banned everywhere'], correctIndex: 0, rationale: 'They disagreed about how to protect nature, not whether to.', citationRef: 'pe5-5' },
    { id: 'pe5-q6', question: 'Upton Sinclair described meatpacking in the words above. Which law followed his book?', quoteId: 'PE10', options: ['The Sherman Antitrust Act of 1890', 'The Clayton Act', 'The Meat Inspection Act of 1906', 'The Hepburn Act'], correctIndex: 2, rationale: 'The Jungle helped push the meat law and the Food and Drugs Act through.', citationRef: 'pe5-3' },
    { id: 'pe5-q7', question: 'What does this cartoon say about Standard Oil?', imageId: 'standard-oil-octopus', options: ['It was a small, struggling business', 'It had a grip on government and the economy', 'It was owned by the government', 'It helped consumers by keeping oil prices low'], correctIndex: 1, rationale: 'Its arms wrap around the Capitol and the states.', citationRef: 'pe5-6' },
    { id: 'pe5-q8', question: 'The cartoonist would most likely have supported', imageId: 'standard-oil-octopus', options: ['higher tariffs that protect big firms', 'leaving business free of government rules', 'letting Standard Oil buy more rivals', 'federal lawsuits against big trusts'], correctIndex: 3, rationale: 'The cartoon shows the trust gripping the government, a call for government to fight back.', citationRef: 'pe5-6' },
    { id: 'pe5-q9', question: 'Which outcome followed the kind of criticism shown in the cartoon?', imageId: 'standard-oil-octopus', options: ['Standard Oil won every case in court', 'Standard Oil was broken up in 1911', 'Congress repealed the Sherman Act', 'Congress began setting oil prices'], correctIndex: 1, rationale: 'Ida Tarbell’s articles led to a federal lawsuit, and in 1911 Standard Oil had to give up 33 companies.', citationRef: 'pe1-6' },
  ],
  flashcards: [
    { id: 'pe5-fc1', term: 'Upton Sinclair', definition: 'The author of The Jungle, a novel about Chicago’s meatpacking plants.', significance: 'Sinclair’s book led to food safety laws in 1906.' },
    { id: 'pe5-fc2', term: 'Gifford Pinchot', definition: 'The first head of the Forest Service.', significance: 'Pinchot wanted forests used wisely, so he supported the Hetch Hetchy dam.' },
    { id: 'pe5-fc3', term: 'John Muir', definition: 'A nature writer who founded the Sierra Club.', significance: 'Muir wanted wild places left alone and compared them to churches.' },
    { id: 'pe5-fc4', term: 'Hepburn Act', definition: 'A 1906 law that let a federal agency set railroad rates.', significance: 'It stopped railroads from giving secret discounts to big companies.' },
  ],
};
