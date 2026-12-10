import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'gilded-populists',
  number: 7,
  timeframe: '1877–1900',
  leadImageId: 'bryan-1896',
  title: 'Politics, panic and the Populists',
  subtitle: 'Reform laws, a farmers’ party and the election of 1896',
  summary: 'After a president was killed by a job seeker, Congress began hiring by merit. It also passed a law on railroad rates. Farmers formed the People’s Party in 1892. A deep depression hit in 1893. In 1896 William Jennings Bryan ran on free silver, but William McKinley won.',
  isLandmark: true,
  layout: 'layered',
  sideLabels: ['Reformers', 'Defenders of order'],
  story: {
    objectives: {
      ah1: [
        'Explain what the Pendleton Act and Interstate Commerce Act did',
        'Describe what the Populists wanted',
        'Explain why the 1896 election mattered',
      ],
      apush: [
        'Explain how government responded to economic change (Topic 6.12)',
        'Explain how farmers and reformers organized (Topic 6.11)',
        'Explain the causes and effects of the 1896 election (Topic 6.13)',
      ],
    },
    beats: [
      {
        id: 'pendleton',
        imageId: 'garfield-shooting',
        kicker: '1881–1883',
        headline: 'Jobs by merit',
        body: [
          'In 1881, President Garfield was shot by a man angry that he had not gotten a government job.[^ga7-1]',
          'In 1883 Congress passed the Pendleton Act. Some federal jobs would now go to people who passed tests.[^ga7-1]',
        ],
        checkId: 'ga7-q1',
      },
      {
        id: 'icc',
        kicker: '1887',
        headline: 'Railroad rates',
        body: [
          'Farmers and small shippers said railroads charged them unfair rates. In 1887 Congress passed the Interstate Commerce Act.[^ga7-2]',
          'It required rates to be reasonable and just, and created the first federal commission of its kind.[^ga7-2]',
        ],
        checkId: 'ga7-q2',
      },
      {
        id: 'omaha',
        imageId: 'populist-button',
        kicker: '1892',
        headline: 'The People’s Party',
        body: [
          'Farmers’ Alliances grew to 1.5 million members. In 1892 they formed the People’s Party in Omaha.[^ga7-4]',
          'Its platform began: “we meet in the midst of a nation brought to the verge of moral, political, and material ruin”.[^GA11] Racial division weakened the party in the South.[^ga7-7]',
        ],
        visual: { kind: 'quote', citationId: 'GA11' },
        checkId: 'ga7-q3',
      },
      {
        id: 'panic',
        kicker: '1893',
        headline: 'The Panic of 1893',
        body: [
          'In 1893 a financial panic began a deep depression. Over 600 banks and 16,000 businesses failed that year.[^ga7-5]',
          'Unemployment may have reached 20 percent.[^ga7-5]',
        ],
        checkId: 'ga7-q4',
      },
      {
        id: 'bryan',
        imageId: 'bryan-1896',
        kicker: '1896',
        headline: 'A cross of gold',
        body: [
          'In 1896 Democrats chose Bryan, who wanted more silver coins to help debtors. He ended his speech: “You shall not crucify mankind upon a cross of gold.”[^GA12]',
          'The Populists backed him too. But Republicans outspent him, and McKinley won.[^ga7-6]',
        ],
        visual: { kind: 'consequence' },
        checkId: 'ga7-q5',
      },
    ],
    debate: {
      question: 'Did the Populists fail?',
      agreed: 'The People’s Party faded after 1896.[^ga7-6]',
      positions: [
        {
          label: 'Yes',
          claim: 'They lost the 1896 election and their party broke apart.',
          evidence: ['McKinley defeated Bryan.[^ga7-6]', 'Racial division weakened them.[^ga7-7]'],
        },
        {
          label: 'No',
          claim: 'Many of their ideas became law in later decades.',
          evidence: [
            'They pushed new ideas about government’s role.[^ga7-4]',
            'Congress had begun to regulate railroads.[^ga7-2]',
          ],
        },
      ],
    },
    evidence: ['GA11', 'GA12'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Garfield is shot', date: '1881' },
            { label: 'Congress passes the Pendleton Act', date: '1883' },
            { label: 'Congress passes the Interstate Commerce Act', date: '1887' },
            { label: 'The People’s Party meets in Omaha', date: '1892' },
            { label: 'McKinley defeats Bryan', date: '1896' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did farmers form the People’s Party?',
          starters: ['Farmers faced', 'The two parties', 'So'],
          checklist: ['Mentions debt or prices', 'Mentions dissatisfaction with both parties'],
          model: 'Farmers faced falling prices, debt and high railroad rates. The two parties did little. So they formed their own party in 1892.',
        },
        {
          kind: 'explain',
          prompt: 'Why did the 1896 election matter?',
          starters: ['Bryan stood for', 'McKinley stood for', 'McKinley’s win'],
          checklist: ['Mentions silver and gold', 'Mentions the result'],
          model: 'Bryan stood for free silver and farmers. McKinley stood for gold and business. McKinley’s win kept the gold standard.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'GA11',
          intro: 'Read the opening of the Omaha Platform, then answer the questions.',
          questions: [
            {
              id: 'ga7-s1',
              question: 'How does the platform describe the nation?',
              options: ['Peaceful and prosperous', 'Close to ruin', 'Ruled by farmers', 'Free of corruption'],
              correctIndex: 1,
              rationale: 'It says the nation is near ruin.',
            },
            {
              id: 'ga7-s2',
              question: 'Who wrote and backed this platform?',
              options: ['Farmers and reformers in the People’s Party', 'Railroad owners', 'The Supreme Court', 'Eastern bankers'],
              correctIndex: 0,
              rationale: 'It was the Populist platform.',
            },
            {
              id: 'ga7-s3',
              question: 'Which event soon seemed to confirm their warning?',
              options: ['The Brooklyn Bridge opening', 'The end of Reconstruction', 'The Panic of 1893', 'The Pendleton Act'],
              correctIndex: 2,
              rationale: 'A deep depression followed.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'GA12',
          intro: 'Answer (a), (b), and (c) using Bryan’s words.',
          parts: [
            { label: 'a', prompt: 'Briefly describe what Bryan opposed.', model: 'He opposed the gold standard.' },
            {
              label: 'b',
              prompt: 'Briefly explain ONE reason farmers supported him.',
              model: 'More silver money could raise prices and ease farm debts.',
            },
            {
              label: 'c',
              prompt: 'Briefly explain ONE reason he lost.',
              model: 'Republicans outspent him and won the Northeast and Great Lakes states.',
            },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which the federal government responded to the problems of industrial America from 1877 to 1900.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much it responded.' },
            { label: 'Context', hint: 'Corruption and railroad power.' },
            { label: 'Evidence one', hint: 'The Pendleton and Interstate Commerce Acts.' },
            { label: 'Evidence two', hint: 'The Populists and the 1896 election.' },
            { label: 'Complexity', hint: 'Weigh new laws against their limits.' },
          ],
        },
      ],
    },
  },
  landmarkMoment: {
    bannerTitle: 'A cross of gold',
    dateline: '1896',
    location: 'Chicago',
    quote: CITATION_REGISTRY.GA12.exactQuotation!,
    quoteCitationId: 'GA12',
    quoteSpeaker: 'William Jennings Bryan',
    quoteContext: 'The last line of Bryan’s speech at the Democratic convention',
  },
  whatHappened: {
    narrative: [
      'Congress passed the first reform laws on jobs and railroads.[^ga7-1][^ga7-2]',
      'Farmers formed the People’s Party, but McKinley won in 1896.[^ga7-4][^ga7-6]',
    ],
    keyEvents: [
      { date: '1883', title: 'Pendleton Act', detail: 'Some federal jobs go by merit.' },
      { date: '1887', title: 'Interstate Commerce Act', detail: 'Railroad rates must be reasonable.' },
      { date: '1892', title: 'Omaha Platform', detail: 'The People’s Party forms.' },
      { date: '1896', title: 'McKinley defeats Bryan', detail: 'The gold standard stays.' },
    ],
  },
  washington: {
    keyActors: ['Farmers', 'Populist leaders', 'William Jennings Bryan'],
    strategicObjective: 'Raise farm prices and limit big business.',
    underlyingAssumptions: ['Government should act for ordinary people.[^ga7-4]'],
    internalDebates: ['Whether to join with the Democrats.[^ga7-6]'],
    homeFrontConstraints: ['Racial division and less money.[^ga7-7]'],
  },
  hanoi: {
    keyActors: ['Republicans', 'Eastern bankers', 'William McKinley'],
    strategicObjective: 'Keep the gold standard and protect business.',
    underlyingAssumptions: ['Sound money would bring prosperity.[^ga7-6]'],
    internalDebates: ['How much to regulate railroads.[^ga7-2]'],
    homeFrontConstraints: ['The depression made voters angry.[^ga7-5]'],
  },
  causalChain: {
    decision: { actor: 'Farmers', action: 'They formed their own party in 1892.', date: '1892' },
    assumption: { premise: 'A new party could break the hold of the old ones.', blindSpot: 'The two big parties were still strong.' },
    result: { immediate: 'The Populists won some seats.', counterAction: 'Democrats took up free silver and Bryan.' },
    unintendedConsequence: 'The Populists faded, but many ideas lived on.',
    nextDecision: 'How would reformers carry on the fight?',
  },
  primaryDocuments: [],
  nextQuestion: {
    question: 'What came next?',
    framing: 'Many Populist ideas were taken up by Progressive reformers after 1900. That story comes in a later unit.',
  },
  citations: ['GA11', 'GA12', 'ga7-1', 'ga7-2', 'ga7-3', 'ga7-4', 'ga7-5', 'ga7-6', 'ga7-7'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
