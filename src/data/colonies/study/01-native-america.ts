import { ChapterStudyData } from '@/types/study';

export const CO_NATIVE_STUDY_DATA: ChapterStudyData = {
  chapterId: 'colonies-native-america',
  bigQuestion: 'Who lived in the Americas before 1492?',
  whyItMatters: 'Native societies shaped how every European colony began.',
  whatYouWillLearn: ['How corn farming changed life.', 'How the Aztec and Inca ruled.', 'How North American peoples lived.'],
  briefing: {
    summary: 'Millions of people lived in the Americas before 1492. Farmers in Mesoamerica grew maize by 5000 BCE. The Aztec built Tenochtitlán, and the Inca ruled the Andes. North of Mexico, Pueblo peoples and the city of Cahokia rose and fell, and most eastern peoples lived in small towns tied by kinship.',
    examTakeaways: [
      'Corn: farming let people settle in towns and cities.',
      'Variety: Native societies were as different as the lands they lived on.',
      'Land: most Native peoples did not own land privately.',
    ],
    keyTerms: [
      {
        id: 'co-maize',
        term: 'Maize',
        definition: 'Corn, first grown by farmers in Mesoamerica by 5000 BCE.',
        significance: 'A food that could be stored let people settle and build cities.',
        examTip: 'Link maize to the rise of settled societies, from Mexico to the Southwest.',
      },
      {
        id: 'co-tenochtitlan',
        term: 'Tenochtitlán',
        imageId: 'tenochtitlan-1524',
        definition: 'The Aztec capital, built on an island in a lake in central Mexico from 1325.',
        significance: 'With more than 200,000 people by 1519, it was the largest city in the Americas.',
        examTip: 'Use it to show that the Americas held complex, wealthy societies before Europeans came.',
      },
      {
        id: 'co-cahokia',
        term: 'Cahokia',
        definition: 'A Mississippian city near present-day St. Louis that peaked around 1100.',
        significance: 'No city north of Mexico was as large until after the American Revolution.',
        examTip: 'Pair it with Chaco Canyon as North American centers that declined before 1492.',
      },
      {
        id: 'co-pueblo',
        term: 'Pueblo peoples',
        definition: 'Farming peoples of the Southwest who built towns of stone and mud, several stories high.',
        significance: 'They adapted to a dry land with irrigation and stored food.',
        examTip: 'Their descendants include the Hopi and Zuni.',
      },
      {
        id: 'co-matrilineal',
        term: 'Matrilineal',
        definition: 'Tracing family and clan through the mother.',
        significance: 'It gave women in many Native nations real authority.',
        examTip: 'Contrast it with European families, where men held legal power.',
      },
    ],
  },
  quiz: [
    { id: 'co1-q1', question: 'Why did farming maize lead to larger, settled communities?', options: ['It could be stored, so food lasted all year', 'It grew well without any rain or care at all', 'Traders sold it to Europe for metal tools', 'It grew well only in the far north'], correctIndex: 0, rationale: 'Corn could be dried and stored. A steady food supply let people stay in one place.', citationRef: 'co1-2' },
    { id: 'co1-q2', question: 'Bernal Díaz described the Spanish reaction to the Valley of Mexico in 1519. What does his line suggest?', quoteId: 'CO01', options: ['The Spanish found the cities smaller than their own', 'The Spanish had heard all about the city before', 'The cities were grander than anything they expected', 'The Spanish thought the cities were poor'], correctIndex: 2, rationale: 'Some soldiers thought what they saw was a dream. Tenochtitlán held more than 200,000 people.', citationRef: 'CO01' },
    { id: 'co1-q8', question: 'Díaz finished his history in 1568. Why should a historian read his description with care?', quoteId: 'CO01', options: ['He was not in Mexico in 1519', 'He wrote from memory almost fifty years later', 'He was an Aztec noble who fought against Spain', 'He wrote only about the Inca'], correctIndex: 1, rationale: 'Díaz wrote as an old man from notes and memory, partly to claim his place as an eyewitness.', citationRef: 'CO01' },
    { id: 'co1-s1', question: 'What does the size of the city Díaz saw suggest about the Americas in 1519?', quoteId: 'CO01', options: ['Native peoples had no cities before Europeans arrived', 'Complex, crowded societies already existed there', 'Spain had already built the city for its settlers', 'Most Native peoples lived far from any town'], correctIndex: 1, rationale: 'Tenochtitlán held more than 200,000 people, so large societies existed before any European settlement.', citationRef: 'CO01' },
    { id: 'co1-q3', question: 'What helps explain why Chaco Canyon and Cahokia were abandoned?', options: ['Spanish soldiers burned both towns', 'Their people sailed away to Europe to trade', 'A treaty forbade towns that large', 'Drought, conflict and strain on the land'], correctIndex: 3, rationale: 'A long drought began in 1130 near Chaco. Cahokia may have fallen from war, quarrels among leaders or strain on its land.', citationRef: 'co1-2' },
    { id: 'co1-q4', question: 'How did many eastern woodlands societies differ from European ones?', options: ['Family and clan passed through the mother', 'They had no leaders of any kind', 'Men did all of the farming work', 'They used horses and oxen to plow their fields'], correctIndex: 0, rationale: 'Among the Lenape, a husband joined his wife’s clan, and women ran farming and households.', citationRef: 'co1-2' },
    { id: 'co1-q5', question: 'Why did ideas about land cause conflict between Native peoples and Europeans?', options: ['Native peoples wanted to buy up all the European farms', 'Both sides refused to farm any land at all', 'Europeans saw land as property to own and fence', 'Europeans refused to hunt on Native land'], correctIndex: 2, rationale: 'Most Native peoples believed in the right to use land, not to own it forever.', citationRef: 'co1-1' },
    { id: 'co1-q6', question: 'What did Tenochtitlán and Cahokia have in common?', options: ['Both were built by settlers from Spain', 'Both stood on islands far out at sea', 'Both were large centers fed by farming', 'Both were founded after the year 1492'], correctIndex: 2, rationale: 'Farming fed both cities. Cahokia peaked around 1100 and Tenochtitlán around 1519.', citationRef: 'co1-1' },
    { id: 'co1-q7', question: 'Which statement best describes North America before 1492?', options: ['It was an empty wilderness with very few people', 'Many different peoples lived in varied ways', 'All of its peoples lived under one empire', 'Its peoples had no trade with one another'], correctIndex: 1, rationale: 'People there spoke hundreds of languages and lived in thousands of cultures.', citationRef: 'co1-2' },
  ],
  flashcards: [
    { id: 'co1-fc1', term: 'Mesoamerica', definition: 'The region from central Mexico to Panama.', significance: 'Maize farming and great cities began there.' },
    { id: 'co1-fc2', term: 'Inca', definition: 'An empire along the Andes in South America.', significance: 'It ran roads, runners and labor service across 2,500 miles.' },
    { id: 'co1-fc3', term: 'Chaco Canyon', definition: 'A Pueblo center in New Mexico, about 900 to 1300.', significance: 'It was abandoned after a long drought.' },
    { id: 'co1-fc4', term: 'Lenape', definition: 'A woodlands people of the mid-Atlantic coast.', significance: 'Their clans passed through the mother.' },
  ],
};
