import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'global-recession',
  number: 5,
  timeframe: '2001–2008',
  leadImageId: 'katrina',
  title: 'Tax cuts, a storm and a crash',
  subtitle: 'School testing, Hurricane Katrina, risky home loans and the Great Recession',
  summary: 'Bush cut taxes and required school testing. A hurricane flooded New Orleans. In 2008 risky loans helped cause a deep recession.',
  layout: 'layered',
  sideLabels: ['Free markets', 'Rescue'],
  story: {
    objectives: {
      ah1: ['Explain the tax cut', 'Explain Katrina', 'Explain the recession'],
      apush: ['Explain economic change (Topic 9.4)', 'Explain federal policy (Topic 9.2)', 'Explain cause and effect (Topic 9.4)'],
    },
    beats: [
      {
        id: 'taxes',
        kicker: '2001',
        headline: 'Tax cuts',
        body: [
          'Bush came to office promising lower taxes. In 2001 he signed a tax cut of about 1.35 trillion dollars, with the largest savings for people with high incomes.[^gz5-1]',
          'Supporters said that taxpayers should keep more of their money and that lower rates would spur growth. Critics said the benefits went mainly to the wealthy and that the surplus would disappear. With war spending added, the federal budget soon returned to large deficits.',
        ],
        checkId: 'gz5-q1',
      },
      {
        id: 'schools',
        imageId: 'nclb',
        kicker: '2002',
        headline: 'School testing',
        body: [
          'Bush also wanted to raise school results, especially for children who had long been left behind. The No Child Left Behind Act of 2002 passed with support from both parties.[^gz5-1]',
          'It required states to test students in reading and math and to report the results for different groups. Schools that failed to improve could face penalties. Supporters said the data exposed gaps that had been hidden. Critics said that teaching to the test crowded out other subjects and that funding fell short.',
        ],
        checkId: 'gz5-q2',
      },
      {
        id: 'storm',
        imageId: 'katrina',
        kicker: '2005',
        headline: 'Katrina',
        body: [
          'In August 2005 Hurricane Katrina struck the Gulf Coast. Levees, the walls that held back water, failed, and most of New Orleans flooded.[^gz5-1]',
          'Many people died. Many who could not leave were poor, old or Black, and thousands waited for days for help. The slow response by federal, state and local officials damaged public confidence in the government and in the president. The storm also showed how inequality can decide who suffers most in a disaster.',
        ],
        checkId: 'gz5-q3',
      },
      {
        id: 'loans',
        kicker: 'Mid 2000s',
        headline: 'Risky loans',
        body: [
          'In the early 2000s house prices climbed. Many people believed they would keep rising. Banks made high-risk home loans, called subprime loans, to many buyers who could not repay them.[^gz5-1]',
          'Lenders often did not keep the loans. They bundled them into investments and sold them around the world. When prices stopped rising and borrowers could not pay, many lost their homes. Banks and investors everywhere found that they held assets worth far less than they had thought.',
        ],
        checkId: 'gz5-q4',
      },
      {
        id: 'crash',
        kicker: '2008',
        headline: 'The crash',
        body: [
          'In September 2008 the investment bank Lehman Brothers went bankrupt.[^gz5-1] Panic spread through the financial system. Banks stopped lending to one another, and stock prices plunged.',
          'The downturn became “the most severe economic crisis since the Great Depression.”[^GZ07] [^gz5-1] It is often called the Great Recession. Millions lost jobs, homes or savings. Comparing 2008 with 1929 is useful. Both involved risky borrowing and weak oversight, but the response in 2008 was much faster.',
        ],
        visual: { kind: 'quote', citationId: 'GZ07' },
        checkId: 'gz5-q5',
      },
      {
        id: 'rescue',
        kicker: '2008',
        headline: 'A rescue',
        body: [
          'Leaders feared that if large banks failed, the whole economy would follow. In October 2008 Congress set aside 700 billion dollars to rescue troubled banks and other firms.[^gz5-1]',
          'The plan helped to steady the system, and much of the money was later repaid. It was also deeply unpopular. Many people asked why those who had caused the trouble were saved while families lost their houses. That anger fed movements on both the left and the right in the years that followed.',
        ],
        checkId: 'gz5-q6',
      },
    ],
    debate: {
      question: 'Should the government rescue failing banks?',
      agreed: 'Rescue may stop a wider crash but rewards risk.[^gz5-1]',
      positions: [
        { label: 'Rescue', claim: 'A crash hurts everyone.', evidence: ['The crisis was severe.[^GZ07]', 'Congress acted.[^gz5-1]'] },
        {
          label: 'Let them fail',
          claim: 'Risky acts should cost.',
          evidence: ['Banks made risky loans.[^gz5-1]', 'One large bank did fail.[^gz5-1]'],
        },
      ],
    },
    evidence: ['GZ07'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'The tax cut passes', date: '2001' },
            { label: 'The school law is signed', date: '2002' },
            { label: 'Katrina floods New Orleans', date: '2005' },
            { label: 'The rescue law passes', date: '2008' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'How did risky loans lead to a crisis?',
          starters: ['Banks', 'Many', 'So'],
          checklist: ['Mentions loans', 'Mentions failure to repay'],
          model: 'Banks lent to many who could not pay. Many defaulted. So banks were shaken.',
        },
        {
          kind: 'explain',
          prompt: 'Why did Katrina hurt trust in government?',
          starters: ['The', 'Help', 'So'],
          checklist: ['Mentions flood', 'Mentions response'],
          model: 'The flood was huge. Help fell short. So many lost trust.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'GZ07',
          intro: 'Read this phrase, then answer the questions.',
          questions: [
            {
              id: 'gz5-s1',
              question: 'The crisis compared to the Depression came in',
              options: ['1929', '1973', '1987', '2008'],
              correctIndex: 3,
              rationale: '2008.',
            },
            {
              id: 'gz5-s2',
              question: 'One cause was',
              options: ['a fall in cotton', 'a canal bust', 'risky home loans', 'a gold rush'],
              correctIndex: 2,
              rationale: 'Loans.',
            },
            {
              id: 'gz5-s3',
              question: 'A response was',
              options: ['a bank rescue', 'an end to all taxes', 'a ban on homes', 'a return to silver'],
              correctIndex: 0,
              rationale: 'Bailout.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'GZ07',
          intro: 'Answer (a), (b), and (c) using the phrase and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe the claim.', model: 'The crisis was very deep.' },
            { label: 'b', prompt: 'Briefly explain ONE cause.', model: 'Risky lending.' },
            { label: 'c', prompt: 'Briefly explain ONE government response.', model: 'A rescue of banks.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which the Great Recession resembled the Great Depression.',
          reasoning: 'Comparison',
          scaffold: [
            { label: 'Thesis', hint: 'Say how alike.' },
            { label: 'Context', hint: '1930s.' },
            { label: 'Likeness', hint: 'Bank trouble.' },
            { label: 'Difference', hint: 'Fast rescue.' },
            { label: 'Complexity', hint: 'Weigh scale.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: ['Low taxes and easy credit marked the early 2000s.[^gz5-1]', 'A crash ended that mood.[^gz5-1]'],
    keyEvents: [
      { date: '2001', title: 'Taxes', detail: 'Cut.' },
      { date: '2002', title: 'Schools', detail: 'Testing law.' },
      { date: '2005', title: 'Katrina', detail: 'Flood.' },
      { date: '2008', title: 'Crash', detail: 'Rescue.' },
    ],
  },
  washington: {
    keyActors: ['Treasury leaders'],
    strategicObjective: 'Stop a wider collapse.',
    underlyingAssumptions: ['Failing banks could sink all.[^gz5-1]'],
    internalDebates: ['Whom to save.[^gz5-1]'],
    homeFrontConstraints: ['Public anger.[^gz5-1]'],
  },
  hanoi: {
    keyActors: ['Critics'],
    strategicObjective: 'Make risk takers pay.',
    underlyingAssumptions: ['Bad loans caused it.[^gz5-1]'],
    internalDebates: ['How to protect homeowners.[^gz5-1]'],
    homeFrontConstraints: ['A fast moving crisis.[^gz5-1]'],
  },
  causalChain: {
    decision: { actor: 'Banks', action: 'They made risky loans.', date: '2000s' },
    assumption: { premise: 'Prices would keep rising.', blindSpot: 'They would fall.' },
    result: { immediate: 'Buyers could not pay.', counterAction: 'Banks failed.' },
    unintendedConsequence: 'Congress acted.',
    nextDecision: 'Who won in 2008?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'Who won the election of 2008?', framing: 'Barack Obama.' },
  citations: ['GZ07', 'gz5-1'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
