import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'colonies-british-empire',
  number: 7,
  timeframe: '1603–1742',
  leadImageId: 'quebec-1613',
  title: 'Rival empires and English rule',
  subtitle: 'Trade laws, a failed crackdown and the Glorious Revolution',
  summary: 'France built a fur-trading empire in Canada with the help of Native allies. England passed the Navigation Acts to control colonial trade. In 1686 King James II joined the northern colonies into the Dominion of New England, but colonists overthrew it after James lost his throne. John Locke argued that government must protect people’s rights. In the 1700s Britain enforced its trade laws only loosely.',
  layout: 'layered',
  sideLabels: ['England', 'The colonies'],
  story: {
    objectives: {
      ah1: [
        'Compare New France with the English colonies',
        'Explain what the Navigation Acts required',
        'Explain how the Glorious Revolution affected the colonies',
      ],
      apush: [
        'Explain how mercantilism shaped British colonial policy (Topic 2.6)',
        'Explain the causes and effects of the Glorious Revolution in the colonies (Topic 2.5)',
        'Compare how European empires treated Native peoples (Topic 2.2)',
      ],
    },
    beats: [
      {
        id: 'new-france',
        imageId: 'quebec-1613',
        kicker: '1603–1680s',
        headline: 'New France and the fur trade',
        body: [
          'France founded Port Royal in 1603 and Quebec in 1608, under Samuel de Champlain. New France ran on the fur trade, and the fur trade depended on Native partners.[^co7-4]',
          'Few French people settled there, and non-Catholics were barred. Jesuit priests lived among Native peoples instead of in walled missions. Many French traders married Native women, and their children became known as Métis.[^co7-4]',
          'The Huron became close allies of the French, and many converted to Catholicism. Disease and war later devastated them.[^co7-4]',
        ],
        checkId: 'co7-q1',
      },
      {
        id: 'navigation-acts',
        kicker: '1651–1696',
        headline: 'The Navigation Acts',
        body: [
          'Before the 1650s England mostly left its colonies alone. Then Parliament passed the Navigation Act of 1651, aimed at Dutch shippers, and Charles II added more after 1660.[^co7-3]',
          'The acts said colonial trade had to travel in English ships with mostly English crews. Valuable goods such as tobacco, sugar, rice and indigo could be shipped only to England or its colonies. Colonists could not import goods that had not been made in England.[^co7-1]',
          'The goal was mercantilist: the colonies should make England rich. In 1696 England set up special courts to try smugglers without juries.[^co7-1] Even so, much of New England’s trade ran on smuggling.[^co7-2]',
        ],
        checkId: 'co7-q2',
      },
      {
        id: 'dominion',
        imageId: 'andros-portrait',
        kicker: '1686–1688',
        headline: 'The Dominion of New England',
        body: [
          'In 1685 James II, a Catholic, became king. He admired the all-powerful king of France, Louis XIV.[^co7-2]',
          'In 1686 James joined the New England colonies under one governor, Sir Edmund Andros. New York and New Jersey were added in 1688. The Dominion of New England was meant partly to stand up to French Canada, but colonists resented losing their separate colonies.[^co7-2][^co7-3]',
          'Andros questioned colonists’ land titles and charged fees to confirm them. He enforced the Navigation Acts and set up Church of England services in Puritan Boston.[^co7-2] In 1687 he forced colonists into military service against Native peoples in Maine.[^co7-3]',
        ],
        checkId: 'co7-q3',
      },
      {
        id: 'glorious',
        imageId: 'william-iii',
        kicker: '1688–1689',
        headline: 'The Glorious Revolution',
        body: [
          'In late 1688 English leaders drove James II from the throne. His Protestant daughter Mary and her husband, William, became the new rulers. The English called it the Glorious Revolution.[^co7-2]',
          'When the news reached America in 1689, Bostonians overthrew the Dominion and jailed Andros. Colonists in New York and Maryland also overthrew their governments.[^co7-2][^co7-3]',
          'In 1689 Parliament passed a Bill of Rights. It limited the monarch’s power and protected free speech in Parliament, regular elections, the right to petition and trial by jury. A Toleration Act let Protestant dissenters worship freely, though not Catholics.[^co7-2]',
        ],
        checkId: 'co7-q4',
      },
      {
        id: 'locke',
        imageId: 'locke-portrait',
        kicker: '1690',
        headline: 'John Locke and the purpose of government',
        body: [
          'In 1690 the philosopher John Locke published Two Treatises of Government. He rejected the idea that kings ruled by the will of God. Government, he said, was a kind of contract with the people.[^co7-2]',
          'Locke wrote: “The great and chief end, therefore, of men’s uniting into commonwealths, and putting themselves under government, is the preservation of their property.” By property he meant people’s lives, liberties and estates.[^CO09]',
          'If lawmakers tried to take away people’s property or enslave them, Locke argued, power returned to the people. They could then set up a new government.[^co7-5]',
        ],
        visual: { kind: 'quote', citationId: 'CO09' },
        checkId: 'co7-q5',
      },
      {
        id: 'neglect',
        kicker: '1721–1742',
        headline: 'Salutary neglect',
        body: [
          'England kept its trade laws on the books but enforced them loosely. Prime Minister Robert Walpole, who led the government from 1721 to 1742, believed trade did best with few restrictions. Historians call this policy salutary neglect.[^co7-1]',
          'In 1733 Parliament taxed molasses that the colonies bought from French and Dutch islands. Britain did not enforce the law, and New England sailors smuggled the molasses in.[^co7-1]',
          'New England gained the most. Its shipbuilders and sailors built a busy sea trade with little interference from London.[^co7-1]',
        ],
        visual: { kind: 'consequence' },
        checkId: 'co7-q6',
      },
    ],
    debate: {
      question: 'Did the Glorious Revolution change the colonies?',
      agreed: 'Colonists overthrew the Dominion of New England in 1689.[^co7-2]',
      positions: [
        {
          label: 'A turning point',
          claim: 'Colonists learned that they could resist a ruler who broke their rights.',
          evidence: ['Bostonians jailed Andros.[^co7-2]', 'Locke said people could replace a government that broke their trust.[^co7-5]'],
        },
        {
          label: 'Little changed',
          claim: 'England kept its trade laws and its control over the colonies.',
          evidence: ['The 1696 act added new courts for smugglers.[^co7-1]', 'The Navigation Acts stayed on the books.[^co7-1]'],
        },
      ],
    },
    evidence: ['CO09'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Champlain founds Quebec', date: '1608' },
            { label: 'The first Navigation Act', date: '1651' },
            { label: 'The Dominion of New England', date: '1686' },
            { label: 'The Glorious Revolution', date: '1688' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'What did the Navigation Acts require?',
          starters: ['The acts required', 'Some goods', 'The goal was'],
          checklist: ['Mentions English ships', 'Mentions enumerated goods or mercantilism'],
          model: 'The acts required colonial trade to travel in English ships. Some goods, like tobacco and sugar, could be sold only to England. The goal was to make England rich.',
        },
        {
          kind: 'explain',
          prompt: 'Why did colonists overthrow the Dominion of New England?',
          starters: ['Andros', 'When James II', 'Colonists then'],
          checklist: ['Mentions a grievance', 'Mentions the Glorious Revolution'],
          model: 'Andros questioned land titles and enforced unpopular trade laws. When James II lost his throne, colonists saw their chance. Colonists then jailed Andros and restored their old governments.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'CO09',
          intro: 'Read this passage from John Locke, then answer the questions.',
          questions: [
            {
              id: 'co7-s1',
              question: 'According to Locke, why do people form governments?',
              options: ['To spread the true religion', 'To protect their lives, liberties and estates', 'To win wars against rivals', 'To obey a king chosen by God'],
              correctIndex: 1,
              rationale: 'Locke said government exists to preserve property, by which he meant lives, liberties and estates.',
            },
            {
              id: 'co7-s2',
              question: 'Locke’s ideas most directly challenged',
              options: ['the fur trade', 'the divine right of kings', 'the Toleration Act', 'town meetings'],
              correctIndex: 1,
              rationale: 'He rejected the idea that kings ruled by the will of God.',
            },
            {
              id: 'co7-s3',
              question: 'Which colonial event best fits Locke’s argument?',
              options: ['The founding of Quebec', 'The Navigation Act of 1651', 'The founding of St. Augustine', 'The overthrow of Andros in Boston'],
              correctIndex: 3,
              rationale: 'Colonists overthrew a government they saw as violating their rights.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'CO09',
          intro: 'Answer (a), (b), and (c) using the passage and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe Locke’s view of the purpose of government.', model: 'Government exists to protect people’s lives, liberties and property.' },
            { label: 'b', prompt: 'Briefly explain ONE way the Dominion of New England threatened colonists.', model: 'Andros questioned colonists’ land titles and made them pay fees to keep their land.' },
            { label: 'c', prompt: 'Briefly explain ONE effect of salutary neglect.', model: 'New England merchants traded and smuggled freely, and their sea trade grew.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which English efforts to control the colonies succeeded from 1651 to 1742.',
          reasoning: 'Change and continuity',
          scaffold: [
            { label: 'Thesis', hint: 'Say how far England’s control reached.' },
            { label: 'Context', hint: 'Mercantilism and rivalry with the Dutch and French.' },
            { label: 'Evidence one', hint: 'The Navigation Acts and smuggling.' },
            { label: 'Evidence two', hint: 'The Dominion and its overthrow in 1689.' },
            { label: 'Complexity', hint: 'Explain why salutary neglect followed tighter rules.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'France built a fur-trading empire with Native allies, while England passed laws to control colonial trade.[^co7-4][^co7-1]',
      'Colonists overthrew the Dominion of New England in 1689, and England later left the colonies largely alone.[^co7-2][^co7-1]',
    ],
    keyEvents: [
      { date: '1608', title: 'Quebec', detail: 'Champlain founds the heart of New France.' },
      { date: '1651', title: 'Navigation Act', detail: 'Colonial trade must use English ships.' },
      { date: '1686', title: 'Dominion of New England', detail: 'James II joins the northern colonies.' },
      { date: '1689', title: 'Glorious Revolution', detail: 'Bostonians overthrow the Dominion.' },
    ],
  },
  washington: {
    keyActors: ['Parliament', 'James II', 'Sir Edmund Andros'],
    strategicObjective: 'Make the colonies serve England’s wealth and power.',
    underlyingAssumptions: ['Colonies existed to enrich the home country.[^co7-1]'],
    internalDebates: ['How strictly to enforce the trade laws.[^co7-1]'],
    homeFrontConstraints: ['Merchants smuggled, and enforcement was weak.[^co7-1]'],
  },
  hanoi: {
    keyActors: ['Boston merchants', 'Colonial assemblies', 'Native allies of France'],
    strategicObjective: 'Keep control of their own trade and government.',
    underlyingAssumptions: ['English subjects had rights a king could not take away.[^co7-2]'],
    internalDebates: ['Whether to obey the trade laws or evade them.[^co7-1]'],
    homeFrontConstraints: ['The crown could merge colonies and send its own governors.[^co7-2]'],
  },
  causalChain: {
    decision: { actor: 'James II', action: 'He created the Dominion of New England.', date: '1686' },
    assumption: { premise: 'One strong governor could control the colonies.', blindSpot: 'Colonists would resist losing their separate colonies.' },
    result: { immediate: 'Andros questioned land titles and enforced trade laws.', counterAction: 'Colonists overthrew him in 1689.' },
    unintendedConsequence: 'England later turned to loose rule, and colonial trade grew with little interference.',
    nextDecision: 'What kind of society would grow in the colonies during the 1700s?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'How did colonial society change in the 1700s?', framing: 'The colonies grew fast after 1700, drawing new peoples and new ideas. The next unit follows colonial society up to 1763.' },
  citations: ['CO09', 'co7-1', 'co7-2', 'co7-3', 'co7-4', 'co7-5'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
