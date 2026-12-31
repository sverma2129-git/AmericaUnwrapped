import { ChapterStudyData } from '@/types/study';

export const FARMING_STUDY_DATA: ChapterStudyData = {
  chapterId: 'west-farming',
  bigQuestion: 'Why did farmers feel cheated?',
  whyItMatters: 'Farm protest set up the politics of the 1890s.',
  whatYouWillLearn: ['What made Plains farming hard.', 'Why prices and debt mattered.', 'How farmers organized.'],
  briefing: {
    summary: 'Plains farmers broke thick sod and faced drought and pests. Barbed wire and dryland methods helped. Farm prices fell sharply between 1870 and 1890. In 1877 the Supreme Court let Illinois limit grain storage charges. By 1890 the Southern Alliance claimed over a million members.',
    examTakeaways: [
      'The land: farmers had to break thick sod and face drought and swarms of grasshoppers.',
      'The squeeze: crop prices fell while debts stayed the same, so farmers had to grow more just to pay.',
      'The response: farmers formed Alliances and asked the government to control railroads and lend them money.',
    ],
    keyTerms: [
      {
        id: 'we-sod',
        term: 'Sod house',
        imageId: 'sod-house-family',
        definition: 'A house built from blocks of grassy soil.',
        significance: 'The Plains had few trees, so settlers used what was under their feet.',
        examTip: 'Use it to show how people adapted to a hard land.',
      },
      {
        id: 'we-dryland',
        term: 'Dryland farming',
        definition: 'Ways of working the soil to save what little rain falls.',
        significance: 'It let some farms survive on the dry Plains.',
        examTip: 'Add the limit: a long drought could still ruin a farm, as it did in the 1930s.',
      },
      {
        id: 'we-alliance',
        term: 'Farmers’ Alliance',
        definition: 'Groups of farmers who joined together in the 1880s to buy supplies and sell crops.',
        significance: 'They asked the government to control railroads and offer cheap loans.',
        examTip: 'Follow them to the Populist Party of 1892. Note that Black farmers had to form their own.',
      },
      {
        id: 'we-munn',
        term: 'Munn v. Illinois',
        imageId: 'grange-print',
        definition: 'An 1877 case that let Illinois limit what grain warehouses could charge.',
        significance: 'The Court said government can set rules for a private business that affects the whole public.',
        examTip: 'Link it to the Grange, whose members had pushed for such laws.',
      },
    ],
  },
  quiz: [
    { id: 'we7-q1', question: 'What did Plains homesteaders have to do before planting?', options: ['Clear thick forests with axes and fire', 'Buy their seed from the government', 'Break the thick prairie sod with heavy plows', 'Dig canals to bring water from distant rivers'], correctIndex: 2, rationale: 'The prairie sod was thick and tough.', citationRef: 'we7-1' },
    { id: 'we7-q2', question: 'What does dryland farming try to save?', options: ['Seed for the next year', 'Firewood for winter', 'Labor during harvest', 'Moisture in the soil'], correctIndex: 3, rationale: 'The Plains are often short on rain.', citationRef: 'we7-2' },
    { id: 'we7-q3', question: 'What happened to farm prices from 1870 to 1890?', options: ['They fell by more than a third', 'They doubled', 'They stayed about the same for twenty years', 'They rose slowly'], correctIndex: 0, rationale: 'The price index fell from 112 to 71, and many farms fell into debt.', citationRef: 'we7-4' },
    { id: 'we7-q4', question: 'In Munn v. Illinois, quoted above, what did the Court allow?', quoteId: 'WE13', options: ['Railroads could set any price they chose', 'States could regulate grain warehouses', 'Farmers could form their own banks', 'Congress could ban cattle drives'], correctIndex: 1, rationale: 'Businesses that served the public could be regulated.', citationRef: 'we7-5' },
    { id: 'we7-s1', question: 'Which farm group pushed states to limit railroad and warehouse rates?', quoteId: 'WE13', options: ['The Know Nothings', 'The Grange', 'The Whigs', 'The Free Soil Party'], correctIndex: 1, rationale: 'Illinois limited grain warehouse rates, and the Court upheld the law in this case.', citationRef: 'WE13' },
    { id: 'we7-s2', question: 'What problem led farmers to form Alliances?', quoteId: 'WE13', options: ['Rising prices and easy credit', 'Falling prices and debt', 'A ban on railroads', 'Too many homesteads'], correctIndex: 1, rationale: 'Farm prices fell sharply between 1870 and 1890, and many farms fell into debt.', citationRef: 'WE13' },
    { id: 'we7-q5', question: 'Why did farmers form Alliances?', options: ['To end the Homestead Act', 'To start new cattle drives', 'To fight falling prices and debt together', 'To keep women out of farm groups and politics'], correctIndex: 2, rationale: 'By 1890 the Southern Alliance claimed over a million members, about one in four of them women.', citationRef: 'we7-4' },
    { id: 'we7-q6', question: 'This print was made for the Grange, a farmers’ group. What did the Grange push states to do?', imageId: 'grange-print', options: ['Raise tariffs on farm machines', 'End the Homestead Act', 'Cut taxes on railroad companies to build new lines', 'Limit railroad and warehouse rates'], correctIndex: 3, rationale: 'Illinois limited grain warehouse rates, and the Court upheld the law in Munn v. Illinois.', citationRef: 'we7-5' },
  ],
  flashcards: [
    {
      id: 'we7-fc1',
      term: 'Sod',
      definition: 'Soil held together by thick, tangled grass roots.',
      significance: 'Farmers needed heavy plows to break it before they could plant.',
    },
    { id: 'we7-fc2', term: 'Debt', definition: 'Money that a person owes.', significance: 'It didn’t shrink when crop prices fell, so farmers had to grow more to pay it.' },
    { id: 'we7-fc3', term: 'Regulate', definition: 'To set rules for how a business must act.', significance: 'Farmers asked states to do this to railroads and grain warehouses.' },
    { id: 'we7-fc4', term: '1877', definition: 'The year the Supreme Court decided Munn v. Illinois.', significance: 'It was also the year that Reconstruction ended.' },
  ],
};
