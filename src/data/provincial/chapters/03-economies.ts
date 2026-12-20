import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'provincial-economies',
  number: 3,
  timeframe: '1690–1763',
  leadImageId: 'fort-george-nyc',
  title: 'Trade, cities and the consumer revolution',
  subtitle: 'How British goods and Atlantic trade changed colonial life',
  summary: 'In the 1700s colonists bought more British goods than ever, from tea to fine furniture, often on credit. Short of coins, they used tobacco, wampum and paper money. The mainland colonies fed the rich sugar islands of the Caribbean and smuggled freely. Port cities grew, with a layered society from enslaved laborers to rich merchants. In Virginia a planter gentry copied English lords.',
  layout: 'layered',
  sideLabels: ['Britain', 'The colonies'],
  story: {
    objectives: {
      ah1: [
        'Explain what the consumer revolution was',
        'Describe how the colonies traded with Britain and the Caribbean',
        'Describe life in colonial port cities',
      ],
      apush: [
        'Explain how Atlantic trade tied the colonies to Britain (Topic 2.6)',
        'Explain how the consumer revolution changed colonial society (Topic 2.6)',
        'Compare the economies of the colonial regions (Topic 2.5)',
      ],
    },
    beats: [
      {
        id: 'consumer',
        kicker: '1700s',
        headline: 'The consumer revolution',
        body: [
          'Better factories, ships and credit let colonists buy goods instead of making their own. As prices fell, luxuries became everyday goods. Historians call this the consumer revolution.[^pv3-1]',
          'Owning British goods became a sign of respect. Tea became the drink of the empire, and ordinary settlers bought British goods too.[^pv3-2]',
          'Credit let families of modest means copy the clothes and furniture of the rich. It also left many colonists in debt to shopkeepers and London merchants.[^pv3-1]',
        ],
        checkId: 'pv3-q1',
      },
      {
        id: 'money',
        kicker: '1690–1751',
        headline: 'Money without coins',
        body: [
          'Colonists had little British coin and could not make their own. They traded goods for goods and used wampum, the shell beads of Native peoples.[^pv3-1]',
          'Virginia used tobacco as money. Planters stored tobacco in a warehouse and traded the receipts like cash.[^pv3-1]',
          'In 1690 Massachusetts printed paper money, the first in the Western world. Paper money often lost value, and in 1751 Britain limited its use.[^pv3-1]',
        ],
        checkId: 'pv3-q2',
      },
      {
        id: 'sugar',
        kicker: '1700s',
        headline: 'The sugar islands',
        body: [
          'Britain valued its Caribbean sugar islands more than the mainland. By 1680 the tiny island of Barbados exported more than all the mainland colonies together.[^pv3-1]',
          'The island planters used their land for sugar, so the mainland fed them. The mainland colonies shipped food, livestock and lumber, and New England even sent the frames of houses. In return they bought sugar, molasses and mahogany.[^pv3-1]',
          'British law said key goods had to stay inside the empire.[^pv3-3] But the laws were hard to enforce. Officials guessed that about £700,000 in smuggled goods entered the colonies each year.[^pv3-1]',
        ],
        checkId: 'pv3-q3',
      },
      {
        id: 'indigo',
        kicker: '1741',
        headline: 'Eliza Lucas and indigo',
        body: [
          'Rice and indigo, a plant that made blue dye, were among the goods that could be shipped only to England or its colonies.[^pv3-3]',
          'In South Carolina, the young Eliza Lucas tried growing indigo on her father’s plantations. In 1741 frost killed most of her first crop.[^pv3-4]',
          'She did not give up. She wrote to her father: “I make no doubt indigo will prove a very valuable commodity in time.”[^PV13]',
        ],
        visual: { kind: 'quote', citationId: 'PV13' },
        checkId: 'pv3-q4',
      },
      {
        id: 'cities',
        imageId: 'fort-george-nyc',
        kicker: 'By 1775',
        headline: 'Port cities',
        body: [
          'Trade made the port cities grow, though only one colonist in twenty lived in a city by 1775. Philadelphia had about 40,000 people, New York 25,000, Boston 16,000 and Charleston 12,000.[^pv3-1]',
          'City society had layers. At the bottom were laborers, both enslaved and free. In the middle were shopkeepers and craftsmen. At the top were rich merchants.[^pv3-1]',
          'Print spread too. No colonial newspaper existed before 1680, but by the 1700s a flood of papers and pamphlets reached readers.[^pv3-2]',
        ],
        checkId: 'pv3-q5',
      },
      {
        id: 'gentry',
        kicker: '1700s',
        headline: 'The Virginia gentry',
        body: [
          'Slavery and servitude made some planters very rich. These gentry copied English lords and built grand houses to show their rank.[^pv3-2]',
          'William Byrd II of Westover was one of them. He was a wealthy planter and slaveholder. He founded the town of Richmond and kept diaries of a gentleman’s life.[^pv3-2]',
          'Great planters kept their estates whole by passing them to the eldest son and barring their sale. That kept land and power in a few families.[^pv3-1]',
        ],
        visual: { kind: 'consequence' },
        checkId: 'pv3-q6',
      },
    ],
    debate: {
      question: 'Did trade bind the colonies to Britain or make them more independent?',
      agreed: 'Colonists bought more British goods than ever in the 1700s.[^pv3-1]',
      positions: [
        {
          label: 'Bound to Britain',
          claim: 'British goods and credit tied colonists closer to the empire.',
          evidence: ['Tea became the drink of the empire.[^pv3-2]', 'Many colonists owed money to London merchants.[^pv3-1]'],
        },
        {
          label: 'Growing apart',
          claim: 'Colonists built their own trade and broke British rules.',
          evidence: ['Colonists smuggled about £700,000 in goods each year.[^pv3-1]', 'Massachusetts printed its own paper money.[^pv3-1]'],
        },
      ],
    },
    evidence: ['PV13'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Barbados outsells the mainland', date: '1680' },
            { label: 'Massachusetts prints paper money', date: '1690' },
            { label: 'Eliza Lucas plants indigo', date: '1741' },
            { label: 'Britain limits paper money', date: '1751' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'What was the consumer revolution?',
          starters: ['In the 1700s', 'Goods like', 'Credit also'],
          checklist: ['Mentions buying British goods', 'Mentions credit or debt'],
          model: 'In the 1700s colonists bought many more goods from Britain. Goods like tea and fine furniture became common. Credit also let families buy more, but it left many in debt.',
        },
        {
          kind: 'explain',
          prompt: 'How were the mainland colonies tied to the Caribbean?',
          starters: ['The sugar islands', 'New England sent', 'In return'],
          checklist: ['Mentions food or lumber', 'Mentions sugar or molasses'],
          model: 'The sugar islands used their land for sugar. New England sent them food, livestock and lumber. In return it bought sugar and molasses.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'PV13',
          intro: 'Read this passage from Eliza Lucas, then answer the questions.',
          questions: [
            {
              id: 'pv3-s1',
              question: 'Lucas’s hope for indigo best reflects',
              options: ['the search for new cash crops to sell abroad', 'a plan to make the colonies independent of Britain', 'a religious revival among planters', 'the end of slavery in South Carolina'],
              correctIndex: 0,
              rationale: 'Indigo was a crop grown to sell in the empire, like rice and tobacco.',
            },
            {
              id: 'pv3-s2',
              question: 'Who did most of the labor that Lucas’s plans depended on?',
              options: ['newly arrived German servants', 'enslaved people', 'hired Native workers', 'Lucas and her mother'],
              correctIndex: 1,
              rationale: 'South Carolina had an enslaved majority, and enslaved people worked its plantations.',
            },
            {
              id: 'pv3-s3',
              question: 'Under the Navigation Acts, indigo from South Carolina could be shipped',
              options: ['to any country that would buy it', 'only to France and Spain', 'only to England or its colonies', 'only within South Carolina'],
              correctIndex: 2,
              rationale: 'Indigo was an enumerated good, which could go only to England or English colonies.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'PV13',
          intro: 'Answer (a), (b), and (c) using the passage and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe Lucas’s view of indigo.', model: 'She believed indigo would become a valuable crop even after frost killed her first planting.' },
            { label: 'b', prompt: 'Briefly explain ONE way British law shaped the colonial trade in crops like indigo.', model: 'The Navigation Acts said such goods could be shipped only to England or its colonies.' },
            { label: 'c', prompt: 'Briefly explain ONE way the economy of New England differed from that of South Carolina.', model: 'New England shipped food and lumber to the Caribbean, while South Carolina grew rice with enslaved labor.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which Atlantic trade tied the British colonies to Britain from 1700 to 1763.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Say how strongly trade bound the colonies to Britain.' },
            { label: 'Context', hint: 'Mercantilism and the Navigation Acts.' },
            { label: 'Evidence one', hint: 'The consumer revolution and colonial debt.' },
            { label: 'Evidence two', hint: 'Smuggling and trade with the sugar islands.' },
            { label: 'Complexity', hint: 'Show how the same trade also built colonial wealth and confidence.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'Colonists bought more British goods on credit, used paper money and fed the Caribbean sugar islands.[^pv3-1]',
      'Port cities grew, and a gentry of rich planters copied English lords.[^pv3-1][^pv3-2]',
    ],
    keyEvents: [
      { date: '1690', title: 'Paper money', detail: 'Massachusetts prints the first bills of credit.' },
      { date: '1720–1723', title: 'Cato’s Letters', detail: 'Pamphlets on English liberty reach colonial readers.' },
      { date: '1741', title: 'Indigo', detail: 'Eliza Lucas tries a new crop.' },
      { date: '1751', title: 'Currency Act', detail: 'Britain limits colonial paper money.' },
    ],
  },
  washington: {
    keyActors: ['Parliament', 'The Board of Trade', 'London merchants'],
    strategicObjective: 'Make colonial trade enrich Britain.',
    underlyingAssumptions: ['The colonies should buy British goods and send raw materials home.[^pv3-1]'],
    internalDebates: ['How hard to enforce the trade laws.[^pv3-1]'],
    homeFrontConstraints: ['Enforcement often cost more than it brought in.[^pv3-1]'],
  },
  hanoi: {
    keyActors: ['Colonial merchants', 'Planters', 'Shopkeepers and buyers'],
    strategicObjective: 'Grow rich and live in the British style.',
    underlyingAssumptions: ['British goods showed a family’s rank.[^pv3-1]'],
    internalDebates: ['Whether buying on credit was wise.[^pv3-1]'],
    homeFrontConstraints: ['A shortage of coins made trade hard.[^pv3-1]'],
  },
  causalChain: {
    decision: { actor: 'Massachusetts', action: 'It printed paper money.', date: '1690' },
    assumption: { premise: 'Paper bills could fill the gap left by scarce coins.', blindSpot: 'Paper money lost value and was easy to counterfeit.' },
    result: { immediate: 'Other colonies issued paper money too.', counterAction: 'Britain restricted paper money in 1751.' },
    unintendedConsequence: 'British merchants refused weak paper money, and Britain restricted it again in 1763.',
    nextDecision: 'How did religion change in the 1700s?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'How did religion change in the 1700s?', framing: 'While trade drew the colonies toward Britain, a wave of revivals swept through their churches. The next chapter follows the Great Awakening.' },
  citations: ['PV13', 'pv3-1', 'pv3-2', 'pv3-3', 'pv3-4'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
