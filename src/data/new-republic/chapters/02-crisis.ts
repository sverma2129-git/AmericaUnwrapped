import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'new-republic-debts',
  number: 2,
  timeframe: '1783–1787',
  leadImageId: 'shays-shattuck-1787',
  title: 'A nation in trouble',
  subtitle: 'Unpaid debts, foreign pressure, Native resistance and Shays’ Rebellion',
  summary: 'In the 1780s Congress could not pay its debts or make Britain and Spain take it seriously. Native nations resisted settlers who crossed the Ohio River. In Massachusetts, indebted farmers closed courts in Shays’ Rebellion. Many leaders decided the government had to change.',
  layout: 'layered',
  sideLabels: ['The farmers', 'The government'],
  story: {
    objectives: {
      ah1: [
        'Explain why debt was such a problem',
        'Describe how Native nations answered American claims',
        'Explain why Shays’ Rebellion alarmed leaders',
      ],
      apush: [
        'Explain the difficulties the government faced under the Articles (Topic 3.7)',
        'Explain how Native nations responded to westward movement (Topic 3.12)',
        'Explain why calls for a stronger government grew (Topic 3.8)',
      ],
    },
    beats: [
      {
        id: 'debts',
        kicker: '1783',
        headline: 'Bills the nation could not pay',
        body: [
          'The war had been fought largely on borrowed money and unpaid promises. By 1784 the debt ran into the tens of millions. Congress managed to pay interest to lenders in France and the Dutch Republic, because a default would have ruined the new nation’s credit and made future loans very hard to get.[^nr2-1]',
          'Americans at home were less fortunate. Congress had no revenue to repay the citizens who had lent it money, and many soldiers had not received their pay. One Continental soldier, Joseph Plumb Martin, later recalled that he got no paper money after 1777 and only one month’s pay in coin. Men like him had reason to feel that the republic had forgotten them.[^nr2-1]',
        ],
        checkId: 'nr2-q1',
      },
      {
        id: 'abroad',
        kicker: 'Trade and treaties',
        headline: 'No respect abroad',
        body: [
          'Weakness at home also damaged the nation abroad. Congress could sign a treaty, but it could not make the states obey it. Britain and Spain understood this and refused to make trade agreements, since they doubted that any agreement would be enforced.[^nr2-1]',
          'Without a common trade policy, American exporters struggled to find buyers. At the same time British manufactured goods poured into American markets, much as they had before the war. The United States had won political independence, but its economy still leaned heavily on the old mother country.[^nr2-1]',
        ],
        checkId: 'nr2-q2',
      },
      {
        id: 'ohio',
        kicker: '1786',
        headline: 'The Ohio River line',
        body: [
          'In the peace treaty Britain had signed over a huge region that was still Native homeland.[^nr2-3] American leaders treated it as conquered territory and sent surveyors into it. In 1786 leaders of many nations met near the Detroit River to form a common answer.[^nr2-4]',
          'In a message to Congress they wrote, “we beg that you will prevent your surveyors and other people from coming upon our side of the Ohio River.”[^NR05] They argued that earlier cessions made by single nations did not bind everyone. Land could be given up only with the consent of the whole confederacy, agreed in public. Congress could not restrain its own settlers, and they kept crossing the river.[^nr2-4]',
        ],
        visual: { kind: 'quote', citationId: 'NR05' },
        checkId: 'nr2-q3',
      },
      {
        id: 'farmers',
        kicker: '1786',
        headline: 'Farmers in debt',
        body: [
          'Hard times struck farmers especially. Paper money lost its value, and gold and silver coin was scarce. In western Massachusetts the state demanded high taxes, and people who could not pay their debts faced losing their farms in court. For several years they sent petitions to the legislature in Boston, which was far away and closely tied to merchant interests.[^nr2-1]',
          'In 1786, when lawmakers again refused to act, armed men shut down courthouses to stop foreclosures. Many were veterans of the Revolution, among them Daniel Shays of Pelham, who had served as a captain.[^nr2-1] The rebels did not think of themselves as enemies of the republic. They believed they were resisting a selfish government in the spirit of 1776.[^nr2-2]',
        ],
        checkId: 'nr2-q4',
      },
      {
        id: 'crushed',
        kicker: 'January 1787',
        headline: 'The rising is put down',
        body: [
          'Massachusetts leaders saw the court closings as a threat to all law and property. Governor James Bowdoin raised a force of 4,400 men paid for by Boston merchants. In January 1787 the rebels tried to seize the federal armory at Springfield, where weapons were stored, and were driven back. Fighting went on into February.[^nr2-1]',
          'Militia arrested more than a thousand people. Shays and most of his followers were later pardoned.[^nr2-2] The legislature had offered mercy to rebels who swore loyalty while threatening force against those who did not. The crisis ended without a national army, because Congress had no money to raise one, and that fact troubled many observers in other states.[^nr2-1]',
        ],
        checkId: 'nr2-q5',
      },
      {
        id: 'lessons',
        kicker: 'The reaction',
        headline: 'Two lessons',
        body: [
          'Americans drew opposite lessons from the rising. Thomas Jefferson, serving as a diplomat in France, was calm about it. He thought “a little rebellion now and then” could help keep a government from forgetting the people.[^NR06] James Madison saw a warning instead. He later argued that “liberty may be endangered by the abuses of liberty as well as by the abuses of power.”[^NR07]',
          'Many property owners agreed with the darker view. Other states had similar debts and similar anger, so Massachusetts did not look like a special case. The nationalists, who had wanted a stronger government for years, now had a vivid example to point to. Shays’ Rebellion helped persuade George Washington to leave retirement and attend a convention in Philadelphia to repair the Articles.[^nr2-1]',
        ],
        visual: { kind: 'quote', citationId: 'NR07' },
        checkId: 'nr2-q6',
      },
    ],
    debate: {
      question: 'Were the Shaysites defending the Revolution or threatening it?',
      agreed: 'They closed courts by force to stop the loss of farms.[^nr2-1]',
      positions: [
        {
          label: 'The farmers',
          claim: 'They used the methods of 1776 against an unfair government.',
          evidence: ['They had petitioned for years first.[^nr2-1]', 'Many had fought in the war.[^nr2-1]'],
        },
        {
          label: 'The government',
          claim: 'Armed men cannot close courts in a republic.',
          evidence: ['They tried to seize a federal armory.[^nr2-1]', 'Leaders were charged with treason.[^nr2-2]'],
        },
      ],
    },
    evidence: ['NR05', 'NR07'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'The Treaty of Paris ignores Native nations', date: '1783' },
            { label: 'Native nations meet near Detroit', date: '1786' },
            { label: 'The rebels attack the Springfield armory', date: 'January 1787' },
            { label: 'Delegates gather in Philadelphia', date: 'May 1787' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did debt become a political crisis in the 1780s?',
          starters: ['Congress could not', 'States taxed', 'As a result'],
          checklist: ['Mentions the lack of taxes', 'Mentions farmers or soldiers'],
          model: 'Congress could not tax to pay what it owed. States taxed heavily to cover debts. As a result, farmers faced losing their land and soldiers went unpaid.',
        },
        {
          kind: 'explain',
          prompt: 'Why did Native nations want to deal with the United States as one group?',
          starters: ['Separate treaties', 'By joining', 'This would'],
          checklist: ['Mentions separate treaties', 'Mentions land'],
          model: 'Separate treaties let a few leaders give up land that others claimed. By joining, the nations could refuse such deals. This would slow the loss of their land.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'NR05',
          intro: 'Read this request from the United Indian Nations, then answer the questions.',
          questions: [
            {
              id: 'nr2-s1',
              question: 'The speakers are mainly objecting to',
              options: [
                'Americans moving onto land they still held',
                'British soldiers building forts in the East',
                'Congress refusing to sell them any goods',
                'the states ending trade with Great Britain',
              ],
              correctIndex: 0,
              rationale: 'They ask Congress to keep surveyors and settlers across the river.',
            },
            {
              id: 'nr2-s2',
              question: 'Which earlier decision most directly helps explain this request?',
              options: [
                'the Stamp Act that taxed printed paper in the colonies',
                'the alliance with France signed in 1778',
                'the Declaratory Act passed by Parliament',
                'the peace of 1783 that left Native nations out',
              ],
              correctIndex: 3,
              rationale: 'Britain signed over the land without their consent.',
            },
            {
              id: 'nr2-s3',
              question: 'A policy of the period that conflicted with this request was',
              options: [
                'the ban on a national executive',
                'the survey of western land for sale',
                'the rule that amendments need all states',
                'the dropping of property rules for voting',
              ],
              correctIndex: 1,
              rationale: 'The land ordinance of 1785 prepared Ohio land for settlers.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'NR07',
          intro: 'Answer (a), (b), and (c) using the passage and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe Madison’s point.', model: 'Too much disorder can endanger liberty, just as too much power can.' },
            {
              label: 'b',
              prompt: 'Briefly explain ONE event that would support his point.',
              model: 'Armed farmers closed the Massachusetts courts in 1786.',
            },
            {
              label: 'c',
              prompt: 'Briefly explain ONE way another American judged that event differently.',
              model: 'Jefferson thought a little rebellion could help keep the country free.',
            },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which economic problems caused the demand for a new plan of government in the 1780s.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Weigh money problems against other causes.' },
            { label: 'Context', hint: 'A weak Confederation after the war.' },
            { label: 'Evidence one', hint: 'War debt, unpaid soldiers and trade.' },
            { label: 'Evidence two', hint: 'Shays’ Rebellion.' },
            { label: 'Complexity', hint: 'Consider foreign and western troubles too.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'Congress could not pay its debts, win trade terms or settle the Ohio country.[^nr2-1][^nr2-4]',
      'Shays’ Rebellion turned worry into action among leaders who wanted a stronger government.[^nr2-2]',
    ],
    keyEvents: [
      { date: '1783', title: 'Peace', detail: 'The war ends with large debts unpaid.' },
      { date: '1786', title: 'Detroit council', detail: 'Native nations ask Congress to hold back settlers.' },
      { date: '1786', title: 'Courts closed', detail: 'Massachusetts farmers take up arms.' },
      { date: '1787', title: 'Springfield', detail: 'The rebels are defeated at the armory.' },
    ],
  },
  washington: {
    keyActors: ['Daniel Shays', 'Indebted farmers', 'War veterans'],
    strategicObjective: 'Stop courts from taking their farms.',
    underlyingAssumptions: ['A government should answer the people’s complaints.[^nr2-2]'],
    internalDebates: ['Whether to petition or to use force.[^nr2-1]'],
    homeFrontConstraints: ['Families faced losing their homes.[^nr2-1]'],
  },
  hanoi: {
    keyActors: ['Governor James Bowdoin', 'Benjamin Lincoln', 'Boston merchants'],
    strategicObjective: 'Reopen the courts and restore order.',
    underlyingAssumptions: ['Armed protest against courts was rebellion.[^nr2-2]'],
    internalDebates: ['How harshly to punish the rebels.[^nr2-2]'],
    homeFrontConstraints: ['The state had no money for an army without private help.[^nr2-1]'],
  },
  causalChain: {
    decision: { actor: 'The Massachusetts legislature', action: 'It refused the farmers’ requests for relief.', date: '1786' },
    assumption: { premise: 'Debtors would keep paying.', blindSpot: 'Many could not pay at all.' },
    result: { immediate: 'Armed farmers closed the courts.', counterAction: 'The state raised an army.' },
    unintendedConsequence: 'Leaders across the country began to fear disorder.',
    nextDecision: 'Should the Articles be changed or replaced?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'How did delegates rebuild the government?', framing: 'They met to revise the Articles and soon set them aside.' },
  citations: ['NR05', 'NR06', 'NR07', 'nr2-1', 'nr2-2', 'nr2-3', 'nr2-4'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
