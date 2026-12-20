import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'new-deal-crash',
  number: 1,
  timeframe: '1928–1930',
  leadImageId: 'stock-crowd',
  title: 'The crash and the slide',
  subtitle: 'Borrowed money, falling stocks and deeper weaknesses',
  summary: 'Stock prices crashed in October 1929. The crash did not cause the Depression by itself. Debt, weak banks and lost trade dragged the economy down.',
  layout: 'layered',
  sideLabels: ['Crash', 'Depression'],
  story: {
    objectives: {
      ah1: ['Explain buying on margin', 'Explain why the crash mattered', 'Explain deeper causes'],
      apush: [
        'Explain causes of the Great Depression (Topic 7.9)',
        'Explain economic instability (Topic 7.9)',
        'Explain effects of policy choices (Topic 7.9)',
      ],
    },
    beats: [
      {
        id: 'margin',
        imageId: 'stock-crowd',
        kicker: '1920s',
        headline: 'Buying on margin',
        body: [
          'In the late 1920s stock prices climbed fast, and many people came to think they would keep climbing. Some bought shares mainly to sell them soon at a higher price. This is called speculation.[^nd1-1]',
          'Many bought stock on margin. They made a small down payment and borrowed the rest.[^nd1-1] While prices rose, this looked like easy money. If prices fell, the lender wanted to be repaid, and the buyer might have to sell at once. A wave of forced sales could push prices down even further.',
        ],
        checkId: 'nd1-q1',
      },
      {
        id: 'tuesday',
        kicker: 'October 1929',
        headline: 'Black Tuesday',
        body: [
          'In the fall of 1929 confidence cracked. Prices fell sharply on October 24 and again on October 28. Bankers tried to steady the market, but the relief did not last.',
          'On October 29, known as Black Tuesday, investors sold over sixteen million shares. More than 14 billion dollars in value vanished that day.[^nd1-1] Prices kept sliding over the next three years. The crash ruined many investors and shook faith in the whole boom. Yet it was the beginning of the trouble and not the whole story.',
        ],
        checkId: 'nd1-q2',
      },
      {
        id: 'not-alone',
        kicker: 'A warning',
        headline: 'Not the only cause',
        body: [
          'It is easy to say that the crash caused the Great Depression. Historians are more careful. Textbook authors say “the stock market crash itself did not cause the Great Depression that followed.”[^ND01]',
          'Only about one home in ten held any stock.[^nd1-1] Most families lost nothing on the market directly. What turned a crash into a long slump was a set of deeper problems that the crash exposed. For an essay, separate the trigger from the underlying causes.',
        ],
        visual: { kind: 'quote', citationId: 'ND01' },
        checkId: 'nd1-q3',
      },
      {
        id: 'weakness',
        kicker: 'Under the surface',
        headline: 'Weak spots',
        body: [
          'The boom had weak spots. Farmers had been in trouble for years. Income was badly uneven, so many families could not keep buying the goods that factories made.[^nd1-1]',
          'Debt was high, and much of the buying had been done on credit. Banks were lightly watched, and many were shaky.[^nd1-1] Some had lent heavily to investors or bought stock themselves. When businesses saw goods piling up, they cut production and fired workers. Those workers then bought less, which led to more cuts.',
        ],
        checkId: 'nd1-q4',
      },
      {
        id: 'banks',
        imageId: 'bank-run',
        kicker: 'Runs',
        headline: 'Banks fail',
        body: [
          'Money kept in a bank was not insured. If a bank failed, savers could lose everything. When rumors spread, people rushed to pull out their money before it was gone. This was a bank run.[^nd1-3]',
          'No bank keeps all its deposits in cash, so even a sound one could be broken by a run. By 1933 over five thousand banks had closed.[^nd1-3] Savings disappeared, and the banks that survived were afraid to lend. Without loans, firms could not invest or hire.',
        ],
        checkId: 'nd1-q5',
      },
      {
        id: 'tariff',
        kicker: '1930',
        headline: 'A high tariff',
        body: [
          'Congress tried to protect American farms and factories. The Smoot-Hawley Tariff of 1930 raised taxes on thousands of imported goods.[^nd1-2]',
          'The aim was to make people buy American. Other countries answered by raising their own tariffs, and world trade shrank.[^nd1-2] Farmers who sold crops abroad were hurt. Nations that could not sell to the United States found it harder to pay their debts. The tariff did not start the slump, but it helped spread and deepen it around the world.',
        ],
        checkId: 'nd1-q6',
      },
    ],
    debate: {
      question: 'Did the crash cause the Depression?',
      agreed: 'It was a trigger, and deeper weaknesses mattered.[^nd1-1]',
      positions: [
        { label: 'Trigger', claim: 'The panic cut wealth and confidence.', evidence: ['Billions were lost.[^nd1-1]', 'Spending fell.[^nd1-1]'] },
        {
          label: 'Deeper',
          claim: 'Weak spots were already there.',
          evidence: ['Few owned stock.[^nd1-1]', 'Banks and trade failed.[^nd1-3] [^nd1-2]'],
        },
      ],
    },
    evidence: ['ND01', 'ND13'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Investors borrow to buy stock', date: '1920s' },
            { label: 'Black Tuesday', date: 'October 1929' },
            { label: 'Smoot-Hawley passes', date: '1930' },
            { label: 'Thousands of banks have closed', date: '1933' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'How did the crash hurt people who owned no stock?',
          starters: ['Banks', 'Firms', 'So'],
          checklist: ['Mentions banks or credit', 'Mentions jobs or savings'],
          model: 'Banks lost money and failed. Firms cut jobs. So many families lost savings or work.',
        },
        {
          kind: 'explain',
          prompt: 'Why did the tariff make things worse?',
          starters: ['The tariff', 'Others', 'So'],
          checklist: ['Mentions retaliation', 'Mentions trade'],
          model: 'The tariff raised prices on imports. Others raised theirs too. So trade fell.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'ND01',
          intro: 'Read this sentence, then answer the questions.',
          questions: [
            {
              id: 'nd1-s1',
              question: 'The sentence argues that the slump',
              options: [
                'began only after the war in Europe had ended',
                'was planned in advance by the largest banks',
                'had deeper causes',
                'never touched people outside the stock market',
              ],
              correctIndex: 2,
              rationale: 'It denies a single cause.',
            },
            {
              id: 'nd1-s2',
              question: 'A deeper cause was',
              options: [
                'a shortage of farm land across the whole country',
                'the lack of any factories in the northern states',
                'a sharp fall in the number of adults who worked',
                'heavy borrowing',
              ],
              correctIndex: 3,
              rationale: 'Debt and speculation.',
            },
            {
              id: 'nd1-s3',
              question: 'A later policy that widened the harm was',
              options: [
                'free college for every adult in the nation',
                'the end of all taxes on business earnings',
                'a higher tariff',
                'a ban on the sale of goods on credit plans',
              ],
              correctIndex: 2,
              rationale: 'Trade fell.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'ND01',
          intro: 'Answer (a), (b), and (c) using the claim and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe the claim.', model: 'The crash alone did not cause the Depression.' },
            { label: 'b', prompt: 'Briefly explain ONE other cause.', model: 'Speculation on margin, weak banks or lost trade.' },
            { label: 'c', prompt: 'Briefly explain ONE effect on ordinary families.', model: 'Lost savings and lost jobs.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which the stock market crash caused the Great Depression.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Rank the causes.' },
            { label: 'Context', hint: 'The 1920s boom.' },
            { label: 'Crash', hint: 'Margin and panic.' },
            { label: 'Deeper', hint: 'Banks, debt and trade.' },
            { label: 'Complexity', hint: 'Show how they linked.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'Borrowed money pushed stock prices up, and then they fell.[^nd1-1]',
      'Weak banks and lost trade turned a crash into a long slump.[^nd1-3] [^nd1-2]',
    ],
    keyEvents: [
      { date: '1929', title: 'Crash', detail: 'Stocks collapse.' },
      { date: '1930', title: 'Tariff', detail: 'Trade shrinks.' },
      { date: '1931', title: 'Banks', detail: 'More banks fail.' },
      { date: '1933', title: 'Closures', detail: 'Thousands have shut.' },
    ],
  },
  washington: {
    keyActors: ['Speculators'],
    strategicObjective: 'Get rich from rising prices.',
    underlyingAssumptions: ['Borrowing raises gains.[^nd1-1]'],
    internalDebates: ['When to sell.[^nd1-1]'],
    homeFrontConstraints: ['Falling prices.[^nd1-1]'],
  },
  hanoi: {
    keyActors: ['Savers'],
    strategicObjective: 'Keep their money safe.',
    underlyingAssumptions: ['A failing bank can take it.[^nd1-3]'],
    internalDebates: ['Whether to withdraw.[^nd1-3]'],
    homeFrontConstraints: ['Panic by others.[^nd1-3]'],
  },
  causalChain: {
    decision: { actor: 'Investors', action: 'They bought stock with borrowed money.', date: '1920s' },
    assumption: { premise: 'Prices would keep rising.', blindSpot: 'A fall would ruin many.' },
    result: { immediate: 'Prices crashed.', counterAction: 'Banks and firms failed.' },
    unintendedConsequence: 'Jobs vanished.',
    nextDecision: 'How did families live?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'What was daily life like?', framing: 'Jobs, farms and homes were lost.' },
  citations: ['ND01', 'ND13', 'nd1-1', 'nd1-2', 'nd1-3'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
