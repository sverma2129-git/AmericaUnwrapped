import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'watergate-hearings',
  number: 2,
  timeframe: '1973',
  leadImageId: 'watergate-complex-1973',
  title: 'The hearings and the tapes',
  subtitle: 'A Senate committee, a hidden recording system, and a firing on a Saturday night',
  summary:
    'In 1973, the Senate held televised hearings on Watergate. A former White House counsel said the president had approved a cover-up. Then a former aide revealed that Nixon taped his own meetings. Nixon refused to hand over the tapes, and in October he ordered the special prosecutor fired.',
  isLandmark: true,
  layout: 'layered',
  sideLabels: ['The White House', 'The investigators'],
  story: {
    objectives: {
      ah1: [
        'Describe how the Senate hearings brought Watergate to the public',
        'Explain why the tapes mattered, and how they were discovered',
        'Explain what happened on October 20, 1973, and why people reacted strongly',
      ],
      apush: [
        'Explain how the Watergate hearings and the tapes contributed to declining trust in government (KC-8.2.III.E, Topic 8.14)',
        'Explain how Congress, the courts and the press checked presidential power in 1973 (Topic 8.14)',
        'Make a claim and support it with evidence from a primary or secondary source (Skill 2.B)',
      ],
    },
    beats: [
      {
        id: 'senate-committee',
        imageId: 'watergate-complex-1973',
        kicker: 'February–May 1973',
        headline: 'The Senate starts asking',
        body: [
          'Watergate began with a burglary. On June 17, 1972, a security guard called the police, who caught five men planting listening devices in the Democratic Party’s offices at the Watergate building in Washington. One of them worked as a security aide for Nixon’s reelection committee.[^w2-5] Nixon’s campaign advisers had approved the break-in, and Nixon helped cover it up.[^w2-4]',
          'The White House paid the burglars to keep quiet, and Nixon won a landslide that November. But two Washington Post reporters, Bob Woodward and Carl Bernstein, kept finding links between the burglars and the White House.[^w2-5] The burglars went on trial in January 1973.',
          'After the trial, the Senate wanted answers. On February 7, 1973, it voted 77 to 0 to create a special committee to investigate the 1972 campaign.[^w2-1][^w2-2] One branch of government, Congress, was now investigating another, the president’s. Its hearings began on May 17, and television carried them live. Within a month, 97 percent of the public had heard of Watergate, and about two-thirds of them believed Nixon took part in the cover-up.[^w2-1][^w2-2]',
        ],
        visual: {
          kind: 'share',
          title: 'Two of every three who had heard of Watergate thought Nixon was part of the cover-up',
          label: 'Believed Nixon took part',
          remainderLabel: 'Everyone else',
          low: 67,
          high: 67,
          note: 'Share of Americans who had heard of Watergate, one month into the hearings, 1973.',
          citationId: 'w2-1',
        },
        checkId: 'w2-q1',
      },
      {
        id: 'dean',
        kicker: 'June 25, 1973',
        headline: 'A counsel breaks ranks',
        body: [
          'John Dean had been the president’s lawyer in the White House. On June 25 he read a statement to the committee that lasted about seven hours.[^w2-2]',
          'The Senate’s own history sums up what he said. Dean “testified that the president had approved plans to cover up” the White House ties to the break-in.[^WG08] But it was Dean’s word against the president’s. The committee needed proof.',
        ],
        checkId: 'w2-q2',
      },
      {
        id: 'butterfield',
        imageId: 'nixon-haldeman-1972',
        kicker: 'July 16, 1973',
        headline: 'A hidden recording system',
        body: [
          'Alexander Butterfield, a former White House aide, told the committee that the president taped his meetings. He said it in public, during live testimony.[^w2-3]',
          'In the Senate’s words, he “revealed that the president maintained a voice-activated tape recorder system” in rooms around the White House.[^WG07]',
          'Now there might be proof. The committee asked for the tapes. Nixon refused. He claimed executive privilege, the idea that a president may keep some talks with advisers secret, and said the separation of powers protected him.[^w2-1]',
        ],
        visual: { kind: 'quote', citationId: 'WG07' },
        checkId: 'w2-q3',
      },
      {
        id: 'saturday',
        kicker: 'August–October 1973',
        headline: 'A firing on a Saturday night',
        body: [
          'The committee sued for the tapes on August 9. Archibald Cox, the special prosecutor, wanted them too. On August 29, Judge Sirica ordered nine tapes handed over.[^w2-1][^w2-2]',
          'Cox would not settle for less than the full tapes. So on Saturday, October 20, Nixon ordered Attorney General Elliot Richardson to fire Cox. Richardson refused and resigned. His deputy, William Ruckelshaus, refused and resigned. Solicitor General Robert Bork then fired Cox.[^w2-4]',
          'The night became known as the Saturday Night Massacre. It made Nixon look like he was hiding something. Three days later, members of the House introduced more than a dozen resolutions calling for an impeachment inquiry.[^w2-4]',
        ],
        visual: { kind: 'consequence' },
        checkId: 'w2-q4',
      },
    ],
    debate: {
      question: 'Who deserves the most credit for exposing Watergate?',
      agreed:
        'No one acted alone. Reporters kept asking questions, a judge pushed for evidence, and a Senate committee put the story on television.[^w2-1][^w2-1] The argument is about which of them made the difference.',
      positions: [
        {
          label: 'The press',
          claim: 'Two reporters kept the story alive when the White House called it nothing.',
          evidence: [
            'Bob Woodward and Carl Bernstein of the Washington Post kept asking how the burglars were tied to Nixon’s campaign.[^w2-1]',
            'The White House denied any link to the break-in.[^w2-1]',
          ],
        },
        {
          label: 'The courts',
          claim: 'A judge and a special prosecutor forced the evidence into the open.',
          evidence: [
            'Judge John Sirica ran the 1973 trial.[^w2-1]',
            'On August 29, 1973, he ordered nine tapes handed over.[^w2-2]',
          ],
        },
        {
          label: 'Congress',
          claim: 'The televised hearings turned a story into a national event, and revealed the tapes.',
          evidence: [
            'The Senate voted 77 to 0 to investigate.[^w2-2]',
            'Within a month of the hearings, two thirds of those who had heard of Watergate believed Nixon took part.[^w2-1]',
            'Butterfield revealed the taping system in front of the cameras.[^w2-3]',
          ],
        },
      ],
    },
    evidence: ['WG07', 'WG08'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in the order they happened.',
          items: [
            { label: 'The Senate votes to investigate the 1972 campaign', date: 'February 1973' },
            { label: 'John Dean says the president approved a cover-up', date: 'June 1973' },
            { label: 'Alexander Butterfield reveals the taping system', date: 'July 1973' },
            { label: 'Spiro Agnew resigns as vice president', date: 'October 10, 1973' },
            { label: 'Nixon has special prosecutor Archibald Cox fired', date: 'October 20, 1973' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'In your own words, why did the discovery of the tapes change the Watergate investigation?',
          starters: ['Before the tapes,', 'Butterfield revealed', 'This changed things because'],
          checklist: [
            'Says it was Dean’s word against the president’s',
            'Explains that Butterfield revealed the taping system',
            'Explains that a recording could settle who was telling the truth',
          ],
          model:
            'Before the tapes, it was John Dean’s word against the president’s. Butterfield revealed that Nixon recorded his meetings. This changed things because a recording could show who was telling the truth.',
        },
        {
          kind: 'explain',
          prompt: 'Why did Nixon’s firing of Cox on October 20, 1973, make so many people angry?',
          starters: ['Nixon ordered', 'Richardson and Ruckelshaus', 'People were angry because'],
          checklist: [
            'Says Cox was the special prosecutor who wanted the tapes',
            'Says the attorney general and his deputy resigned instead of firing him',
            'Connects the firing to the idea that Nixon was hiding something',
          ],
          model:
            'Nixon ordered Cox, the special prosecutor, fired because Cox wanted the tapes. Richardson and Ruckelshaus resigned instead of doing it. People were angry because it looked like the president was getting rid of the man investigating him.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'WG08',
          intro: 'Read this sentence from the U.S. Senate’s history of the Watergate Committee, then answer the questions.',
          questions: [
            {
              id: 'w2-s1',
              question: 'The testimony described in the excerpt was important mainly because it',
              options: [
                'came from a person who worked inside the White House',
                'proved that the burglars were paid by the CIA',
                'showed that Nixon had won the 1972 election unfairly',
                'persuaded Nixon to resign right away',
              ],
              correctIndex: 0,
              rationale:
                'Dean had been the president’s own counsel. His account tied the president to the cover-up, though his word alone was not proof.',
            },
            {
              id: 'w2-s2',
              question: 'Which later event made it possible to check Dean’s account against a recording?',
              options: [
                'The ratification of the Twenty-Fifth Amendment',
                'Butterfield’s revelation of the White House taping system',
                'The Pentagon Papers decision of 1971',
                'Nixon’s landslide in the 1972 election',
              ],
              correctIndex: 1,
              rationale:
                'On July 16, 1973, Butterfield told the committee about the taping system. Recordings could confirm or contradict what witnesses said.',
            },
            {
              id: 'w2-s3',
              question: 'The Watergate hearings are best understood as an example of',
              options: [
                'the Supreme Court limiting congressional power',
                'executive agencies growing without oversight',
                'Congress using its investigative power to check the president',
                'states resisting federal authority',
              ],
              correctIndex: 2,
              rationale:
                'The Senate created a committee, held public hearings and sued for the tapes. This is a check on the executive branch.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'WG07',
          intro: 'Answer (a), (b), and (c) using the excerpt from the Senate’s history of the Watergate Committee.',
          parts: [
            {
              label: 'a',
              prompt: 'Briefly describe what Butterfield revealed.',
              model:
                'Butterfield revealed that President Nixon had a voice-activated tape recorder system that recorded conversations in the White House.',
            },
            {
              label: 'b',
              prompt: 'Briefly explain ONE reason the committee wanted the tapes.',
              model:
                'The witnesses disagreed about what the president knew. The tapes could show what was actually said, so they could settle the question.',
            },
            {
              label: 'c',
              prompt: 'Briefly explain ONE way Congress or the courts challenged the president’s power in 1973.',
              model:
                'The Senate committee sued for the tapes, and Judge Sirica ordered nine tapes turned over. Both pushed back on Nixon’s claim that executive privilege kept the tapes private.',
            },
          ],
        },
        {
          kind: 'leq',
          prompt:
            'Evaluate the extent to which Congress, the courts, and the press were effective checks on presidential power in the Watergate scandal from 1972 to 1974.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Take a position on which check mattered most, or whether they worked together.' },
            { label: 'Context', hint: 'Describe the growth of presidential power in the Cold War and the credibility gap over Vietnam.' },
            { label: 'Evidence for Congress', hint: 'The 1973 Senate hearings and Butterfield’s revelation.' },
            { label: 'Evidence for the courts and press', hint: 'Judge Sirica’s order for the tapes, and the reporting of the Washington Post.' },
            { label: 'Complexity', hint: 'Show where each check had limits, such as Nixon’s refusal to hand over the tapes and the firing of Cox.' },
          ],
        },
      ],
    },
  },
  landmarkMoment: {
    bannerTitle: 'The hidden system',
    dateline: 'July 16, 1973',
    location: 'Washington, D.C.',
    quote: 'revealed that the president maintained a voice-activated tape recorder system',
    quoteCitationId: 'WG07',
    quoteSpeaker: 'U.S. Senate Historical Office, on Alexander Butterfield’s testimony',
    quoteContext: 'How the Senate’s history describes the day the taping system became public',
  },
  whatHappened: {
    narrative: [
      'In February 1973 the Senate voted 77 to 0 to investigate the 1972 campaign.[^w2-2] Televised hearings began in May, and within a month most Americans had heard of Watergate.[^w2-1] On June 25, John Dean told the committee that the president had approved a cover-up.[^WG08]',
      'On July 16, Alexander Butterfield revealed that Nixon taped his own meetings.[^WG07] Nixon refused to give up the tapes.[^w2-1] On October 20, he had the special prosecutor fired, and his attorney general and deputy attorney general resigned.[^w2-4]',
    ],
    keyEvents: [
      { date: 'Feb 7, 1973', title: 'The Senate investigates', detail: 'The Senate votes 77 to 0 to create a special committee on the 1972 campaign.' },
      { date: 'May 17, 1973', title: 'The hearings open', detail: 'The Watergate Committee begins hearings, and television carries them.' },
      { date: 'June 25, 1973', title: 'Dean testifies', detail: 'The former White House counsel gives a seven-hour opening statement.' },
      { date: 'July 16, 1973', title: 'The tapes revealed', detail: 'Alexander Butterfield tells the committee that Nixon taped his meetings.' },
      { date: 'Aug 29, 1973', title: 'Sirica’s order', detail: 'Judge John Sirica orders nine tapes handed over.' },
      { date: 'Oct 10, 1973', title: 'Agnew resigns', detail: 'The vice president resigns after pleading no contest to tax evasion.' },
      { date: 'Oct 20, 1973', title: 'The Saturday Night Massacre', detail: 'Nixon has Cox fired. Richardson and Ruckelshaus resign.' },
    ],
  },
  washington: {
    keyActors: ['Richard Nixon', 'H. R. Haldeman', 'John Ehrlichman', 'Alexander Haig'],
    strategicObjective: 'Keep the tapes private and stay in office.',
    underlyingAssumptions: [
      'The presidency had a right to keep its private conversations private, even from Congress and the courts.[^w2-1]',
      'If the tapes stayed secret, Dean’s account would be only his word against the president’s.',
    ],
    internalDebates: [
      'Whether to give up some tapes to calm the pressure, or hold all of them back.',
    ],
    homeFrontConstraints: [
      'Within a month of the hearings, most Americans who had heard of Watergate believed Nixon took part in the cover-up.[^w2-1]',
    ],
  },
  hanoi: {
    keyActors: ['Sam Ervin', 'Archibald Cox', 'John Dean', 'Alexander Butterfield'],
    strategicObjective: 'Find out what the president knew, and get the evidence to prove it.',
    underlyingAssumptions: [
      'Public hearings would put pressure on the White House that private questioning could not.',
      'A recording would settle what witnesses disagreed about.',
    ],
    internalDebates: [
      'Whether to go to court for the tapes, or wait for the White House to hand them over.',
    ],
    homeFrontConstraints: [
      'Nixon still held the power to remove the special prosecutor, as October 20 showed.[^w2-4]',
    ],
  },
  causalChain: {
    decision: {
      actor: 'Richard Nixon',
      action: 'Nixon refused to hand over the tapes and, on October 20, ordered the special prosecutor fired.',
      date: 'July–October 1973',
    },
    assumption: {
      premise: 'The president could protect himself by controlling who investigated him.',
      blindSpot: 'Firing the prosecutor looked like hiding something, and it did not erase the tapes or the court orders.',
    },
    result: {
      immediate: 'Richardson and Ruckelshaus resigned, and Cox was fired.',
      counterAction: 'The House began to consider impeachment, and a new special prosecutor took over.',
    },
    unintendedConsequence:
      'The firing turned doubt into anger. Many people who had waited for the evidence now believed the president had something to hide.',
    nextDecision: 'Would the courts make the president hand the tapes over?',
  },
  primaryDocuments: [],
  nextQuestion: {
    question: 'Could the country force a president to hand over his tapes?',
    framing:
      'In 1974, the House voted to consider impeachment and the Supreme Court took up the case. Nixon’s answer would decide whether anyone, even a president, was bound by the same law.',
  },
  citations: [
    CITATION_REGISTRY['w2-1'],
    CITATION_REGISTRY['w2-2'],
    CITATION_REGISTRY['w2-3'],
    CITATION_REGISTRY['w2-4'],
    CITATION_REGISTRY['WG07'],
    CITATION_REGISTRY['WG08'],
    CITATION_REGISTRY['w2-5'],
  ],
};

export default chapter;
