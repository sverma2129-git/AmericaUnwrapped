import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'reagan-iran-contra',
  number: 5,
  timeframe: '1984–1992',
  leadImageId: 'tower-report-1987',
  title: 'Iran-Contra',
  subtitle: 'Secret arms sales, hidden money and a president who said he was wrong',
  summary:
    'Congress banned U.S. military support for rebels in Nicaragua, called the contras. At the same time, officials secretly sold weapons to Iran, hoping to free American hostages, and some of the money went to the contras. The story broke in November 1986. Investigations followed, and several officials were charged with crimes.',
  isLandmark: true,
  layout: 'layered',
  sideLabels: ['The White House', 'Congress and investigators'],
  story: {
    objectives: {
      ah1: [
        'Explain what the Iran-Contra affair was',
        'Describe how the secret came out and what happened next',
        'Explain why people saw it as a test of the rule of law',
      ],
      apush: [
        'Explain how Cold War goals shaped policy in Central America and the Middle East (Topic 9.3)',
        'Compare Iran-Contra with Watergate as challenges to presidential power (Skill 5.A)',
        'Evaluate the point of view of the independent counsel’s report (Skill 2.B)',
      ],
    },
    beats: [
      {
        id: 'boland',
        kicker: '1984',
        headline: 'Congress draws a line',
        body: [
          'Nicaragua had a left-wing government, the Sandinistas. Reagan backed the rebels who fought it, called the contras, and praised them as the moral equivalent of the Founding Fathers. Reagan overlooked the contras’ brutal methods. In 1982 the House voted 411 to 0 to bar money for the contras.[^r5-5]',
          'In 1984 Congress went further. The new law, part of the Boland Amendment, barred spy agencies and the Pentagon from spending money on “supporting, directly or indirectly, military or paramilitary operations in Nicaragua”.[^RG24] In short, no help for that war.',
        ],
        visual: { kind: 'quote', citationId: 'RG24' },
        checkId: 'r5-q1',
      },
      {
        id: 'arms',
        kicker: '1985–1986',
        headline: 'Arms for hostages',
        body: [
          'Americans were being held hostage in Lebanon. Officials hoped Iran could help free them, even though Reagan had promised never to make deals with terrorists.[^r5-5]',
          'The independent counsel later described it. “The Iran operation involved efforts in 1985 and 1986 to obtain the release of Americans held hostage in the Middle East through the sale of U.S. weapons to Iran, despite an embargo on such sales.”[^RG25] An embargo is a ban on trade. National security adviser Robert McFarlane and Oliver North, a Marine officer on the White House staff, then sent money from the sales to the contras.[^r5-5]',
        ],
        checkId: 'r5-q2',
      },
      {
        id: 'exposed',
        imageId: 'reagan-iran-contra-address-1986',
        kicker: 'November 1986',
        headline: 'The story breaks',
        body: [
          '“President Reagan’s secret sale of U.S. arms to Iran was reported by a Lebanese publication on November 3.”[^RG28]',
          'On November 13, Reagan spoke on television. He said he had sent only small amounts of defensive weapons to Iran.[^r5-4] About the charge of trading arms for hostages, he said, “Those charges are utterly false.”[^RG26]',
          'Then it got worse. On November 25, the attorney general announced that some of the money from the arms sales had gone to the contras.[^RG29] Reagan said that “this report led me to conclude that I was not fully informed on the nature of one of the activities undertaken in connection with this initiative.”[^RG30]',
        ],
        checkId: 'r5-q3',
      },
      {
        id: 'admission',
        imageId: 'tower-commission-meeting-1987',
        kicker: '1987',
        headline: 'The admission and the hearings',
        body: [
          'Reagan had set up a review board led by former Senator John Tower. It gave him its report in February 1987.[^RG31]',
          'On March 4, Reagan spoke again. “A few months ago I told the American people I did not trade arms for hostages. My heart and my best intentions still tell me that’s true, but the facts and the evidence tell me it is not.”[^RG27]',
          'That summer, Congress held televised hearings.[^r5-1] Oliver North, a Marine officer on the White House national security staff, testified from July 7.[^r5-2]',
        ],
        visual: { kind: 'quote', citationId: 'RG27' },
        checkId: 'r5-q4',
      },
      {
        id: 'aftermath',
        kicker: '1986–1992',
        headline: 'Charges and pardons',
        body: [
          'A special lawyer named Lawrence Walsh looked into it. The work took years. “After Independent Counsel Lawrence E. Walsh’s appointment in December 1986, 14 persons were charged with criminal offenses.” Eleven were found guilty. Two of those rulings were later thrown out.[^RG32]',
          'Some compared the scandal to Watergate, but investigators never proved that Reagan knew money was going to the contras, and talk of impeachment went nowhere.[^r5-5] In December 1992 President George H. W. Bush pardoned six people, including former Defense Secretary Caspar Weinberger.[^r5-3]',
        ],
        visual: { kind: 'consequence' },
        checkId: 'r5-q5',
      },
    ],
    debate: {
      question: 'Was Iran-Contra a president’s failure or a staff gone too far?',
      agreed:
        'Arms were sold to Iran and some of the money went to the contras.[^RG25][^RG29] People still argue about how much Reagan knew.',
      positions: [
        {
          label: 'The staff acted without him',
          claim: 'Reagan did not know about the money to the contras. His mistake was failing to watch what his staff did.',
          evidence: [
            'Reagan said he had not been fully informed about one of the activities.[^RG30]',
            'The attorney general announced the diversion in November 1986.[^RG29]',
          ],
        },
        {
          label: 'The president bears the blame',
          claim: 'The president set the goals and approved the arms sales. A president answers for what his government does.',
          evidence: [
            'Reagan said he authorized the weapons transfers.[^r5-4]',
            'He admitted in March 1987 that the facts showed arms had been traded for hostages.[^RG27]',
          ],
        },
      ],
    },
    evidence: ['RG24', 'RG25', 'RG26', 'RG27', 'RG28', 'RG29', 'RG30', 'RG31', 'RG32'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Congress passes the Boland Amendment', date: '1984' },
            { label: 'The arms sales are reported', date: 'November 3, 1986' },
            { label: 'Reagan denies trading arms for hostages', date: 'November 13, 1986' },
            { label: 'Reagan says the facts show it was true', date: 'March 4, 1987' },
            { label: 'Bush pardons six people', date: 'December 1992' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'In your own words, what was the Iran-Contra affair?',
          starters: ['Officials secretly', 'Some of the money', 'It was a problem because'],
          checklist: ['Mentions arms to Iran', 'Mentions money to the contras', 'Mentions the ban by Congress'],
          model:
            'Officials secretly sold weapons to Iran to try to free hostages. Some of the money went to the contras in Nicaragua. It was a problem because Congress had banned that kind of military support.',
        },
        {
          kind: 'explain',
          prompt: 'How did Reagan’s account change between November 1986 and March 1987?',
          starters: ['At first, Reagan said', 'Later he said', 'This shows'],
          checklist: ['Mentions the denial', 'Mentions the admission'],
          model:
            'At first, Reagan said the charge of trading arms for hostages was false. Later he said the facts and evidence showed it was true. This shows his account changed once more facts came out.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'RG27',
          intro: 'Read this part of Reagan’s March 1987 address, then answer the questions.',
          questions: [
            {
              id: 'r5-s1',
              question: 'What does the speaker admit?',
              options: [
                'He ordered the break-in at a party office',
                'Arms were in fact traded for hostages',
                'He knew of the money sent to the contras',
                'The hostages were never held at all',
              ],
              correctIndex: 1,
              rationale: 'He says the facts show that what he had denied did happen.',
            },
            {
              id: 'r5-s2',
              question: 'Which earlier event led Congress to be watchful of presidential secrecy?',
              options: [
                'Watergate',
                'The Marshall Plan',
                'The Louisiana Purchase',
                'The Scopes trial',
              ],
              correctIndex: 0,
              rationale: 'Watergate led to new oversight laws and a more watchful Congress.',
            },
            {
              id: 'r5-s3',
              question: 'Which law did the money sent to the contras get around?',
              options: [
                'The Voting Rights Act',
                'The Social Security Act',
                'The Taft-Hartley Act',
                'The Boland Amendment',
              ],
              correctIndex: 3,
              rationale: 'The Boland Amendment barred military support in Nicaragua.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'RG25',
          intro: 'Answer (a), (b), and (c) using the excerpt from the independent counsel’s report.',
          parts: [
            { label: 'a', prompt: 'Briefly describe the operation in the excerpt.', model: 'Officials sold U.S. weapons to Iran to try to free American hostages, despite an embargo.' },
            { label: 'b', prompt: 'Briefly explain ONE reason Congress objected to the affair.', model: 'Some of the money went to the contras, although Congress had banned that support.' },
            { label: 'c', prompt: 'Briefly explain ONE similarity or difference with Watergate.', model: 'Both involved secrecy and investigations by Congress. Unlike Nixon, Reagan was not forced from office.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which Iran-Contra showed that the limits placed on presidential power after Watergate worked.',
          reasoning: 'Comparison',
          scaffold: [
            { label: 'Thesis', hint: 'Say how well the limits worked.' },
            { label: 'Context', hint: 'Watergate, the War Powers Resolution and the Church Committee.' },
            { label: 'Evidence they worked', hint: 'Investigations, hearings and criminal charges.' },
            { label: 'Evidence they failed', hint: 'A secret operation got around a law, and pardons followed.' },
            { label: 'Complexity', hint: 'Weigh the exposure against the lack of lasting penalties.' },
          ],
        },
      ],
    },
  },
  landmarkMoment: {
    bannerTitle: 'The admission',
    dateline: 'March 4, 1987',
    location: 'The Oval Office',
    quote:
      'A few months ago I told the American people I did not trade arms for hostages. My heart and my best intentions still tell me that’s true, but the facts and the evidence tell me it is not.',
    quoteCitationId: 'RG27',
    quoteSpeaker: 'President Ronald Reagan',
    quoteContext: 'A televised address after the Tower Commission report',
  },
  featuredDocument: {
    citationId: 'RG24',
    kind: 'Act of Congress',
    stamp: 'Boland Amendment',
    header: [['Passed by', 'Congress'], ['Date', '1984'], ['Copied in', 'A White House counsel memo']],
    note: 'The words shown are one part of a longer sentence that names the agencies covered.',
    afterBeatId: 'boland',
  },
  whatHappened: {
    narrative: [
      'Congress barred military support for the contras in 1984.[^RG24] Officials sold weapons to Iran in 1985 and 1986.[^RG25]',
      'The story broke in November 1986, and Reagan admitted in 1987 that arms had been traded for hostages.[^RG28][^RG27] Walsh brought charges, and Bush later pardoned six people.[^RG32][^r5-3]',
    ],
    keyEvents: [
      { date: '1984', title: 'Boland Amendment', detail: 'Congress bars U.S. support for military operations in Nicaragua.' },
      { date: 'Nov 3, 1986', title: 'Secret exposed', detail: 'A Lebanese publication reports the arms sales.' },
      { date: 'Nov 25, 1986', title: 'The diversion', detail: 'The attorney general says money went to the contras.' },
      { date: 'Mar 4, 1987', title: 'The admission', detail: 'Reagan says the facts show arms were traded for hostages.' },
      { date: 'Dec 24, 1992', title: 'Pardons', detail: 'President Bush pardons six people.' },
    ],
  },
  washington: {
    keyActors: ['Ronald Reagan', 'John Poindexter', 'Oliver North'],
    strategicObjective: 'Free the hostages and keep the contras going.',
    underlyingAssumptions: ['Iran could help free Americans.[^RG25]', 'The work could stay secret.[^r5-4]'],
    internalDebates: ['How much the president should be told.[^RG30]'],
    homeFrontConstraints: ['Congress had banned support for the contras.[^RG24]'],
  },
  hanoi: {
    keyActors: ['Congressional committees', 'Lawrence Walsh', 'The Tower board'],
    strategicObjective: 'Find the facts and hold officials to the law.',
    underlyingAssumptions: ['Secret operations must still obey the law.[^RG24]'],
    internalDebates: ['Whether to grant witnesses protection to testify.'],
    homeFrontConstraints: ['Some convictions were later overturned.[^RG32]'],
  },
  causalChain: {
    decision: { actor: 'The White House', action: 'Officials sold weapons to Iran in secret.', date: '1985–1986' },
    assumption: { premise: 'The sales would bring hostages home and stay hidden.', blindSpot: 'The secret came out within two years.' },
    result: { immediate: 'The story broke in November 1986.', counterAction: 'Investigations by a board, Congress and an independent counsel.' },
    unintendedConsequence: 'The president’s standing and trust in the White House suffered.',
    nextDecision: 'Could Reagan recover and make a deal with the Soviets?',
  },
  primaryDocuments: [],
  nextQuestion: {
    question: 'Who was Mikhail Gorbachev, and why did he matter?',
    framing: 'While the scandal unfolded, a new Soviet leader was changing the Cold War. Chapter 6 turns to Reagan and Gorbachev.',
  },
  citations: [
    CITATION_REGISTRY['RG24'],
    CITATION_REGISTRY['RG25'],
    CITATION_REGISTRY['RG26'],
    CITATION_REGISTRY['RG27'],
    CITATION_REGISTRY['RG28'],
    CITATION_REGISTRY['RG29'],
    CITATION_REGISTRY['RG30'],
    CITATION_REGISTRY['RG31'],
    CITATION_REGISTRY['RG32'],
    CITATION_REGISTRY['r5-1'],
    CITATION_REGISTRY['r5-2'],
    CITATION_REGISTRY['r5-3'],
    CITATION_REGISTRY['r5-4'],
    CITATION_REGISTRY['r5-5'],
  ],
};

export default chapter;
