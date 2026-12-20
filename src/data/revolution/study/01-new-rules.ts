import { ChapterStudyData } from '@/types/study';

export const RV_NEW_RULES_STUDY_DATA: ChapterStudyData = {
  chapterId: 'revolution-new-rules',
  bigQuestion: 'Why did victory in 1763 lead to trouble with the colonies?',
  whyItMatters: 'Britain’s new rules started a ten-year argument about who could tax and govern the colonists.',
  whatYouWillLearn: ['How the war left Britain in debt.', 'Why the king drew a western line.', 'What the trade and money laws of 1764 did.'],
  briefing: {
    summary: 'The war nearly doubled Britain’s debt and left it a larger empire to defend. Pontiac’s war showed the cost of frontier fighting, and in 1763 the king barred settlement west of the Appalachians. In 1764 Parliament passed the Sugar Act and the Currency Act. Some colonists began to fear for their rights.',
    examTakeaways: [
      'The war debt and the cost of defense pushed Britain to change its policy.',
      'The Proclamation of 1763 angered colonists who wanted western land.',
      'The Sugar Act mattered for how it was enforced, without juries.',
    ],
    keyTerms: [
      {
        id: 'rv-pontiac',
        term: 'Pontiac’s Rebellion',
        definition: 'A war led partly by the Ottawa chief Pontiac against British posts, beginning in 1763.',
        significance: 'It pushed Britain to keep settlers and Native nations apart.',
        examTip: 'Pair it with the Proclamation of 1763.',
      },
      {
        id: 'rv-proclamation',
        term: 'Proclamation of 1763',
        imageId: 'proclamation-map-1763',
        definition: 'The king’s order barring colonial settlement west of the Appalachian Mountains.',
        significance: 'It was the first major postwar measure aimed at North America.',
        examTip: 'Use it to show that conflict began before the Stamp Act.',
      },
      {
        id: 'rv-sugar-act',
        term: 'Sugar Act',
        definition: 'The 1764 law that cut the molasses duty but enforced it more strictly.',
        significance: 'Smugglers could be tried without juries.',
        examTip: 'Explain the change from loose to strict enforcement.',
      },
      {
        id: 'rv-currency-act',
        term: 'Currency Act',
        definition: 'The 1764 law that banned new colonial paper money.',
        significance: 'It squeezed trade during a recession.',
        examTip: 'Group it with the Sugar Act as an economic grievance.',
      },
      {
        id: 'rv-salutary-neglect',
        term: 'Salutary neglect',
        definition: 'Britain’s loose control of the colonies before 1763.',
        significance: 'Colonists got used to running their own affairs.',
        examTip: 'Use it as context in an essay on the Revolution.',
      },
    ],
  },
  quiz: [
    { id: 'rv1-q1', question: 'Why did Britain look more closely at its colonies after 1763?', options: ['France still ruled most of the mainland', 'It had a large debt and a larger empire', 'The colonies had refused to celebrate the victory', 'The king wished to move his court to America'], correctIndex: 1, rationale: 'The war nearly doubled the debt, and Britain now had far more territory to defend.', citationRef: 'rv1-1' },
    { id: 'rv1-q2', question: 'What did Pontiac and the followers of Neolin hope to do?', options: ['Join the British army against France', 'Win seats for Native nations in Parliament', 'Trade more land for European goods', 'Push Europeans off Native lands'], correctIndex: 3, rationale: 'Neolin’s message asked why Native people put up with Europeans on their land.', citationRef: 'RV02' },
    { id: 'rv1-q3', question: 'What did the Paxton Boys’ attack reveal about the frontier?', options: ['How violent some settlers had become', 'That British troops could prevent all bloodshed', 'That the Conestoga had started the war against them', 'That colonial courts punished such crimes quickly and firmly'], correctIndex: 0, rationale: 'The men killed peaceful neighbors, and no one was punished.', citationRef: 'rv1-1' },
    { id: 'rv1-q4', question: 'Why did the Proclamation of 1763 anger many colonists?', options: ['It raised the tax on every western farm', 'It forced settlers to join the British army', 'It closed land they had fought to win', 'It gave the western country back to the king of France'], correctIndex: 2, rationale: 'Colonists wanted the land west of the mountains.', citationRef: 'RV03' },
    { id: 'rv1-q5', question: 'Why did the Sugar Act worry colonists even though it cut the duty?', options: ['It banned all trade in molasses', 'It was enforced harder, without juries', 'It applied to every purchase made in any colony', 'It let France collect the money instead'], correctIndex: 1, rationale: 'Smugglers could now be tried in courts with no jury.', citationRef: 'rv1-1' },
    { id: 'rv1-q6', question: 'Why did the Currency Act cause hardship?', options: ['It made gold and silver illegal to use', 'It raised the price of every imported book', 'It forced merchants to lend money to the crown', 'Money was already scarce in a recession'], correctIndex: 3, rationale: 'Coins were short, and the law cut off new paper money.', citationRef: 'rv1-2' },
    { id: 'rv1-q7', question: 'The command in this passage was mainly an attempt to', quoteId: 'RV03', options: ['avoid further war on the frontier', 'punish colonists for refusing to pay the new taxes', 'open the Ohio Valley to Virginia planters', 'move the capital of the colonies westward'], correctIndex: 0, rationale: 'Keeping settlers out of reserved land was meant to prevent costly conflicts.', citationRef: 'rv1-2' },
    { id: 'rv1-s1', question: 'How did many colonists react to this order?', quoteId: 'RV03', options: ['They welcomed it as protection from the army', 'They moved to Spanish Florida', 'They were angry that it closed land they had won', 'They agreed to pay a new tax on land'], correctIndex: 2, rationale: 'Colonists had fought for the land west of the mountains and wanted to settle it.', citationRef: 'RV03' },
    { id: 'rv1-s2', question: 'Which event helped lead the king to issue this order?', quoteId: 'RV03', options: ['Pontiac’s war, which showed the cost of frontier fighting', 'The Stamp Act riots in Boston', 'The meeting of the First Continental Congress', 'The battle at Lexington and Concord'], correctIndex: 0, rationale: 'Pontiac’s war in 1763 showed how costly frontier fighting could be, so the crown tried to separate settlers from Native lands.', citationRef: 'RV03' },
  ],
  flashcards: [
    { id: 'rv1-fc1', term: 'Neolin', definition: 'The Delaware prophet who urged Native people to reject European ways.', significance: 'His message inspired Pontiac.' },
    { id: 'rv1-fc2', term: 'Paxton Boys', definition: 'Pennsylvania frontiersmen who killed twenty Conestoga in 1763.', significance: 'They showed the violence of the frontier.' },
    { id: 'rv1-fc3', term: 'George Grenville', definition: 'The British prime minister from 1763 who looked for revenue.', significance: 'His search for revenue led to the Sugar Act.' },
    { id: 'rv1-fc4', term: 'Vice-admiralty court', definition: 'A court that tried trade cases without a jury.', significance: 'Colonists saw it as a threat to their rights.' },
  ],
};
