import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'provincial-seven-years-war',
  number: 7,
  timeframe: '1748–1763',
  leadImageId: 'death-of-wolfe',
  title: 'The Seven Years’ War',
  subtitle: 'How Britain won North America and fell deep into debt',
  summary: 'Britain and France both claimed the Ohio Valley. In 1754 a young George Washington fired the first shots of a war that spread around the world. That summer the Albany Congress proposed uniting the colonies, but no one adopted the plan. Britain lost badly at first, then poured in money under William Pitt and took Quebec in 1759. In 1763 France gave up its mainland empire, but Britain was left with a huge debt.',
  layout: 'layered',
  sideLabels: ['Britain and the colonies', 'France and its allies'],
  story: {
    objectives: {
      ah1: [
        'Explain why the war began in the Ohio Valley',
        'Describe the Albany Plan and why it failed',
        'Explain how the Treaty of Paris changed North America',
      ],
      apush: [
        'Explain the causes of the Seven Years’ War (Topic 3.2)',
        'Explain the effects of the Seven Years’ War on Britain, the colonies and Native nations (Topic 3.2)',
        'Explain how the Albany Plan reflected ideas about colonial union (Topic 3.2)',
      ],
    },
    beats: [
      {
        id: 'ohio',
        imageId: 'washington-1772',
        kicker: '1748–1754',
        headline: 'The Ohio Valley',
        body: [
          'Virginia planters wanted western land. In 1748 some of them formed the Ohio Company, and in 1749 the crown granted it half a million acres.[^pv7-1]',
          'France claimed the same land. In 1754 it built Fort Duquesne where the Ohio, Monongahela and Allegheny Rivers meet.[^pv7-1]',
          'In May 1754 George Washington, a twenty-two-year-old Virginian, ordered his men to fire on French soldiers. That July the French and their Native allies forced him to surrender at Fort Necessity.[^pv7-1][^pv7-5]',
        ],
        checkId: 'pv7-q1',
      },
      {
        id: 'albany',
        imageId: 'join-or-die',
        kicker: 'June–July 1754',
        headline: 'The Albany Plan',
        body: [
          'That summer, Britain ordered the colonies to meet at Albany, New York, mainly to make a treaty with the Iroquois. Seven colonies sent delegates.[^pv7-2]',
          'Benjamin Franklin’s newspaper printed a cartoon of a snake cut into pieces, labeled Join or Die. The pieces stood for the colonies.[^pv7-2]',
          'The plan they adopted said that “one general government may be formed in America, including all the said colonies, within and under which government each colony may retain its present constitution.” A council chosen by the assemblies would work with a president general named by the king.[^PV10][^pv7-2]',
        ],
        visual: { kind: 'quote', citationId: 'PV10' },
        checkId: 'pv7-q2',
      },
      {
        id: 'rejected',
        kicker: '1754',
        headline: 'A plan no one wanted',
        body: [
          'No colony adopted the plan, and Britain never acted on it.[^pv7-2]',
          'Franklin later explained why: “the assemblies did not adopt it, as they all thought there was too much prerogative in it, and in England it was judg’d to have too much of the democratic.”[^PV11]',
          'Prerogative meant the power of the crown. The colonies feared the king’s officer, while Britain feared the elected council.[^PV11]',
        ],
        visual: { kind: 'quote', citationId: 'PV11' },
        checkId: 'pv7-q3',
      },
      {
        id: 'defeats',
        kicker: '1755–1757',
        headline: 'Early defeats',
        body: [
          'In 1755 Britain sent General Edward Braddock to take Fort Duquesne. He offended possible Native allies, and colonial leaders did not cooperate with him.[^pv7-3]',
          'On the way, the French and their Native allies ambushed Braddock’s 1,500 British soldiers and Virginia militia. Hundreds died, including Braddock. Washington served as his aide.[^pv7-1][^pv7-5]',
          'Britain lost Fort Oswego in 1756 and Fort William Henry in 1757. The war also spread to Europe, where it was called the Seven Years’ War.[^pv7-1]',
        ],
        checkId: 'pv7-q4',
      },
      {
        id: 'pitt',
        imageId: 'death-of-wolfe',
        kicker: '1757–1760',
        headline: 'Pitt turns the tide',
        body: [
          'In 1757 William Pitt took charge of Britain’s war effort. He poured money into the war, including bounties paid to colonial recruits.[^pv7-5][^pv7-1]',
          'In the 1758 Treaty of Easton, the Iroquois, Delaware and Shawnee agreed to side with Britain in return for disputed land.[^pv7-1]',
          'In 1759 General James Wolfe defeated the French general Montcalm outside Quebec, and the British took the city. They called 1759 the year of miracles. Montreal fell in 1760.[^pv7-6][^pv7-1]',
        ],
        checkId: 'pv7-q5',
      },
      {
        id: 'paris',
        imageId: 'north-america-1763',
        kicker: 'February 10, 1763',
        headline: 'The Treaty of Paris',
        body: [
          'In the Treaty of Paris, France gave up all its land on the North American mainland. Britain gained everything east of the Mississippi River, plus Florida from Spain. Spain got New Orleans and the land west of the river.[^pv7-4][^pv7-5]',
          'Colonists celebrated being British. But Britain had spent more than £140 million, and it wanted the colonies to help pay for their own defense.[^pv7-1][^pv7-6]',
          'With France gone, Native nations could no longer play one empire against another. Britain used its control of trade to press them for land.[^pv7-5]',
        ],
        visual: { kind: 'consequence' },
        checkId: 'pv7-q6',
      },
    ],
    debate: {
      question: 'Who won the Seven Years’ War?',
      agreed: 'Britain drove France from the North American mainland.[^pv7-4]',
      positions: [
        {
          label: 'Britain and the colonies',
          claim: 'Britain gained a vast empire, and colonists were proud to be British.',
          evidence: ['Britain gained all French land east of the Mississippi.[^pv7-4]', 'Colonists celebrated their British identity.[^pv7-1]'],
        },
        {
          label: 'A costly victory',
          claim: 'The war left debts and grievances that later split the empire.',
          evidence: ['Britain spent more than £140 million.[^pv7-6]', 'Disputes over frontier policy and the war’s cost led to colonial discontent.[^pv7-3]'],
        },
      ],
    },
    evidence: ['PV10', 'PV11'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'The Ohio Company is formed', date: '1748' },
            { label: 'The Albany Plan', date: '1754' },
            { label: 'The British take Quebec', date: '1759' },
            { label: 'The Treaty of Paris', date: '1763' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did the war begin in the Ohio Valley?',
          starters: ['Virginia planters', 'France', 'In 1754'],
          checklist: ['Mentions rival land claims', 'Mentions Washington or Fort Duquesne'],
          model: 'Virginia planters wanted land in the Ohio Valley. France claimed the same land and built Fort Duquesne. In 1754 Washington’s men fired on French soldiers, and fighting began.',
        },
        {
          kind: 'explain',
          prompt: 'How did the Treaty of Paris change North America?',
          starters: ['France gave up', 'Britain gained', 'Native nations'],
          checklist: ['Mentions the land Britain gained', 'Mentions one effect on Native nations or debt'],
          model: 'France gave up its mainland empire. Britain gained all the land east of the Mississippi. Native nations lost the chance to play one empire against another.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'PV11',
          intro: 'Read this passage from Benjamin Franklin, then answer the questions.',
          questions: [
            {
              id: 'pv7-s1',
              question: 'According to Franklin, why did the colonial assemblies reject the plan?',
              options: ['It gave the crown too much power', 'It cost far too much to put in place', 'It left out the colony of Pennsylvania', 'It gave the Iroquois a seat on the council'],
              correctIndex: 0,
              rationale: 'Franklin says the assemblies thought the plan had too much prerogative, the power of the crown.',
            },
            {
              id: 'pv7-s2',
              question: 'Why did officials in England reject the plan?',
              options: ['They wanted to give the colonies independence', 'They thought it gave the colonists too much say', 'They wanted Spain to govern the colonies', 'They opposed fighting any more wars against France'],
              correctIndex: 1,
              rationale: 'English officials thought an elected council gave the plan too much of the democratic.',
            },
            {
              id: 'pv7-s3',
              question: 'Which later event most directly shows the problem Franklin describes?',
              options: ['The founding of Georgia in 1732', 'The capture of the French fortress at Louisbourg in 1745', 'Colonial fights with Britain over paying for defense', 'The Great Awakening of the 1740s'],
              correctIndex: 2,
              rationale: 'After the war, Britain and the colonies clashed over who should control and pay for colonial defense.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'PV10',
          intro: 'Answer (a), (b), and (c) using the passage and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe what the Albany Plan proposed.', model: 'It proposed one general government for the colonies, while each colony kept its own government.' },
            { label: 'b', prompt: 'Briefly explain ONE reason the colonies met at Albany in 1754.', model: 'Britain wanted a treaty with the Iroquois and better defense as war with France loomed.' },
            { label: 'c', prompt: 'Briefly explain ONE effect of the Seven Years’ War on relations between Britain and the colonies.', model: 'Britain’s huge war debt led it to ask the colonies to help pay for their defense.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which the Seven Years’ War changed the relationship between Britain and its North American colonies from 1754 to 1763.',
          reasoning: 'Change and continuity',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much the war changed the relationship.' },
            { label: 'Context', hint: 'Rival claims to the Ohio Valley and earlier wars with France.' },
            { label: 'Evidence one', hint: 'The Albany Plan and colonial pride in British victory.' },
            { label: 'Evidence two', hint: 'The Treaty of Paris and Britain’s debt.' },
            { label: 'Complexity', hint: 'Show how Native nations lost power as France left.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'A fight over the Ohio Valley in 1754 grew into a world war, and the colonies failed to unite under the Albany Plan.[^pv7-1][^pv7-2]',
      'Britain won and drove France from the mainland in 1763, but the war left Britain deep in debt.[^pv7-4][^pv7-6]',
    ],
    keyEvents: [
      { date: '1754', title: 'Fort Necessity', detail: 'Washington surrenders to the French.' },
      { date: '1754', title: 'Albany Plan', detail: 'Delegates propose a union of the colonies.' },
      { date: '1759', title: 'Quebec', detail: 'Wolfe defeats Montcalm.' },
      { date: '1763', title: 'Treaty of Paris', detail: 'France gives up its mainland empire.' },
    ],
  },
  washington: {
    keyActors: ['William Pitt', 'General Edward Braddock', 'Colonial assemblies'],
    strategicObjective: 'Drive France out of North America.',
    underlyingAssumptions: ['Regular British soldiers could take Fort Duquesne by force.[^pv7-1]'],
    internalDebates: ['How much power a union of colonies should have.[^PV11]'],
    homeFrontConstraints: ['The war had to be paid for with borrowed money.[^pv7-4]'],
  },
  hanoi: {
    keyActors: ['New France', 'General Montcalm', 'French-allied Native nations'],
    strategicObjective: 'Hold the Ohio Valley and Canada.',
    underlyingAssumptions: ['Native allies and strong forts could hold off larger British forces.[^pv7-1]'],
    internalDebates: ['Whether Canada was worth more than the sugar islands.[^pv7-4]'],
    homeFrontConstraints: ['Defeats in Canada, India and the Caribbean pushed France to seek peace.[^pv7-4]'],
  },
  causalChain: {
    decision: { actor: 'William Pitt', action: 'He poured British money and troops into the war in America.', date: '1757' },
    assumption: { premise: 'Victory in America was worth almost any cost.', blindSpot: 'Britain would have to find a way to pay the bill.' },
    result: { immediate: 'Britain took Quebec in 1759 and Montreal in 1760.', counterAction: 'France gave up its mainland empire in 1763.' },
    unintendedConsequence: 'To pay its war debt, Britain turned to the colonies for money, which set off new quarrels.',
    nextDecision: 'How would Britain pay for its new empire?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'How would Britain pay for its new empire?', framing: 'Britain had won a continent and a mountain of debt. The next unit follows the quarrels over taxes and western land that led to revolution.' },
  citations: ['PV10', 'PV11', 'pv7-1', 'pv7-2', 'pv7-3', 'pv7-4', 'pv7-5', 'pv7-6'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
