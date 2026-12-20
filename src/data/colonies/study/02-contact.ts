import { ChapterStudyData } from '@/types/study';

export const CO_CONTACT_STUDY_DATA: ChapterStudyData = {
  chapterId: 'colonies-contact',
  bigQuestion: 'What happened when two worlds met?',
  whyItMatters: 'The meeting of Europe and the Americas changed life on both sides of the ocean.',
  whatYouWillLearn: ['Why Columbus sailed west.', 'What the Columbian Exchange carried.', 'Why so many Native people died.'],
  briefing: {
    summary: 'Spain paid for Columbus to sail west to Asia. In 1492 he landed in the Bahamas and met the Taíno. In 1494 Spain and Portugal divided the new lands. The Columbian Exchange carried crops, animals and germs across the Atlantic. Disease killed most Native people within a few generations.',
    examTakeaways: [
      'Causes: wealth, faith and rivalry with Portugal.',
      'Exchange: crops and animals crossed in both directions.',
      'Disease: Native peoples had no immunity.',
    ],
    keyTerms: [
      {
        id: 'co-columbian-exchange',
        term: 'Columbian Exchange',
        definition: 'The movement of plants, animals and diseases across the Atlantic after 1492.',
        significance: 'It fed a population boom in the Old World and caused mass death in the Americas.',
        examTip: 'Give an example in each direction: horses to the Americas, potatoes to Europe.',
      },
      {
        id: 'co-tordesillas',
        term: 'Treaty of Tordesillas',
        imageId: 'waldseemuller-1507',
        definition: 'A 1494 treaty that split new lands between Spain and Portugal along a line.',
        significance: 'It gave Portugal a claim to Brazil and Spain a claim to most of the Americas.',
        examTip: 'Use it as evidence of rivalry between European powers.',
      },
      {
        id: 'co-taino',
        term: 'Taíno',
        imageId: 'columbus-landing',
        definition: 'The people of the Caribbean islands Columbus reached in 1492.',
        significance: 'Spanish rule and disease destroyed them within a few generations.',
        examTip: 'Columbus judged them by their use as workers and converts.',
      },
      {
        id: 'co-great-dying',
        term: 'Epidemic disease',
        imageId: 'codex-smallpox',
        definition: 'Smallpox, measles and other diseases that Europeans carried to the Americas.',
        significance: 'They killed far more Native people than war did.',
        examTip: 'Explain it with immunity: Native peoples had never been exposed.',
      },
    ],
  },
  quiz: [
    { id: 'co2-q1', question: 'Columbus wrote these words on the day he landed. What do they show about his goals?', quoteId: 'CO02', options: ['He wanted to learn the Taíno religion', 'He planned to farm beside them in peace', 'He hoped to trade guns to them for their gold', 'He saw them as future workers and converts'], correctIndex: 3, rationale: 'He called them good servants who could easily be made Christians.', citationRef: 'CO02' },
    { id: 'co2-q7', question: 'The original journal is lost; this entry survives in a shortened copy made by Las Casas. How should a historian treat it?', quoteId: 'CO02', options: ['As useful, but checked against other sources', 'As useless, since it is only a later copy of the text', 'As a Taíno account of the landing', 'As proof that Columbus reached Asia'], correctIndex: 0, rationale: 'A copy can still be strong evidence, but its wording may not be exactly what Columbus wrote.', citationRef: 'CO02' },
    { id: 'co2-s1', question: 'What happened to the people Columbus describes in the decades that followed?', quoteId: 'CO02', options: ['Spanish rule and disease destroyed them within a few generations', 'They gained Spanish citizenship and kept their lands', 'They moved to Europe and became traders there', 'They drove the Spanish off the islands for good'], correctIndex: 0, rationale: 'The Taíno were destroyed by Spanish rule and epidemic disease within a few generations.', citationRef: 'CO02' },
    { id: 'co2-q2', question: 'Why did Spain and Portugal sign the Treaty of Tordesillas?', options: ['To settle their rival claims to new lands', 'To end the slave trade from Africa', 'To share the high cost of Columbus’s voyages', 'To keep other nations from fishing'], correctIndex: 0, rationale: 'Both claimed the lands Columbus reached. The 1494 treaty split them along a line.', citationRef: 'co2-1' },
    { id: 'co2-q3', question: 'Which change in the Old World came from the Columbian Exchange?', options: ['Horses arrived in Europe for the first time', 'Smallpox appeared in Europe for the first time', 'New crops such as potatoes fed more people', 'Sugar stopped being grown anywhere'], correctIndex: 2, rationale: 'American crops changed farming across the Old World and helped its population grow.', citationRef: 'co2-2' },
    { id: 'co2-q4', question: 'What was the main reason so many Native people died after 1492?', options: ['They had no immunity to the new diseases', 'Spanish guns killed most of them in battle', 'They left for Europe and never returned', 'A long drought ruined all their crops'], correctIndex: 0, rationale: 'They had never been exposed to smallpox, measles and other diseases from Europe and Africa.', citationRef: 'co2-2' },
    { id: 'co2-q5', question: 'Why did Columbus’s letter about his voyage matter?', options: ['It ended the long rivalry between Spain and Portugal', 'It stirred dreams of wealth across Europe', 'It warned Europeans to stay away', 'It proved the earth was round'], correctIndex: 1, rationale: 'Copies spread across Europe. He wrote it to win royal favor, and it exaggerated what he found.', citationRef: 'co2-1' },
    { id: 'co2-q6', question: 'Why did Spain’s rulers pay for Columbus’s voyage?', options: ['To find land for Spanish farmers to settle', 'To end a long war against the Taíno', 'To map the whole west coast of Africa', 'To reach Asia first and spread their faith'], correctIndex: 3, rationale: 'Ferdinand and Isabella wanted to spread Catholicism and beat Portugal to Asia.', citationRef: 'co2-1' },
  ],
  flashcards: [
    { id: 'co2-fc1', term: 'Ferdinand and Isabella', definition: 'The rulers who united Spain and paid for Columbus.', significance: 'They wanted wealth, faith and an edge over Portugal.' },
    { id: 'co2-fc2', term: 'Amerigo Vespucci', definition: 'An Italian sailor who saw that the Americas were not Asia.', significance: 'A 1507 map named America after him.' },
    { id: 'co2-fc3', term: 'Immunity', definition: 'The body’s defense against a disease it has met before.', significance: 'Native peoples lacked it against European diseases.' },
    { id: 'co2-fc4', term: 'Mourning war', definition: 'A raid to take captives to replace the dead.', significance: 'Such wars grew as disease killed more people.' },
  ],
};
