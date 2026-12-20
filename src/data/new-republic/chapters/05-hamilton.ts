import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'new-republic-hamilton',
  number: 5,
  timeframe: '1789–1793',
  leadImageId: 'first-bank-birch',
  title: 'Hamilton’s plan and the first parties',
  subtitle: 'Debts, a national bank and a quarrel over what the Constitution allows',
  summary: 'Alexander Hamilton planned to pay the war debts, take over state debts and create a national bank. Jefferson and Madison said parts of this went beyond the Constitution. The plan passed and restored American credit. The quarrel split leaders into Federalists and Republicans.',
  layout: 'layered',
  sideLabels: ['Hamilton', 'Jefferson and Madison'],
  story: {
    objectives: {
      ah1: ['Describe Hamilton’s financial plan', 'Explain why Jefferson opposed the bank', 'Explain how two parties formed'],
      apush: [
        'Explain the effects of Hamilton’s program (Topic 3.10)',
        'Explain strict and broad readings of the Constitution (Topic 3.9)',
        'Explain how political parties began (Topic 3.10)',
      ],
    },
    beats: [
      {
        id: 'team',
        kicker: '1789',
        headline: 'A new government',
        body: [
          'The Constitution gave only an outline, so the first officials had to fill it in. Washington chose Alexander Hamilton to run the treasury, Thomas Jefferson to handle foreign affairs and Henry Knox to run the war department. Congress created a Supreme Court and lower courts, and it passed a tariff, a tax on imports, to raise money.[^nr5-1]',
          'Debt was the most urgent problem. The federal government owed more than $53 million and the states about $25 million. Because the nation had failed to pay during the 1780s, lenders in Europe regarded it as a poor risk. Hamilton answered with a series of reports to Congress on credit, banking and manufacturing.[^nr5-1]',
        ],
        checkId: 'nr5-q1',
      },
      {
        id: 'credit',
        kicker: 'January 1790',
        headline: 'Pay in full',
        body: [
          'In January 1790 Hamilton proposed that the federal government honor all the old notes at their full face value. Holders could trade them for new federal bonds that paid interest. The government would also assume, or take over, the war debts of the states.[^nr5-1]',
          'Hamilton’s goal was larger than paying bills. A nation that kept its promises could borrow again. He also wanted wealthy creditors to have a direct stake in the survival of the new government, since their money would now depend on it.[^nr5-2] If creditors looked to Washington for payment instead of to the states, their loyalty would likely move in the same direction.[^nr5-1]',
        ],
        checkId: 'nr5-q2',
      },
      {
        id: 'objections',
        kicker: '1790',
        headline: 'Who gains?',
        body: [
          'The plan stirred anger because many of the original holders no longer had their notes. Hard-pressed soldiers had sold them in the 1780s for a fraction of their value to speculators, who now stood to collect in full. Madison argued that this rewarded the wrong people and cheated the veterans.[^nr5-1]',
          'Sectional interest mattered too. Some southern states had already paid much of their debt and did not want to help pay other states’ bills.[^nr5-2] Hamilton reached a bargain with Madison and Jefferson. They would let the plan pass, and he would support moving the capital away from New York to a site on the Potomac River, chosen in 1790.[^nr5-1]',
        ],
        checkId: 'nr5-q3',
      },
      {
        id: 'bank',
        kicker: '1791',
        headline: 'A national bank',
        body: [
          'Hamilton next asked Congress for a Bank of the United States, modeled partly on the Bank of England. It would hold government money, lend to merchants and issue notes that could serve as a common currency. Private investors would own much of it, with the government as a partner.[^nr5-2]',
          'Jefferson urged Washington to reject the bill. The Constitution said nothing about creating a bank, and he argued that the national government had only the powers it was given. To take even one step past those limits, he wrote, would “take possession of a boundless field of power.”[^NR15] This way of reading the document is often called strict construction.[^nr5-2]',
        ],
        visual: { kind: 'quote', citationId: 'NR15' },
        checkId: 'nr5-q4',
      },
      {
        id: 'implied',
        kicker: 'February 1791',
        headline: 'Implied powers',
        body: [
          'Hamilton replied that the Constitution could not list every tool a government might need. If Congress had a power, such as collecting taxes or borrowing money, it could choose suitable means to carry it out, and a bank was one such means.[^NR16]',
          'These unstated means came to be called implied powers. Washington accepted Hamilton’s reasoning and signed the bank into law in 1791.[^nr5-1] Hamilton also proposed tariffs and payments to help young industries, along with a tax on whiskey to help cover interest on the debt. His program restored the nation’s credit, but it also raised a lasting argument over how broadly the Constitution should be read.[^nr5-1]',
        ],
        visual: { kind: 'quote', citationId: 'NR16' },
        checkId: 'nr5-q5',
      },
      {
        id: 'parties',
        kicker: '1791–1793',
        headline: 'Two visions',
        body: [
          'Behind the quarrels over debt and banking lay two pictures of the country’s future. Hamilton wanted a commercial nation with growing industry and a strong central government led by capable men. Jefferson hoped for a republic of independent farmers who owned their land and could not be bought. He feared that Hamilton’s system enriched a few and encouraged inequality.[^nr5-1]',
          'The Constitution had made no plan for political parties, and many leaders regarded them as dangerous. Even so, organized sides took shape in the early 1790s, each with its own newspapers. Hamilton’s supporters kept the name Federalists. The followers of Jefferson and Madison became the Republicans, often called Democratic-Republicans today.[^nr5-2]',
        ],
        checkId: 'nr5-q6',
      },
    ],
    debate: {
      question: 'Was Hamilton’s program good for the nation?',
      agreed: 'It restored the credit of the United States.[^nr5-1]',
      positions: [
        {
          label: 'Hamilton',
          claim: 'A strong financial system would hold the union together.',
          evidence: ['Nearly all of the domestic debt became new bonds.[^nr5-2]', 'A government may use the means its powers require.[^NR16]'],
        },
        {
          label: 'Jefferson and Madison',
          claim: 'The program favored the few and stretched the Constitution.',
          evidence: ['Speculators gained from veterans’ losses.[^nr5-1]', 'The bank went beyond the listed powers.[^NR15]'],
        },
      ],
    },
    evidence: ['NR15', 'NR16'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Washington takes office', date: '1789' },
            { label: 'Hamilton reports on public credit', date: '1790' },
            { label: 'Congress charters the bank', date: '1791' },
            { label: 'Most domestic debt is converted', date: '1794' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did Hamilton think paying old debts in full was wise?',
          starters: ['He believed', 'Lenders would', 'This would'],
          checklist: ['Mentions credit', 'Mentions loyalty of creditors'],
          model: 'He believed a government must honor its debts. Lenders would trust it and lend again. This would also bind wealthy people to the new nation.',
        },
        {
          kind: 'explain',
          prompt: 'How did the bank fight turn into a question about the Constitution?',
          starters: ['The Constitution does not', 'Jefferson said', 'Hamilton said'],
          checklist: ['Mentions listed powers', 'Mentions implied powers'],
          model: 'The Constitution does not mention a bank. Jefferson said Congress could not make one. Hamilton said it could, as a means to carry out powers it did have.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'NR16',
          intro: 'Read this part of Hamilton’s opinion on the bank, then answer the questions.',
          questions: [
            {
              id: 'nr5-s1',
              question: 'Hamilton is mainly defending',
              options: ['the right of states to veto laws', 'a ban on government borrowing', 'the lifetime service of judges', 'a broad reading of federal power'],
              correctIndex: 3,
              rationale: 'He argues that powers carry the means to use them.',
            },
            {
              id: 'nr5-s2',
              question: 'His opponents would most likely reply that',
              options: [
                'Congress may do anything that helps trade',
                'the president may make laws on his own',
                'powers not given to Congress are withheld',
                'the courts have no right to hear cases',
              ],
              correctIndex: 2,
              rationale: 'Jefferson held that the listed powers marked the limit.',
            },
            {
              id: 'nr5-s3',
              question: 'This argument continued a goal that nationalists had held since',
              options: [
                'the weak government of the Confederation',
                'the passage of the Proclamation of 1763',
                'the first Continental Congress of 1774',
                'the surrender of the British at Yorktown',
              ],
              correctIndex: 0,
              rationale: 'They had long wanted a government able to raise and manage money.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'NR15',
          intro: 'Answer (a), (b), and (c) using the passage and the chapter.',
          parts: [
            {
              label: 'a',
              prompt: 'Briefly describe Jefferson’s concern.',
              model: 'Stretching the listed powers once would leave no limit on Congress.',
            },
            {
              label: 'b',
              prompt: 'Briefly explain ONE argument Hamilton made in reply.',
              model: 'A government with a power may use the means needed to carry it out.',
            },
            {
              label: 'c',
              prompt: 'Briefly explain ONE political result of this disagreement.',
              model: 'Leaders and their supporters formed the Federalist and Republican parties.',
            },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which Hamilton’s financial program caused the rise of political parties.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Weigh the program against other causes.' },
            { label: 'Context', hint: 'A new government with large debts.' },
            { label: 'Evidence one', hint: 'Funding and assumption.' },
            { label: 'Evidence two', hint: 'The bank and the whiskey tax.' },
            { label: 'Complexity', hint: 'Add foreign affairs after 1793.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'Hamilton’s funding plan, bank and taxes gave the new government money and credit.[^nr5-1][^nr5-2]',
      'Opponents led by Jefferson and Madison read the Constitution more strictly, and two parties formed.[^nr5-1]',
    ],
    keyEvents: [
      { date: '1789', title: 'New government', detail: 'Washington forms a cabinet.' },
      { date: '1790', title: 'Funding plan', detail: 'Debts are to be paid in full.' },
      { date: '1791', title: 'National bank', detail: 'Congress grants a twenty-year charter.' },
      { date: '1791', title: 'Whiskey tax', detail: 'A federal tax on liquor begins.' },
    ],
  },
  washington: {
    keyActors: ['Alexander Hamilton', 'Northern merchants and creditors'],
    strategicObjective: 'Secure the nation’s credit and build its economy.',
    underlyingAssumptions: ['The wealthy should have a stake in the government.[^nr5-2]'],
    internalDebates: ['What to trade for southern votes.[^nr5-1]'],
    homeFrontConstraints: ['Taxes had to be found to pay the interest.[^nr5-1]'],
  },
  hanoi: {
    keyActors: ['Thomas Jefferson', 'James Madison'],
    strategicObjective: 'Keep federal power within its written limits.',
    underlyingAssumptions: ['A republic depends on independent farmers.[^nr5-1]'],
    internalDebates: ['Whether to work within the administration.[^nr5-1]'],
    homeFrontConstraints: ['Southern states resented paying other states’ debts.[^nr5-2]'],
  },
  causalChain: {
    decision: { actor: 'Congress and Washington', action: 'They adopted funding, assumption and a bank.', date: '1790–1791' },
    assumption: { premise: 'Strong credit would unite the country.', blindSpot: 'The gains went unevenly by region and class.' },
    result: { immediate: 'American credit recovered.', counterAction: 'Opponents organized against the program.' },
    unintendedConsequence: 'A party system appeared that no one had planned.',
    nextDecision: 'Would the government survive revolt and war abroad?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'Could the new government defend its authority?', framing: 'A tax revolt in the West and a war in Europe tested it at once.' },
  citations: ['NR15', 'NR16', 'nr5-1', 'nr5-2'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
