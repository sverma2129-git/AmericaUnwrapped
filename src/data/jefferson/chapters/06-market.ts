import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'jefferson-national-market',
  number: 6,
  timeframe: '1815–1824',
  leadImageId: 'john-marshall',
  title: 'Building a national economy',
  subtitle: 'A new bank, a tariff, the panic of 1819 and a bolder Supreme Court',
  summary: 'After the war many leaders wanted a stronger economy. Congress chartered a new bank and passed a tariff. The panic of 1819 brought hard times. The Marshall Court gave the national government more room to act.',
  layout: 'layered',
  sideLabels: ['National power', 'States’ rights'],
  story: {
    objectives: {
      ah1: ['Describe the American System', 'Explain the causes of the Panic of 1819', 'Explain how the Court shaped federal power'],
      apush: [
        'Explain the causes and effects of economic change (Topic 4.5)',
        'Explain how the Supreme Court gained power (Topic 4.8)',
        'Explain how government policy shaped the economy (Topic 4.2)',
      ],
    },
    beats: [
      {
        id: 'pride',
        kicker: 'After 1815',
        headline: 'A new national mood',
        body: [
          'The war left many Americans proud of their country and aware of its weaknesses. Troops and supplies had moved slowly over poor roads, the government had struggled to borrow, and the blockade had shown how much the nation relied on British manufactures. Many Republicans now accepted measures they had once resisted.[^je6-1]',
          'John C. Calhoun of South Carolina urged Congress to “bind the republic together with a perfect system of roads and canals.”[^JE13] His concern was that a large country might split apart if its regions had no ties of trade and travel. At this point a leading southerner could support an active national government, a position he would later abandon.',
        ],
        visual: { kind: 'quote', citationId: 'JE13' },
        checkId: 'je6-q1',
      },
      {
        id: 'system',
        kicker: '1816',
        headline: 'Bank and tariff',
        body: [
          'Henry Clay of Kentucky gathered these ideas into a program he called the American System. It had three parts: a national bank to provide a stable currency and credit, a protective tariff to help manufacturers and internal improvements such as roads and canals. The parts were meant to work together, linking northern industry with western and southern farms.[^je6-1]',
          'In 1816 Congress chartered the Second Bank of the United States, since the first bank’s charter had expired. The same year it passed a tariff that made imported goods more expensive.[^je6-3] [^je6-2] Federal money for roads proved harder, because some presidents and members of Congress doubted that the Constitution allowed it.[^je6-1]',
        ],
        checkId: 'je6-q2',
      },
      {
        id: 'panic',
        kicker: '1819',
        headline: 'The first great panic',
        body: [
          'The boom after the war rested heavily on borrowing. Settlers and speculators bought western land on credit, expecting prices to keep rising. The new national bank added to the excitement by making risky loans and issuing many notes.[^je6-3]',
          'In 1819 crop prices fell, the land bubble burst and the bank sharply called in its loans. Farmers and speculators lost their property, businesses failed and workers lost jobs. It was the first depression the American public felt.[^je6-3] The Panic of 1819 showed that a market economy could spread hardship as quickly as opportunity, and it left many people, especially in the West and South, hostile to the bank.',
        ],
        checkId: 'je6-q3',
      },
      {
        id: 'mcculloch',
        kicker: '1819',
        headline: 'The bank in court',
        body: [
          'That hostility led to a major court case. Maryland placed a tax on the Baltimore branch of the national bank, and the cashier, James McCulloch, refused to pay. In 1819 the Supreme Court under John Marshall ruled that Congress could create the bank, although the Constitution did not mention one, because it was a suitable means of carrying out federal powers.[^je6-5]',
          'The Court also held that Maryland could not tax it. Marshall wrote, “An unlimited power to tax involves, necessarily, a power to destroy.”[^JE14] The decision endorsed Hamilton’s broad reading of implied powers and placed valid federal law above state action. Supporters of states’ rights objected strongly.[^je6-5]',
        ],
        visual: { kind: 'quote', citationId: 'JE14' },
        checkId: 'je6-q4',
      },
      {
        id: 'contracts',
        kicker: '1819 and 1824',
        headline: 'Contracts and steamboats',
        body: [
          'The Marshall Court also shaped the business world. In the Dartmouth College case of 1819, it ruled that a charter was a contract that the state could not rewrite. This gave corporations and their investors more security against changes made by legislatures.[^je6-7]',
          'In 1824, in Gibbons v. Ogden, the Court struck down a steamboat monopoly that New York had granted. Marshall wrote, “Commerce, undoubtedly, is traffic, but it is something more: it is intercourse.”[^JE15] His broad definition meant Congress’s power over trade between states covered navigation and more.[^je6-6] Both rulings encouraged enterprise on a national scale.',
        ],
        visual: { kind: 'quote', citationId: 'JE15' },
        checkId: 'je6-q5',
      },
      {
        id: 'canal',
        imageId: 'erie-canal',
        kicker: 'To 1825',
        headline: 'Roads and canals',
        body: [
          'Transportation was the practical side of a national market. The National Road, running west from Maryland, was the first road between states paid for by the federal government.[^je6-4] Much other building was left to states and private companies.',
          'New York made the boldest move with the Erie Canal, finished in 1825. It ran about 350 miles and linked the Great Lakes with the Hudson River, sharply lowering the cost of moving goods. Western farm products could now flow through New York City, and manufactured goods could travel back.[^je6-4] Its success set off a rush of canal building elsewhere and tied the Northwest more closely to the Northeast.',
        ],
        checkId: 'je6-q6',
      },
    ],
    debate: {
      question: 'Did the national government do too much after 1815?',
      agreed: 'The bank and the Court reached into state affairs.[^je6-5]',
      positions: [
        {
          label: 'National power',
          claim: 'A strong center built a stronger economy.',
          evidence: ['Roads and canals linked markets.[^je6-4]', 'The Court protected contracts.[^je6-7]'],
        },
        {
          label: 'States’ rights',
          claim: 'Federal reach threatened local control.',
          evidence: ['States could not tax the bank.[^je6-5]', 'Some called the plan unconstitutional.[^je6-1]'],
        },
      ],
    },
    evidence: ['JE13', 'JE14'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Second Bank is chartered', date: '1816' },
            { label: 'Panic strikes', date: '1819' },
            { label: 'Gibbons v. Ogden is decided', date: '1824' },
            { label: 'Erie Canal is finished', date: '1825' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'How did the Marshall Court strengthen the national government?',
          starters: ['In McCulloch', 'In Gibbons', 'Together'],
          checklist: ['Mentions the bank', 'Mentions commerce'],
          model: 'In McCulloch the Court upheld the bank and barred a state tax. In Gibbons it read federal commerce power broadly. Together the rulings limited the states.',
        },
        {
          kind: 'explain',
          prompt: 'Why did some Americans distrust the Second Bank?',
          starters: ['The bank', 'When prices', 'So'],
          checklist: ['Mentions lending or the panic', 'Mentions local impact'],
          model: 'The bank lent freely and then tightened. When prices fell, many lost land. So people blamed it for the hard times.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'JE14',
          intro: 'Read this sentence from McCulloch v. Maryland, then answer the questions.',
          questions: [
            {
              id: 'je6-s1',
              question: 'The sentence argues that a state tax on the bank',
              options: [
                'would bring Maryland great profit',
                'was a matter for the state alone',
                'could be used to wipe it out',
                'had no effect on the bank at all',
              ],
              correctIndex: 2,
              rationale: 'A power to tax can be used to destroy.',
            },
            {
              id: 'je6-s2',
              question: 'The case strengthened the idea of',
              options: ['states’ rights to nullify laws', 'implied powers of Congress', 'the president’s veto power', 'judges being elected by voters'],
              correctIndex: 1,
              rationale: 'The Court upheld a bank not named in the Constitution.',
            },
            {
              id: 'je6-s3',
              question: 'A later critic of the ruling would most likely worry that',
              options: [
                'federal power had few clear limits',
                'states could tax the bank too heavily',
                'the bank would close within a year',
                'the Court had avoided the question',
              ],
              correctIndex: 0,
              rationale: 'Broad reading of powers troubled strict readers.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'JE13',
          intro: 'Answer (a), (b), and (c) using the passage and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe Calhoun’s goal.', model: 'He wanted roads and canals to hold the republic together.' },
            {
              label: 'b',
              prompt: 'Briefly explain ONE action of the national government that shared this aim.',
              model: 'Congress chartered a national bank and passed a tariff in 1816.',
            },
            { label: 'c', prompt: 'Briefly explain ONE criticism of such plans.', model: 'Some held that the Constitution did not allow them.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which the national government shaped the economy from 1815 to 1825.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Say how large the role was.' },
            { label: 'Context', hint: 'Wartime pride and weak transport.' },
            { label: 'Actions', hint: 'Bank, tariff, road and courts.' },
            { label: 'Limits', hint: 'State projects such as the canal.' },
            { label: 'Complexity', hint: 'Show regional disagreement.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'A wave of national pride brought a new bank and tariff.[^je6-1] [^je6-3]',
      'A panic then tested the system, while the Court widened federal room to act.[^je6-5]',
    ],
    keyEvents: [
      { date: '1816', title: 'Bank and tariff', detail: 'Congress acts for the economy.' },
      { date: '1819', title: 'Panic and McCulloch', detail: 'Hard times and a key ruling.' },
      { date: '1824', title: 'Gibbons v. Ogden', detail: 'Commerce is read broadly.' },
      { date: '1825', title: 'Erie Canal', detail: 'The Lakes reach the sea.' },
    ],
  },
  washington: {
    keyActors: ['Henry Clay', 'John C. Calhoun', 'John Marshall'],
    strategicObjective: 'Build a national market.',
    underlyingAssumptions: ['Commerce binds a union.[^je6-1]'],
    internalDebates: ['Which powers Congress held.[^je6-1]'],
    homeFrontConstraints: ['Some states resisted.[^je6-5]'],
  },
  hanoi: {
    keyActors: ['State officials', 'Farmers in debt'],
    strategicObjective: 'Guard local control and pockets.',
    underlyingAssumptions: ['The bank favored the few.[^je6-3]'],
    internalDebates: ['Whether states could tax it.[^je6-5]'],
    homeFrontConstraints: ['Courts had the last word.[^je6-5]'],
  },
  causalChain: {
    decision: { actor: 'Maryland', action: 'It taxed the national bank.', date: '1819' },
    assumption: {
      premise: 'A state could control federal bodies inside its borders.',
      blindSpot: 'The Court would bar the tax and broaden Congress’s powers.',
    },
    result: { immediate: 'The tax fell.', counterAction: 'Marshall set out implied powers.' },
    unintendedConsequence: 'Federal power had a firm legal base.',
    nextDecision: 'How would states respond in the next fight?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'Could the union hold as it grew west?', framing: 'Missouri’s request to join reopened the question of slavery.' },
  citations: ['JE13', 'JE14', 'JE15', 'JE19', 'je6-1', 'je6-2', 'je6-3', 'je6-4', 'je6-5', 'je6-6', 'je6-7'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
