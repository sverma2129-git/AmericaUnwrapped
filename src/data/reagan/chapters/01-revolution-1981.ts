import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'reagan-revolution',
  number: 1,
  timeframe: '1981',
  leadImageId: 'reagan-assassination-attempt-1981',
  title: 'The Reagan revolution begins',
  subtitle: 'A new plan, a shooting, a strike and a tax cut in one year',
  summary:
    'Ronald Reagan took office in January 1981 and said government was the problem. He asked Congress to cut taxes and spending. In March he was shot and survived. In August he fired striking air traffic controllers and signed a large tax cut. In one year, he made tax cuts the center of his plan and showed he would not back down from a union.',
  isLandmark: true,
  layout: 'layered',
  sideLabels: ['The White House', 'Critics'],
  story: {
    objectives: {
      ah1: [
        'Describe Reagan’s plan for the economy in 1981',
        'Explain what happened on March 30, 1981',
        'Explain why the air traffic controllers’ strike mattered',
      ],
      apush: [
        'Explain the goals of the conservative movement that Reagan led (Topic 9.2)',
        'Explain continuity and change in the role of the federal government from the New Deal to 1981 (Skill 4.A)',
        'Evaluate the purpose and audience of Reagan’s inaugural address (Skill 2.B)',
      ],
    },
    beats: [
      {
        id: 'government-is-the-problem',
        kicker: 'January 20, 1981',
        headline: 'A new direction',
        body: [
          'Ronald Reagan beat Jimmy Carter in 1980. At his inauguration, he gave a short answer to the troubles of the 1970s.',
          '“In this present crisis, government is not the solution to our problem; government is the problem.”[^RG01]',
          'Two weeks later, he told the country the economy was in bad shape. “I regret to say that we’re in the worst economic mess since the Great Depression.”[^RG02]',
        ],
        visual: { kind: 'quote', citationId: 'RG01' },
        checkId: 'r1-q1',
      },
      {
        id: 'the-plan',
        imageId: 'reagan-economic-address-1981',
        kicker: 'February 18, 1981',
        headline: 'The plan',
        body: [
          'Reagan went to Congress with his plan. He wanted less spending on many programs at home. He also asked for a 10 percent cut in income tax rates in each of three years.[^r1-3]',
          'He told Congress not to wait. “We can no longer procrastinate and hope that things will get better.”[^RG03]',
        ],
        checkId: 'r1-q2',
      },
      {
        id: 'shot',
        imageId: 'reagan-assassination-attempt-1981',
        kicker: 'March 30, 1981',
        headline: 'Shots outside a hotel',
        body: [
          'Reagan had been president for 69 days. He had just spoken to a union group at the Washington Hilton. As he left, a man named John Hinckley fired six shots.[^r1-1]',
          'The first bullet hit James Brady, the White House press secretary.[^r1-1] “The sixth bullet hit the limousine and ricocheted into President Reagan.”[^RG06]',
          'The driver took Reagan to George Washington Hospital.[^r1-1]',
        ],
        checkId: 'r1-q3',
      },
      {
        id: 'strike',
        kicker: 'August 1981',
        headline: 'The strike',
        body: [
          'On August 3, air traffic controllers walked off the job. They were federal workers, and their union was called PATCO.[^r1-4]',
          'Reagan gave them a deadline. He said that “if they do not report for work within 48 hours, they have forfeited their jobs and will be terminated.”[^RG04]',
          'Two days later, he fired more than 11,000 of them.[^r1-4] The message reached far past the airports. This president would not back down.',
        ],
        visual: { kind: 'quote', citationId: 'RG04' },
        checkId: 'r1-q4',
      },
      {
        id: 'tax-cut',
        imageId: 'reagan-erta-signing-1981',
        kicker: 'August 13, 1981',
        headline: 'The tax cut',
        body: [
          'Reagan signed the Economic Recovery Tax Act at his ranch in California.[^r1-2]',
          'It was a big change. “In the Economic Recovery Tax Act of 1981 (ERTA), the top individual income tax rate was reduced from 70 percent to 50 percent.”[^RG05]',
          'Supporters said lower rates would help the economy grow. This idea is often called supply-side economics.',
        ],
        visual: { kind: 'consequence' },
        checkId: 'r1-q5',
      },
    ],
    debate: {
      question: 'Was 1981 a revolution?',
      agreed:
        'In 1981, Reagan signed a large tax cut and broke a strike by federal workers.[^r1-2][^r1-4] People still disagree about how deep the change went.',
      positions: [
        {
          label: 'It changed direction',
          claim: 'Reagan broke with the idea that Washington should solve the country’s problems. He moved the whole debate toward lower taxes.',
          evidence: [
            'His inaugural address said government was the problem in that crisis.[^RG01]',
            'The top income tax rate fell from 70 percent to 50 percent.[^RG05]',
          ],
        },
        {
          label: 'It was less than a revolution',
          claim: 'The big programs from the New Deal and the Great Society stayed. Reagan changed taxes and tone more than the shape of government.',
          evidence: [
            'The inaugural line began with the words about the present crisis.[^RG01]',
            'His plan asked for lower spending on some programs, not an end to them all.[^r1-3]',
          ],
        },
      ],
    },
    evidence: ['RG01', 'RG02', 'RG03', 'RG04', 'RG05', 'RG06'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events of 1981 in order.',
          items: [
            { label: 'Reagan takes office', date: 'January 20' },
            { label: 'Reagan asks Congress for a tax cut', date: 'February 18' },
            { label: 'Reagan is shot', date: 'March 30' },
            { label: 'Air traffic controllers go on strike', date: 'August 3' },
            { label: 'Reagan signs the tax cut', date: 'August 13' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'In your own words, what was Reagan’s plan for the economy?',
          starters: ['Reagan wanted', 'He believed that', 'His plan included'],
          checklist: ['Mentions tax cuts', 'Mentions less spending on some programs', 'Says why he thought it would help'],
          model:
            'Reagan wanted to cut income tax rates and spend less on many programs at home. He believed government itself was part of the problem. His plan included a large tax cut that supporters said would help the economy grow.',
        },
        {
          kind: 'explain',
          prompt: 'Why did the PATCO strike matter beyond the airports?',
          starters: ['Reagan told the strikers', 'He then', 'This mattered because'],
          checklist: ['Mentions the 48-hour deadline', 'Says strikers were fired', 'Explains a message to unions or other workers'],
          model:
            'Reagan told the strikers to return within 48 hours or lose their jobs. He then fired more than 11,000 of them. This mattered because it showed other unions and employers that this president would not back down.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'RG01',
          intro: 'Read this sentence from Reagan’s inaugural address, then answer the questions.',
          questions: [
            {
              id: 'r1-s1',
              question: 'Which idea does the sentence challenge most directly?',
              options: [
                'The policy of containing communism abroad',
                'The New Deal belief that government can fix economic troubles',
                'The practice of judicial review by the courts',
                'The two-term limit on presidents',
              ],
              correctIndex: 1,
              rationale: 'Reagan argued that government was part of the problem. New Deal and Great Society programs rested on the opposite idea.',
            },
            {
              id: 'r1-s2',
              question: 'Which development in the 1970s helps explain why many voters accepted this message?',
              options: [
                'Inflation and low trust in government',
                'A long period of steady growth',
                'The end of all military spending',
                'A sharp rise in union membership',
              ],
              correctIndex: 0,
              rationale: 'High inflation, Watergate and the hostage crisis had lowered trust. That made a case against government more appealing.',
            },
            {
              id: 'r1-s3',
              question: 'Which action in 1981 best carried out the idea in the sentence?',
              options: [
                'Creating the Environmental Protection Agency',
                'Passing Medicare and Medicaid',
                'Cutting income tax rates',
                'Imposing wage and price controls',
              ],
              correctIndex: 2,
              rationale: 'The 1981 tax act cut rates. The other choices expanded government’s role, and two of them were done by earlier presidents.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'RG01',
          intro: 'Answer (a), (b), and (c) using the excerpt from Reagan’s inaugural address (1981).',
          parts: [
            { label: 'a', prompt: 'Briefly describe the main argument of the excerpt.', model: 'Reagan argues that government is causing the country’s problems rather than solving them.' },
            { label: 'b', prompt: 'Briefly explain ONE reason this argument appealed to voters around 1980.', model: 'Inflation was high and trust in government had fallen after Vietnam and Watergate, so many voters doubted that Washington could fix things.' },
            { label: 'c', prompt: 'Briefly explain ONE way Reagan acted on this argument in 1981.', model: 'He signed the Economic Recovery Tax Act, which cut the top income tax rate from 70 percent to 50 percent.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which Reagan’s first year changed the role of the federal government in the economy.',
          reasoning: 'Continuity and change',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much changed and give your line of reasoning.' },
            { label: 'Context', hint: 'Describe the New Deal, the Great Society and the stagflation of the 1970s.' },
            { label: 'Evidence of change', hint: 'The tax cut, the spending plan, the PATCO firings.' },
            { label: 'Evidence of continuity', hint: 'Social Security and other large programs went on.' },
            { label: 'Complexity', hint: 'Compare the change in ideas with the change in what government actually did.' },
          ],
        },
      ],
    },
  },
  landmarkMoment: {
    bannerTitle: 'The inaugural address',
    dateline: 'January 20, 1981',
    location: 'Washington, D.C.',
    quote: 'In this present crisis, government is not the solution to our problem; government is the problem.',
    quoteCitationId: 'RG01',
    quoteSpeaker: 'President Ronald Reagan',
    quoteContext: 'His first speech as president',
  },
  featuredDocument: {
    citationId: 'RG04',
    kind: 'Presidential warning',
    stamp: 'August 3, 1981',
    header: [['Place', 'The Rose Garden'], ['Date', 'August 3, 1981'], ['By', 'President Ronald Reagan']],
    note: 'Reagan spoke on the first day of the strike. The words shown give the strikers a deadline.',
    afterBeatId: 'strike',
  },
  whatHappened: {
    narrative: [
      'Reagan took office on January 20, 1981 and set out to cut taxes and spending.[^RG01][^r1-3] He was shot on March 30 and survived.[^r1-1]',
      'In August he fired striking air traffic controllers and signed the Economic Recovery Tax Act.[^r1-4][^r1-2]',
    ],
    keyEvents: [
      { date: 'Jan 20, 1981', title: 'Reagan takes office', detail: 'His inaugural address says government is the problem in the present crisis.' },
      { date: 'Feb 18, 1981', title: 'The economic plan', detail: 'Reagan asks Congress for lower spending and a 10 percent tax rate cut in each of three years.' },
      { date: 'Mar 30, 1981', title: 'The shooting', detail: 'John Hinckley shoots at Reagan outside the Washington Hilton.' },
      { date: 'Aug 3, 1981', title: 'The PATCO strike', detail: 'Air traffic controllers walk out. Reagan sets a 48-hour deadline.' },
      { date: 'Aug 13, 1981', title: 'The tax cut becomes law', detail: 'The Economic Recovery Tax Act lowers income tax rates.' },
    ],
  },
  washington: {
    keyActors: ['Ronald Reagan', 'George H. W. Bush', 'James Brady'],
    strategicObjective: 'Cut taxes and spending, and show that the president would act firmly.',
    underlyingAssumptions: [
      'Government itself was part of the problem.[^RG01]',
      'The country could not afford to wait.[^RG03]',
    ],
    internalDebates: ['How fast and how far to cut tax rates.[^r1-3][^RG05]'],
    homeFrontConstraints: ['The economy was in trouble when Reagan arrived.[^RG02]'],
  },
  hanoi: {
    keyActors: ['PATCO strikers', 'Defenders of social programs', 'Union leaders'],
    strategicObjective: 'Protect programs and workers from deep cuts.',
    underlyingAssumptions: [
      'Cuts to rates would help people with high incomes most.[^RG05]',
      'Federal workers should be able to bargain for better conditions.[^r1-4]',
    ],
    internalDebates: ['Whether striking against the government was worth the risk.[^RG04]'],
    homeFrontConstraints: ['Many voters had just chosen Reagan.'],
  },
  causalChain: {
    decision: { actor: 'Ronald Reagan', action: 'Reagan signed a large cut in income tax rates.', date: 'August 13, 1981' },
    assumption: { premise: 'Lower rates would bring faster growth.', blindSpot: 'Lower rates could also mean less money coming in while spending stayed high.' },
    result: { immediate: 'Tax rates fell, starting in 1981.', counterAction: 'Critics warned of larger deficits.' },
    unintendedConsequence: 'A recession began in mid-1981, and deficits grew in the years that followed.',
    nextDecision: 'Would Reagan stick to his plan when the economy got worse?',
  },
  primaryDocuments: [],
  nextQuestion: {
    question: 'What happened to the economy under Reaganomics?',
    framing: 'The tax cut was law, but a deep recession had already begun. Chapter 2 asks what the plan did to jobs, prices and the debt.',
  },
  citations: [
    CITATION_REGISTRY['RG01'],
    CITATION_REGISTRY['RG02'],
    CITATION_REGISTRY['RG03'],
    CITATION_REGISTRY['RG04'],
    CITATION_REGISTRY['RG05'],
    CITATION_REGISTRY['RG06'],
    CITATION_REGISTRY['r1-1'],
    CITATION_REGISTRY['r1-2'],
    CITATION_REGISTRY['r1-3'],
    CITATION_REGISTRY['r1-4'],
  ],
};

export default chapter;
