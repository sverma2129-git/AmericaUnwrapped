import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'watergate-carter-hostages',
  number: 6,
  timeframe: '1977–1981',
  leadImageId: 'camp-david-sadat-begin-1978',
  title: 'Carter and the hostage crisis',
  subtitle: 'A peace deal, a speech about confidence, and 444 days of captivity',
  summary:
    'Jimmy Carter brought Egypt and Israel together at Camp David in 1978. At home, inflation and energy problems grew. In July 1979, he said the country faced a crisis of confidence. In November, Iranian students seized the U.S. embassy in Tehran and held 52 Americans for 444 days. A rescue attempt failed in April 1980.',
  isLandmark: true,
  layout: 'layered',
  sideLabels: ['Washington', 'Tehran'],
  story: {
    objectives: {
      ah1: [
        'Describe what Carter achieved at Camp David in 1978',
        'Explain what Carter meant by a “crisis of confidence” in July 1979',
        'Describe the Iran hostage crisis and the failed rescue attempt',
      ],
      apush: [
        'Explain how foreign policy crises contributed to declining trust in government (KC-8.2.III.E)',
        'Explain the context of Carter’s July 1979 speech: economic and foreign policy problems (Skill 4.B)',
        'Evaluate Carter’s presidency using evidence from both successes and failures (Topic 8.14)',
      ],
    },
    beats: [
      {
        id: 'camp-david',
        imageId: 'camp-david-sadat-begin-1978',
        kicker: 'September 1978',
        headline: 'Peace at Camp David',
        body: [
          'Carter promised a foreign policy built on human rights. He cut aid to dictators who abused their people in countries such as Argentina and South Korea. In 1977 he agreed to give the Panama Canal back to Panama, a deal that cost him support at home.[^w6-8]',
          'In September 1978 Carter invited Egyptian President Anwar Sadat and Israeli Prime Minister Menachem Begin to Camp David, the president’s retreat in Maryland. The talks ran for thirteen days, from September 5 to 17.[^w6-1][^w6-8] The three leaders signed the Camp David Accords, which set up a framework for a peace treaty between Israel and Egypt. The treaty was signed in March 1979. It was the first time an Arab country recognized Israel.[^w6-1][^w6-8]',
        ],
        checkId: 'w6-q1',
      },
      {
        id: 'confidence',
        kicker: 'July 15, 1979',
        headline: 'A crisis of confidence',
        body: [
          'At home, things were getting worse. Iran’s revolution had cut oil output, and oil prices were rising again.[^w6-3] When Paul Volcker took over the Federal Reserve in August, inflation was above 11 percent.[^w6-5]',
          'On July 15 Carter spoke to the nation from the Oval Office. He said the problem went deeper than energy. “It is a crisis of confidence.”[^WG24] He said too many Americans now worshiped buying things and their own comfort.[^w6-8] People later called it the malaise speech, but Carter never used that word in it.[^WG24]',
        ],
        visual: { kind: 'quote', citationId: 'WG24' },
        checkId: 'w6-q2',
      },
      {
        id: 'embassy',
        kicker: 'November 4, 1979',
        headline: 'The embassy is seized',
        body: [
          'The United States had long backed the shah, Iran’s ruler. Carter visited Iran in January 1978 and praised him. After the shah was overthrown, on November 4, 1979, a group of 300 to 500 Iranian students seized the U.S. embassy in Tehran and took its staff hostage.[^w6-2][^w6-8]',
          'The students released 13 hostages in November. The number still held was 52.[^w6-2] Night after night, the television news reminded Americans of them. The National Archives sums up the crisis as “a captivity of 444 days, from November 4, 1979 to January 20, 1981”.[^WG27] In December the Soviet Union invaded Afghanistan, and Carter warned that the United States would use force if needed to defend its interests in the Persian Gulf.[^w6-8]',
        ],
        checkId: 'w6-q3',
      },
      {
        id: 'desert-one',
        imageId: 'desert-one-wrecks-1980',
        kicker: 'April 25, 1980',
        headline: 'The rescue fails',
        body: [
          'In April 1980 a U.S. force tried to rescue the hostages. Carter spoke to the nation that morning. “It was my decision to attempt the rescue operation.”[^WG25]',
          'The operation was cancelled after problems in the desert. Two aircraft collided, and eight crewmen were killed.[^w6-4] Carter added, “The responsibility is fully my own.”[^WG26] His popularity fell even further.[^w6-8]',
          'The hostages were released on January 20, 1981, minutes after Ronald Reagan was sworn in as president.[^w6-2]',
        ],
        visual: { kind: 'consequence' },
        checkId: 'w6-q4',
      },
    ],
    debate: {
      question: 'Did Carter fail, or were the problems too big?',
      agreed:
        'Carter had a major success at Camp David and failures at home and in Iran, and by 1980 only about a quarter of Americans trusted the government.[^w6-1][^w6-7]',
      positions: [
        {
          label: 'Carter failed',
          claim: 'He could not control inflation or free the hostages, and his rescue attempt ended in disaster.',
          evidence: [
            'By summer 1980, inflation was near 14.5 percent and unemployment over 7.5 percent.[^w6-5]',
            'The hostages were held for 444 days.[^WG27]',
            'The rescue attempt was cancelled, and eight crewmen were killed.[^w6-4]',
          ],
        },
        {
          label: 'The problems were too big',
          claim: 'Oil shocks, an Iranian revolution and years of inflation hit every president of the decade.',
          evidence: [
            'Oil prices more than doubled between April 1979 and April 1980.[^w6-3]',
            'He got a peace framework between Israel and Egypt in 1978 and a treaty in 1979.[^w6-1]',
            'He signed the law creating the Department of Energy.[^w6-6]',
          ],
        },
      ],
    },
    evidence: ['WG24', 'WG25', 'WG26', 'WG27'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in the order they happened.',
          items: [
            { label: 'Carter, Sadat and Begin sign the Camp David Accords', date: 'September 1978' },
            { label: 'Carter gives his speech on a crisis of confidence', date: 'July 15, 1979' },
            { label: 'Iranian students seize the U.S. embassy in Tehran', date: 'November 4, 1979' },
            { label: 'A rescue attempt fails in the Iranian desert', date: 'April 1980' },
            { label: 'The hostages are released', date: 'January 20, 1981' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'In your own words, what did Carter mean when he called the problem a crisis of confidence?',
          starters: ['Carter said', 'He argued that the problem', 'He wanted Americans to'],
          checklist: [
            'Says Carter described a crisis that went deeper than energy',
            'Connects it to Americans’ doubts about leaders and the future',
            'Mentions that he gave the speech on July 15, 1979',
          ],
          model:
            'Carter said the country faced a crisis of confidence. He argued that the problem went deeper than energy shortages. He wanted Americans to see that doubts about leaders and the future were part of the trouble.',
        },
        {
          kind: 'explain',
          prompt: 'Why did the hostage crisis hurt Carter?',
          starters: ['The hostages were held', 'The rescue attempt', 'Voters'],
          checklist: [
            'Says 52 Americans were held for 444 days',
            'Mentions the failed rescue attempt in April 1980',
            'Connects it to Carter’s loss in the 1980 election',
          ],
          model:
            'The hostages were held for 444 days. The rescue attempt failed and killed eight crewmen. Voters saw a president who could not solve a crisis, and Carter lost in 1980.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'WG24',
          intro: 'Read this sentence from President Carter’s address of July 15, 1979, then answer the questions.',
          questions: [
            {
              id: 'w6-s1',
              question: 'Carter’s main point in this speech was that',
              options: [
                'the nation’s problems were rooted in Soviet aggression',
                'the problem was deeper than a shortage of energy',
                'the Camp David Accords had failed',
                'Americans should trust the federal government more',
              ],
              correctIndex: 1,
              rationale: 'He called it a crisis of confidence, a problem that struck at the national will, not only at the supply of energy.',
            },
            {
              id: 'w6-s2',
              question: 'Which context best explains the speech?',
              options: [
                'The end of the Vietnam War in 1975',
                'The Supreme Court’s ruling in Brown v. Board of Education',
                'The Pentagon Papers',
                'The second oil shock after the Iranian Revolution, and high inflation',
              ],
              correctIndex: 3,
              rationale: 'Oil prices more than doubled between April 1979 and April 1980. Inflation was also high. These problems helped set the scene (Skill 4.B).',
            },
            {
              id: 'w6-s3',
              question: 'Which later event most damaged Carter’s standing with voters?',
              options: [
                'The Iran hostage crisis',
                'The Camp David Accords',
                'The creation of the Department of Energy',
                'The election of 1976',
              ],
              correctIndex: 0,
              rationale: 'The hostages were held for 444 days and the rescue attempt failed. Carter lost to Reagan in 1980.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'WG25',
          intro: 'Answer (a), (b), and (c) using the excerpt from President Carter’s address of April 25, 1980.',
          parts: [
            {
              label: 'a',
              prompt: 'Briefly describe the event that Carter discusses in the excerpt.',
              model:
                'Carter discusses the attempt to rescue the American hostages held in Iran. It was cancelled after problems in the desert.',
            },
            {
              label: 'b',
              prompt: 'Briefly explain ONE reason Carter took responsibility in his address.',
              model:
                'The operation had failed and eight crewmen were killed. Taking responsibility showed he was not blaming others, and he spoke to the nation at 7 a.m. the same day.',
            },
            {
              label: 'c',
              prompt: 'Briefly explain ONE effect of the hostage crisis on American politics.',
              model:
                'It added to the sense that the country and its government were weak. It hurt Carter in the 1980 election, which Reagan won.',
            },
          ],
        },
        {
          kind: 'leq',
          prompt:
            'Evaluate the extent to which foreign policy crises contributed to declining trust in the federal government in the 1970s.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Take a position on how much foreign policy mattered next to scandals and the economy.' },
            { label: 'Context', hint: 'The Vietnam War ended in 1975, and the framework names economic challenges, political scandals and foreign policy crises.' },
            { label: 'Evidence for foreign policy', hint: 'The oil embargo, the Iranian Revolution, the hostage crisis and the failed rescue.' },
            { label: 'Evidence for other causes', hint: 'Watergate, inflation and unemployment.' },
            { label: 'Complexity', hint: 'Note that Camp David was a success that did not raise trust.' },
          ],
        },
      ],
    },
  },
  landmarkMoment: {
    bannerTitle: 'A crisis of confidence',
    dateline: 'July 15, 1979',
    location: 'The Oval Office, the White House',
    quote: 'It is a crisis of confidence.',
    quoteCitationId: 'WG24',
    quoteSpeaker: 'President Jimmy Carter',
    quoteContext: 'Address to the nation on energy and national goals, 10 p.m.',
  },
  featuredDocument: {
    citationId: 'WG25',
    kind: 'Presidential address',
    stamp: 'April 25, 1980',
    header: [['Place', 'The Oval Office'], ['Date', 'April 25, 1980'], ['By', 'President Jimmy Carter']],
    note: 'Carter spoke at 7 a.m. The next sentence says he also decided to cancel it when problems developed in the placement of the rescue team.',
    afterBeatId: 'desert-one',
  },
  whatHappened: {
    narrative: [
      'In September 1978, Carter, Sadat and Begin signed the Camp David Accords, and Egypt and Israel signed a treaty in March 1979.[^w6-1] On July 15, 1979, Carter said the nation faced a crisis of confidence.[^WG24]',
      'On November 4, 1979, Iranian students seized the U.S. embassy in Tehran, and 52 Americans were held for 444 days.[^w6-2][^WG27] A rescue attempt in April 1980 failed.[^w6-4] The hostages were released on January 20, 1981.[^w6-2]',
    ],
    keyEvents: [
      { date: 'Sep 1978', title: 'Camp David', detail: 'Carter brings Sadat and Begin together for 13 days of talks.' },
      { date: 'Mar 1979', title: 'Peace treaty', detail: 'Egypt and Israel conclude a peace treaty.' },
      { date: 'Jul 15, 1979', title: 'A crisis of confidence', detail: 'Carter speaks to the nation about a crisis that goes deeper than energy.' },
      { date: 'Nov 4, 1979', title: 'The embassy seized', detail: 'Iranian students seize the U.S. embassy in Tehran.' },
      { date: 'Apr 25, 1980', title: 'The rescue fails', detail: 'Carter says the rescue operation was cancelled. Eight crewmen are dead.' },
      { date: 'Jan 20, 1981', title: 'The release', detail: 'The 52 hostages are released minutes after Reagan is sworn in.' },
    ],
  },
  washington: {
    keyActors: ['Jimmy Carter', 'Walter Mondale', 'Cyrus Vance', 'Zbigniew Brzezinski'],
    strategicObjective: 'Make peace in the Middle East, restore confidence at home, and bring the hostages home safely.',
    underlyingAssumptions: [
      'Talks between leaders could settle a conflict that had lasted decades.[^w6-1]',
      'A speech could rally the country to face its problems.[^WG24]',
    ],
    internalDebates: [
      'Whether to try a military rescue or keep negotiating.[^w6-4]',
    ],
    homeFrontConstraints: [
      'Inflation near 14.5 percent in summer 1980, and trust in government at about a quarter.[^w6-5][^w6-7]',
    ],
  },
  hanoi: {
    keyActors: ['The students who seized the embassy', 'Iran’s revolutionary government'],
    strategicObjective: 'The sources used here do not state the captors’ goals in their own words.',
    underlyingAssumptions: [
      'The captors held the embassy staff for 444 days.[^WG27]',
    ],
    internalDebates: [
      'The sources used here do not describe internal debates in Tehran.',
    ],
    homeFrontConstraints: [
      'Iran’s revolution began in early 1978 and ended a year later, and its oil output fell.[^w6-3]',
    ],
  },
  causalChain: {
    decision: {
      actor: 'Jimmy Carter',
      action: 'Carter approved a military operation to rescue the hostages.',
      date: 'April 1980',
    },
    assumption: {
      premise: 'A small force could get in and out of Iran without a fight.',
      blindSpot: 'Problems in the desert led to a collision of two aircraft, and eight crewmen died.',
    },
    result: {
      immediate: 'The operation was cancelled and Carter took responsibility on national television.',
      counterAction: 'The hostages stayed captive until January 20, 1981.',
    },
    unintendedConsequence:
      'The crisis, along with inflation, left Carter weaker in the 1980 election.',
    nextDecision: 'Would voters stick with Carter in 1980, or turn to Ronald Reagan?',
  },
  primaryDocuments: [],
  nextQuestion: {
    question: 'Did Americans turn right in 1980, or just turn against Carter?',
    framing:
      'Reagan beat Carter by a wide margin. Chapter 7 asks what voters were choosing, and how conservatives had been organizing for years.',
  },
  citations: [
    CITATION_REGISTRY['w6-1'],
    CITATION_REGISTRY['w6-2'],
    CITATION_REGISTRY['w6-3'],
    CITATION_REGISTRY['w6-4'],
    CITATION_REGISTRY['w6-5'],
    CITATION_REGISTRY['w6-6'],
    CITATION_REGISTRY['w6-7'],
    CITATION_REGISTRY['WG24'],
    CITATION_REGISTRY['WG25'],
    CITATION_REGISTRY['WG26'],
    CITATION_REGISTRY['WG27'],
    CITATION_REGISTRY['w6-8'],
  ],
};

export default chapter;
