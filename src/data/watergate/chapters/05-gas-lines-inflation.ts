import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'watergate-gas-lines',
  number: 5,
  timeframe: '1973–1980',
  leadImageId: 'gas-shortage-1973',
  title: 'Gas lines and inflation',
  subtitle: 'An oil embargo, rising prices, and a government that could not fix them',
  summary:
    'In October 1973, Arab oil producers cut off oil to the United States. Prices quadrupled, gas was short, and Nixon promised energy independence. Inflation had been rising since the mid-1960s. A second oil shock came in 1979. By the summer of 1980, inflation was near 14.5 percent and unemployment above 7.5 percent.',
  isLandmark: true,
  layout: 'layered',
  sideLabels: ['Washington', 'The oil-producing countries'],
  story: {
    objectives: {
      ah1: [
        'Explain why the 1973 oil embargo happened and how it affected Americans',
        'Describe what Nixon and Carter did about energy',
        'Explain what stagflation was and why it hurt trust in government',
      ],
      apush: [
        'Explain the causes of the economic challenges of the 1970s, including the oil crises (KC-8.1.II.D)',
        'Explain how the energy crisis led to national energy policy and to the environmental movement’s new focus (KC-8.1.II.D, KC-8.2.II.D)',
        'Explain how economic challenges contributed to declining trust in government (KC-8.2.III.E, Skill 3.B)',
      ],
    },
    beats: [
      {
        id: 'embargo',
        imageId: 'gas-shortage-1973',
        kicker: 'October 1973',
        headline: 'The embargo',
        body: [
          'In October 1973 Arab members of OPEC, a group of the world’s leading oil producers, placed an oil embargo on the United States. They were hitting back at American support for Israel in that year’s war.[^w5-1][^w5-6]',
          'Oil prices shot up. In the words of the State Department’s history, “The price of oil per barrel first doubled, then quadrupled, imposing skyrocketing costs on consumers”.[^WG20] Drivers waited in line for hours, and some gas stations ran out completely. The embargo lasted about five months and ended in March 1974.[^w5-1][^w5-2][^w5-6]',
        ],
        checkId: 'w5-q1',
      },
      {
        id: 'nixon-response',
        imageId: 'gas-oddeven-1974',
        kicker: 'November 1973 – 1974',
        headline: 'Project Independence',
        body: [
          'In November 1973 Nixon went on television to tell Americans that energy had become a serious national problem.[^w5-6] On November 7 he announced Project Independence.[^w5-1] He promised that “by the end of this decade we will have developed the potential to meet our own energy needs”.[^WG21]',
          'A national speed limit of 55 miles per hour was adopted to save fuel.[^w5-1] The crisis dragged on into the late 1970s.[^w5-6]',
        ],
        visual: { kind: 'quote', citationId: 'WG21' },
        checkId: 'w5-q2',
      },
      {
        id: 'stagflation',
        kicker: '1965–1980',
        headline: 'Prices up, jobs down',
        body: [
          'The oil shock was not the only cause of hard times. The Federal Reserve’s history says inflation “began ratcheting upward in the mid-1960s and reached more than 14 percent in 1980.”[^WG22] Japan and West Germany had become major makers of cars, steel and electronics, and by 1970 the United States was buying more from abroad than it sold.[^w5-6]',
          'Economists called the mix of rising prices and weak growth stagflation. In 1976 Carter attacked Ford with the misery index, the unemployment rate plus the inflation rate. Under Carter both kept climbing.[^w5-6] By summer 1980, “inflation was near 14.5 percent, and unemployment was over 7.5 percent.”[^WG23]',
        ],
        checkId: 'w5-q3',
      },
      {
        id: 'second-shock',
        kicker: '1977–1980',
        headline: 'A second shock, and a new department',
        body: [
          'In 1977 Carter signed the law that created the Department of Energy.[^w5-5] Then the Iranian Revolution of 1978–79 cut oil output. Oil prices more than doubled between April 1979 and April 1980, and many Americans rushed to buy gas.[^w5-3][^w5-6]',
          'In 1979 Paul Volcker became chairman of the Federal Reserve. In October the Fed announced it would target the growth of bank reserves, not the federal funds rate.[^w5-2] Volcker raised interest rates to fight inflation, which also raised unemployment in the short run. The federal funds rate reached a record 20 percent in late 1980.[^w5-4][^w5-6]',
        ],
        visual: { kind: 'consequence' },
        checkId: 'w5-q4',
      },
    ],
    debate: {
      question: 'Was the energy crisis made abroad, or at home?',
      agreed:
        'The embargo of 1973 and the Iranian Revolution of 1978–79 raised oil prices, and inflation was already high before either one.[^WG20][^w5-3][^WG22]',
      positions: [
        {
          label: 'It came from abroad',
          claim: 'Oil producers and a revolution in Iran caused the shocks. Presidents had little control over them.',
          evidence: [
            'Arab members of OPEC placed the 1973 embargo to hit back at American support for Israel.[^w5-1]',
            'Oil prices more than doubled after the Iranian Revolution.[^w5-3]',
          ],
        },
        {
          label: 'It was made at home',
          claim: 'Inflation was already rising for years, and American habits and policies left the country exposed to oil shocks.',
          evidence: [
            'Inflation “began ratcheting upward in the mid-1960s”.[^WG22]',
            'Nixon’s Project Independence promised energy self-sufficiency by the end of the decade, but a second oil shock hit in 1979.[^WG21][^w5-3]',
          ],
        },
      ],
    },
    evidence: ['WG20', 'WG21', 'WG22', 'WG23'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in the order they happened.',
          items: [
            { label: 'Arab OPEC members place an oil embargo on the United States', date: 'October 1973' },
            { label: 'Nixon announces Project Independence', date: 'November 7, 1973' },
            { label: 'Carter signs the Department of Energy Organization Act', date: 'August 4, 1977' },
            { label: 'Paul Volcker becomes chairman of the Federal Reserve', date: '1979' },
            { label: 'Inflation nears 14.5 percent', date: 'Summer 1980' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'In your own words, why did the 1973 oil embargo affect ordinary Americans?',
          starters: ['OPEC members cut off', 'Oil prices', 'Americans'],
          checklist: [
            'Says Arab OPEC members placed an embargo on the United States',
            'Says oil prices rose sharply',
            'Mentions gas shortages, rationing or the 55 mph limit',
          ],
          model:
            'OPEC members cut off oil to the United States to hit back at its support for Israel. Oil prices doubled and then quadrupled. Americans lined up for gas, and a national speed limit of 55 miles per hour was adopted.',
        },
        {
          kind: 'explain',
          prompt: 'What is stagflation, and why did it make people lose trust in government?',
          starters: ['Stagflation means', 'In 1980,', 'People blamed'],
          checklist: [
            'Defines stagflation as high prices with weak growth and jobs',
            'Gives a 1980 figure for inflation or unemployment',
            'Connects it to blaming leaders',
          ],
          model:
            'Stagflation means high prices along with weak growth and jobs. In 1980, inflation was near 14.5 percent and unemployment was over 7.5 percent. People blamed leaders because neither Nixon, Ford nor Carter could fix it.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'WG22',
          intro: 'Read this sentence from the Federal Reserve’s history of the Great Inflation, then answer the questions.',
          questions: [
            {
              id: 'w5-s1',
              question: 'The excerpt suggests that inflation in the 1970s',
              options: [
                'began in 1980 because of Iran',
                'was caused only by the 1973 oil embargo',
                'had been rising for years before the oil crises',
                'ended with the Department of Energy',
              ],
              correctIndex: 2,
              rationale: 'The excerpt says inflation began rising in the mid-1960s, years before the 1973 embargo.',
            },
            {
              id: 'w5-s2',
              question: 'Which was a direct response to the oil crises?',
              options: [
                'The creation of the Department of Energy in 1977',
                'The Voting Rights Act of 1965',
                'The Gulf of Tonkin Resolution',
                'The Twenty-Sixth Amendment',
              ],
              correctIndex: 0,
              rationale: 'The Department of Energy Organization Act of 1977 brought energy agencies together after the 1973 crisis. It is part of a national energy policy (KC-8.1.II.D).',
            },
            {
              id: 'w5-s3',
              question: 'High inflation and the energy crisis most directly contributed to',
              options: [
                'a rise in confidence in the federal government',
                'declining trust in the federal government',
                'support for expanding the Great Society',
                'an end to the Cold War',
              ],
              correctIndex: 1,
              rationale: 'The framework names economic challenges as one cause of lost trust in the 1970s (KC-8.2.III.E).',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'WG21',
          intro: 'Answer (a), (b), and (c) using the excerpt from Nixon’s speech of November 7, 1973.',
          parts: [
            {
              label: 'a',
              prompt: 'Briefly describe the goal Nixon set in the excerpt.',
              model:
                'Nixon set the goal that by the end of the decade the United States would have developed the potential to meet its own energy needs.',
            },
            {
              label: 'b',
              prompt: 'Briefly explain ONE event that led Nixon to announce this goal.',
              model:
                'Arab members of OPEC placed an oil embargo on the United States in October 1973, and oil prices rose sharply. Nixon wanted the country to depend less on foreign oil.',
            },
            {
              label: 'c',
              prompt: 'Briefly explain ONE way the economic problems of the 1970s affected American politics.',
              model:
                'Inflation and gas shortages hurt trust in government. Many Americans blamed presidents and Congress, and this helped Ronald Reagan win in 1980.',
            },
          ],
        },
        {
          kind: 'leq',
          prompt:
            'Evaluate the extent to which the oil crises of the 1970s caused the economic challenges of that decade.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Take a position on how much the oil crises caused the problems, and name other causes.' },
            { label: 'Context', hint: 'Describe the postwar boom and the rise in inflation from the mid-1960s.' },
            { label: 'Evidence for oil', hint: 'The 1973 embargo, the quadrupling of oil prices, and the 1979 shock.' },
            { label: 'Evidence for other causes', hint: 'Inflation was already rising in the mid-1960s, and policy choices by the government and the Federal Reserve mattered.' },
            { label: 'Complexity', hint: 'Show how the oil shocks made existing problems worse.' },
          ],
        },
      ],
    },
  },
  landmarkMoment: {
    bannerTitle: 'Project Independence',
    dateline: 'November 7, 1973',
    location: 'The Oval Office, the White House',
    quote: 'that by the end of this decade we will have developed the potential to meet our own energy needs',
    quoteCitationId: 'WG21',
    quoteSpeaker: 'President Richard Nixon',
    quoteContext: 'Address to the nation about the energy shortages, 7:30 p.m.',
  },
  whatHappened: {
    narrative: [
      'In October 1973, Arab members of OPEC placed an oil embargo on the United States.[^w5-1] Oil prices quadrupled, gas lines formed, and Nixon announced Project Independence.[^WG20][^WG21] A national 55 mph speed limit followed.[^w5-1]',
      'Inflation had been rising since the mid-1960s and passed 14 percent in 1980.[^WG22] A second oil shock followed the Iranian Revolution.[^w5-3] Carter created a Department of Energy in 1977, and the federal funds rate reached a record 20 percent in late 1980.[^w5-5][^w5-4]',
    ],
    keyEvents: [
      { date: 'Oct 1973', title: 'The embargo', detail: 'Arab members of OPEC embargo oil to the United States.' },
      { date: 'Nov 7, 1973', title: 'Project Independence', detail: 'Nixon promises that by the end of the decade the country could meet its own energy needs.' },
      { date: 'Mar 1974', title: 'The embargo ends', detail: 'After about five months, the embargo is lifted, but prices stay high.' },
      { date: 'Aug 4, 1977', title: 'Department of Energy', detail: 'Carter signs the law creating the Department of Energy.' },
      { date: '1979', title: 'The second shock', detail: 'The Iranian Revolution cuts oil output, and prices more than double in a year.' },
      { date: 'Oct 1979', title: 'The Fed changes course', detail: 'Chairman Paul Volcker’s Fed says it will target the growth of bank reserves, not the interest rate.' },
    ],
  },
  washington: {
    keyActors: ['Richard Nixon', 'Gerald Ford', 'Jimmy Carter', 'Paul Volcker'],
    strategicObjective: 'Keep energy flowing and prices in check, and make the country less dependent on foreign oil.',
    underlyingAssumptions: [
      'The country could build its way out of dependence on imported oil by the end of the decade.[^WG21]',
      'Conservation, such as a lower speed limit, could save fuel in a crisis.[^w5-1]',
    ],
    internalDebates: [
      'Whether to ration gas, raise prices, or let the market decide.',
    ],
    homeFrontConstraints: [
      'Inflation was near 14.5 percent and unemployment over 7.5 percent by summer 1980.[^WG23]',
    ],
  },
  hanoi: {
    keyActors: ['Arab members of OPEC', 'Iran’s revolutionary government'],
    strategicObjective: 'Use oil as leverage over countries that backed Israel.',
    underlyingAssumptions: [
      'An embargo would pressure countries that backed Israel.[^w5-1]',
      'Prices would stay high even after an embargo ended.[^WG20]',
    ],
    internalDebates: [
      'The sources used here do not give the producers’ internal debates.',
    ],
    homeFrontConstraints: [
      'Iran’s revolution cut oil output in 1978–79, which raised prices for everyone.[^w5-3]',
    ],
  },
  causalChain: {
    decision: {
      actor: 'Arab members of OPEC',
      action: 'They placed an oil embargo on the United States.',
      date: 'October 1973',
    },
    assumption: {
      premise: 'Cutting off oil would change American policy toward Israel.',
      blindSpot: 'It also raised prices around the world and hurt the American economy for years.',
    },
    result: {
      immediate: 'Gas shortages, rationing, and oil prices four times higher.',
      counterAction: 'Project Independence, the 55 mph limit, and in 1977 the Department of Energy.',
    },
    unintendedConsequence:
      'High prices on top of inflation left many Americans feeling that no one in Washington could manage the economy.',
    nextDecision: 'Could a new president restore confidence, at home and abroad?',
  },
  primaryDocuments: [],
  nextQuestion: {
    question: 'Could Carter restore Americans’ confidence?',
    framing:
      'Carter signed a peace deal at Camp David and gave a speech about a crisis of confidence. Then American hostages were taken in Tehran. Chapter 6 asks whether he failed or whether the problems were too big.',
  },
  citations: [
    CITATION_REGISTRY['w5-1'],
    CITATION_REGISTRY['w5-2'],
    CITATION_REGISTRY['w5-3'],
    CITATION_REGISTRY['w5-4'],
    CITATION_REGISTRY['w5-5'],
    CITATION_REGISTRY['WG20'],
    CITATION_REGISTRY['WG21'],
    CITATION_REGISTRY['WG22'],
    CITATION_REGISTRY['WG23'],
    CITATION_REGISTRY['w5-6'],
  ],
};

export default chapter;
