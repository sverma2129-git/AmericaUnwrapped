import { ChapterStudyData } from '@/types/study';

export const CO_NEW_SPAIN_STUDY_DATA: ChapterStudyData = {
  chapterId: 'colonies-new-spain',
  bigQuestion: 'How did Spain build an empire in the Americas?',
  whyItMatters: 'Spain’s empire set patterns of conquest, forced labor and resistance that other empires followed.',
  whatYouWillLearn: ['How Spain toppled the Aztec and Inca.', 'How the encomienda worked.', 'Why the Pueblo rose up in 1680.'],
  briefing: {
    summary: 'Cortés took Tenochtitlán in 1521 with Native allies, while smallpox ravaged the city. Pizarro conquered the Inca. Silver from Potosí made Spain rich under mercantilism. The encomienda forced Native people to work, and Las Casas condemned it. Spain founded St. Augustine in 1565 and Santa Fe in 1610, and the Pueblo Revolt of 1680 drove the Spanish out of New Mexico for twelve years.',
    examTakeaways: [
      'Conquest: Native allies and smallpox did much of the work.',
      'Labor: the encomienda forced Native people to work, and enslaved Africans replaced those who died.',
      'Resistance: the Pueblo Revolt showed Native peoples could fight back.',
    ],
    keyTerms: [
      {
        id: 'co-encomienda',
        term: 'Encomienda',
        definition: 'A Spanish grant of the right to the labor of Native people, in return for teaching them Christianity.',
        significance: 'In practice it was brutal forced labor.',
        examTip: 'Use it to explain how Spain organized labor in its colonies.',
      },
      {
        id: 'co-las-casas',
        term: 'Bartolomé de Las Casas',
        imageId: 'las-casas',
        definition: 'A Spanish priest who freed his Native workers in 1515 and condemned Spanish cruelty.',
        significance: 'His writings pushed for reform and were later used by Spain’s rivals.',
        examTip: 'A strong source on Native suffering, but remember he wrote to persuade.',
      },
      {
        id: 'co-mercantilism',
        term: 'Mercantilism',
        imageId: 'potosi-1553',
        definition: 'The idea that a nation grows strong by piling up gold and silver, with colonies serving the home country.',
        significance: 'It guided how Spain, and later England, ran their empires.',
        examTip: 'Link it to the Navigation Acts later in this unit.',
      },
      {
        id: 'co-pueblo-revolt',
        term: 'Pueblo Revolt',
        imageId: 'taos-pueblo',
        definition: 'The 1680 uprising led by Popé that drove the Spanish out of New Mexico.',
        significance: 'The Spanish stayed away for twelve years.',
        examTip: 'Explain its causes: religious repression, drought and raids.',
      },
      {
        id: 'co-malintzin',
        term: 'Malintzin',
        imageId: 'lienzo-tlaxcala',
        definition: 'A Nahua woman who translated for Cortés.',
        significance: 'Her skills helped the Spanish deal with Native peoples.',
        examTip: 'She shows how Native people shaped the conquest.',
      },
    ],
  },
  quiz: [
    { id: 'co3-q1', question: 'Why could Cortés’s small force capture Tenochtitlán?', options: ['Spain sent an army of fifty thousand settlers', 'The Aztec welcomed Spanish rule and gave up', 'Native allies and smallpox weakened the city', 'The city had no soldiers or walls of any kind'], correctIndex: 2, rationale: 'Tens of thousands of Native allies fought with Cortés, and smallpox swept the city during the siege.', citationRef: 'co3-1' },
    { id: 'co3-q2', question: 'What did mercantilism teach about colonies?', options: ['They should become independent quickly', 'They should trade freely with every nation', 'They should be left alone to govern themselves', 'They existed to make the home country rich'], correctIndex: 3, rationale: 'Mercantilists measured wealth in gold and silver and saw colonies as a way to enrich the home country.', citationRef: 'co3-2' },
    { id: 'co3-q3', question: 'Las Casas wrote these words for the future king of Spain. What was he trying to do?', quoteId: 'CO03', options: ['Expose Spanish cruelty and win reforms', 'Win more land for Spanish settlers on the island', 'Prove that Hispaniola had always had few people', 'Praise the conquistadors for their great courage'], correctIndex: 0, rationale: 'Las Casas lobbied for laws to protect Native people and end forced labor.', citationRef: 'co3-2' },
    { id: 'co3-q7', question: 'This English translation of Las Casas was printed in 1689 under an anti-Catholic title. Why might English printers have published it?', quoteId: 'CO03', options: ['To turn readers against Spain, a rival', 'To recruit English settlers for Hispaniola', 'To praise the work of Spanish priests', 'To support the Spanish crown’s laws'], correctIndex: 0, rationale: 'Spain’s rivals used Las Casas to paint Spain as uniquely cruel and to justify their own colonies.', citationRef: 'co3-2' },
    { id: 'co3-s1', question: 'Which Spanish practice did Las Casas most want to end?', quoteId: 'CO03', options: ['Trade in silver between Spain and Portugal', 'Forced labor of Native people under the encomienda', 'Building missions in New Mexico', 'The founding of St. Augustine'], correctIndex: 1, rationale: 'The encomienda gave Spaniards the labor of Native people. Las Casas condemned it and pushed for reform.', citationRef: 'CO03' },
    { id: 'co3-q4', question: 'Besides claiming land, what did Spain hope to do in New Mexico?', options: ['Trade furs and guns with French traders', 'Grow sugarcane for sale back in Europe', 'Guard gold mines that soldiers found in Florida', 'Convert Pueblo peoples to Christianity'], correctIndex: 3, rationale: 'Franciscan priests built missions and worked to convert the Pueblo.', citationRef: 'co3-3' },
    { id: 'co3-q5', question: 'What best explains why the Pueblo rose up in 1680?', options: ['Spain had doubled the taxes it charged on their corn', 'French traders had promised them guns and soldiers', 'Attacks on their faith, along with drought and raids', 'Spanish settlers had already left New Mexico for good'], correctIndex: 2, rationale: 'Priests burned sacred objects and punished religious leaders, while drought and raids added to the suffering.', citationRef: 'co3-6' },
    { id: 'co3-q6', question: 'How did the Spanish replace Native workers who died?', options: ['They hired workers from China and Japan', 'They brought in enslaved Africans', 'They stopped all mining and farming', 'They sent prisoners from Spain'], correctIndex: 1, rationale: 'By the mid-1500s enslaved Africans had become an important labor force in Spain’s colonies.', citationRef: 'co3-2' },
    { id: 'co3-q8', question: 'Which factor helped Spain conquer both the Aztec and the Inca?', options: ['Both empires had no cities or roads', 'Both rulers asked Spain for protection', 'French soldiers fought beside the Spanish', 'Smallpox had weakened both empires'], correctIndex: 3, rationale: 'Smallpox swept Tenochtitlán during the siege and killed the Inca emperor before Pizarro arrived.', citationRef: 'co3-4' },
  ],
  flashcards: [
    { id: 'co3-fc1', term: 'Hernán Cortés', definition: 'The Spanish leader who conquered the Aztec Empire by 1521.', significance: 'He relied on Native allies.' },
    { id: 'co3-fc2', term: 'Francisco Pizarro', definition: 'The Spanish leader who conquered the Inca in the 1530s.', significance: 'Inca gold and silver flowed to Spain.' },
    { id: 'co3-fc3', term: 'St. Augustine', definition: 'A Spanish settlement in Florida founded in 1565.', significance: 'It is the oldest European settlement in the continental United States.' },
    { id: 'co3-fc4', term: 'Popé', definition: 'The Pueblo religious leader who led the 1680 revolt.', significance: 'He drove the Spanish from New Mexico.' },
  ],
};
