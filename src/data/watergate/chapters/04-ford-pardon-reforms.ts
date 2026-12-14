import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'watergate-ford-reforms',
  number: 4,
  timeframe: '1974–1977',
  leadImageId: 'ford-pardon-signing-1974',
  title: 'Ford, the pardon and the reforms',
  subtitle: 'A pardon, new limits on presidential power, and a vote in 1976',
  summary:
    'Gerald Ford became president on August 9, 1974, and a month later he pardoned Richard Nixon. Congress passed laws to limit presidential power and to clean up campaign money, and the Church Committee exposed abuses by intelligence agencies. In 1976, Jimmy Carter beat Ford. Trust in government stayed low.',
  isLandmark: true,
  layout: 'layered',
  sideLabels: ['Ford’s White House', 'Congress'],
  story: {
    objectives: {
      ah1: [
        'Explain why Ford pardoned Nixon, and why people disagreed about it',
        'Describe the reforms Congress passed after Watergate',
        'Explain why Carter won the 1976 election',
      ],
      apush: [
        'Explain how Watergate led to new limits on the executive branch (Topics 8.8 and 8.14, KC-8.1.II.C.ii)',
        'Explain continuity and change in public trust in government from the 1960s to the 1970s (KC-8.2.III.E, Skill 4.A)',
        'Evaluate the purpose and audience of Ford’s statement on the pardon (Skill 2.B)',
      ],
    },
    beats: [
      {
        id: 'ford-takes-over',
        imageId: 'ford-oath-burger-1974',
        kicker: 'August 9, 1974',
        headline: 'A new president',
        body: [
          'Gerald Ford took the oath of office on August 9, 1974. Chief Justice Burger gave the oath, and Ford spoke in the East Room.[^w4-9] He had become vice president when Nixon named him after Spiro Agnew resigned.',
          'His first words as president were “My fellow Americans, our long national nightmare is over.”[^WG17]',
        ],
        visual: { kind: 'quote', citationId: 'WG17' },
        checkId: 'w4-q1',
      },
      {
        id: 'pardon',
        imageId: 'ford-pardon-signing-1974',
        kicker: 'September 8, 1974',
        headline: 'The pardon',
        body: [
          'A month later, on September 8, Ford signed Proclamation 4311. It gave Nixon “a full, free, and absolute pardon” for any federal offense he “may have committed” from January 20, 1969 through August 9, 1974.[^w4-1]',
          'Nixon had not been charged with any crime. Ford’s proclamation said a fair trial “could not fairly begin until a year or more has elapsed.”[^WG15] Ford told the country the decision was a matter of conscience. “As a man, my first consideration is to be true to my own convictions and my own conscience.”[^WG16]',
          'Nixon would never face a trial or have to admit what he had done.[^w4-1] That fall, Democrats won big gains in the congressional elections, and the pardon would follow Ford into 1976.[^w4-10]',
        ],
        checkId: 'w4-q2',
      },
      {
        id: 'reforms',
        kicker: '1973–1978',
        headline: 'Congress pushes back',
        body: [
          'Congress had begun to act before the pardon. The War Powers Resolution, enacted on November 7, 1973, says the president must report to Congress within 48 hours of sending troops into hostilities.[^WG19] After 60 days, the troops must come home unless Congress approves.[^w4-3]',
          'In January 1975, the Senate voted 82 to 4 to create a committee under Senator Frank Church to look into the CIA, the FBI and the NSA. It reported in 1976 that “there is no inherent constitutional authority for the President or any intelligence agency to violate the law”.[^w4-2][^WG18]',
          'Two laws dealt with money and ethics. The 1974 amendments to the Federal Election Campaign Act set limits on campaign donations and created the Federal Election Commission.[^w4-4] The Ethics in Government Act of 1978 set up financial disclosure for senior officials.[^w4-5]',
        ],
        visual: { kind: 'consequence' },
        checkId: 'w4-q3',
      },
      {
        id: 'election-1976',
        kicker: '1976',
        headline: 'An outsider wins',
        body: [
          'In 1976 Ford ran for a full term. Jimmy Carter, a former governor of Georgia, ran as an outsider. He was a peanut farmer, a Navy veteran and a Southern Baptist, and he ran more on his own honesty than on any big issue. His clean image stood in sharp contrast to Nixon.[^w4-10]',
          'Carter won a close race, 297 electoral votes to Ford’s 240.[^w4-6][^w4-10] Trust had fallen far. In 1964, 77 percent of Americans told pollsters they trusted the government in Washington most of the time. By December 1974, it was 36 percent.[^w4-7]',
        ],
        visual: {
          kind: 'share',
          title: 'By late 1974, about one in three Americans trusted the government',
          label: 'Trusted it most of the time',
          remainderLabel: 'Did not',
          low: 36,
          high: 36,
          note: 'Share who trusted the government in Washington to do what is right just about always or most of the time, December 1974.',
          citationId: 'w4-7',
        },
        checkId: 'w4-q4',
      },
    ],
    debate: {
      question: 'Was the pardon the right call?',
      agreed:
        'Ford pardoned Nixon on September 8, 1974, and the pardon covered offenses Nixon “may have committed” from January 1969 through August 1974.[^w4-1] People still disagree about whether it was right.',
      positions: [
        {
          label: 'It helped the country move on',
          claim: 'A trial would have kept Watergate in the news for years. The country needed to turn to other problems.',
          evidence: [
            'The proclamation said a fair trial could not begin for “a year or more”.[^WG15]',
            'Ford said his first consideration was “to be true to my own convictions and my own conscience.”[^WG16]',
          ],
        },
        {
          label: 'It let a president avoid a trial',
          claim: 'No one had decided whether Nixon was guilty. The pardon skipped that step and told Americans the law could look the other way for a president.',
          evidence: [
            'Nixon had not been charged, and the pardon covered offenses he “may have committed”.[^w4-1]',
            'In December 1974, 36 percent trusted the government, down from 77 percent in 1964.[^w4-7]',
          ],
        },
      ],
    },
    evidence: ['WG14', 'WG15', 'WG16', 'WG17', 'WG18', 'WG19'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in the order they happened.',
          items: [
            { label: 'Congress enacts the War Powers Resolution', date: 'November 1973' },
            { label: 'Gerald Ford becomes president', date: 'August 9, 1974' },
            { label: 'Ford pardons Richard Nixon', date: 'September 8, 1974' },
            { label: 'The Senate creates the Church Committee', date: 'January 1975' },
            { label: 'Jimmy Carter defeats Ford', date: 'November 1976' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'In your own words, why did Ford say he pardoned Nixon?',
          starters: ['Ford said', 'He argued that a trial', 'He called it'],
          checklist: [
            'Says a trial could not begin fairly for a year or more',
            'Mentions his conscience',
            'Notes that Nixon had not been charged',
          ],
          model:
            'Ford said a trial could not fairly begin for a year or more. He argued that it was a matter of his own conscience. Nixon had not been charged with any crime.',
        },
        {
          kind: 'explain',
          prompt: 'Name two ways Congress tried to limit the president after Watergate.',
          starters: ['One way was', 'Another way was', 'These laws mattered because'],
          checklist: [
            'Names two laws or committees, such as the War Powers Resolution, the Church Committee, the Federal Election Campaign Act or the Ethics in Government Act',
            'Says what each one limited',
          ],
          model:
            'One way was the War Powers Resolution, which made the president report to Congress within 48 hours of sending troops into hostilities. Another way was the Church Committee, which investigated abuses by the CIA, the FBI and the NSA. These laws mattered because they set limits on what presidents and agencies could do in secret.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'WG15',
          intro: 'Read this sentence from Proclamation 4311, then answer the questions.',
          questions: [
            {
              id: 'w4-s1',
              question: 'Which argument does this sentence make for the pardon?',
              options: [
                'Nixon was innocent of all charges',
                'A fair trial would take too long to start',
                'Congress had asked for the pardon',
                'The Supreme Court had approved it',
              ],
              correctIndex: 1,
              rationale: 'The sentence says a fair trial could not begin for a year or more. It does not say Nixon was innocent.',
            },
            {
              id: 'w4-s2',
              question: 'Critics of the pardon most likely argued that it',
              options: [
                'gave Congress too much power over foreign policy',
                'broke the War Powers Resolution',
                'let Nixon avoid a trial for acts he had not been charged with',
                'ended the Watergate Committee’s hearings',
              ],
              correctIndex: 2,
              rationale: 'The proclamation covered offenses Nixon “may have committed.” Critics said that meant no court would ever decide.',
            },
            {
              id: 'w4-s3',
              question: 'Which event is the best example of Congress limiting executive power in the same period?',
              options: [
                'The War Powers Resolution of 1973',
                'The Gulf of Tonkin Resolution of 1964',
                'The Pentagon Papers decision of 1971',
                'The election of Jimmy Carter in 1976',
              ],
              correctIndex: 0,
              rationale: 'The War Powers Resolution made the president report to Congress and set a 60-day limit. The Gulf of Tonkin Resolution gave the president wide power.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'WG19',
          intro: 'Answer (a), (b), and (c) using the excerpt from the War Powers Resolution (1973).',
          parts: [
            {
              label: 'a',
              prompt: 'Briefly describe what the excerpt requires the president to do.',
              model:
                'It requires the president to report in writing to the Speaker of the House and the president pro tempore of the Senate within 48 hours.',
            },
            {
              label: 'b',
              prompt: 'Briefly explain ONE reason Congress passed the War Powers Resolution in 1973.',
              model:
                'Many in Congress believed presidents had used the Gulf of Tonkin Resolution to wage war in Vietnam without a declaration. They wanted a check on the president’s power to send troops abroad.',
            },
            {
              label: 'c',
              prompt: 'Briefly explain ONE other way Congress limited executive power after Watergate.',
              model:
                'The Church Committee investigated abuses by the CIA, FBI and NSA, and the Senate created a permanent committee on intelligence. The Ethics in Government Act of 1978 required financial disclosure by senior officials.',
            },
          ],
        },
        {
          kind: 'leq',
          prompt:
            'Evaluate the extent to which the Watergate scandal and its aftermath changed the relationship between the federal government and the American people from 1974 to 1980.',
          reasoning: 'Continuity and change',
          scaffold: [
            { label: 'Thesis', hint: 'Take a position on how much changed, with your line of reasoning.' },
            { label: 'Context', hint: 'Describe the credibility gap over Vietnam and the growth of presidential power in the 1960s.' },
            { label: 'Evidence of change', hint: 'For example, the pardon, the Church Committee, the War Powers Resolution, and the Ethics in Government Act.' },
            { label: 'Evidence of continuity', hint: 'For example, presidents kept wide power in foreign policy, and trust stayed low in 1980.' },
            { label: 'Complexity', hint: 'Weigh the reforms against the way many Americans stayed doubtful.' },
          ],
        },
      ],
    },
  },
  landmarkMoment: {
    bannerTitle: 'The pardon',
    dateline: 'September 8, 1974',
    location: 'The Oval Office, the White House',
    quote: 'As a man, my first consideration is to be true to my own convictions and my own conscience.',
    quoteCitationId: 'WG16',
    quoteSpeaker: 'President Gerald Ford',
    quoteContext: 'Remarks announcing his decision to pardon Richard Nixon',
  },
  featuredDocument: {
    citationId: 'WG14',
    kind: 'Presidential proclamation',
    stamp: 'Proclamation 4311',
    header: [['Place', 'The White House'], ['Date', 'September 8, 1974'], ['By', 'President Gerald Ford']],
    note: 'The proclamation also gives reasons. One is that a trial could cost the nation the calm it had regained. The words shown are the part that grants the pardon.',
    afterBeatId: 'pardon',
  },
  whatHappened: {
    narrative: [
      'Gerald Ford took the oath on August 9, 1974, and pardoned Richard Nixon on September 8.[^WG14] Congress responded with new limits on the president. The War Powers Resolution of 1973 made the president report to Congress when troops went into hostilities.[^WG19]',
      'The Church Committee reported on abuses by intelligence agencies in 1976.[^w4-2] Campaign finance and ethics laws followed in 1974 and 1978.[^w4-4][^w4-5] Carter beat Ford in 1976.[^w4-6]',
    ],
    keyEvents: [
      { date: 'Nov 7, 1973', title: 'War Powers Resolution', detail: 'Congress requires the president to report to it within 48 hours of sending troops into hostilities.' },
      { date: 'Aug 9, 1974', title: 'Ford takes the oath', detail: 'Gerald Ford becomes the 38th president.' },
      { date: 'Sep 8, 1974', title: 'The pardon', detail: 'Ford pardons Nixon for any federal offenses from 1969 to 1974.' },
      { date: 'Oct 15, 1974', title: 'Campaign finance law', detail: 'The Federal Election Campaign Act amendments set limits and create the FEC.' },
      { date: 'Jan 1975', title: 'The Church Committee', detail: 'The Senate votes 82 to 4 to investigate the CIA, FBI and NSA.' },
      { date: 'Oct 26, 1978', title: 'Ethics in Government Act', detail: 'The law sets up financial disclosure and the Office of Government Ethics.' },
    ],
  },
  washington: {
    keyActors: ['Gerald Ford', 'Alexander Haig', 'Nelson Rockefeller'],
    strategicObjective: 'Close the Nixon chapter and let the country turn to other problems.',
    underlyingAssumptions: [
      'A trial of a former president would divide the country for a year or more.[^WG15]',
      'Americans would accept a pardon as an act of conscience.[^WG16]',
    ],
    internalDebates: [
      'Whether a pardon should wait until Nixon was charged and tried.',
    ],
    homeFrontConstraints: [
      'Trust in government was already low, at 36 percent in December 1974.[^w4-7]',
    ],
  },
  hanoi: {
    keyActors: ['Frank Church', 'John Tower', 'Members of Congress'],
    strategicObjective: 'Bring the executive branch back under the law and the Constitution.',
    underlyingAssumptions: [
      'No president or agency has “inherent constitutional authority” to break the law.[^WG18]',
      'Reporting rules and open investigations would hold the executive to account.[^WG19]',
    ],
    internalDebates: [
      'How far limits should go. The Senate created the Church Committee on a vote of 82 to 4.[^w4-2]',
    ],
    homeFrontConstraints: [
      'Voters expected quick results, but the reforms took years to put in place.[^w4-4][^w4-5]',
    ],
  },
  causalChain: {
    decision: {
      actor: 'Gerald Ford',
      action: 'Ford pardoned Nixon for any federal offenses he “may have committed” from 1969 to 1974.',
      date: 'September 8, 1974',
    },
    assumption: {
      premise: 'The pardon would let the country put Watergate behind it.',
      blindSpot: 'Many Americans saw it as a deal that kept Nixon from facing a court.',
    },
    result: {
      immediate: 'Congress went ahead with its own reforms.',
      counterAction: 'The Church Committee, the War Powers Resolution and the new election and ethics laws.',
    },
    unintendedConsequence:
      'Carter ran in 1976 as an outsider and beat Ford. Trust in Washington stayed low.',
    nextDecision: 'Could Carter fix a government people no longer trusted, with the economy in trouble?',
  },
  primaryDocuments: [],
  nextQuestion: {
    question: 'What happened to the American economy in the 1970s?',
    framing:
      'While Congress reformed the presidency, oil prices rose and inflation climbed. Chapter 5 asks why Americans waited in gas lines and why prices kept rising.',
  },
  citations: [
    CITATION_REGISTRY['w4-1'],
    CITATION_REGISTRY['w4-2'],
    CITATION_REGISTRY['w4-3'],
    CITATION_REGISTRY['w4-4'],
    CITATION_REGISTRY['w4-5'],
    CITATION_REGISTRY['w4-6'],
    CITATION_REGISTRY['w4-7'],
    CITATION_REGISTRY['w4-9'],
    CITATION_REGISTRY['WG14'],
    CITATION_REGISTRY['WG15'],
    CITATION_REGISTRY['WG16'],
    CITATION_REGISTRY['WG17'],
    CITATION_REGISTRY['WG18'],
    CITATION_REGISTRY['WG19'],
    CITATION_REGISTRY['w4-10'],
  ],
};

export default chapter;
