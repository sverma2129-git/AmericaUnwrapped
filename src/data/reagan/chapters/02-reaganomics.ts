import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'reagan-reaganomics',
  number: 2,
  timeframe: '1981–1986',
  leadImageId: 'reagan-volcker-1981',
  title: 'Recession, recovery and debt',
  subtitle: 'Jobs fell and prices cooled, while the national debt grew',
  summary:
    'A deep recession began in mid-1981, and unemployment reached nearly 11 percent late in 1982. The Federal Reserve fought inflation, which fell sharply. The economy then recovered. Taxes were cut again in 1986. The government spent much more than it took in, and the national debt grew about three times as large between 1981 and 1989.',
  isLandmark: false,
  layout: 'layered',
  sideLabels: ['The Federal Reserve', 'The budget'],
  story: {
    objectives: {
      ah1: [
        'Describe the 1981–82 recession and how inflation changed',
        'Explain why the national debt grew in the 1980s',
        'Explain what the Tax Reform Act of 1986 did',
      ],
      apush: [
        'Explain the causes and effects of economic policy under Reagan (Topic 9.2)',
        'Explain continuity and change in the federal budget from 1980 to 1989 (Skill 4.A)',
        'Use numbers as evidence for an argument about Reaganomics (Skill 6.D)',
      ],
    },
    beats: [
      {
        id: 'inflation',
        imageId: 'reagan-volcker-1981',
        kicker: '1979–1982',
        headline: 'The war on inflation',
        body: [
          'Prices had been rising fast. “By the summer of 1980, inflation was near 14.5 percent, and unemployment was over 7.5 percent.”[^RG09]',
          'Paul Volcker had become head of the Federal Reserve in August 1979, partly because he wanted to beat inflation.[^r2-4] The Fed kept interest rates high, and in June 1981 they passed 20 percent.[^r2-5] Borrowing money to buy a house, a car or a farm became very costly.',
        ],
        checkId: 'r2-q1',
      },
      {
        id: 'recession',
        kicker: '1981–1982',
        headline: 'A deep recession',
        body: [
          'A recession began in mid-1981. Factories and stores cut workers. Congress, following Reagan’s lead, also cut spending on food stamps and welfare for poor families.[^r2-5]',
          'It was the worst job market in decades. Historians at the Fed note that “the nearly 11 percent unemployment rate reached late in 1982 remains the apex of the post-World War II era”.[^RG07] Apex means highest point. At the same time, prices cooled. “By October 1982, inflation had fallen to 5 percent and long-run interest rates began to decline.”[^RG08]',
          'Voters blamed the president. In the 1982 elections Democrats gained 26 seats in the House, and Reagan agreed to take back $98 billion of his tax cuts.[^r2-5]',
        ],
        visual: { kind: 'quote', citationId: 'RG08' },
        checkId: 'r2-q2',
      },
      {
        id: 'debt',
        kicker: '1981–1989',
        headline: 'Red ink',
        body: [
          'A deficit is what happens when the government spends more than it takes in. Each deficit adds to the debt. Reagan had cut taxes and, at the same time, asked Congress for far more military spending. Congress approved both. The economist Arthur Laffer had predicted that lower tax rates would cause so much growth that the government would collect more money, not less. Instead, the debt grew fast.[^r2-5]',
          'The deficit was 2.6 percent of the whole economy in 1981. It peaked at 6.0 percent in 1983.[^r2-2] The gross federal debt went from about $995 billion in 1981 to about $2.87 trillion in 1989.[^r2-1] Much of the debt of the year 2000 was built up in the 1980s.[^RG11]',
        ],
        visual: { kind: 'consequence' },
        checkId: 'r2-q3',
      },
      {
        id: 'tax-reform',
        imageId: 'tax-reform-signing-1986',
        kicker: 'October 22, 1986',
        headline: 'A second tax change',
        body: [
          'In 1986 Reagan signed another big tax law with support from both parties.[^r2-3] It lowered rates again and closed many gaps in the rules. “Congress broadened the tax base and further reduced the top statutory tax rate from 50 percent to 28 percent.”[^RG10]',
          'A broader base means more kinds of income get taxed. That helps make up for lower rates, and the law brought in about as much money as before.[^r2-5]',
          'Not everyone shared in the boom. Factories in the Northeast and Midwest kept closing as imports grew, and many family farms were lost to debt. On October 19, 1987, the stock market fell 13 percent in a single day.[^r2-5]',
        ],
        checkId: 'r2-q4',
      },
    ],
    debate: {
      question: 'Did Reaganomics work?',
      agreed:
        'Inflation fell sharply, and the debt grew about three times as large between 1981 and 1989.[^RG08][^r2-1] People disagree about what the tax cuts caused.',
      positions: [
        {
          label: 'It brought back growth',
          claim: 'Lower tax rates and lower inflation set up a long recovery. The painful years in 1981 and 1982 broke the habit of rising prices.',
          evidence: [
            'Inflation was near 14.5 percent in 1980 and had fallen to 5 percent by October 1982.[^RG09][^RG08]',
            'The 1986 law lowered rates again and broadened what is taxed.[^RG10]',
          ],
        },
        {
          label: 'It left a large bill',
          claim: 'The country paid for tax cuts and more defense spending with borrowing. The debt grew much faster than before.',
          evidence: [
            'The deficit reached 6.0 percent of the economy in 1983.[^r2-2]',
            'Gross debt grew from about $995 billion to about $2.87 trillion.[^r2-1]',
          ],
        },
      ],
    },
    evidence: ['RG07', 'RG08', 'RG09', 'RG10', 'RG11'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Paul Volcker becomes head of the Federal Reserve', date: 'August 1979' },
            { label: 'A recession begins', date: 'Mid-1981' },
            { label: 'Inflation falls to 5 percent', date: 'October 1982' },
            { label: 'The deficit peaks', date: '1983' },
            { label: 'Reagan signs the Tax Reform Act', date: 'October 1986' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'In your own words, why did the national debt grow?',
          starters: ['A deficit happens when', 'In the 1980s the government', 'As a result'],
          checklist: ['Defines a deficit', 'Mentions spending more than revenue', 'Uses one number'],
          model:
            'A deficit happens when the government spends more than it takes in. In the 1980s the government did this every year, and in 1983 the deficit reached 6 percent of the economy. As a result, the debt grew to about $2.87 trillion by 1989.',
        },
        {
          kind: 'explain',
          prompt: 'How were the recession and falling inflation connected?',
          starters: ['The Federal Reserve', 'High interest rates', 'The cost was'],
          checklist: ['Mentions high interest rates', 'Mentions job losses', 'Says inflation fell'],
          model:
            'The Federal Reserve kept interest rates high to stop prices from rising. High rates made borrowing costly, and many people lost their jobs. The cost was a deep recession, but inflation fell to 5 percent.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'RG10',
          intro: 'Read this sentence from a Treasury study of the 1986 tax law, then answer the questions.',
          questions: [
            {
              id: 'r2-s1',
              question: 'What does broadening the tax base mean?',
              options: [
                'Raising the top rate on income',
                'Counting more kinds of income as taxable',
                'Ending the income tax altogether',
                'Sending tax money only to the states',
              ],
              correctIndex: 1,
              rationale: 'A broader base taxes more income, which helps pay for lower rates.',
            },
            {
              id: 'r2-s2',
              question: 'Which change came before the one in this sentence?',
              options: [
                'A top rate cut from 70 percent to 50 percent',
                'A cut in the top rate to 15 percent',
                'The end of payroll taxes',
                'A top rate raised to 90 percent',
              ],
              correctIndex: 0,
              rationale: 'The 1981 law lowered the top rate to 50 percent. The 1986 law lowered it again.',
            },
            {
              id: 'r2-s3',
              question: 'Which problem of the 1980s do critics of tax cuts point to?',
              options: [
                'A shortage of gasoline',
                'Wage and price controls',
                'A growing national debt',
                'The end of foreign trade',
              ],
              correctIndex: 2,
              rationale: 'Gross federal debt grew about three times as large between 1981 and 1989.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'RG11',
          intro: 'Answer (a), (b), and (c) using the excerpt on the national debt.',
          parts: [
            { label: 'a', prompt: 'Briefly describe what the excerpt says about the debt.', model: 'About half of the publicly held debt at the end of 2000 was built up during the 1980s.' },
            { label: 'b', prompt: 'Briefly explain ONE cause of the debt growth in the 1980s.', model: 'Tax rates were cut while spending stayed high, so the government ran large deficits.' },
            { label: 'c', prompt: 'Briefly explain ONE way inflation changed in the early 1980s.', model: 'The Federal Reserve’s high interest rates helped bring inflation down to 5 percent by October 1982.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which Reagan’s economic policies changed the American economy from 1981 to 1989.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much Reagan’s policies caused, and name the other causes.' },
            { label: 'Context', hint: 'Stagflation of the 1970s and the 1979 oil shock.' },
            { label: 'Evidence for policy', hint: 'Tax cuts of 1981 and 1986, spending choices.' },
            { label: 'Evidence for other causes', hint: 'The Federal Reserve under Volcker.' },
            { label: 'Complexity', hint: 'Weigh lower inflation against higher debt.' },
          ],
        },
      ],
    },
  },
  landmarkMoment: {
    bannerTitle: 'Inflation breaks',
    dateline: 'October 1982',
    location: 'The United States',
    quote: 'By October 1982, inflation had fallen to 5 percent and long-run interest rates began to decline.',
    quoteCitationId: 'RG08',
    quoteSpeaker: 'Tim Sablik, Federal Reserve History',
    quoteContext: 'A later account of the recession of 1981–82',
  },
  whatHappened: {
    narrative: [
      'High interest rates and a deep recession brought inflation down.[^RG08] Unemployment reached nearly 11 percent late in 1982.[^RG07]',
      'The government ran large deficits, and the debt grew.[^r2-1][^r2-2] In 1986, a second tax law lowered the top rate again.[^RG10]',
    ],
    keyEvents: [
      { date: 'Aug 1979', title: 'Volcker at the Fed', detail: 'Paul Volcker becomes chairman of the Federal Reserve.' },
      { date: 'Mid-1981', title: 'Recession begins', detail: 'The economy shrinks and jobs are lost.' },
      { date: 'Late 1982', title: 'Unemployment peaks', detail: 'The jobless rate reaches nearly 11 percent.' },
      { date: '1983', title: 'The deficit peaks', detail: 'The deficit reaches 6.0 percent of the economy.' },
      { date: 'Oct 22, 1986', title: 'Tax Reform Act', detail: 'The top tax rate falls and the base is broadened.' },
    ],
  },
  washington: {
    keyActors: ['Paul Volcker', 'The Federal Reserve Board'],
    strategicObjective: 'Stop inflation, even at the cost of a recession.',
    underlyingAssumptions: ['Rising prices would not stop without high interest rates.[^r2-4]', 'Lower inflation would help growth later.[^RG08]'],
    internalDebates: ['How much unemployment the country could bear.[^RG07]'],
    homeFrontConstraints: ['Voters felt high prices and job losses at the same time.[^RG09]'],
  },
  hanoi: {
    keyActors: ['Ronald Reagan', 'Congress'],
    strategicObjective: 'Cut taxes and raise defense spending.',
    underlyingAssumptions: ['Lower rates would bring faster growth.[^RG10]', 'Deficits could be managed.[^r2-2]'],
    internalDebates: ['Whether to raise any taxes to shrink the deficit.'],
    homeFrontConstraints: ['Popular programs were hard to cut, and the debt kept growing.[^r2-1]'],
  },
  causalChain: {
    decision: { actor: 'The Federal Reserve', action: 'The Fed kept interest rates high to stop inflation.', date: '1979–1982' },
    assumption: { premise: 'Tight money would end rising prices.', blindSpot: 'It would also cost many people their jobs.' },
    result: { immediate: 'Inflation fell fast.', counterAction: 'A deep recession followed.' },
    unintendedConsequence: 'Lower tax revenue and high spending left large deficits.',
    nextDecision: 'Would Reagan keep spending heavily on defense while the debt grew?',
  },
  primaryDocuments: [],
  nextQuestion: {
    question: 'How did Reagan face the Soviet Union?',
    framing: 'The budget grew partly because of defense. Chapter 3 asks why Reagan built up the military and what happened in 1983.',
  },
  citations: [
    CITATION_REGISTRY['RG07'],
    CITATION_REGISTRY['RG08'],
    CITATION_REGISTRY['RG09'],
    CITATION_REGISTRY['RG10'],
    CITATION_REGISTRY['RG11'],
    CITATION_REGISTRY['r2-1'],
    CITATION_REGISTRY['r2-2'],
    CITATION_REGISTRY['r2-3'],
    CITATION_REGISTRY['r2-4'],
    CITATION_REGISTRY['r2-5'],
  ],
};

export default chapter;
