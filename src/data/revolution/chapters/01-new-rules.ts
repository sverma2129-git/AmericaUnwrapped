import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'revolution-new-rules',
  number: 1,
  timeframe: '1763–1765',
  leadImageId: 'proclamation-map-1763',
  title: 'New rules after victory',
  subtitle: 'War debt, a western boundary and new trade laws',
  summary: 'Britain won a huge empire in 1763, but the war left it deep in debt. To protect the frontier, the king barred colonists from settling west of the Appalachians. Parliament then tightened trade laws and limited colonial paper money. Many colonists who had cheered the victory began to worry about their money and their rights.',
  layout: 'layered',
  sideLabels: ['Britain', 'The colonies'],
  story: {
    objectives: {
      ah1: [
        'Explain why Britain changed how it ran the colonies',
        'Describe the Proclamation of 1763 and why settlers disliked it',
        'Explain what the Sugar Act and Currency Act did',
      ],
      apush: [
        'Explain how the war’s results changed British policy (Topic 3.2)',
        'Explain how Native nations responded to British victory (Topic 3.3)',
        'Explain why colonists objected to the new laws (Topic 3.3)',
      ],
    },
    beats: [
      {
        id: 'victory-debt',
        kicker: '1763',
        headline: 'A costly victory',
        body: [
          'In 1763 colonists celebrated. Britain had beaten France, and most colonists were proud to be British.[^rv1-1][^rv1-2]',
          'The victory had a price. Britain’s debt rose from £75 million in 1756 to £133 million in 1763. Interest alone took more than half of the national budget.[^rv1-1]',
          'Britain also had a much larger empire to defend. It decided to keep 10,000 troops in North America.[^rv1-1] Leaders looked for ways to manage the colonies more closely.[^rv1-2]',
        ],
        checkId: 'rv1-q1',
      },
      {
        id: 'pontiac',
        kicker: '1763–1766',
        headline: 'Pontiac’s war',
        body: [
          'Native nations had not agreed to British rule. A Delaware prophet named Neolin urged them to turn away from European ways.[^RV02][^rv1-1]',
          'Pontiac, an Ottawa war chief, spread the message. In it the Master of Life asks: “How comes it that you suffer the whites on your lands?”[^RV02]',
          'In 1763 Native forces attacked British posts and laid siege to Fort Detroit and Fort Pitt. The fighting faded by 1766, when it was clear that France was not coming back.[^rv1-1]',
        ],
        visual: { kind: 'quote', citationId: 'RV02' },
        checkId: 'rv1-q2',
      },
      {
        id: 'paxton',
        kicker: 'December 1763',
        headline: 'Murder on the frontier',
        body: [
          'War also brought out hatred among settlers. In Pennsylvania a group of Scots-Irish frontiersmen, called the Paxton Boys, attacked a peaceful Conestoga community.[^rv1-1]',
          'They killed six people at home. Officials moved the other fourteen to Lancaster for safety, but the men broke in and killed them too.[^rv1-1]',
          'Benjamin Franklin condemned the killings. No one was ever named or punished.[^rv1-1] The frontier showed how hard it would be to keep peace.',
        ],
        checkId: 'rv1-q3',
      },
      {
        id: 'proclamation',
        imageId: 'proclamation-map-1763',
        kicker: 'October 1763',
        headline: 'A line on the map',
        body: [
          'King George III answered with the Proclamation of 1763. It closed the land west of the Appalachian Mountains to colonial settlement. He hoped to avoid costly wars with Native Americans.[^rv1-2]',
          'The order was blunt. It forbade “all our loving Subjects from making any Purchases or Settlements whatever, or taking Possession of any of the Lands above reserved.”[^RV03]',
          'Settlers were angry. Many had fought for that land, and many crossed the line anyway.[^rv1-2][^rv1-1]',
        ],
        visual: { kind: 'quote', citationId: 'RV03' },
        checkId: 'rv1-q4',
      },
      {
        id: 'sugar',
        kicker: '1764',
        headline: 'The Sugar Act',
        body: [
          'George Grenville became prime minister in 1763 and looked for money.[^rv1-1] In 1764 Parliament passed the Sugar Act. It cut the duty on molasses from six pence to three.[^rv1-1]',
          'A lower tax might sound welcome. But merchants had often smuggled to avoid the old one, and Britain now meant to collect.[^rv1-2]',
          'Smugglers could be tried in vice-admiralty courts, which had no juries.[^rv1-1] Some colonists saw a threat to the old English right of trial by jury.[^rv1-1]',
        ],
        visual: { kind: 'consequence' },
        checkId: 'rv1-q5',
      },
      {
        id: 'currency',
        kicker: '1764',
        headline: 'No new paper money',
        body: [
          'The same year the Currency Act banned new colonial paper money.[^rv1-1]',
          'Gold and silver coins were already scarce, and a recession had begun. Losing paper money hurt trade at a bad time.[^rv1-2]',
          'Taken together, the western line, the trade law and the money law worried some colonists. They began to fear a pattern of more taxes and less liberty.[^rv1-2]',
        ],
        checkId: 'rv1-q6',
      },
    ],
    debate: {
      question: 'Was Britain’s new policy reasonable in 1763?',
      agreed: 'Britain had a large war debt and a larger empire to guard.[^rv1-1]',
      positions: [
        {
          label: 'Reasonable',
          claim: 'Britain had real problems to solve.',
          evidence: ['Interest on the debt took over half the budget.[^rv1-1]', 'A western line could prevent more wars with Native nations.[^rv1-2]'],
        },
        {
          label: 'A threat to rights',
          claim: 'The new laws changed the old relationship.',
          evidence: ['Smugglers lost the right to a jury.[^rv1-1]', 'Colonial assemblies had long managed their own affairs.[^rv1-2]'],
        },
      ],
    },
    evidence: ['RV02', 'RV03', 'RV01'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Native forces besiege British forts', date: 'Spring 1763' },
            { label: 'The king issues the Proclamation', date: 'October 1763' },
            { label: 'The Paxton Boys kill the Conestoga', date: 'December 1763' },
            { label: 'Parliament passes the Sugar Act', date: '1764' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did Britain want more money from the colonies?',
          starters: ['The war had', 'Britain also', 'Leaders decided'],
          checklist: ['Mentions the war debt', 'Mentions the cost of troops'],
          model: 'The war had nearly doubled Britain’s debt. Britain also planned to keep 10,000 troops in North America. Leaders decided the colonies should help pay.',
        },
        {
          kind: 'explain',
          prompt: 'Why did settlers dislike the Proclamation of 1763?',
          starters: ['The Proclamation', 'Many colonists had', 'They wanted'],
          checklist: ['Mentions the closed western land', 'Mentions that colonists had fought for it'],
          model: 'The Proclamation closed the land west of the mountains. Many colonists had fought to win it. They wanted to settle there.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'RV03',
          intro: 'Read this order from the Proclamation of 1763, then answer the questions.',
          questions: [
            {
              id: 'rv1-s1',
              question: 'The order was mainly meant to',
              options: ['move Native nations east of the mountains', 'prevent costly frontier wars', 'give the western land to France', 'raise money from new land sales'],
              correctIndex: 1,
              rationale: 'The king hoped that keeping settlers back would avoid more fighting with Native nations.',
            },
            {
              id: 'rv1-s2',
              question: 'Which event helps explain why it was issued in 1763?',
              options: ['The fighting led by Pontiac', 'The Boston Tea Party', 'The battle at Lexington and Concord', 'The meeting of the Stamp Act Congress'],
              correctIndex: 0,
              rationale: 'Pontiac’s war showed Britain how expensive a frontier conflict could be.',
            },
            {
              id: 'rv1-s3',
              question: 'Many colonists responded to the order by',
              options: ['asking France to take the region back', 'moving to the West Indies', 'settling beyond the line anyway', 'paying Native nations a yearly tax'],
              correctIndex: 2,
              rationale: 'Settlers wanted the land, and many ignored the line.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'RV01',
          intro: 'Answer (a), (b), and (c) using the passage and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe the authors’ argument about the cause of the Revolution.', model: 'They argue that its nearest cause was Britain’s effort to reorganize the empire after the Seven Years’ War.' },
            { label: 'b', prompt: 'Briefly explain ONE reform that supports the argument.', model: 'The Sugar Act enforced the molasses duty and tried smugglers without juries.' },
            { label: 'c', prompt: 'Briefly explain ONE older development that also shaped colonial resistance.', model: 'Colonial assemblies had long taxed residents and run local affairs.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which the Seven Years’ War changed Britain’s relationship with its colonies.',
          reasoning: 'Change and continuity',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much the relationship changed by 1764.' },
            { label: 'Context', hint: 'Loose control before the war.' },
            { label: 'Evidence one', hint: 'The debt, the troops and the Proclamation.' },
            { label: 'Evidence two', hint: 'The Sugar Act and Currency Act.' },
            { label: 'Complexity', hint: 'Show what had not changed, such as loyalty to the king.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'Victory in 1763 left Britain with a large empire and a large debt.[^rv1-1]',
      'Britain tried to close the West to settlers, enforce trade duties and limit paper money, and some colonists began to fear for their liberties.[^rv1-2]',
    ],
    keyEvents: [
      { date: '1763', title: 'Pontiac’s war', detail: 'Native forces attack British posts.' },
      { date: 'October 1763', title: 'Proclamation', detail: 'The West is closed to settlement.' },
      { date: 'December 1763', title: 'Paxton Boys', detail: 'Settlers kill twenty Conestoga.' },
      { date: '1764', title: 'Sugar and Currency Acts', detail: 'Parliament tightens trade and money laws.' },
    ],
  },
  washington: {
    keyActors: ['George III', 'George Grenville', 'Parliament'],
    strategicObjective: 'Pay the war debt and keep peace in a larger empire.',
    underlyingAssumptions: ['The colonies should help with the costs of empire.[^rv1-1]'],
    internalDebates: ['Whether to raise taxes or to grow trade to pay the debt.[^rv1-2]'],
    homeFrontConstraints: ['Debt interest took over half the national budget.[^rv1-1]'],
  },
  hanoi: {
    keyActors: ['Colonial settlers', 'Merchants', 'Pontiac and allied nations'],
    strategicObjective: 'Colonists wanted western land and open trade. Native nations wanted to keep their land.',
    underlyingAssumptions: ['Colonists believed they had the rights of British subjects.[^rv1-2]'],
    internalDebates: ['Franklin condemned the frontier killings that some settlers carried out.[^rv1-1]'],
    homeFrontConstraints: ['Coins were scarce and a recession had begun.[^rv1-2]'],
  },
  causalChain: {
    decision: { actor: 'Parliament', action: 'It passed the Sugar Act and the Currency Act.', date: '1764' },
    assumption: { premise: 'Colonists would accept tighter trade laws.', blindSpot: 'They had grown used to running their own affairs.' },
    result: { immediate: 'Merchants faced stricter enforcement and less money.', counterAction: 'Some colonists warned of a threat to their rights.' },
    unintendedConsequence: 'Reforms meant to steady the empire made colonists watchful.',
    nextDecision: 'Would Parliament tax the colonists directly?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'What happened when Parliament taxed the colonists directly?', framing: 'In 1765 Britain tried a new kind of tax. The next chapter follows the fight over the Stamp Act.' },
  citations: ['RV01', 'RV02', 'RV03', 'rv1-1', 'rv1-2'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
