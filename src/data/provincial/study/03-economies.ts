import { ChapterStudyData } from '@/types/study';

export const PV_ECONOMIES_STUDY_DATA: ChapterStudyData = {
  chapterId: 'provincial-economies',
  bigQuestion: 'How did Atlantic trade change colonial life?',
  whyItMatters: 'British goods and credit tied colonists closely to Britain, which made later fights over trade and taxes so bitter.',
  whatYouWillLearn: ['What the consumer revolution was.', 'How the colonies traded with Britain and the Caribbean.', 'How port cities and the planter gentry lived.'],
  briefing: {
    summary: 'In the 1700s colonists bought more British goods than ever, often on credit, and owning them became a sign of rank. Short of coins, they used tobacco, wampum and, from 1690 in Massachusetts, paper money, which Britain began to restrict in 1751. The mainland fed the Caribbean sugar islands and smuggled freely. Crops like rice and indigo could be sold only within the empire. Port cities grew, and in Virginia a gentry of great planters copied English lords.',
    examTakeaways: [
      'Consumer revolution: British goods and credit tied colonists to the empire.',
      'Atlantic trade: food and lumber went to the sugar islands, and smuggling was common.',
      'Society: cities and plantations both had sharp ranks, from enslaved laborers to the rich.',
    ],
    keyTerms: [
      {
        id: 'pv-consumer-revolution',
        term: 'Consumer revolution',
        definition: 'The rise in the 1700s of colonists buying British goods, such as tea, cloth and furniture, often on credit.',
        significance: 'It tied colonists to Britain and left many in debt.',
        examTip: 'Link it to the boycotts of British goods after 1763.',
      },
      {
        id: 'pv-bills-of-credit',
        term: 'Bills of credit',
        definition: 'Paper money that Massachusetts first printed in 1690 and other colonies later issued.',
        significance: 'Britain restricted it in the Currency Acts of 1751 and 1763.',
        examTip: 'Use it to show how colonists solved a shortage of coins.',
      },
      {
        id: 'pv-sugar-islands',
        term: 'Sugar islands',
        definition: 'Britain’s Caribbean colonies, such as Barbados and Jamaica, that grew sugar with enslaved labor.',
        significance: 'They bought food and lumber from the mainland and mattered more to Britain than the mainland did.',
        examTip: 'Connect them to the Molasses Act and later the Sugar Act.',
      },
      {
        id: 'pv-gentry',
        term: 'Gentry',
        definition: 'The wealthy colonial class, such as Virginia’s great planters, who copied the English aristocracy.',
        significance: 'They dominated colonial politics and society.',
        examTip: 'Use William Byrd II as an example.',
      },
      {
        id: 'pv-enumerated-goods',
        term: 'Enumerated goods',
        definition: 'Valuable colonial products, such as tobacco, rice and indigo, that could be shipped only to England or its colonies.',
        significance: 'They kept colonial wealth inside the empire.',
        examTip: 'Tie them to mercantilism and the Navigation Acts.',
      },
    ],
  },
  quiz: [
    { id: 'pv3-q1', question: 'What was one effect of the consumer revolution?', options: ['Colonists stopped buying anything from Britain', 'Prices of British goods rose sharply', 'Many families went into debt to buy goods', 'Only the richest families could buy tea'], correctIndex: 2, rationale: 'Easy credit let families buy more, but it left many in debt to shopkeepers and merchants.', citationRef: 'pv3-1' },
    { id: 'pv3-q2', question: 'Why did Massachusetts begin printing paper money?', options: ['Colonists had too few coins to trade with', 'Britain ordered every colony to stop using coins', 'Paper was worth more than gold in the colonies', 'Wampum had been banned by Parliament'], correctIndex: 0, rationale: 'Colonists had little British coin and could not mint their own.', citationRef: 'pv3-1' },
    { id: 'pv3-q3', question: 'Why were the mainland colonies so closely tied to the Caribbean?', options: ['The islands sent grain and cattle to New England', 'The mainland bought slaves only from Jamaica', 'The islands ruled the mainland colonies', 'The islands grew sugar and needed food and lumber'], correctIndex: 3, rationale: 'Island planters used their land for sugar, so they bought food, livestock and lumber from the mainland.', citationRef: 'pv3-1' },
    { id: 'pv3-q4', question: 'Why did crops like rice and indigo matter to Britain?', options: ['They grew only in England itself', 'They could be sold only within the empire', 'They were banned from the colonies', 'They were traded freely to France and Spain'], correctIndex: 1, rationale: 'As enumerated goods, they could be shipped only to England or English colonies, enriching the empire.', citationRef: 'pv3-3' },
    { id: 'pv3-q5', question: 'Which statement best describes society in colonial port cities?', options: ['Most colonists lived in a large city by the year 1775', 'All workers there were free and paid', 'Rich merchants stood above craftsmen and laborers', 'They had no enslaved people at all'], correctIndex: 2, rationale: 'City society had layers, from enslaved and free laborers to shopkeepers to merchant elites.', citationRef: 'pv3-1' },
    { id: 'pv3-q6', question: 'Why did great planters pass estates to the eldest son and bar their sale?', options: ['To give every child an equal share of land', 'To sell their land to small farmers', 'To let their enslaved workers go free after the owner died', 'To keep large estates and power in a few families'], correctIndex: 3, rationale: 'Primogeniture and entail kept estates whole, so great planters dominated the Chesapeake.', citationRef: 'pv3-1' },
    { id: 'pv3-q7', question: 'Why is this letter useful to historians of the colonial economy?', quoteId: 'PV13', options: ['It shows planters testing new cash crops for trade', 'It proves indigo was already a major export', 'It shows South Carolina had no enslaved workers', 'It describes life in a New England port'], correctIndex: 0, rationale: 'Lucas was trying a new crop she hoped would sell, a sign of how planters sought profit in the empire.', citationRef: 'pv3-4' },
    { id: 'pv3-s1', question: 'What limit did Britain place on selling a crop like indigo?', quoteId: 'PV13', options: ['It could be sold only within the empire', 'It could be sold only to France', 'It could be grown only in New England', 'It could be sold only for gold coins'], correctIndex: 0, rationale: 'Indigo and rice were enumerated goods, shipped only to England or English colonies, so they enriched the empire.', citationRef: 'PV13' },
    { id: 'pv3-s2', question: 'Whose labor grew rice and indigo in Carolina?', quoteId: 'PV13', options: ['Free German farmers', 'Native allies of Britain', 'Indentured servants from Scotland', 'Enslaved Africans'], correctIndex: 3, rationale: 'Carolina planters grew rice and indigo with enslaved labor, which is why the colony had an enslaved majority.', citationRef: 'PV13' },
  ],
  flashcards: [
    { id: 'pv3-fc1', term: 'William Byrd II', definition: 'A wealthy Virginia planter and slaveholder of Westover.', significance: 'He founded Richmond and kept famous diaries.' },
    { id: 'pv3-fc2', term: 'Commodity money', definition: 'Goods such as tobacco that colonists used as money.', significance: 'It filled the gap left by scarce coins.' },
    { id: 'pv3-fc3', term: 'Cato’s Letters', definition: 'English pamphlets from 1720 to 1723 that praised liberty.', significance: 'They warned readers to watch for threats to their rights.' },
    { id: 'pv3-fc4', term: 'Primogeniture', definition: 'The custom of passing an estate to the eldest son.', significance: 'It kept great Virginia estates whole.' },
  ],
};
