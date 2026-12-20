import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'revolution-breaking',
  number: 4,
  timeframe: '1773–1775',
  leadImageId: 'excise-man-1774',
  title: 'From tea to open war',
  subtitle: 'The Tea Party, the Coercive Acts and Lexington',
  summary: 'The Tea Act made tea cheaper but kept the tax on it. In December 1773 Boston men dumped the tea into the harbor. Parliament punished Massachusetts with harsh laws. Other colonies came to its aid and met in a Continental Congress. In April 1775 British troops and militia fought at Lexington and Concord.',
  layout: 'layered',
  sideLabels: ['Britain', 'The colonies'],
  story: {
    objectives: {
      ah1: [
        'Explain why cheap tea caused a protest',
        'Describe the Coercive Acts and how colonies responded',
        'Explain how fighting began in April 1775',
      ],
      apush: [
        'Explain how Britain’s response to the Tea Party widened resistance (Topic 3.3)',
        'Explain how colonists built new sources of authority (Topic 3.5)',
        'Explain the arguments about rights in 1774 (Topic 3.4)',
      ],
    },
    beats: [
      {
        id: 'tea-act',
        kicker: '1773',
        headline: 'Cheap tea with a tax',
        body: [
          'The East India Company was in trouble. The Tea Act of 1773 let it sell tea straight to the colonies.[^rv4-1]',
          'Even with the old duty, the tea cost less than smuggled Dutch tea. But colonial merchants would lose business.[^rv4-1]',
          'The larger issue was principle. Anyone who bought the tea would pay the duty and accept Parliament’s right to tax.[^rv4-4]',
        ],
        checkId: 'rv4-q1',
      },
      {
        id: 'harbor',
        kicker: 'December 16, 1773',
        headline: 'The Boston Tea Party',
        body: [
          'Ports turned tea ships away. In Boston, Governor Hutchinson would not let the ships leave.[^rv4-1]',
          'After a mass meeting, men, some dressed as Mohawks, boarded the ships.[^rv4-1] One of them, George Hewes, recalled: “We then were ordered by our commander to open the hatches, and take out all the chests of tea and throw them overboard.”[^RV09]',
          'They destroyed all the tea. Not every Patriot approved.[^rv4-1] Hewes told his story about sixty years later, so some details may be borrowed.[^RV09]',
        ],
        visual: { kind: 'quote', citationId: 'RV09' },
        checkId: 'rv4-q2',
      },
      {
        id: 'coercive',
        imageId: 'excise-man-1774',
        kicker: '1774',
        headline: 'Punishing Massachusetts',
        body: [
          'Parliament answered with the Coercive Acts. They closed the port of Boston and put the colony’s government under royal control.[^rv4-4][^rv4-1]',
          'Royal officials could be tried in Britain, and soldiers could be quartered more easily. A separate Quebec Act enlarged Quebec and tolerated Catholics.[^rv4-4][^rv4-1]',
          'Colonists called them the Intolerable Acts. Instead of standing alone, Massachusetts received food and support from other colonies.[^rv4-4]',
        ],
        visual: { kind: 'consequence' },
        checkId: 'rv4-q3',
      },
      {
        id: 'congress',
        kicker: 'September 1774',
        headline: 'The First Continental Congress',
        body: [
          'Delegates from every colony but Georgia met in Philadelphia.[^rv4-2]',
          'They said liberty rests on “a right in the people to participate in their legislative council.”[^RV10] Colonists had no voice in Parliament. So their own lawmakers should make their laws.[^RV10]',
          'They agreed to stop trade with Britain. Local committees enforced the pledge. The delegates still called themselves British subjects.[^rv4-2]',
        ],
        visual: { kind: 'quote', citationId: 'RV10' },
        checkId: 'rv4-q4',
      },
      {
        id: 'new-power',
        kicker: '1774–1775',
        headline: 'A new authority',
        body: [
          'In Massachusetts, General Thomas Gage arrived as governor with more troops.[^rv4-3] Patriots formed their own Provincial Congress. They took over local government.[^rv4-4]',
          'Towns raised militias. Some men were minutemen, ready to turn out fast.[^rv4-3]',
          'Across the colonies, committees took powers that royal officials had held.[^rv4-4] Real power was moving to the Patriots before the war.',
        ],
        checkId: 'rv4-q5',
      },
      {
        id: 'lexington',
        imageId: 'lexington-doolittle',
        kicker: 'April 19, 1775',
        headline: 'Lexington and Concord',
        body: [
          'Gage sent troops to seize military supplies at Concord. Orders from London also called for the arrest of Samuel Adams and John Hancock.[^rv4-3]',
          'Riders warned the countryside. Shots were fired at Lexington and then at Concord. No one knows who fired first.[^rv4-3]',
          'Militia ambushed the troops all the way back to Boston. Seventy-three British soldiers and forty-nine Patriots died on the retreat.[^rv4-3]',
        ],
        checkId: 'rv4-q6',
      },
    ],
    debate: {
      question: 'Who made war likely, Parliament or the colonists?',
      agreed: 'Each step led both sides to harden their positions.[^rv4-4]',
      positions: [
        {
          label: 'Parliament',
          claim: 'Its punishment went after a whole colony.',
          evidence: ['The port of Boston was closed.[^rv4-1]', 'The colony’s government was put under royal control.[^rv4-4]'],
        },
        {
          label: 'The colonists',
          claim: 'Patriots destroyed property and built rival governments.',
          evidence: ['They dumped the tea.[^rv4-1]', 'Committees and militias took over royal powers.[^rv4-4][^rv4-3]'],
        },
      ],
    },
    evidence: ['RV09', 'RV10'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Boston men dump the tea', date: 'December 1773' },
            { label: 'Parliament passes the Coercive Acts', date: '1774' },
            { label: 'The First Continental Congress meets', date: 'September 1774' },
            { label: 'Fighting at Lexington and Concord', date: 'April 1775' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did colonists protest tea that was cheaper?',
          starters: ['The tea still', 'Buying it would', 'Merchants also'],
          checklist: ['Mentions the duty', 'Mentions Parliament’s right to tax'],
          model: 'The tea still carried a duty. Buying it would accept Parliament’s right to tax. Merchants also feared losing business to the company.',
        },
        {
          kind: 'explain',
          prompt: 'Why did other colonies support Massachusetts?',
          starters: ['The Coercive Acts', 'If Parliament could', 'So the colonies'],
          checklist: ['Mentions the punishment', 'Mentions that others could be next'],
          model: 'The Coercive Acts punished a whole colony. If Parliament could do that to Massachusetts, it could do it to others. So the colonies met in a Congress.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'RV10',
          intro: 'Read this resolution of the First Continental Congress, then answer the questions.',
          questions: [
            {
              id: 'rv4-s1',
              question: 'The resolution argues that colonial legislatures matter because',
              options: ['the king had dissolved Parliament for good', 'colonists could not be represented in Parliament', 'Parliament had asked them to write the laws', 'the colonies had already declared independence'],
              correctIndex: 1,
              rationale: 'The delegates said the colonists’ circumstances kept them from real representation in Parliament.',
            },
            {
              id: 'rv4-s2',
              question: 'Which earlier document made a similar argument?',
              options: ['the resolutions of the Stamp Act Congress', 'the Proclamation of 1763', 'the Declaratory Act', 'the Tea Act of 1773'],
              correctIndex: 0,
              rationale: 'In 1765 the delegates had tied taxation to consent.',
            },
            {
              id: 'rv4-s3',
              question: 'The delegates’ goal in 1774 was mainly to',
              options: ['form a new nation at once', 'join France against Britain', 'restore their rights within the empire', 'end all local government'],
              correctIndex: 2,
              rationale: 'They still called themselves British subjects and petitioned the king.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'RV09',
          intro: 'Answer (a), (b), and (c) using the passage and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe what Hewes says the men did.', model: 'They followed orders to open the ships’ holds and throw the tea overboard.' },
            { label: 'b', prompt: 'Briefly explain ONE limit of this source.', model: 'Hewes told it about sixty years later and may have added details he heard.' },
            { label: 'c', prompt: 'Briefly explain ONE way Britain responded to the event.', model: 'The Coercive Acts closed the port of Boston.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which the Coercive Acts caused the outbreak of war.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Say how important the acts were compared with other causes.' },
            { label: 'Context', hint: 'Ten years of argument over taxes and consent.' },
            { label: 'Evidence one', hint: 'The acts and the support for Massachusetts.' },
            { label: 'Evidence two', hint: 'Militias, committees and Gage’s raid.' },
            { label: 'Complexity', hint: 'Show that many still hoped for peace in 1774.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'The Tea Party led Parliament to punish Massachusetts, and the punishment drew the colonies together.[^rv4-1][^rv4-4]',
      'Patriots built their own congresses, committees and militias, and war broke out at Lexington and Concord.[^rv4-3]',
    ],
    keyEvents: [
      { date: '1773', title: 'Tea Party', detail: 'Tea is dumped into Boston Harbor.' },
      { date: '1774', title: 'Coercive Acts', detail: 'Parliament punishes Massachusetts.' },
      { date: 'September 1774', title: 'Continental Congress', detail: 'Twelve colonies meet.' },
      { date: 'April 1775', title: 'Lexington and Concord', detail: 'The fighting begins.' },
    ],
  },
  washington: {
    keyActors: ['Parliament', 'Lord North', 'General Thomas Gage'],
    strategicObjective: 'Bring Massachusetts back under control.',
    underlyingAssumptions: ['Punishing one colony would warn and isolate it.[^rv4-4]'],
    internalDebates: ['How far to use force.[^rv4-3]'],
    homeFrontConstraints: ['Gage controlled Boston but little of the countryside.[^rv4-3]'],
  },
  hanoi: {
    keyActors: ['The Continental Congress', 'Minutemen', 'Local committees'],
    strategicObjective: 'Restore colonial rights and resist the acts.',
    underlyingAssumptions: ['A threat to one colony was a threat to all.[^rv4-4]'],
    internalDebates: ['Some feared that resistance was heading toward independence.[^rv4-4]'],
    homeFrontConstraints: ['Many colonists still hoped for peace with Britain.[^rv4-4]'],
  },
  causalChain: {
    decision: { actor: 'Parliament', action: 'It passed the Coercive Acts.', date: '1774' },
    assumption: { premise: 'Massachusetts would stand alone and give in.', blindSpot: 'Other colonies saw their own rights at risk.' },
    result: { immediate: 'Food and support went to Boston.', counterAction: 'A Continental Congress organized a boycott.' },
    unintendedConsequence: 'Patriot bodies began to govern in place of royal officials.',
    nextDecision: 'Would the colonies declare independence?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'Why did the colonists choose independence?', framing: 'War had begun, but most people had not given up on the king. The next chapter follows the change of mind.' },
  citations: ['RV09', 'RV10', 'rv4-1', 'rv4-2', 'rv4-3', 'rv4-4'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
