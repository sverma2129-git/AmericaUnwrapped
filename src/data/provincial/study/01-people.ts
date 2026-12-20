import { ChapterStudyData } from '@/types/study';

export const PV_PEOPLE_STUDY_DATA: ChapterStudyData = {
  chapterId: 'provincial-people',
  bigQuestion: 'Why did the colonies grow so fast in the 1700s?',
  whyItMatters: 'A large and mixed population gave the colonies the strength and the confidence to challenge Britain later.',
  whatYouWillLearn: ['Why the colonial population doubled so quickly.', 'Who came to the colonies and how they paid their way.', 'How Georgia’s founding plan gave way to slavery.'],
  briefing: {
    summary: 'Cheap land let colonists marry young and raise large families, and Benjamin Franklin guessed that their numbers doubled every twenty years. Germans and Scots-Irish poured into Pennsylvania, many paying for the voyage with years of service. Some English colonists, Franklin among them, feared the newcomers. Georgia began in 1732 as a refuge for the poor and a buffer against Spain, but by 1750 it allowed slavery. Under coverture, married women lost their legal rights to their husbands.',
    examTakeaways: [
      'Growth: cheap land, early marriage and immigration made the population soar.',
      'Diversity: Germans and Scots-Irish made the colonies far more mixed than England.',
      'Limits: servants, married women and enslaved people had little freedom.',
    ],
    keyTerms: [
      {
        id: 'pv-redemptioner',
        term: 'Redemptioners',
        definition: 'Immigrants, many of them German, who paid for their voyage by selling their labor for several years after they landed.',
        significance: 'They show how poor Europeans reached the colonies.',
        examTip: 'Compare them with indentured servants in the 1600s.',
      },
      {
        id: 'pv-scots-irish',
        term: 'Scots-Irish',
        definition: 'Protestant families from Scotland and England who had lived in Ireland before moving to America.',
        significance: 'They were one of the largest immigrant groups of the 1700s.',
        examTip: 'Pair them with the Germans when you explain colonial diversity.',
      },
      {
        id: 'pv-georgia',
        term: 'Georgia',
        definition: 'The colony chartered in 1732 to James Oglethorpe and other trustees as a refuge for the poor and a buffer against Spanish Florida.',
        significance: 'Its ban on slavery failed by 1750.',
        examTip: 'Use it to show how profit overcame founders’ ideals.',
      },
      {
        id: 'pv-coverture',
        term: 'Coverture',
        definition: 'The legal rule that a married woman’s political and economic rights passed to her husband.',
        significance: 'It left married women with no political or economic rights of their own.',
        examTip: 'Use it when you discuss women’s status before the Revolution.',
      },
      {
        id: 'pv-increase',
        term: 'Observations Concerning the Increase of Mankind',
        definition: 'Benjamin Franklin’s 1751 essay arguing that the colonies doubled in population every twenty years.',
        significance: 'It predicted the colonies would become a great source of British strength.',
        examTip: 'It also contains his complaint about German immigrants, a good sourcing example.',
      },
    ],
  },
  quiz: [
    { id: 'pv1-q1', question: 'Why did Franklin think the colonial population doubled so quickly?', options: ['Cheap land let people marry young and raise big families', 'Britain sent thousands of soldiers to settle the colonies', 'Disease had disappeared from the colonies by 1700', 'Laws required every family to have many children'], correctIndex: 0, rationale: 'Franklin argued that cheap land let colonists marry early and have more children than Europeans.', citationRef: 'pv1-1' },
    { id: 'pv1-q2', question: 'What did German and Scots-Irish immigrants have in common?', options: ['Both came mainly as soldiers for the British army', 'Both settled mostly in New England towns', 'Both did well in Pennsylvania', 'Both spoke German and printed their own newspapers'], correctIndex: 2, rationale: 'Both groups greatly improved their lot in Pennsylvania.', citationRef: 'pv1-4' },
    { id: 'pv1-q3', question: 'What does Mittelberger’s account show about the way poor immigrants paid their fare?', options: ['It gave immigrants free land as soon as they landed', 'It treated poor families like goods for sale', 'It was run by the assembly to help the poor', 'It applied only to criminals from British jails'], correctIndex: 1, rationale: 'Passengers who could not pay were bought at the dock, and parents sold their children’s labor.', citationRef: 'pv1-3' },
    { id: 'pv1-q4', question: 'What does Franklin’s complaint about the Germans reveal?', options: ['Germans wanted Pennsylvania to join New France', 'Pennsylvania had banned all settlers who were not English', 'Colonists all agreed on who truly belonged in English America', 'Some colonists feared newcomers who kept their own ways'], correctIndex: 3, rationale: 'Franklin feared the Germans would never adopt English language or customs.', citationRef: 'PV12' },
    { id: 'pv1-q5', question: 'Why did Georgia’s ban on slavery fail?', options: ['Parliament ordered the trustees to allow it at once', 'Spain forced the colony to accept enslaved workers', 'Settlers ignored it to grow rice with enslaved labor', 'Oglethorpe himself decided slavery was needed'], correctIndex: 2, rationale: 'Settlers from other colonies ignored the ban, and by the 1750s enslaved people grew rice in Georgia.', citationRef: 'pv1-5' },
    { id: 'pv1-q6', question: 'Under coverture, why could most married women not run a business in their own name?', options: ['They gained the right to vote in elections for the colonial assembly', 'Their legal and economic rights passed to their husbands', 'They owned all of the family land in their own names', 'They could run for office only after a husband died'], correctIndex: 1, rationale: 'Coverture gave a married woman’s political and economic rights to her husband.', citationRef: 'pv1-2' },
    { id: 'pv1-q7', question: 'Franklin’s claim in this passage most supports which argument he was making?', quoteId: 'PV02', options: ['The colonies were running out of good farmland', 'Immigration had stopped by the 1750s', 'Colonial families were smaller than families in England', 'The colonies would soon add greatly to British power'], correctIndex: 3, rationale: 'Franklin wrote that a fast-growing colonial population would add to the strength of the British Empire.', citationRef: 'PV02' },
    { id: 'pv1-s1', question: 'What did Franklin fear about some of the newcomers who added to this growth?', quoteId: 'PV02', options: ['That they would refuse to pay any taxes', 'That they would not adopt English language and customs', 'That they would leave for New France', 'That they would take land from the king'], correctIndex: 1, rationale: 'Franklin worried that German immigrants in Pennsylvania would keep their own language and ways.', citationRef: 'PV02' },
    { id: 'pv1-s2', question: 'Why should a historian treat the figure in this passage with care?', quoteId: 'PV02', options: ['Franklin offered it as an estimate, not a count', 'Franklin wrote it long after he had left America', 'The figure came from a royal census', 'The figure was copied from a Spanish report'], correctIndex: 0, rationale: 'Franklin guessed that numbers doubled every twenty years. A guess can point to a trend but does not prove it.', citationRef: 'PV02' },
  ],
  flashcards: [
    { id: 'pv1-fc1', term: 'James Oglethorpe', definition: 'The member of Parliament who led the founding of Georgia.', significance: 'He hoped to give debtors and the poor a new start.' },
    { id: 'pv1-fc2', term: 'Gottlieb Mittelberger', definition: 'A German who sailed to Pennsylvania in 1750 and wrote about the voyage.', significance: 'He described immigrants sold into service at the dock.' },
    { id: 'pv1-fc3', term: 'Eliza Lucas', definition: 'A young South Carolinian who ran her father’s three plantations from 1740.', significance: 'She shows what a wealthy woman could do outside marriage.' },
    { id: 'pv1-fc4', term: 'Christopher Sauer', definition: 'A Philadelphia printer of German newspapers and books from the 1730s.', significance: 'He served the large German community.' },
  ],
};
