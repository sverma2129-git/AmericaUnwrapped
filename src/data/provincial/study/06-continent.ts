import { ChapterStudyData } from '@/types/study';

export const PV_CONTINENT_STUDY_DATA: ChapterStudyData = {
  chapterId: 'provincial-continent',
  bigQuestion: 'How did rival empires and Native nations compete for North America before 1754?',
  whyItMatters: 'Decades of indecisive wars set up the final contest for the continent in the Seven Years’ War.',
  whatYouWillLearn: ['How often Britain and France went to war.', 'How Native nations dealt with rival empires.', 'Why the Ohio Valley became a point of conflict.'],
  briefing: {
    summary: 'From 1688 to 1775 Britain was at war with France and its Native allies for thirty-seven years. King William’s War and Queen Anne’s War settled little, though France lost Acadia and Newfoundland. Raids such as the attack on Deerfield in 1704 brought terror and captivity to frontier towns. Native nations, including the Iroquois, played the empires against each other. Britain and Spain fought over Georgia from 1739, and New England troops took Louisbourg in 1745 only to see it returned in 1748. By the 1750s France was building forts in the Ohio Valley.',
    examTakeaways: [
      'Endless war: Britain and France fought again and again, and colonists fought too.',
      'Native power: Native nations played the empires against each other.',
      'No decision: treaties made in Europe left the contest unsettled until 1754.',
    ],
    keyTerms: [
      {
        id: 'pv-queen-annes-war',
        term: 'Queen Anne’s War',
        definition: 'The war of 1702 to 1713 in which Britain fought France and Spain in North America.',
        significance: 'France lost Acadia and Newfoundland, but Britain failed to take Quebec.',
        examTip: 'Mention the Deerfield raid of 1704 as an example.',
      },
      {
        id: 'pv-iroquois',
        term: 'Iroquois Confederacy',
        imageId: 'hendrick-1755',
        definition: 'A league of Native nations, including the Mohawk, that controlled most of upstate New York.',
        significance: 'Its choices helped decide the balance between Britain and France.',
        examTip: 'Use it when you explain the Albany Congress of 1754.',
      },
      {
        id: 'pv-play-off',
        term: 'Play-off system',
        definition: 'The way Native nations traded and allied with rival empires to keep any one empire from controlling them.',
        significance: 'It protected Native land and trade until France left in 1763.',
        examTip: 'Show how the end of the French empire destroyed this balance.',
      },
      {
        id: 'pv-jenkins-ear',
        term: 'War of Jenkins’ Ear',
        definition: 'The war between Britain and Spain from 1739 to 1742 over Georgia and trade.',
        significance: 'Georgia stayed British as a buffer against Spanish Florida.',
        examTip: 'Link it to Spain’s offer of freedom to people who fled slavery.',
      },
      {
        id: 'pv-louisbourg',
        term: 'Louisbourg',
        definition: 'The French fortress on Cape Breton Island that New England troops captured in 1745.',
        significance: 'Britain gave it back in 1748.',
        examTip: 'Use it to show how treaties in Europe could undo colonial victories.',
      },
    ],
  },
  quiz: [
    { id: 'pv6-q1', question: 'What does the fact that Britain was at war for thirty-seven of eighty-seven years show?', options: ['The colonies almost never had to take part in the fighting', 'Britain and France were close allies', 'War with France was a normal part of colonial life', 'Wars were fought only in Europe'], correctIndex: 2, rationale: 'Colonists grew up with constant war, and militiamen fought in every one.', citationRef: 'pv6-2' },
    { id: 'pv6-q2', question: 'Why did Queen Anne’s War fail to settle the contest for North America?', options: ['France kept Quebec and Canada', 'France won back all of Acadia', 'Spain took New England', 'The war never reached America'], correctIndex: 0, rationale: 'The English failed to take Quebec, the key to Canada, so France held its heartland.', citationRef: 'pv6-1' },
    { id: 'pv6-q3', question: 'What did the Deerfield raid show about frontier life?', options: ['Native nations and the French never cooperated', 'Captives were always returned within weeks', 'Frontier towns were safe from attack', 'Towns lived in fear of raids and captivity'], correctIndex: 3, rationale: 'Raiders killed scores of people and carried 112 prisoners away, some of whom never returned.', citationRef: 'pv6-1' },
    { id: 'pv6-q4', question: 'How did Native nations use the rivalry between France and Britain?', options: ['They refused to trade with either empire', 'They played one empire against the other', 'They moved west to avoid both', 'They joined Britain against France every time'], correctIndex: 1, rationale: 'The rivalry let Native nations bargain with both empires and control trade.', citationRef: 'pv6-3' },
    { id: 'pv6-q5', question: 'Why did Britain value Georgia during the War of Jenkins’ Ear?', options: ['It was the richest sugar colony in the whole empire', 'It held the fortress of Louisbourg', 'It was a buffer against Spanish Florida', 'It was a base for attacking Quebec'], correctIndex: 2, rationale: 'Georgia stood between South Carolina and Spanish Florida and stayed British after the war.', citationRef: 'pv6-1' },
    { id: 'pv6-q6', question: 'What did the return of Louisbourg in 1748 show?', options: ['Treaties made in Europe could undo colonial victories', 'France had won the war decisively', 'New England troops had lost the fortress in a long siege', 'Britain did not want any land in America'], correctIndex: 0, rationale: 'New England troops took the fortress, but the peace treaty handed it back to France.', citationRef: 'pv6-1' },
    { id: 'pv6-q7', question: 'What does the Choctaw leader’s statement suggest about Native nations and the French?', quoteId: 'PV09', options: ['They had fought the French in every war for eighty years', 'They had never used European weapons', 'They had moved to France to trade', 'They had depended on French trade for generations'], correctIndex: 3, rationale: 'He says his people had used French guns for eighty winters, a sign of a long trading alliance.', citationRef: 'pv6-5' },
    { id: 'pv6-s1', question: 'What did France offer its Native allies that helped the alliance last?', quoteId: 'PV09', options: ['Free land in France', 'Trade goods such as guns', 'Rule over Quebec', 'Protection from disease'], correctIndex: 1, rationale: 'France ran its empire on the fur trade and relied on Native partners, who gained goods in exchange.', citationRef: 'PV09' },
    { id: 'pv6-s2', question: 'Which event shows an alliance like this one at work in war?', quoteId: 'PV09', options: ['The founding of Georgia', 'The return of Louisbourg in 1748', 'The raid on Deerfield in 1704', 'The Albany Congress of 1754'], correctIndex: 2, rationale: 'French forces and their Native allies attacked Deerfield in 1704, killing scores of people and taking 112 prisoners.', citationRef: 'PV09' },
  ],
  flashcards: [
    { id: 'pv6-fc1', term: 'King William’s War', definition: 'The war of 1688 to 1697 between New England and New France.', significance: 'It ended with no clear winner.' },
    { id: 'pv6-fc2', term: 'Deerfield raid', definition: 'The 1704 French and Native attack on a Massachusetts town.', significance: 'Raiders took 112 prisoners.' },
    { id: 'pv6-fc3', term: 'Eunice Williams', definition: 'A Deerfield captive who grew up among the Mohawks.', significance: 'She married a Mohawk man and refused to return.' },
    { id: 'pv6-fc4', term: 'King George’s War', definition: 'The war of 1744 to 1748 between Britain and France.', significance: 'New England troops took Louisbourg, which was later returned.' },
  ],
};
