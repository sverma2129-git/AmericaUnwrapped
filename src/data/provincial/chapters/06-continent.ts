import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'provincial-continent',
  number: 6,
  timeframe: '1688–1753',
  leadImageId: 'hendrick-1755',
  title: 'Rival empires in North America',
  subtitle: 'France, Spain, Native nations and the early wars',
  summary: 'From 1688 to 1763 Britain fought France again and again, and colonists fought in every war. Raids such as the attack on Deerfield in 1704 terrified frontier towns. Native nations such as the Iroquois held the balance of power and played the empires against each other. New England troops captured Louisbourg in 1745, only to see Britain hand it back. By 1753 France was building forts in the Ohio Valley.',
  layout: 'layered',
  sideLabels: ['Britain', 'France and its allies'],
  story: {
    objectives: {
      ah1: [
        'Describe the wars between Britain and France before 1754',
        'Explain how Native nations dealt with rival empires',
        'Explain why the Ohio Valley became a point of conflict',
      ],
      apush: [
        'Compare how the French and British dealt with Native peoples (Topic 2.2)',
        'Explain how imperial wars shaped colonial life (Topic 2.5)',
        'Explain the causes of the conflict in the Ohio Valley (Topic 3.2)',
      ],
    },
    beats: [
      {
        id: 'rivals',
        kicker: '1688–1775',
        headline: 'Generations of war',
        body: [
          'In the eighty-seven years from 1688 to 1775, Britain was at war with France and its Native allies for thirty-seven. Colonial militiamen fought in every one of these wars.[^pv6-2]',
          'Each war had two names, one in Europe and one in America. Armies fought in summer and went to winter quarters in the fall.[^pv6-1]',
          'War with Catholic France drew British Protestants on both sides of the ocean closer together.[^pv6-2]',
        ],
        checkId: 'pv6-q1',
      },
      {
        id: 'early-wars',
        kicker: '1688–1713',
        headline: 'King William’s and Queen Anne’s wars',
        body: [
          'King William’s War lasted from 1688 to 1697. Most of the fighting was between New England and New France, and neither side clearly won.[^pv6-1]',
          'In Queen Anne’s War, from 1702 to 1713, Britain fought both France and Spain. The fighting reached Florida, New England and Canada.[^pv6-1]',
          'France lost Acadia and Newfoundland to Britain. But the English failed to take Quebec, the key to Canada.[^pv6-1]',
        ],
        checkId: 'pv6-q2',
      },
      {
        id: 'deerfield',
        kicker: '1704',
        headline: 'The raid on Deerfield',
        body: [
          'In 1704 French soldiers and their Native allies, Catholic Mohawks and Abenaki, attacked Deerfield, Massachusetts. They killed scores of people and took 112 prisoners.[^pv6-1]',
          'Raiders often took captives to Quebec. Some were ransomed and went home. Others became Catholics and stayed in New France.[^pv6-2]',
          'One captive, the minister’s seven-year-old daughter Eunice Williams, grew up among the Mohawks. She married a Mohawk man and refused to return to New England.[^pv6-1]',
        ],
        checkId: 'pv6-q3',
      },
      {
        id: 'native-nations',
        imageId: 'hendrick-1755',
        kicker: '1700–1750',
        headline: 'Between two empires',
        body: [
          'Beyond the Appalachian Mountains lay New France, huge but thinly settled. The Iroquois Confederacy controlled most of upstate New York and part of Pennsylvania.[^pv6-4]',
          'France built ties of trade and alliance with many Native nations. The rivalry between France and Britain let Native peoples play one empire against the other.[^pv6-3]',
          'In 1765 a Choctaw leader, Alibamo Mingo, recalled the long French alliance: “I and my Men have used the Guns of France these Eighty Winters Back.”[^PV09][^pv6-5]',
        ],
        visual: { kind: 'quote', citationId: 'PV09' },
        checkId: 'pv6-q4',
      },
      {
        id: 'spain',
        kicker: '1739–1742',
        headline: 'Spain and the War of Jenkins’ Ear',
        body: [
          'Spain still held Florida, just south of the new colony of Georgia. Britain and Spain both claimed the land between them.[^pv6-1]',
          'In 1739 the two went to war. The war took its name from a British captain, Robert Jenkins, whose ear a Spanish officer had cut off.[^pv6-1]',
          'The war mostly disrupted trade, which hurt both sides, and it ended in 1742. Georgia stayed British, a buffer against Spanish Florida.[^pv6-1]',
        ],
        checkId: 'pv6-q5',
      },
      {
        id: 'louisbourg',
        kicker: '1745–1753',
        headline: 'Louisbourg won and lost',
        body: [
          'In King George’s War, from 1744 to 1748, New England troops did something remarkable. In 1745 they captured Louisbourg, the great French fortress on Cape Breton Island.[^pv6-1]',
          'Three years later, the peace treaty gave Louisbourg back to France. Once again, neither empire had won.[^pv6-1]',
          'Meanwhile New France grew. French settlers pushed toward the Ohio Valley, and France built forts there to hold the land.[^pv6-3][^pv6-4]',
        ],
        visual: { kind: 'consequence' },
        checkId: 'pv6-q6',
      },
    ],
    debate: {
      question: 'Who held the most power in North America before 1754?',
      agreed: 'No empire controlled the interior of the continent before 1754.[^pv6-4]',
      positions: [
        {
          label: 'Native nations',
          claim: 'Native peoples held the land and decided which empire to help.',
          evidence: ['The Iroquois controlled most of upstate New York.[^pv6-4]', 'Native nations played France and Britain against each other.[^pv6-3]'],
        },
        {
          label: 'The European empires',
          claim: 'Britain and France decided when the wars began and ended.',
          evidence: ['Peace treaties in Europe returned Louisbourg to France.[^pv6-1]', 'France built forts to hold the Ohio Valley.[^pv6-4]'],
        },
      ],
    },
    evidence: ['PV09'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'King William’s War begins', date: '1688' },
            { label: 'The raid on Deerfield', date: '1704' },
            { label: 'The War of Jenkins’ Ear begins', date: '1739' },
            { label: 'New England troops take Louisbourg', date: '1745' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'How did the rivalry between France and Britain help Native nations?',
          starters: ['Native nations', 'They could', 'For example'],
          checklist: ['Mentions playing one empire against the other', 'Gives an example of trade or alliance'],
          model: 'Native nations sat between two rival empires. They could trade with both and play them against each other. For example, the Choctaw used French guns for generations.',
        },
        {
          kind: 'explain',
          prompt: 'What happened to Louisbourg, and what did it show?',
          starters: ['In 1745', 'In 1748', 'This showed'],
          checklist: ['Mentions the capture of Louisbourg', 'Mentions that it was returned'],
          model: 'In 1745 New England troops captured Louisbourg. In 1748 the peace treaty gave it back to France. This showed that decisions made in Europe could undo colonial victories.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'PV09',
          intro: 'Read this passage from Alibamo Mingo, then answer the questions.',
          questions: [
            {
              id: 'pv6-s1',
              question: 'The speaker’s words best show that the French',
              options: ['had conquered the Choctaw by force', 'had long been trading partners of the Choctaw', 'had refused to sell any guns to their Native neighbors', 'had moved the Choctaw onto reservations'],
              correctIndex: 1,
              rationale: 'He says his people had used French guns for eighty winters, a sign of a long trading alliance.',
            },
            {
              id: 'pv6-s2',
              question: 'Why does the date of this speech, 1765, matter?',
              options: ['France had just signed an alliance with the Choctaw', 'The Choctaw had just won a war against Spain', 'France had left, so the Choctaw had to deal with Britain', 'Britain had just granted its American colonies independence'],
              correctIndex: 2,
              rationale: 'With France gone, the Choctaw could no longer play two empires against each other.',
            },
            {
              id: 'pv6-s3',
              question: 'How did the French approach to Native peoples differ from that of most English colonists?',
              options: ['The French relied on trade and alliance more than on settling land', 'The French refused to trade with any Native nations', 'The French built far more farm towns than the English colonists did', 'The French forced all Native peoples to move west'],
              correctIndex: 0,
              rationale: 'New France had few settlers and depended on trade and alliances with Native nations.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'PV09',
          intro: 'Answer (a), (b), and (c) using the passage and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe the relationship between the Choctaw and the French shown in the passage.', model: 'The Choctaw had traded with the French and used French guns for generations.' },
            { label: 'b', prompt: 'Briefly explain ONE way Native nations used the rivalry between France and Britain.', model: 'They traded with both empires and played them against each other to protect their land and trade.' },
            { label: 'c', prompt: 'Briefly explain ONE way the imperial wars affected colonists before 1754.', model: 'French and Native raiders attacked frontier towns such as Deerfield and carried captives to Quebec.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which Native nations shaped the contest between Britain and France from 1688 to 1754.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much Native choices decided the contest.' },
            { label: 'Context', hint: 'Few French settlers and a growing British population.' },
            { label: 'Evidence one', hint: 'French trade alliances and raids such as Deerfield.' },
            { label: 'Evidence two', hint: 'The Iroquois and the balance of power.' },
            { label: 'Complexity', hint: 'Show how treaties made in Europe also decided outcomes.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'Britain and France fought a series of wars in North America, and colonists and Native allies fought on both sides.[^pv6-1][^pv6-2]',
      'None of the early wars settled who would control the continent, and by the 1750s both empires eyed the Ohio Valley.[^pv6-1][^pv6-4]',
    ],
    keyEvents: [
      { date: '1688–1697', title: 'King William’s War', detail: 'New England and New France fight to a draw.' },
      { date: '1704', title: 'Deerfield', detail: 'Raiders take 112 prisoners.' },
      { date: '1739–1742', title: 'War of Jenkins’ Ear', detail: 'Britain and Spain fight over Georgia and trade.' },
      { date: '1745', title: 'Louisbourg', detail: 'New England troops take a French fortress.' },
    ],
  },
  washington: {
    keyActors: ['The British crown', 'Colonial militias', 'New England leaders'],
    strategicObjective: 'Push back France and Spain and protect the colonies.',
    underlyingAssumptions: ['Catholic France was a threat to Protestant Britain.[^pv6-2]'],
    internalDebates: ['Whether colonial gains were worth keeping at the peace table.[^pv6-1]'],
    homeFrontConstraints: ['Frontier towns were open to raids.[^pv6-2]'],
  },
  hanoi: {
    keyActors: ['New France', 'The Iroquois Confederacy', 'French-allied Native nations'],
    strategicObjective: 'Hold the interior through trade and alliance.',
    underlyingAssumptions: ['Native allies would defend New France.[^pv6-3]'],
    internalDebates: ['Which empire to trade with and when to fight.[^pv6-3]'],
    homeFrontConstraints: ['New France was large but thinly settled.[^pv6-4]'],
  },
  causalChain: {
    decision: { actor: 'New England leaders', action: 'They sent troops to capture Louisbourg.', date: '1745' },
    assumption: { premise: 'Taking the fortress would weaken France for good.', blindSpot: 'Britain might trade it away at the peace table.' },
    result: { immediate: 'New England troops captured Louisbourg.', counterAction: 'The 1748 treaty gave it back to France.' },
    unintendedConsequence: 'The fight moved inland, where both empires now claimed the Ohio Valley.',
    nextDecision: 'Who would control the Ohio Valley?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'Who would control the Ohio Valley?', framing: 'In 1754 a young Virginian named George Washington led troops into the Ohio Valley. The next chapter follows the war that decided the fate of the continent.' },
  citations: ['PV09', 'pv6-1', 'pv6-2', 'pv6-3', 'pv6-4', 'pv6-5'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
