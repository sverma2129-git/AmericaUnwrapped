import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'watergate-new-right',
  number: 7,
  timeframe: '1972–1981',
  leadImageId: 'reagan-youngstown-1980',
  title: 'The new right and the 1980 election',
  subtitle: 'Conservative movements, a tax revolt, and a landslide for Ronald Reagan',
  summary:
    'In the 1970s, conservatives organized around taxes and social issues. Phyllis Schlafly fought the Equal Rights Amendment. Voters in California cut property taxes. A new group, the Moral Majority, formed. In 1980, Ronald Reagan beat Jimmy Carter in a landslide. Only about a quarter of Americans trusted the government.',
  isLandmark: true,
  layout: 'layered',
  sideLabels: ['Conservatives', 'Liberals'],
  story: {
    objectives: {
      ah1: [
        'Describe how conservative movements grew in the 1970s',
        'Explain what happened to the Equal Rights Amendment',
        'Explain why Ronald Reagan won the 1980 election',
      ],
      apush: [
        'Explain the growing conflict between conservatives and liberals over social and cultural issues and the power of the federal government (KC-8.2.III.F)',
        'Explain the rise of evangelical political activism (KC-8.3.II.C)',
        'Explain the election of 1980 and its meaning (Topic 9.2, KC-9.1.I.A, Skill 5.A)',
      ],
    },
    beats: [
      {
        id: 'era',
        kicker: '1972–1982',
        headline: 'The fight over the ERA',
        body: [
          'Many observers thought conservatism was finished after Barry Goldwater lost badly in 1964. Instead it grew. Civil rights laws passed under Democrats pushed many white Southerners toward the Republicans, and rising taxes, prices and busing angered many voters in the North.[^w7-15]',
          'On March 22, 1972, the Senate passed the Equal Rights Amendment. The vote was 84 to 8.[^WG31] The House had passed it with a seven-year deadline attached.[^w7-1] Earlier that year Phyllis Schlafly attacked the amendment in her newsletter and formed a group called Stop ERA.[^w7-2] Thirty-five of the 38 states needed voted to ratify it. When the extended deadline ran out in 1982, the amendment was three states short.[^w7-1][^w7-3]',
        ],
        checkId: 'w7-q1',
      },
      {
        id: 'sun-belt',
        kicker: '1969–1978',
        headline: 'The Sun Belt and the backlash',
        body: [
          'Conservatives also gained from a shift in where Americans lived and worked. Factories closed in the North and Midwest, later called the Rust Belt, and companies moved to Southern and Western states with low taxes and few unions. A writer named Kevin Phillips called this region the Sun Belt in 1969. By 1972 the Sun Belt states had more electoral votes than the Northeast and Midwest, and many of their voters liked the Republicans’ message of small government.[^w7-16]',
          'Affirmative action stirred anger too. These programs opened jobs and schools to groups that had faced discrimination. Along with court-ordered busing, they set off a white backlash even in Northern cities known for liberal politics.[^w7-15] The medical school at the University of California at Davis held 16 seats for minority students. Allan Bakke, a white applicant who was turned down, sued. In 1978 the Supreme Court upheld affirmative action in general but ruled that racial quotas were unconstitutional, and it ordered Bakke admitted.[^w7-17]',
        ],
        checkId: 'w7-q9',
      },
      {
        id: 'taxes-and-faith',
        kicker: '1978–1979',
        headline: 'Taxes and faith',
        body: [
          'In June 1978 California voters passed Proposition 13 to limit property taxes. It capped the tax rate at 1 percent of a property’s value and limited how fast taxable value could rise.[^w7-5]',
          'Religious conservatives were organizing too. Many evangelical Protestants and Catholics were angered by Supreme Court rulings that ended prayer in public schools and, in Roe v. Wade in 1973, legalized abortion.[^w7-15] On June 6, 1979, ministers including Jerry Falwell and Tim LaHaye founded the Moral Majority. It lobbied Congress and registered an estimated two million new voters in 1980.[^w7-4][^w7-15] Business leaders paid for new conservative think tanks, such as the Heritage Foundation.[^w7-15]',
        ],
        checkId: 'w7-q2',
      },
      {
        id: 'debate-1980',
        imageId: 'carter-reagan-debate-1980',
        kicker: 'October 28, 1980',
        headline: 'Are you better off?',
        body: [
          'Reagan, a former actor and two-term governor of California, promised to cut government spending and build up the military.[^w7-15] By 1980 trust in government was low. The Pew Research Center says “By 1980, only about a quarter of Americans expressed a high level of trust.”[^WG30]',
          'On October 28 in Cleveland, Carter and Reagan held their only debate, a week before the election.[^w7-8] Reagan stayed calm, which undercut Carter’s warnings that he was dangerous.[^w7-15] In his closing, Reagan asked voters: “are you better off than you were 4 years ago?”[^WG29] By then inflation was near 14.5 percent, and the hostages were still held in Tehran.[^w7-9][^w7-10]',
        ],
        visual: { kind: 'quote', citationId: 'WG29' },
        checkId: 'w7-q3',
      },
      {
        id: 'landslide-1980',
        kicker: 'November 1980 – January 1981',
        headline: 'A landslide, and a new message',
        body: [
          'Reagan won 51 percent of the popular vote and 489 electoral votes. Carter won 41 percent and 49 electoral votes. An independent, John Anderson, got 5,719,437 votes but no electoral votes.[^w7-6][^w7-15] Republicans also won control of the Senate for the first time since 1955.[^w7-15]',
          'On January 20, 1981, Reagan took the oath. He said, “In this present crisis, government is not the solution to our problem; government is the problem.”[^WG28] That same day, the 52 hostages were released, minutes after he was sworn in.[^w7-10]',
        ],
        visual: { kind: 'quote', citationId: 'WG28' },
        checkId: 'w7-q4',
      },
    ],
    debate: {
      question: 'Did voters turn right in 1980, or turn against Carter?',
      agreed:
        'Reagan won in a landslide of electoral votes, and trust in government and the economy were both low.[^w7-6][^WG30]',
      positions: [
        {
          label: 'A turn to the right',
          claim: 'Conservative movements had been growing for years, and voters chose their message of smaller government.',
          evidence: [
            'Stop ERA and the campaign against the amendment, which ended 3 states short.[^w7-2][^w7-1]',
            'California voters passed Proposition 13 in 1978.[^w7-5]',
            'Reagan said government “is the problem” at his inauguration.[^WG28]',
          ],
        },
        {
          label: 'A vote against Carter',
          claim: 'Voters were angry about the economy and the hostages, and many did not choose Reagan’s ideas.',
          evidence: [
            'Inflation was near 14.5 percent by summer 1980.[^w7-9]',
            'The hostages were still held in Tehran on the day of the debate.[^w7-10]',
            'Only about a quarter of Americans trusted the government.[^WG30]',
          ],
        },
      ],
    },
    evidence: ['WG28', 'WG29', 'WG30', 'WG31'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in the order they happened.',
          items: [
            { label: 'The Senate passes the Equal Rights Amendment', date: 'March 1972' },
            { label: 'California voters pass Proposition 13', date: 'June 1978' },
            { label: 'The Moral Majority is founded', date: 'June 1979' },
            { label: 'Reagan and Carter debate in Cleveland', date: 'October 28, 1980' },
            { label: 'Reagan takes the oath and the hostages are freed', date: 'January 20, 1981' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'In your own words, what happened to the Equal Rights Amendment?',
          starters: ['Congress passed it in', 'Phyllis Schlafly', 'By 1982,'],
          checklist: [
            'Says Congress passed it in 1972',
            'Mentions Schlafly and Stop ERA',
            'Says it fell three states short of the 38 needed',
          ],
          model:
            'Congress passed it in 1972 and sent it to the states. Phyllis Schlafly led a campaign against it called Stop ERA. By 1982, it had 35 of the 38 states it needed.',
        },
        {
          kind: 'explain',
          prompt: 'Why did Reagan win the 1980 election?',
          starters: ['Voters were worried about', 'Reagan asked', 'He also'],
          checklist: [
            'Mentions inflation or the economy',
            'Mentions the hostage crisis or low trust in government',
            'Mentions Reagan’s message about government',
          ],
          model:
            'Voters were worried about inflation near 14.5 percent and the hostages in Iran. Reagan asked if they were better off than four years ago. He also said government was the problem, not the solution.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'WG28',
          intro: 'Read this sentence from President Reagan’s inaugural address of January 20, 1981, then answer the questions.',
          questions: [
            {
              id: 'w7-s1',
              question: 'The excerpt most directly reflects',
              options: [
                'a call for a larger federal role in the economy',
                'a conservative view that government should be smaller',
                'support for the Great Society programs',
                'a call for new limits on campaign money',
              ],
              correctIndex: 1,
              rationale: 'Reagan said government was the problem. That is a conservative argument for a smaller federal role.',
            },
            {
              id: 'w7-s2',
              question: 'Which earlier event best fits the same trend?',
              options: [
                'The War Powers Resolution of 1973',
                'The Camp David Accords of 1978',
                'The passage of Proposition 13 in 1978',
                'The Watergate hearings of 1973',
              ],
              correctIndex: 2,
              rationale: 'Proposition 13 limited property taxes, a sign of the conservative push to cut taxes and government.',
            },
            {
              id: 'w7-s3',
              question: 'The growth of the Moral Majority is best understood as part of',
              options: [
                'the decline of religious involvement in politics',
                'the growth of evangelical political activism',
                'the end of the conflict between liberals and conservatives',
                'the expansion of the civil rights movement',
              ],
              correctIndex: 1,
              rationale: 'The Moral Majority, founded in 1979 by ministers including Jerry Falwell, lobbied Congress on issues of concern to its members (KC-8.3.II.C).',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'WG29',
          intro: 'Answer (a), (b), and (c) using the excerpt from the Carter–Reagan debate of October 28, 1980.',
          parts: [
            {
              label: 'a',
              prompt: 'Briefly describe the question Reagan asks voters in the excerpt.',
              model:
                'Reagan asks voters whether they are better off than they were four years ago.',
            },
            {
              label: 'b',
              prompt: 'Briefly explain ONE economic condition in 1980 that made this question effective.',
              model:
                'Inflation was near 14.5 percent in summer 1980, and unemployment was over 7.5 percent. Many voters felt worse off.',
            },
            {
              label: 'c',
              prompt: 'Briefly explain ONE way conservatives organized in the 1970s before the 1980 election.',
              model:
                'Phyllis Schlafly led Stop ERA against the Equal Rights Amendment. The Moral Majority, founded in 1979, lobbied Congress on issues of concern to its members.',
            },
          ],
        },
        {
          kind: 'leq',
          prompt:
            'Evaluate the extent to which the election of 1980 represented a change in American politics.',
          reasoning: 'Continuity and change',
          scaffold: [
            { label: 'Thesis', hint: 'Take a position on how much 1980 changed politics.' },
            { label: 'Context', hint: 'Describe the growth of conservative movements and low trust in government.' },
            { label: 'Evidence of change', hint: 'Reagan’s 489 electoral votes and his message that government is the problem.' },
            { label: 'Evidence of continuity', hint: 'Voters had been angry about the economy for a decade, and Carter lost partly because of that.' },
            { label: 'Complexity', hint: 'Consider whether voters chose Reagan’s ideas or rejected Carter.' },
          ],
        },
      ],
    },
  },
  landmarkMoment: {
    bannerTitle: 'Government is the problem',
    dateline: 'January 20, 1981',
    location: 'Washington, D.C.',
    quote: 'In this present crisis, government is not the solution to our problem; government is the problem.',
    quoteCitationId: 'WG28',
    quoteSpeaker: 'President Ronald Reagan',
    quoteContext: 'Inaugural address',
  },
  whatHappened: {
    narrative: [
      'In the 1970s, conservatives organized around social issues and taxes. Phyllis Schlafly led a campaign against the Equal Rights Amendment,[^w7-3] California passed Proposition 13,[^w7-5] and the Moral Majority formed in 1979.[^w7-4]',
      'Reagan beat Carter with 489 electoral votes to 49 in 1980.[^w7-6] At his inauguration, he said government was the problem.[^WG28] By then, only about a quarter of Americans trusted the government.[^WG30]',
    ],
    keyEvents: [
      { date: 'Feb 1972', title: 'Stop ERA', detail: 'Phyllis Schlafly attacks the amendment in her newsletter and forms Stop ERA.' },
      { date: 'Mar 22, 1972', title: 'ERA passes the Senate', detail: 'The Senate votes 84 to 8 to send the Equal Rights Amendment to the states.' },
      { date: 'Jun 1978', title: 'Proposition 13', detail: 'California voters limit property taxes.' },
      { date: 'Jun 6, 1979', title: 'Moral Majority', detail: 'Jerry Falwell, Tim LaHaye and other ministers found the group.' },
      { date: 'Oct 28, 1980', title: 'The debate', detail: 'Carter and Reagan debate in Cleveland.' },
      { date: 'Jan 20, 1981', title: 'Reagan takes the oath', detail: 'The 52 hostages are released the same day.' },
    ],
  },
  washington: {
    keyActors: ['Ronald Reagan', 'Phyllis Schlafly', 'Jerry Falwell', 'Tim LaHaye'],
    strategicObjective: 'Shrink the federal government, cut taxes, and defend traditional values.',
    underlyingAssumptions: [
      'Government was the source of the country’s economic problems.[^WG28]',
      'Voters who were angry about taxes and social change could be organized.[^w7-5][^w7-4]',
    ],
    internalDebates: [
      'The sources used here do not describe debates inside the movement.',
    ],
    homeFrontConstraints: [
      'The Equal Rights Amendment had passed Congress, and supporters needed 38 states.[^w7-1]',
    ],
  },
  hanoi: {
    keyActors: ['Jimmy Carter', 'Supporters of the Equal Rights Amendment'],
    strategicObjective: 'Keep the gains of the 1960s and 1970s and use federal power to expand rights.',
    underlyingAssumptions: [
      'The ERA would pass if enough states ratified it before the deadline.[^w7-1]',
      'The federal government could still help solve the country’s problems.',
    ],
    internalDebates: [
      'How to respond to voters angry about inflation and the hostages.[^w7-9]',
    ],
    homeFrontConstraints: [
      'Inflation was near 14.5 percent in summer 1980, and about a quarter of Americans trusted the government.[^w7-9][^WG30]',
    ],
  },
  causalChain: {
    decision: {
      actor: 'Ronald Reagan and conservative organizers',
      action: 'They campaigned on lower taxes, smaller government and traditional values.',
      date: '1978–1980',
    },
    assumption: {
      premise: 'Voters angry about the economy and cultural change would back a conservative message.',
      blindSpot: 'Some of Reagan’s voters were voting against Carter, not for every conservative idea.',
    },
    result: {
      immediate: 'Reagan won 489 electoral votes to Carter’s 49.',
      counterAction: 'Supporters of the ERA saw it fall three states short in 1982.',
    },
    unintendedConsequence:
      'The argument over what government should do grew in the 1970s and continued in the decades after.',
    nextDecision: 'Could Reagan deliver on tax cuts and a stronger America?',
  },
  primaryDocuments: [],
  nextQuestion: {
    question: 'What did Reagan do with his mandate?',
    framing:
      'The next unit follows Reagan’s presidency, tax cuts, a new arms race and the end of the Cold War.',
  },
  citations: [
    CITATION_REGISTRY['w7-1'],
    CITATION_REGISTRY['w7-2'],
    CITATION_REGISTRY['w7-3'],
    CITATION_REGISTRY['w7-4'],
    CITATION_REGISTRY['w7-5'],
    CITATION_REGISTRY['w7-6'],
    CITATION_REGISTRY['w7-8'],
    CITATION_REGISTRY['w7-9'],
    CITATION_REGISTRY['w7-10'],
    CITATION_REGISTRY['WG28'],
    CITATION_REGISTRY['WG29'],
    CITATION_REGISTRY['WG30'],
    CITATION_REGISTRY['WG31'],
    CITATION_REGISTRY['w7-15'],
    CITATION_REGISTRY['w7-16'],
    CITATION_REGISTRY['w7-17'],
  ],
};

export default chapter;
