import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'new-deal-hundred-days',
  number: 5,
  timeframe: '1933–1934',
  leadImageId: 'fireside',
  title: 'The first hundred days',
  subtitle: 'A bank holiday, fireside talks, jobs, farm checks and dams',
  summary: 'Roosevelt closed the banks and reopened the sound ones. New agencies gave relief and jobs. Laws tried to raise farm prices and steady business.',
  layout: 'layered',
  sideLabels: ['Relief', 'Reform'],
  story: {
    objectives: {
      ah1: ['Explain the bank rescue', 'Explain job programs', 'Explain farm and industry plans'],
      apush: [
        'Explain New Deal programs (Topic 7.10)',
        'Explain the growth of federal power (Topic 7.10)',
        'Explain limits of early programs (Topic 7.10)',
      ],
    },
    beats: [
      {
        id: 'inaugural',
        imageId: 'inauguration',
        kicker: 'March 4, 1933',
        headline: 'Facing fear',
        body: [
          'Roosevelt took office in March 1933, at the worst moment of the Depression. Much of the banking system had shut down. About a quarter of workers had no job.',
          'He spoke to calm the country and to promise action. He told the nation that “the only thing we have to fear is fear itself.”[^ND06] [^nd5-2] He also said he would ask for broad powers to meet the emergency. Over the next three months Congress passed a flood of laws, a period known as the Hundred Days.',
        ],
        visual: { kind: 'quote', citationId: 'ND06' },
        checkId: 'nd5-q1',
      },
      {
        id: 'bank',
        imageId: 'fireside',
        kicker: 'Two days later',
        headline: 'A bank holiday',
        body: [
          'The banks came first. Within two days of taking office, Roosevelt closed them all to stop the runs. This was called a bank holiday. Inspectors checked their books, and sound ones could reopen.[^nd5-1]',
          'On March 12 he spoke to the nation by radio, in the first of his fireside chats. He explained in simple terms what had happened and said, “Let us unite in banishing fear.”[^ND07] [^nd5-1] When banks reopened, many people put money back in.',
        ],
        visual: { kind: 'quote', citationId: 'ND07' },
        checkId: 'nd5-q2',
      },
      {
        id: 'insure',
        kicker: 'June 1933',
        headline: 'Insured savings',
        body: [
          'Reopening banks was not enough. People needed a reason to trust them in the future. The Glass-Steagall Act created deposit insurance, a federal promise to repay savers up to a set limit if a bank failed.[^nd5-1]',
          'With their money protected, savers had far less reason to panic.[^nd5-1] The law also separated ordinary banking from risky dealing in stocks. New rules for the stock market followed. These were reforms meant to prevent another collapse, and deposit insurance is still in place today.',
        ],
        checkId: 'nd5-q3',
      },
      {
        id: 'jobs',
        imageId: 'ccc-camp',
        kicker: 'Relief',
        headline: 'Jobs',
        body: [
          'Relief could not wait. The Federal Emergency Relief Administration sent 500 million dollars to the states. The government also hired people directly.[^nd5-1]',
          'The Civilian Conservation Corps put young men to work planting trees, fighting fires and building trails, and they sent most of their pay home. The Civil Works Administration gave millions of jobs through one hard winter.[^nd5-1] Work gave wages and also self respect. Still, the programs reached only part of those in need.',
        ],
        checkId: 'nd5-q4',
      },
      {
        id: 'farm',
        kicker: '1933',
        headline: 'Farm checks',
        body: [
          'Farmers were drowning in crops that sold for too little. The Agricultural Adjustment Act paid them to grow less, in order to raise prices.[^nd5-1]',
          'Prices and farm income rose. The gains went mostly to owners. When land was taken out of use, many tenant farmers and sharecroppers, Black and white, lost their places.[^nd5-1] The Supreme Court later struck down the law. In industry, the National Recovery Administration wrote codes on prices and wages, and it too was struck down.',
        ],
        checkId: 'nd5-q5',
      },
      {
        id: 'tva',
        imageId: 'tva-dam',
        kicker: 'A valley',
        headline: 'Dams and power',
        body: [
          'One of the boldest projects aimed at a whole region. The Tennessee Valley was poor, often flooded and largely without electricity.',
          'The Tennessee Valley Authority built dams that controlled floods and produced power.[^nd5-1] It brought light and jobs to many rural homes. It was also a public company selling electricity, which private utilities attacked as unfair. The project shows both the reach and the cost of planning.',
        ],
        checkId: 'nd5-q6',
      },
    ],
    debate: {
      question: 'Did the early New Deal mainly restore or change the system?',
      agreed: 'It did some of both.[^nd5-1]',
      positions: [
        { label: 'Restore', claim: 'It saved banks and markets.', evidence: ['Banks reopened.[^nd5-1]', 'Business codes aimed at order.[^nd5-1]'] },
        { label: 'Change', claim: 'Government took new roles.', evidence: ['It hired workers.[^nd5-1]', 'It built dams and power.[^nd5-1]'] },
      ],
    },
    evidence: ['ND06', 'ND07'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Roosevelt takes office', date: 'March 4, 1933' },
            { label: 'The first fireside chat airs', date: 'March 12, 1933' },
            { label: 'The farm law passes', date: 'May 1933' },
            { label: 'Deposit insurance is created', date: 'June 1933' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'How did the fireside chats help?',
          starters: ['He', 'Listeners', 'So'],
          checklist: ['Mentions radio or simple words', 'Mentions trust'],
          model: 'He spoke by radio in simple language. Listeners felt calmer. So fewer rushed to their banks.',
        },
        {
          kind: 'explain',
          prompt: 'Why pay farmers to grow less?',
          starters: ['Too much', 'Lower supply', 'So'],
          checklist: ['Mentions low prices', 'Mentions supply'],
          model: 'Too many crops kept prices low. Growing less cut supply. So prices could rise.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'ND07',
          intro: 'Read this sentence, then answer the questions.',
          questions: [
            {
              id: 'nd5-s1',
              question: 'The speaker wants listeners to',
              options: [
                'take all their money out of the banks',
                'stop listening to any radio programs',
                'vote against the new federal programs',
                'trust the banks again',
              ],
              correctIndex: 3,
              rationale: 'Confidence.',
            },
            {
              id: 'nd5-s2',
              question: 'The method he used was',
              options: ['a printed book sent to each home', 'a speech to a single small club', 'a radio talk', 'a letter to the leaders of other lands'],
              correctIndex: 2,
              rationale: 'Fireside chats.',
            },
            {
              id: 'nd5-s3',
              question: 'A law that backed up this trust was one that',
              options: [
                'insured deposits',
                'ended all savings accounts everywhere',
                'raised taxes on imported farm goods',
                'sold federal lands to private buyers',
              ],
              correctIndex: 0,
              rationale: 'Insurance.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'ND06',
          intro: 'Answer (a), (b), and (c) using the phrase and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe the message.', model: 'Panic was the danger and the nation could overcome it.' },
            { label: 'b', prompt: 'Briefly explain ONE early program.', model: 'The bank holiday, the farm law or work relief.' },
            { label: 'c', prompt: 'Briefly explain ONE limit of the early programs.', model: 'Tenant farmers and many Black workers gained little.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which the first New Deal changed the role of the federal government.',
          reasoning: 'Change and continuity',
          scaffold: [
            { label: 'Thesis', hint: 'Say how large the change was.' },
            { label: 'Context', hint: 'Hoover’s limits.' },
            { label: 'Change', hint: 'Jobs, farms, dams.' },
            { label: 'Continuity', hint: 'Private banks and firms remain.' },
            { label: 'Complexity', hint: 'Who was left out.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: ['A flood of laws tried to halt the panic and put people to work.[^nd5-1]', 'Some groups gained more than others.[^nd5-1]'],
    keyEvents: [
      { date: '1933', title: 'Bank holiday', detail: 'Runs stop.' },
      { date: '1933', title: 'CCC', detail: 'Young workers hired.' },
      { date: '1933', title: 'AAA', detail: 'Farm payments.' },
      { date: '1933', title: 'TVA', detail: 'Dams begin.' },
    ],
  },
  washington: {
    keyActors: ['Franklin Roosevelt'],
    strategicObjective: 'Stop panic and start recovery.',
    underlyingAssumptions: ['Bold action restores trust.[^nd5-1]'],
    internalDebates: ['Which programs to try.[^nd5-1]'],
    homeFrontConstraints: ['A huge emergency.[^nd5-1]'],
  },
  hanoi: {
    keyActors: ['Tenant farmers'],
    strategicObjective: 'Stay on the land.',
    underlyingAssumptions: ['Payments went to owners.[^nd5-1]'],
    internalDebates: ['Whether to organize.[^nd5-1]'],
    homeFrontConstraints: ['Eviction.[^nd5-1]'],
  },
  causalChain: {
    decision: { actor: 'Roosevelt', action: 'He closed the banks to stop runs.', date: 'March 1933' },
    assumption: { premise: 'More banks would fail.', blindSpot: 'Trust would return.' },
    result: { immediate: 'Sound banks reopened.', counterAction: 'More programs followed.' },
    unintendedConsequence: 'Critics soon spoke up.',
    nextDecision: 'Who said it was not enough?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'Who was still unhappy?', framing: 'Critics on both sides pushed back.' },
  citations: ['ND06', 'ND07', 'nd5-1', 'nd5-2'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
