import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'watergate-resignation',
  number: 3,
  timeframe: '1974',
  leadImageId: 'nixon-transcripts-1974',
  title: 'Nixon resigns',
  subtitle: 'The Supreme Court, the House, and the first resignation of a president',
  summary:
    'In July 1974, the Supreme Court ruled that Nixon had to hand over his tapes. The House Judiciary Committee voted to recommend impeachment. On August 5, Nixon released a tape that contradicted his earlier statements. On August 9, he resigned, and Gerald Ford became president.',
  isLandmark: true,
  layout: 'layered',
  sideLabels: ['The White House', 'The investigators'],
  story: {
    objectives: {
      ah1: [
        'Explain what the Supreme Court decided in United States v. Nixon',
        'Describe how the House Judiciary Committee voted on impeachment',
        'Explain why Nixon resigned on August 9, 1974',
      ],
      apush: [
        'Explain how the Supreme Court’s decision and the impeachment process limited presidential power (Topic 8.14)',
        'Explain how Watergate contributed to declining trust in government (KC-8.2.III.E)',
        'Identify the cause and effect between the release of the June 23 tape and Nixon’s resignation (Skill 3.B)',
      ],
    },
    beats: [
      {
        id: 'supreme-court',
        imageId: 'nixon-transcripts-1974',
        kicker: 'July 24, 1974',
        headline: 'The Court says no',
        body: [
          'Nixon still would not give up the tapes. He cited executive privilege and the separation of powers.[^w3-2][^w3-8] The case, United States v. Nixon, went to the Supreme Court, which heard arguments on July 8, 1974.[^w3-1]',
          'On July 24 the Court ruled against him. Chief Justice Warren Burger wrote the opinion.[^w3-1] The Court’s own summary says neither the separation of powers nor the need for confidentiality “can sustain an absolute unqualified presidential privilege of immunity from judicial process under all circumstances.”[^WG10] The president had to hand over evidence needed in a criminal trial.[^w3-1]',
        ],
        visual: { kind: 'quote', citationId: 'WG10' },
        checkId: 'w3-q1',
      },
      {
        id: 'impeachment',
        kicker: 'July 27–30, 1974',
        headline: 'The committee votes',
        body: [
          'While the Court weighed the case, the House Judiciary Committee was weighing impeachment. On July 27 the committee approved a first article, for obstruction of justice. The vote was 27 to 11.[^w3-3][^w3-4][^w3-8]',
          'Two more articles followed on July 29 and 30, for abuse of power and for contempt of Congress.[^w3-3] The first article says Nixon “has prevented, obstructed, and impeded the administration of justice” and then lists how.[^WG13]',
        ],
        checkId: 'w3-q2',
      },
      {
        id: 'smoking-gun',
        imageId: 'nixon-haldeman-1972',
        kicker: 'August 5, 1974',
        headline: 'The tape from June 23',
        body: [
          'Now Nixon had to obey the Court. On August 5 he made public the transcripts of three conversations with his chief of staff, H. R. Haldeman, on June 23, 1972.[^w3-6]',
          'He admitted what they showed. “This process has made it clear that portions of the tapes of these June 23 conversations are at variance with certain of my previous statements.”[^WG11] At variance means they did not match.',
          'The June 23 tape was the one where Nixon agreed to have the CIA stop the FBI investigation. As Chapter 1 showed, it caught the president joining the cover-up six days after the break-in.',
        ],
        visual: { kind: 'quote', citationId: 'WG11' },
        checkId: 'w3-q3',
      },
      {
        id: 'resignation',
        imageId: 'ford-east-room-1974',
        kicker: 'August 8–9, 1974',
        headline: 'The first president to resign',
        body: [
          'On August 7, Senators Hugh Scott and Barry Goldwater and Representative John Rhodes met Nixon in the Oval Office.[^w3-5] The next night he spoke to the country.',
          'He said he no longer had enough support in Congress to keep going. “Therefore, I shall resign the Presidency effective at noon tomorrow.”[^WG12] He became the first and only president to resign.[^w3-8]',
          'On August 9 Chief Justice Burger swore in Gerald Ford.[^w3-7] The full House never voted on impeachment, because Nixon had already resigned.[^w3-3] Nixon left public life without ever publicly apologizing or facing charges.[^w3-8]',
        ],
        visual: { kind: 'consequence' },
        checkId: 'w3-q4',
      },
    ],
    debate: {
      question: 'Was the system a success or a close call?',
      agreed:
        'The president left office without a war or a coup. The Court ruled against him, a House committee voted to impeach him, and he resigned.[^w3-1][^w3-3] People disagree about what that shows.',
      positions: [
        {
          label: 'The system worked',
          claim: 'Congress, the courts and the press did their jobs, and the law applied to the president like anyone else.',
          evidence: [
            'The Supreme Court ruled that a president cannot claim an absolute privilege against a criminal trial.[^WG10]',
            'The Judiciary Committee voted for articles of impeachment.[^w3-4]',
            'Nixon left office, and Ford took the oath that same day.[^w3-7]',
          ],
        },
        {
          label: 'A close call',
          claim: 'It took luck. Without the tapes there would have been no proof, and the Saturday Night Massacre showed how a president could try to stop an investigation.',
          evidence: [
            'Nixon refused to hand over the tapes until the Court ordered him to.[^w3-2]',
            'He admitted only on August 5 that the June 23 tapes conflicted with his statements.[^WG11]',
            'The full House never voted on impeachment.[^w3-3]',
          ],
        },
      ],
    },
    evidence: ['WG10', 'WG11', 'WG12', 'WG13'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in the order they happened.',
          items: [
            { label: 'The Supreme Court rules that Nixon must hand over the tapes', date: 'July 24, 1974' },
            { label: 'The House Judiciary Committee recommends an article of impeachment', date: 'July 27, 1974' },
            { label: 'Nixon releases the June 23 tape transcripts', date: 'August 5, 1974' },
            { label: 'Nixon announces he will resign', date: 'August 8, 1974' },
            { label: 'Gerald Ford is sworn in as president', date: 'August 9, 1974' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'In your own words, what did the Supreme Court decide in United States v. Nixon?',
          starters: ['Nixon argued that', 'The Court ruled that', 'This mattered because'],
          checklist: [
            'Says Nixon claimed executive privilege',
            'Says the Court ruled that privilege could not be absolute',
            'Connects the ruling to the tapes and the criminal trial',
          ],
          model:
            'Nixon argued that executive privilege let him keep the tapes private. The Court ruled that the privilege could not be absolute. This mattered because he then had to hand over evidence for a criminal trial.',
        },
        {
          kind: 'explain',
          prompt: 'Why did Nixon resign on August 9, 1974?',
          starters: ['The Court had', 'The June 23 tape showed', 'Nixon said he no longer had'],
          checklist: [
            'Mentions the Supreme Court order',
            'Mentions the June 23 tape',
            'Mentions the loss of support in Congress',
          ],
          model:
            'The Court had ordered him to hand over the tapes. The June 23 tape showed he had joined the cover-up. Nixon said he no longer had a strong enough political base in Congress.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'WG11',
          intro: 'Read this sentence from Nixon’s statement of August 5, 1974, then answer the questions.',
          questions: [
            {
              id: 'w3-s1',
              question: 'Which event most directly led Nixon to release the transcripts mentioned in the excerpt?',
              options: [
                'The Senate’s vote to create the Watergate Committee',
                'The Supreme Court’s decision in United States v. Nixon',
                'The Saturday Night Massacre of October 1973',
                'The election of 1972',
              ],
              correctIndex: 1,
              rationale:
                'The Court ruled on July 24 that Nixon had to turn over the tapes. Twelve days later, he released the June 23 transcripts.',
            },
            {
              id: 'w3-s2',
              question: 'Nixon’s phrase “at variance with certain of my previous statements” is best understood as',
              options: [
                'a promise to testify before the House',
                'a denial that the tapes were real',
                'a defense of executive privilege',
                'an admission that the tapes contradicted what he had said',
              ],
              correctIndex: 3,
              rationale:
                'The tapes showed Nixon had joined the cover-up soon after the break-in. His public statements had denied this.',
            },
            {
              id: 'w3-s3',
              question: 'The events of 1973–1974 contributed most directly to',
              options: [
                'declining public trust in government',
                'more support for the Great Society programs',
                'a new consensus on foreign policy',
                'a stronger Republican majority in Congress',
              ],
              correctIndex: 0,
              rationale:
                'The AP framework names political scandals among the causes of lost trust in government in the 1970s (KC-8.2.III.E).',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'WG10',
          intro: 'Answer (a), (b), and (c) using the excerpt from the syllabus of United States v. Nixon (1974).',
          parts: [
            {
              label: 'a',
              prompt: 'Briefly describe the argument Nixon made that the Court rejected.',
              model:
                'Nixon argued that executive privilege and the need for confidential talks gave a president an absolute right to keep his tapes private from a court.',
            },
            {
              label: 'b',
              prompt: 'Briefly explain ONE way the decision limited presidential power.',
              model:
                'It held that the president is not immune from judicial process in every case. A president had to hand over evidence needed in a criminal trial.',
            },
            {
              label: 'c',
              prompt: 'Briefly explain ONE effect of Nixon’s resignation on American politics.',
              model:
                'It weakened trust in government. Many Americans saw proof that a president had abused his power, and Gerald Ford became president.',
            },
          ],
        },
        {
          kind: 'leq',
          prompt:
            'Evaluate the extent to which the Watergate scandal led to a change in the balance of power between the executive and legislative branches from 1973 to 1978.',
          reasoning: 'Continuity and change',
          scaffold: [
            { label: 'Thesis', hint: 'Take a position on how much the balance of power changed, with your line of reasoning.' },
            { label: 'Context', hint: 'Describe the growth of executive power in the Cold War, such as the Gulf of Tonkin Resolution.' },
            { label: 'Evidence of change', hint: 'For example, United States v. Nixon, the articles of impeachment, and the War Powers Resolution (see Chapter 4).' },
            { label: 'Evidence of continuity', hint: 'For example, presidents kept wide power over foreign policy and secret agencies.' },
            { label: 'Complexity', hint: 'Weigh the lasting reforms against the way trust in all institutions fell.' },
          ],
        },
      ],
    },
  },
  landmarkMoment: {
    bannerTitle: 'The resignation',
    dateline: 'August 8, 1974',
    location: 'The Oval Office, the White House',
    quote: 'Therefore, I shall resign the Presidency effective at noon tomorrow.',
    quoteCitationId: 'WG12',
    quoteSpeaker: 'President Richard Nixon',
    quoteContext: 'Address to the nation, 9:01 p.m.',
  },
  featuredDocument: {
    citationId: 'WG13',
    kind: 'Article of impeachment',
    stamp: 'House Judiciary Committee',
    header: [['Place', 'The House Judiciary Committee'], ['Date', 'July 27, 1974'], ['Vote', '27 to 11']],
    note: 'Article I charged Nixon with obstruction of justice. The words shown are part of one sentence. The committee approved two more articles on July 29 and 30. The full House never voted on any of them.',
    afterBeatId: 'impeachment',
  },
  whatHappened: {
    narrative: [
      'On July 24, 1974, the Supreme Court ruled that Nixon had to hand over his tapes.[^w3-1] On July 27, the House Judiciary Committee voted 27 to 11 for a first article of impeachment. Two more followed.[^w3-3][^w3-4]',
      'On August 5, Nixon released the June 23 transcripts and admitted they were at variance with his earlier statements.[^WG11] He announced his resignation on August 8 and left office at noon on August 9. Gerald Ford took the oath.[^WG12][^w3-7]',
    ],
    keyEvents: [
      { date: 'Jul 24, 1974', title: 'United States v. Nixon', detail: 'The Supreme Court rules that Nixon must hand over his tapes.' },
      { date: 'Jul 27, 1974', title: 'Article I', detail: 'The House Judiciary Committee votes 27 to 11 for an article charging obstruction of justice.' },
      { date: 'Jul 29–30, 1974', title: 'Two more articles', detail: 'The committee adopts articles for abuse of power and contempt of Congress.' },
      { date: 'Aug 5, 1974', title: 'The June 23 tape', detail: 'Nixon makes public three conversations with Haldeman from June 23, 1972.' },
      { date: 'Aug 8, 1974', title: 'The announcement', detail: 'Nixon says he will resign at noon the next day.' },
      { date: 'Aug 9, 1974', title: 'Ford takes the oath', detail: 'Nixon leaves office and Gerald Ford is sworn in as the 38th president.' },
    ],
  },
  washington: {
    keyActors: ['Richard Nixon', 'Alexander Haig', 'Hugh Scott', 'Barry Goldwater'],
    strategicObjective: 'Hold on to the presidency, and then leave in a way that protects his place in history.',
    underlyingAssumptions: [
      'The Court might accept an absolute executive privilege.[^w3-2]',
      'Nixon’s support in Congress would hold, even after the tapes came out.',
    ],
    internalDebates: [
      'Whether to fight the House vote in the Senate trial, or to resign.[^w3-5]',
    ],
    homeFrontConstraints: [
      'Nixon said he no longer had a strong enough political base in Congress.[^w3-5]',
    ],
  },
  hanoi: {
    keyActors: ['Peter Rodino', 'Leon Jaworski', 'Warren Burger', 'Judge John Sirica'],
    strategicObjective: 'Get the evidence, and decide whether the president had committed impeachable offenses.',
    underlyingAssumptions: [
      'Under the Constitution, no one is above the law.[^w3-1]',
      'The House could act on evidence, without waiting for a verdict at trial.',
    ],
    internalDebates: [
      'Which charges to bring. The committee settled on obstruction of justice, abuse of power and contempt of Congress.[^w3-3]',
    ],
    homeFrontConstraints: [
      'The committee’s Republicans and Democrats had to vote together, or the articles would look partisan.[^w3-4]',
    ],
  },
  causalChain: {
    decision: {
      actor: 'Richard Nixon',
      action: 'Nixon withheld the tapes and claimed absolute executive privilege.',
      date: '1973–1974',
    },
    assumption: {
      premise: 'The Court would back him, and Congress would not vote to remove him.',
      blindSpot: 'The tapes themselves contained the proof, and the Court ruled nine months after the Saturday Night Massacre that he must hand them over.',
    },
    result: {
      immediate: 'The Court ordered the tapes released, and the committee voted for impeachment.',
      counterAction: 'Nixon released the June 23 transcripts on August 5 and resigned on August 9.',
    },
    unintendedConsequence:
      'The first resignation of a president ended Nixon’s presidency, but it also left many Americans doubting their leaders.',
    nextDecision: 'Would Ford pardon Nixon, or let the courts decide?',
  },
  primaryDocuments: [],
  nextQuestion: {
    question: 'Did the country heal, or just move on?',
    framing:
      'One month after taking office, Ford pardoned Nixon. Congress then passed reforms to rein in the presidency. Chapter 4 asks whether those steps rebuilt trust.',
  },
  citations: [
    CITATION_REGISTRY['w3-1'],
    CITATION_REGISTRY['w3-2'],
    CITATION_REGISTRY['w3-3'],
    CITATION_REGISTRY['w3-4'],
    CITATION_REGISTRY['w3-5'],
    CITATION_REGISTRY['w3-6'],
    CITATION_REGISTRY['w3-7'],
    CITATION_REGISTRY['WG10'],
    CITATION_REGISTRY['WG11'],
    CITATION_REGISTRY['WG12'],
    CITATION_REGISTRY['WG13'],
    CITATION_REGISTRY['w3-8'],
  ],
};

export default chapter;
