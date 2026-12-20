import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'watergate-break-in',
  number: 1,
  timeframe: '1972',
  leadImageId: 'watergate-complex-1973',
  title: 'The break-in',
  subtitle: 'Five men caught at the Watergate, and what the president did six days later',
  summary:
    'Early on June 17, 1972, police arrested five men inside the Democratic National Committee offices at the Watergate. A phone number in one burglar’s address book led to the White House. Six days later, President Nixon approved a plan to have the CIA ask the FBI to stop. He denied any White House role and won reelection in a landslide.',
  isLandmark: true,
  layout: 'layered',
  sideLabels: ['The White House', 'The investigators'],
  story: {
    objectives: {
      ah1: [
        'Describe what happened at the Watergate on June 17, 1972',
        'Explain how investigators connected the burglars to the White House',
        'Explain what Nixon approved on June 23, 1972, and why it mattered',
      ],
      apush: [
        'Explain the causes of the Watergate scandal and the cover-up that followed (Topic 8.14)',
        'Explain how Watergate added to the decline of public trust in government in the 1970s (KC-8.2.III.E)',
        'Explain the purpose and audience of two sources: Nixon’s private words on June 23 and his public words on August 29 (Skill 2.B)',
      ],
    },
    beats: [
      {
        id: 'china',
        kicker: '1972',
        headline: 'Nixon goes to China',
        body: [
          'Before the scandal, Nixon was best known for his foreign policy. He and his national security adviser, Henry Kissinger, pursued détente, an easing of Cold War tensions. China and the Soviet Union had become rivals, and Nixon tried to improve relations with both to strengthen the U.S. position against each.[^w1-12][^w1-11]',
          'In February 1972 Nixon became the first U.S. president to visit Communist China while in office. He met Mao Zedong, and the two governments issued the Shanghai Communiqué, which led to formal relations in 1979.[^w1-11] Later that year Nixon became the first president since Franklin Roosevelt to visit the Soviet Union. The two sides signed the Anti-Ballistic Missile Treaty and SALT I, which capped the number of long-range missiles each could build.[^w1-12][^w1-13]',
        ],
        checkId: 'w1-q10',
      },
      {
        id: 'earth-day',
        kicker: '1970',
        headline: 'Earth Day and clean air',
        body: [
          'On April 22, 1970, some 20 million Americans took part in the first Earth Day at colleges, schools and towns across the country. Senator Gaylord Nelson of Wisconsin came up with the idea after a huge oil spill off Santa Barbara, California, in 1969.[^w1-14]',
          'Nixon answered the new mood. That year he proposed the Environmental Protection Agency, which opened in December, and signed a stronger Clean Air Act that called for cutting car exhaust. He also created OSHA to prevent injuries and deaths on the job. Environmentalists still faulted him for holding back billions of dollars Congress had set aside for clean air.[^w1-15][^w1-16]',
        ],
        checkId: 'w1-q11',
      },
      {
        id: 'the-team',
        imageId: 'chapstick-microphones-1972',
        kicker: 'May 1972',
        headline: 'A spy team tied to the president',
        body: [
          'In 1972, President Richard Nixon was running for a second term. Howard Hunt, a consultant who worked at the White House, and G. Gordon Liddy led a secret team.[^w1-6]',
          'Hunt brought in four Cuban exiles from Miami. A fifth man, James McCord, helped run security for Nixon’s reelection committee. He had once worked for the CIA.[^w1-1]',
          'Over Memorial Day weekend, the team got into the Democratic National Committee’s offices at the Watergate. They photographed files and bugged the phones.[^w1-1]',
        ],
      },
      {
        id: 'june-17',
        imageId: 'guard-log-1972',
        kicker: 'June 17, 1972',
        headline: 'Tape on a door',
        body: [
          'Weeks later, the team went back in. A security guard named Frank Wills found tape holding back the bolt of a door that should have been locked. He called the police.[^w1-1] His logbook records the call at 1:47 a.m.[^w1-7]',
          'Police caught five men inside the Democratic offices. They carried more than $3,500 in cash and electronic spying gear.[^w1-2]',
        ],
        checkId: 'w1-q1',
      },
      {
        id: 'address-book',
        imageId: 'barker-address-book-1972',
        kicker: 'June 18, 1972',
        headline: 'A White House phone number',
        body: [
          'The next day, an address book turned up in a room at the Watergate Hotel. It belonged to Bernard Barker, one of the men arrested.',
          'One entry read HH, for Howard Hunt. Under it was a number marked WH. It was a White House line. Within hours of the arrests, the FBI could link the break-in to the White House.[^w1-4]',
        ],
        checkId: 'w1-q2',
      },
      {
        id: 'june-23',
        imageId: 'nixon-haldeman-1972',
        kicker: 'June 23, 1972',
        headline: 'The president steps in',
        body: [
          'Six days after the arrests, Nixon met with his chief of staff, H. R. Haldeman, in the Oval Office. A hidden system recorded what they said.[^w1-5]',
          'Haldeman warned that the FBI was tracing the burglars’ money through a bank.[^WG01] His plan was to have the CIA tell the FBI to stay out of it.[^WG02] Nixon agreed.[^WG03]',
          'Nixon told Haldeman what to say to the CIA. The case could open up the Bay of Pigs, the failed 1961 invasion of Cuba by CIA-trained exiles,[^w1-10] so the FBI should go no further.[^WG05]',
        ],
        visual: { kind: 'quote', citationId: 'WG04' },
        checkId: 'w1-q3',
      },
      {
        id: 'landslide',
        kicker: 'August–November 1972',
        headline: 'A denial, then a landslide',
        body: [
          'In public, the White House denied any link to the break-in.[^w1-2] On August 29, Nixon told reporters that his lawyer, John Dean, had looked into it. No one working for him now, Nixon said, was involved.[^WG06]',
          'In November, Nixon won 61 percent of the popular vote.[^w1-1] He won 520 electoral votes. His opponent, George McGovern, carried only Massachusetts and Washington, D.C.[^w1-3]',
        ],
        visual: {
          kind: 'share',
          title: 'Nixon won about three of every five votes',
          label: 'Nixon',
          remainderLabel: 'Everyone else',
          low: 61,
          high: 61,
          note: 'Share of the popular vote, November 1972.',
          citationId: 'w1-1',
        },
        checkId: 'w1-q4',
      },
      {
        id: 'trial',
        kicker: 'January 1973',
        headline: 'Seven men go on trial',
        body: [
          'In January 1973, the five men caught at the Watergate went on trial with Hunt and Liddy. Judge John Sirica ran the trial.[^w1-2]',
          'Hunt and four of the burglars pleaded guilty. Liddy and McCord would not cooperate, and a jury convicted them.[^w1-1] The big question was still open: who had sent them? The June 23 tape stayed secret until August 1974.[^w1-9]',
        ],
        visual: { kind: 'consequence' },
        checkId: 'w1-q5',
      },
    ],
    debate: {
      question: 'Was Watergate about Nixon, or about the presidency?',
      agreed:
        'The record settles the basics. A team tied to the White House and Nixon’s campaign ran the break-in, and six days later Nixon approved a plan to slow the FBI.[^WG03] People who study Watergate still argue about what it shows.',
      positions: [
        {
          label: 'Nixon’s own choices',
          claim: 'The scandal came from Nixon and the people he picked. He joined the cover-up himself, and then lied about it in public.',
          evidence: [
            'On the June 23 tape, Nixon approves the plan and tells Haldeman to play it tough.[^WG04]',
            'Ten weeks later he told reporters that no one working for him was involved.[^WG06]',
            'Hunt kept spying gear in his White House office safe.[^w1-6]',
          ],
        },
        {
          label: 'A presidency grown too powerful',
          claim: 'Cold War presidents had secret agencies at their command. Nixon reached for one of them to protect himself.',
          evidence: [
            'McCord had worked for the CIA.[^w1-1]',
            'The plan was to have the CIA tell the FBI to stop.[^WG02]',
            'Nixon’s cover story pointed to the Bay of Pigs, a secret CIA operation.[^WG05]',
          ],
        },
      ],
    },
    evidence: ['WG01', 'WG02', 'WG03', 'WG04', 'WG05', 'WG06'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in the order they happened.',
          items: [
            { label: 'The team bugs the Democrats’ phones', date: 'May 1972' },
            { label: 'Police arrest five men at the Watergate', date: 'June 17, 1972' },
            { label: 'Nixon approves the plan to stop the FBI', date: 'June 23, 1972' },
            { label: 'Nixon tells reporters no one on his staff was involved', date: 'August 29, 1972' },
            { label: 'Nixon wins reelection', date: 'November 1972' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'In your own words, how did investigators connect the burglars to the White House?',
          starters: ['After the arrests,', 'One clue was', 'This mattered because'],
          checklist: [
            'Names Barker’s address book',
            'Explains the HH entry and the White House number',
            'Notes that the link came within hours of the arrests',
          ],
          model:
            'After the arrests, investigators found Bernard Barker’s address book in a Watergate Hotel room. One clue was the entry HH, for Howard Hunt, with a White House phone number under it. This mattered because it tied the break-in to the White House within hours.',
        },
        {
          kind: 'explain',
          prompt: 'Why was the June 23 meeting more serious than the burglary itself?',
          starters: ['On June 23,', 'Nixon agreed to', 'This was serious because'],
          checklist: [
            'Says the FBI was tracing the money',
            'Explains the plan to use the CIA to stop the FBI',
            'Notes that the president himself approved it',
            'Connects it to Nixon’s public denial',
          ],
          model:
            'On June 23, Haldeman told Nixon the FBI was tracing the burglars’ money. Nixon agreed to have the CIA ask the FBI to stop. This was serious because the president himself joined the cover-up, and then told the public no one on his staff was involved.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'WG06',
          intro: 'Read Nixon’s answer to a reporter, then answer the questions.',
          questions: [
            {
              id: 'w1-s1',
              question: 'Nixon’s statement was most likely intended to',
              options: [
                'announce that a special prosecutor would take over the case',
                'reassure voters before the election that his staff was not involved',
                'ask Congress to open its own investigation of the break-in',
                'admit that his campaign had paid for the Watergate burglars',
              ],
              correctIndex: 1,
              rationale:
                'He spoke ten weeks before the election, answering a question about a special prosecutor. His goal was to show the White House had nothing to hide.',
            },
            {
              id: 'w1-s2',
              question: 'Which source, made public later, most directly contradicted this statement?',
              options: [
                'The Pentagon Papers, published by newspapers in June 1971',
                'The War Powers Resolution, passed over Nixon’s veto in 1973',
                'The recording of Nixon’s June 23, 1972 meeting with Haldeman',
                'The Gulf of Tonkin Resolution, passed by Congress in 1964',
              ],
              correctIndex: 2,
              rationale:
                'On the June 23 tape, Nixon approves a plan to stop the FBI. That was two months before he said no one working for him was involved.',
            },
            {
              id: 'w1-s3',
              question: 'Revelations about statements like this one contributed most directly to',
              options: [
                'falling public trust in the federal government in the 1970s',
                'the rapid growth of the federal government’s social programs',
                'a new consensus between liberals and conservatives on policy',
                'wider support for sending U.S. troops to fight in Southeast Asia',
              ],
              correctIndex: 0,
              rationale:
                'The AP framework names political scandals among the reasons public trust in government fell in the 1970s (KC-8.2.III.E).',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'WG03',
          intro: 'Answer (a), (b), and (c) using the excerpt from the June 23, 1972 recording.',
          parts: [
            {
              label: 'a',
              prompt: 'Briefly describe the plan Haldeman and Nixon discuss in the excerpt.',
              model:
                'Haldeman proposes that he and Ehrlichman call in the CIA’s leaders so that the CIA will get the FBI to stop investigating the money behind the break-in. Nixon approves.',
            },
            {
              label: 'b',
              prompt: 'Briefly explain ONE reason this recording is more useful than Nixon’s public statements as evidence of his role.',
              model:
                'The speakers did not expect the public to hear them, so the tape shows what Nixon actually approved. His August 29 statement was made to reporters before an election, when he had reason to deny any link.',
            },
            {
              label: 'c',
              prompt: 'Briefly explain ONE way the Watergate scandal affected American politics in the 1970s.',
              model:
                'It weakened Americans’ trust in government. When the tapes showed the president had covered up a crime, many people stopped believing what their leaders told them, and Nixon resigned in 1974.',
            },
          ],
        },
        {
          kind: 'leq',
          prompt:
            'Evaluate the extent to which the Watergate scandal changed Americans’ trust in the federal government in the period from 1972 to 1980.',
          reasoning: 'Continuity and change',
          scaffold: [
            { label: 'Thesis', hint: 'Take a position on how much Watergate changed trust, with your line of reasoning in one or two sentences.' },
            { label: 'Context', hint: 'Describe what had already shaken trust before 1972, such as the credibility gap over Vietnam and the Pentagon Papers.' },
            { label: 'Evidence of change', hint: 'For example, the June 23 tape, Nixon’s public denials, the 1973 Senate hearings, and Nixon’s resignation in 1974.' },
            { label: 'Evidence of continuity', hint: 'For example, Nixon’s landslide in November 1972, months after the arrests.' },
            { label: 'Complexity', hint: 'Weigh Watergate against other causes the framework names, such as economic problems and foreign policy crises.' },
          ],
        },
      ],
    },
  },
  landmarkMoment: {
    bannerTitle: 'The June 23 tape',
    dateline: 'June 23, 1972',
    location: 'The Oval Office, the White House',
    quote: 'Good. Good deal! Play it tough. That’s the way they play it and that’s the way we are going to play it.',
    quoteCitationId: 'WG04',
    quoteSpeaker: 'President Richard Nixon',
    quoteContext: 'Recorded meeting with his chief of staff, H. R. Haldeman',
  },
  featuredDocument: {
    citationId: 'WG03',
    kind: 'Tape transcript',
    stamp: 'Watergate trial exhibit 01',
    header: [['Place', 'The Oval Office'], ['Date', 'June 23, 1972'], ['Who', 'President Nixon and H. R. Haldeman']],
    note: 'A hidden system recorded this meeting. Helms and Walters were the CIA’s director and deputy director; Ehrlichman was Nixon’s domestic policy adviser. The transcript was prepared for the Watergate trials. Nixon released it in August 1974.',
    afterBeatId: 'june-23',
  },
  whatHappened: {
    narrative: [
      'In May 1972, a team led by Howard Hunt and G. Gordon Liddy broke into the Democratic National Committee offices at the Watergate and bugged the phones.[^w1-1] On June 17, a security guard found a taped door, and police arrested five men inside.[^w1-1] An address book found the next day held a White House phone number.[^w1-4]',
      'On June 23, Nixon approved a plan to have the CIA ask the FBI to stop investigating.[^WG03] In public he denied any White House role,[^WG06] and in November he won 49 states.[^w1-3] In January 1973, five of the seven men on trial pleaded guilty and two were convicted.[^w1-2]',
    ],
    keyEvents: [
      { date: 'May 1972', title: 'The first entry', detail: 'Over Memorial Day weekend, the team photographs files and bugs phones in the Democrats’ offices.' },
      { date: 'June 17, 1972', title: 'Five men arrested', detail: 'A guard finds a taped door, and police catch five men inside the Democratic offices.' },
      { date: 'June 18, 1972', title: 'A White House number', detail: 'A burglar’s address book lists Howard Hunt with a White House phone number.' },
      { date: 'June 23, 1972', title: 'The CIA plan', detail: 'Nixon approves a plan to have the CIA ask the FBI to stop.' },
      { date: 'Aug 29, 1972', title: 'Nixon’s denial', detail: 'Nixon tells reporters that no one working for him was involved.' },
      { date: 'Nov 1972', title: 'A landslide', detail: 'Nixon wins 49 states and 61 percent of the vote.' },
    ],
  },
  washington: {
    keyActors: ['Richard Nixon', 'H. R. Haldeman', 'John Mitchell', 'John Dean'],
    strategicObjective:
      'Win a second term in 1972, and keep the break-in from being traced to the president’s staff and campaign.',
    underlyingAssumptions: [
      'The FBI would back off if the CIA said the case touched its secret work.[^WG02]',
      'Voters would not punish Nixon for a burglary no one could tie to him.',
    ],
    internalDebates: [
      'Nixon asked whether his campaign chairman, John Mitchell, had known about the plan. Haldeman thought he had, without knowing the details.[^w1-8]',
      'Haldeman worried that every extra person asked to stay quiet made the cover-up harder to keep.[^WG03]',
    ],
    homeFrontConstraints: ['The election was less than five months away.'],
  },
  hanoi: {
    keyActors: ['Frank Wills', 'Judge John Sirica', 'Bob Woodward', 'Carl Bernstein'],
    strategicObjective: 'Find out who sent the burglars and who paid them.',
    underlyingAssumptions: [
      'Money leaves a trail: a check could be traced through a bank to the people behind it.[^WG01]',
      'The burglars’ address books and cash were clues worth following.[^w1-4]',
    ],
    internalDebates: [
      'According to Haldeman, FBI agents first weighed two theories: a White House operation, or a CIA operation with the Cubans.[^w1-8]',
    ],
    homeFrontConstraints: [
      'Two Washington Post reporters, Bob Woodward and Carl Bernstein, kept asking how the burglars were tied to Nixon’s campaign.[^w1-2]',
    ],
  },
  causalChain: {
    decision: {
      actor: 'Richard Nixon and H. R. Haldeman',
      action: 'Nixon approved a plan to have the CIA ask the FBI to stop tracing the burglars’ money.',
      date: 'June 23, 1972',
    },
    assumption: {
      premise: 'Keeping the FBI away from the money would keep the break-in from reaching the White House before the election.',
      blindSpot: 'The meeting was being recorded. The tape could prove that the president himself had joined the cover-up.',
    },
    result: {
      immediate: 'Nixon won reelection in November 1972 in a landslide.',
      counterAction: 'Reporters, a federal judge and soon the Senate kept asking who had sent the burglars.',
    },
    unintendedConsequence:
      'The cover-up became a bigger crime than the burglary. When the June 23 tape came out in 1974, it cost Nixon his presidency.',
    nextDecision: 'When the Senate opened televised hearings in May 1973, would the truth come out?',
  },
  primaryDocuments: [],
  nextQuestion: {
    question: 'How did investigators get to the truth?',
    framing:
      'In 1973, a Senate committee held hearings on live television. Within a month, two of every three Americans who had heard of Watergate believed Nixon took part in the cover-up.',
  },
  citations: [
    CITATION_REGISTRY['w1-1'],
    CITATION_REGISTRY['w1-2'],
    CITATION_REGISTRY['w1-3'],
    CITATION_REGISTRY['w1-4'],
    CITATION_REGISTRY['w1-5'],
    CITATION_REGISTRY['w1-6'],
    CITATION_REGISTRY['w1-7'],
    CITATION_REGISTRY['w1-8'],
    CITATION_REGISTRY['w1-9'],
    CITATION_REGISTRY['w1-10'],
    CITATION_REGISTRY['w1-11'],
    CITATION_REGISTRY['w1-12'],
    CITATION_REGISTRY['w1-13'],
    CITATION_REGISTRY['w1-14'],
    CITATION_REGISTRY['w1-15'],
    CITATION_REGISTRY['w1-16'],
  ],
};

export default chapter;
