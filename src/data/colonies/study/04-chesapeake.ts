import { ChapterStudyData } from '@/types/study';

export const CO_CHESAPEAKE_STUDY_DATA: ChapterStudyData = {
  chapterId: 'colonies-chesapeake',
  bigQuestion: 'How did tobacco shape the Chesapeake colonies?',
  whyItMatters: 'The Chesapeake’s turn from servants to slaves set the course of slavery in North America.',
  whatYouWillLearn: ['Why Jamestown nearly failed.', 'How tobacco drew servants and took land.', 'Why planters turned to slavery.'],
  briefing: {
    summary: 'Jamestown, founded in 1607, nearly failed. Tobacco saved it, and planters brought over thousands of indentured servants. The House of Burgesses first met in 1619, the same year the first Africans arrived. Maryland was founded in 1634 as a refuge for Catholics. After Bacon’s Rebellion in 1676, planters relied more on enslaved Africans, and laws made slavery lifelong and inherited.',
    examTakeaways: [
      'Tobacco: the cash crop that made the colony pay and drove the demand for labor and land.',
      'Bacon’s Rebellion: frontier settlers and former servants rose against the governor.',
      'Slavery: after 1676 planters turned to enslaved Africans, and laws made slavery inherited.',
    ],
    keyTerms: [
      {
        id: 'co-indentured',
        term: 'Indentured servant',
        definition: 'A person who agreed to work for a master for a set number of years in return for passage to America.',
        significance: 'Servants did most of the work in the early Chesapeake.',
        examTip: 'Contrast servants, who could go free, with enslaved people, who could not.',
      },
      {
        id: 'co-headright',
        term: 'Headright system',
        definition: 'A 1618 policy that gave fifty acres for each person a settler brought to Virginia.',
        significance: 'It rewarded planters for importing workers.',
        examTip: 'Link it to the spread of tobacco farms and the demand for labor.',
      },
      {
        id: 'co-burgesses',
        term: 'House of Burgesses',
        definition: 'Virginia’s assembly of white landowners, which first met in 1619.',
        significance: 'It began a tradition of colonial self-government.',
        examTip: 'Pair it with the Mayflower Compact as early steps toward self-rule.',
      },
      {
        id: 'co-bacon',
        term: 'Bacon’s Rebellion',
        definition: 'The 1676 uprising of Virginia frontier settlers against Governor William Berkeley.',
        significance: 'It pushed planters toward enslaved African labor.',
        examTip: 'Explain both its cause (land) and its effect (the turn to slavery).',
      },
      {
        id: 'co-chattel',
        term: 'Chattel slavery',
        definition: 'Slavery in which people are owned as property for life, and their children are enslaved too.',
        significance: 'Laws such as Virginia’s 1662 act built it into colonial life.',
        examTip: 'Note that early African servitude in Virginia was not always lifelong.',
      },
    ],
  },
  quiz: [
    { id: 'co4-q1', question: 'Why did so many early Jamestown settlers die?', options: ['A poor site, disease and too little food', 'Spanish soldiers attacked and burned the fort', 'They sailed home to England after one year', 'The winters there were colder than in Canada'], correctIndex: 0, rationale: 'The site had bad soil and brackish water, and the settlers looked for gold instead of growing food.', citationRef: 'co4-1' },
    { id: 'co4-q2', question: 'Why did the tobacco boom draw so many indentured servants to Virginia?', options: ['The king forced the poor to move there', 'Servants were promised gold mines of their own', 'Planters needed many workers to grow the crop', 'The Powhatan invited English workers to come'], correctIndex: 2, rationale: 'Tobacco needed land and many hands, and the headright system rewarded planters for bringing workers.', citationRef: 'co4-4' },
    { id: 'co4-q3', question: 'What two developments of 1619 shaped Virginia’s future?', options: ['Tobacco farming was banned, and the company went broke', 'Spain seized the colony and freed all of its servants', 'The Powhatan made peace and moved far to the west', 'The first assembly met and the first Africans arrived'], correctIndex: 3, rationale: 'The House of Burgesses began self-government, and the sale of twenty Africans began a story that ended in slavery.', citationRef: 'co4-1' },
    { id: 'co4-q4', question: 'What does this charge suggest Bacon’s followers wanted?', quoteId: 'CO06', options: ['Peace treaties signed with every Native nation nearby', 'Lower prices for the cloth they bought from England', 'Freedom to take Native land on the frontier', 'An end to tobacco farming on the coastal plantations'], correctIndex: 2, rationale: 'Bacon accused the governor of protecting Native peoples, and his followers wanted frontier land.', citationRef: 'CO06' },
    { id: 'co4-q5', question: 'Why did Virginia’s 1662 law matter so much?', quoteId: 'CO07', options: ['It freed all children born in the colony', 'It ended the trade in indentured servants', 'It gave enslaved people the right to vote', 'It made slavery pass from mother to child'], correctIndex: 3, rationale: 'The law made slavery inherited, reversing the English rule that status followed the father.', citationRef: 'CO07' },
    { id: 'co4-q8', question: 'A historian using the 1662 law as evidence should keep in mind that it', quoteId: 'CO07', options: ['shows what lawmakers decided, not how enslaved people lived', 'was written by enslaved people to protest their treatment', 'was proposed in the assembly but never actually passed', 'applied only to English indentured servants and their children'], correctIndex: 0, rationale: 'A law tells us what the assembly wanted. Other sources are needed to learn how enslaved people lived and resisted.', citationRef: 'CO07' },
    { id: 'co4-s1', question: 'How did this law serve planters who owned enslaved people?', quoteId: 'CO07', options: ['It let them free workers who had served their years', 'It made the children of enslaved women their property too', 'It gave enslaved people the right to sue in court', 'It ended the need to import any workers'], correctIndex: 1, rationale: 'Because status passed through the mother, the children of enslaved women were enslaved, which gave planters a lasting labor force.', citationRef: 'CO07' },
    { id: 'co4-q6', question: 'After Bacon’s Rebellion, why did planters turn more to enslaved Africans?', options: ['Africans were cheaper to ship than English servants', 'Enslaved workers would never go free or want land', 'The king banned all indentured servants in 1677', 'Servants refused to grow tobacco any longer'], correctIndex: 1, rationale: 'Planters feared former servants who wanted land, especially after Black and white servants fought together.', citationRef: 'co4-4' },
    { id: 'co4-q7', question: 'How did Maryland differ from Virginia at its founding?', options: ['It banned the growing of tobacco on its farms', 'It was founded by Puritan families from Boston', 'It was meant as a refuge for Catholics', 'It had no Native neighbors anywhere nearby'], correctIndex: 2, rationale: 'Cecilius Calvert hoped Maryland would be a haven for fellow Catholics, though it also grew tobacco.', citationRef: 'co4-2' },
  ],
  flashcards: [
    { id: 'co4-fc1', term: 'Jamestown', definition: 'The first lasting English colony, founded in Virginia in 1607.', significance: 'It nearly failed before tobacco saved it.' },
    { id: 'co4-fc2', term: 'Powhatan', definition: 'A powerful union of Algonquian peoples in Virginia.', significance: 'They fought the English in 1622 and later wars.' },
    { id: 'co4-fc3', term: 'Joint-stock company', definition: 'A company in which investors share the cost and risk of a venture.', significance: 'The Virginia Company founded Jamestown this way.' },
    { id: 'co4-fc4', term: 'Maryland', definition: 'A tobacco colony founded in 1634 by the Calvert family.', significance: 'It was meant as a refuge for Catholics.' },
  ],
};
