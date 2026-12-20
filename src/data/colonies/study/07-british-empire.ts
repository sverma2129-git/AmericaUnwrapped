import { ChapterStudyData } from '@/types/study';

export const CO_EMPIRE_STUDY_DATA: ChapterStudyData = {
  chapterId: 'colonies-british-empire',
  bigQuestion: 'How did England try to control its colonies?',
  whyItMatters: 'Fights over trade laws and self-rule in the 1600s foreshadowed the road to revolution.',
  whatYouWillLearn: ['How New France differed from the English colonies.', 'What the Navigation Acts required.', 'How the Glorious Revolution reached America.'],
  briefing: {
    summary: 'France built a fur-trading empire with Native allies. England passed the Navigation Acts from 1651 on to make colonial trade serve England. James II created the Dominion of New England in 1686, but colonists overthrew it after the Glorious Revolution. The 1689 Bill of Rights limited the monarch, and John Locke argued that government exists to protect life, liberty and property. Under Walpole, Britain enforced its trade laws loosely.',
    examTakeaways: [
      'New France: few settlers, a fur trade and close ties with Native allies.',
      'Mercantilism: the Navigation Acts made colonial trade serve England.',
      'Self-rule: colonists overthrew the Dominion, and salutary neglect followed.',
    ],
    keyTerms: [
      {
        id: 'co-navigation-acts',
        term: 'Navigation Acts',
        definition: 'English laws from 1651 on that required colonial trade to use English ships and sell key goods only to England.',
        significance: 'They put mercantilism into law.',
        examTip: 'Link them to smuggling and later to the conflicts before the Revolution.',
      },
      {
        id: 'co-dominion',
        term: 'Dominion of New England',
        imageId: 'andros-portrait',
        definition: 'The single colony James II created in 1686 from New England, New York and New Jersey.',
        significance: 'Colonists overthrew it in 1689.',
        examTip: 'Use it as an example of colonial resistance to royal control.',
      },
      {
        id: 'co-glorious-revolution',
        term: 'Glorious Revolution',
        imageId: 'william-iii',
        definition: 'The 1688–1689 overthrow of James II, which brought William and Mary to the throne.',
        significance: 'It led to the Bill of Rights and colonial uprisings.',
        examTip: 'Connect it to limits on royal power and to Locke.',
      },
      {
        id: 'co-salutary-neglect',
        term: 'Salutary neglect',
        definition: 'Britain’s loose enforcement of its trade laws, especially under Robert Walpole from 1721 to 1742.',
        significance: 'Colonial trade and smuggling grew with little interference.',
        examTip: 'Contrast it with the strict enforcement Britain tried after 1763.',
      },
      {
        id: 'co-locke',
        term: 'John Locke',
        imageId: 'locke-portrait',
        definition: 'An English philosopher whose 1690 Two Treatises of Government called government a contract.',
        significance: 'He said government must protect life, liberty and property.',
        examTip: 'Expect to see Locke again in the Declaration of Independence.',
      },
    ],
  },
  quiz: [
    { id: 'co7-q1', question: 'How did New France differ from the English colonies?', options: ['Thousands of French families built farming towns there', 'The French refused to trade with any Native peoples', 'Few French settled, and trade relied on Native allies', 'New France welcomed settlers of every religion and none'], correctIndex: 2, rationale: 'New France ran on the fur trade, depended on Native partners and barred non-Catholics.', citationRef: 'co7-4' },
    { id: 'co7-q2', question: 'What was the main purpose of the Navigation Acts?', options: ['To make colonial trade enrich England', 'To let colonists trade freely with any nation', 'To end the slave trade in the colonies', 'To tax colonists to pay for wars with France'], correctIndex: 0, rationale: 'The acts put mercantilism into law by keeping colonial trade in English hands.', citationRef: 'co7-1' },
    { id: 'co7-q3', question: 'Why did New Englanders resent the Dominion of New England?', options: ['It gave Native peoples control of the colonies', 'It made Puritanism the official church of England', 'It cut taxes for merchants in Boston and New York', 'It threatened their land, trade and self-rule'], correctIndex: 3, rationale: 'Andros questioned land titles, enforced trade laws, and joined their separate colonies into one.', citationRef: 'co7-2' },
    { id: 'co7-q4', question: 'How did the Glorious Revolution affect the colonies?', options: ['James II sent a large army to crush the colonists', 'Colonists overthrew the Dominion and jailed Andros', 'The colonies declared their independence from England', 'Parliament banned all trade between the colonies'], correctIndex: 1, rationale: 'When news of James’s fall arrived in 1689, Bostonians jailed Andros, and colonists in New York and Maryland overthrew their governments.', citationRef: 'co7-2' },
    { id: 'co7-q5', question: 'How did Locke’s view of government differ from the divine right of kings?', quoteId: 'CO09', options: ['Kings answer only to God and never to the people', 'The church should choose who becomes the king', 'Government rests on an agreement with the people', 'Parliament should be closed and its laws repealed'], correctIndex: 2, rationale: 'Locke said people form governments to protect their rights, so government rests on their consent.', citationRef: 'co7-2' },
    { id: 'co7-q7', question: 'In this passage, what did Locke mean by property?', quoteId: 'CO09', options: ['only land and the buildings on it', 'lives, liberties and estates', 'gold and silver held by the crown', 'the lands owned by the king alone'], correctIndex: 1, rationale: 'In the section just before, Locke calls lives, liberties and estates by the general name property.', citationRef: 'CO09' },
    { id: 'co7-s1', question: 'Which colonial action is closest to Locke’s idea of government resting on consent?', quoteId: 'CO09', options: ['The passage of the Navigation Acts in 1651', 'The arrival of Andros as governor in 1686', 'The overthrow of the Dominion of New England in 1689', 'The rise of salutary neglect under Walpole'], correctIndex: 2, rationale: 'Colonists jailed Andros and overthrew the Dominion in 1689, a year before Locke published. They were acting on their own beliefs about rights, which his book later explained.', citationRef: 'CO09' },
    { id: 'co7-q6', question: 'What was one result of salutary neglect?', options: ['The colonies stopped all trade with the French islands', 'Parliament took direct control of every colonial assembly', 'Smuggling in New England came to an end for good', 'New England’s sea trade grew with little interference'], correctIndex: 3, rationale: 'Britain did not enforce laws like the Molasses Act, and New England’s shipping flourished.', citationRef: 'co7-1' },
  ],
  flashcards: [
    { id: 'co7-fc1', term: 'Samuel de Champlain', definition: 'The French explorer who founded Quebec in 1608.', significance: 'New France grew from it.' },
    { id: 'co7-fc2', term: 'Sir Edmund Andros', definition: 'The royal governor of the Dominion of New England.', significance: 'Bostonians jailed him in 1689.' },
    { id: 'co7-fc3', term: 'English Bill of Rights', definition: 'The 1689 law that limited the monarch’s power.', significance: 'It protected Parliament and trial by jury.' },
    { id: 'co7-fc4', term: 'Molasses Act', definition: 'A 1733 tax on molasses from French and Dutch islands.', significance: 'Colonists smuggled to avoid it.' },
  ],
};
