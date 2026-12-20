import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'jackson-nullification',
  number: 3,
  timeframe: '1828–1833',
  leadImageId: 'calhoun',
  title: 'Nullification',
  subtitle: 'A tariff, a state that claimed it could void federal law and a president who refused',
  summary: 'Southerners blamed high tariffs for hard times. South Carolina declared the tariffs void. Jackson called that disunion and won power to use force. A lower tariff ended the standoff.',
  layout: 'layered',
  sideLabels: ['States’ rights', 'The Union'],
  story: {
    objectives: {
      ah1: ['Explain why the tariff angered the South', 'Describe nullification', 'Explain how the crisis ended'],
      apush: [
        'Explain how sectional tension grew (Topic 4.8)',
        'Explain debates over federal and state power (Topic 4.8)',
        'Explain how economic policy divided regions (Topic 4.5)',
      ],
    },
    beats: [
      {
        id: 'tariff',
        kicker: '1828',
        headline: 'A tariff the South hated',
        body: [
          'A protective tariff raises the price of imported goods so that domestic producers can compete. The tariff of 1828 set rates especially high. Northern manufacturers gained from the protection. Southerners, who sold cotton abroad and bought many manufactured goods, believed they paid higher prices for another region’s benefit.[^ja3-1]',
          'Critics named it the Tariff of Abominations.[^ja3-1] The complaint came at a bad time for planters. Cotton had fallen from 31 cents a pound in 1818 to 8 cents in 1831. Overproduction was a large part of the cause, but many South Carolinians blamed the tariff for their troubles.[^ja3-2]',
        ],
        checkId: 'ja3-q1',
      },
      {
        id: 'calhoun',
        imageId: 'calhoun',
        kicker: 'Calhoun’s theory',
        headline: 'Could a state say no?',
        body: [
          'Vice President Calhoun supplied a theory. Writing anonymously in 1828, he argued that the states had created the Union and could judge whether Congress had exceeded its powers. If a national majority harmed a regional minority, a state could declare the law void within its borders.[^ja3-2]',
          'This idea was called nullification. It drew on the Virginia and Kentucky Resolutions of 1798. The tariff was the immediate issue, but a deeper worry lay behind it. Some southerners feared that if federal power could favor northern industry, it might one day be turned against slavery.[^ja3-2] Nullification offered them a shield against a majority they might not be able to outvote.',
        ],
        checkId: 'ja3-q2',
      },
      {
        id: 'prices',
        kicker: 'Cotton',
        headline: 'Hard times',
        body: [
          'Economic strain made the argument sharper. Cotton was the main source of income for South Carolina planters, and its price had fallen from 31 cents a pound in 1818 to 8 cents in 1831. Growers who had borrowed to buy land and enslaved workers found their debts harder to pay.[^ja3-2]',
          'Much of the fall came from overproduction, as new cotton land opened to the west. Many planters blamed the tariff instead, since it raised the price of goods they bought while their own income shrank. A complaint about money and a theory about state power now fed each other.[^ja3-2]',
        ],
        checkId: 'ja3-q3',
      },
      {
        id: 'ordinance',
        kicker: 'November 1832',
        headline: 'South Carolina acts',
        body: [
          'Congress passed a new tariff in 1832 that lowered some rates, but not enough to satisfy the nullifiers. That November a special state convention declared the tariffs of 1828 and 1832 “null, void, and no law.”[^ja3-3]',
          'The ordinance said the duties were not binding on the state or its citizens and should not be collected there. South Carolina began to raise troops to back its stand. It was acting on Calhoun’s theory, and it was acting alone.[^ja3-2]',
        ],
        visual: { kind: 'quote', citationId: 'JA05' },
        checkId: 'ja3-q4',
      },
      {
        id: 'proclamation',
        kicker: 'December 1832',
        headline: 'Jackson answers',
        body: [
          'Jackson was himself a slaveholder who often favored states’ rights, but he would not accept this. He held that no single state could cancel a federal law. In a proclamation that December he warned that “disunion, by armed force, is TREASON.”[^JA06]',
          'He threatened to punish those who defied federal authority and asked Congress for a Force Bill that would let him use the army to collect the duties.[^ja3-5] For several weeks armed conflict seemed possible.',
        ],
        visual: { kind: 'quote', citationId: 'JA06' },
        checkId: 'ja3-q5',
      },
      {
        id: 'compromise',
        kicker: '1833',
        headline: 'A way out',
        body: [
          'Henry Clay found a way out. He helped pass a compromise tariff that would lower rates gradually over several years. Congress passed it together with the Force Bill in 1833, so that each side could claim something.[^ja3-5] [^ja3-2]',
          'South Carolina accepted the new tariff and then nullified the Force Bill, a final gesture of defiance that had little practical effect. Other southern states had not joined it.[^ja3-2] The crisis ended without bloodshed, but the argument about whether a state could resist or leave the Union remained. Within thirty years it returned over slavery.',
        ],
        checkId: 'ja3-q6',
      },
    ],
    debate: {
      question: 'Could a state refuse to obey a federal law?',
      agreed: 'South Carolina said yes and Jackson said no.[^ja3-2]',
      positions: [
        {
          label: 'States’ rights',
          claim: 'States made the Union and may protect themselves.',
          evidence: ['A minority region needs a shield.[^ja3-2]', 'Calhoun argued for a state veto.[^ja3-2]'],
        },
        {
          label: 'The Union',
          claim: 'No state may pick which laws to obey.',
          evidence: ['Jackson called it incompatible with the Union.[^ja3-4]', 'Congress passed a Force Bill.[^ja3-2]'],
        },
      ],
    },
    evidence: ['JA05', 'JA06'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'The high tariff passes', date: '1828' },
            { label: 'South Carolina nullifies the tariffs', date: 'November 1832' },
            { label: 'Jackson issues his proclamation', date: 'December 1832' },
            { label: 'Compromise Tariff and Force Bill pass', date: '1833' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did South Carolina nullify the tariff?',
          starters: ['The tariff', 'Cotton', 'So'],
          checklist: ['Mentions costs', 'Mentions state power'],
          model: 'The tariff raised costs for the South. Cotton prices had fallen. So the state claimed it could refuse the law.',
        },
        {
          kind: 'explain',
          prompt: 'How did Jackson end the crisis?',
          starters: ['He warned', 'Congress passed', 'As a result'],
          checklist: ['Mentions force', 'Mentions compromise'],
          model: 'He warned that force would be treason. Congress passed a Force Bill and a lower tariff. As a result, the state backed down.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'JA06',
          intro: 'Read this line from the proclamation, then answer the questions.',
          questions: [
            {
              id: 'ja3-s1',
              question: 'The speaker is mainly concerned with',
              options: ['keeping the Union together', 'raising new taxes', 'ending slavery', 'declaring a new war on Britain'],
              correctIndex: 0,
              rationale: 'He speaks of disunion and treason.',
            },
            {
              id: 'ja3-s2',
              question: 'The statement was aimed at',
              options: ['nullifiers in South Carolina', 'the leading bankers of Philadelphia', 'the Cherokee nation', 'British merchants'],
              correctIndex: 0,
              rationale: 'It answered the ordinance.',
            },
            {
              id: 'ja3-s3',
              question: 'A later crisis that used the same question was',
              options: ['the Spanish war', 'southern secession', 'the Missouri line', 'the purchase of Florida'],
              correctIndex: 1,
              rationale: 'The Union versus state power returned in 1861.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'JA05',
          intro: 'Answer (a), (b), and (c) using the passage and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe what the ordinance claims.', model: 'The tariff laws are void and do not bind the state.' },
            {
              label: 'b',
              prompt: 'Briefly explain ONE cause of this action.',
              model: 'Southerners blamed the tariff for high costs while cotton prices fell.',
            },
            {
              label: 'c',
              prompt: 'Briefly explain ONE response by the national government.',
              model: 'Jackson issued a proclamation and Congress passed a Force Bill.',
            },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which the nullification crisis changed the balance between states and the national government.',
          reasoning: 'Causation and change',
          scaffold: [
            { label: 'Thesis', hint: 'Say what was settled and what was not.' },
            { label: 'Context', hint: 'Tariffs and a falling cotton price.' },
            { label: 'Change', hint: 'Jackson’s claim of federal supremacy.' },
            { label: 'Limits', hint: 'The tariff was lowered.' },
            { label: 'Complexity', hint: 'Link to slavery and later secession.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'A fight over a tax became a fight over who decides.[^ja3-1] [^ja3-2]',
      'Threats and a compromise held the Union together for the moment.[^ja3-5]',
    ],
    keyEvents: [
      { date: '1828', title: 'Tariff', detail: 'High rates pass.' },
      { date: '1832', title: 'Ordinance', detail: 'South Carolina nullifies.' },
      { date: '1832', title: 'Proclamation', detail: 'Jackson rejects it.' },
      { date: '1833', title: 'Compromise', detail: 'Rates fall.' },
    ],
  },
  washington: {
    keyActors: ['John C. Calhoun', 'South Carolina leaders'],
    strategicObjective: 'Shield the state from laws it saw as unfair.',
    underlyingAssumptions: ['A state may judge federal law.[^ja3-2]'],
    internalDebates: ['Whether to fight.[^ja3-2]'],
    homeFrontConstraints: ['Other states stayed out.[^ja3-2]'],
  },
  hanoi: {
    keyActors: ['Andrew Jackson', 'Henry Clay'],
    strategicObjective: 'Keep the Union and lower tension.',
    underlyingAssumptions: ['Federal law must be obeyed.[^ja3-4]'],
    internalDebates: ['How much to lower rates.[^ja3-5]'],
    homeFrontConstraints: ['Force risked war.[^ja3-5]'],
  },
  causalChain: {
    decision: { actor: 'South Carolina', action: 'It declared the tariffs void.', date: '1832' },
    assumption: { premise: 'Other southern states would join.', blindSpot: 'Jackson would threaten force.' },
    result: { immediate: 'No other state followed.', counterAction: 'Congress offered lower rates and a Force Bill.' },
    unintendedConsequence: 'The state backed down on the tariff.',
    nextDecision: 'Would the question return?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'Who else stood in Jackson’s way?', framing: 'In Georgia, the Cherokee nation refused to move.' },
  citations: ['JA05', 'JA06', 'ja3-1', 'ja3-2', 'ja3-3', 'ja3-4', 'ja3-5'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
