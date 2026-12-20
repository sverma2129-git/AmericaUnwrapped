import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'jackson-bank-war',
  number: 5,
  timeframe: '1832–1836',
  leadImageId: 'bank-monster',
  title: 'The bank war',
  subtitle: 'A veto, moved deposits and a fight over who the economy should serve',
  summary: 'Jackson saw the national bank as a tool of the rich. In 1832 he vetoed its new charter. He moved federal money to state banks. The bank faded, and easy money fed a boom.',
  layout: 'layered',
  sideLabels: ['The bank', 'Its enemies'],
  story: {
    objectives: {
      ah1: ['Explain why Jackson opposed the bank', 'Analyze the veto message', 'Explain the effects of the bank war'],
      apush: [
        'Explain how government policy shaped the economy (Topic 4.8)',
        'Explain debates over the bank (Topic 4.8)',
        'Explain how parties formed around these issues (Topic 4.7)',
      ],
    },
    beats: [
      {
        id: 'bank',
        imageId: 'biddle',
        kicker: 'Since 1816',
        headline: 'A powerful bank',
        body: [
          'Congress chartered the Second Bank of the United States in 1816 to steady a system in which more than two hundred banks issued their own paper money. The national bank held federal deposits and could restrain reckless state banks. Its president, Nicholas Biddle, ran it from Philadelphia.[^ja5-1]',
          'Jackson distrusted paper money and favored gold and silver. He had suffered from debt in earlier speculation, and many in the West and South blamed the bank for the Panic of 1819. He also disliked Biddle. To critics, the bank was a private corporation with public powers that answered to stockholders and not to voters.[^ja5-1]',
        ],
        checkId: 'ja5-q1',
      },
      {
        id: 'election',
        kicker: '1832',
        headline: 'An early vote',
        body: [
          'The bank’s charter did not expire until 1836. Henry Clay and other opponents of Jackson urged Biddle to seek a new one in 1832, four years early, just before the presidential election.[^ja5-1]',
          'Their reasoning was political. The bank had friends in many states. If Jackson signed the bill, he would disappoint his own supporters. If he vetoed it, Clay expected that voters who valued stable credit would turn against him. Congress passed the new charter that summer, and the decision went to the president.[^ja5-1]',
        ],
        checkId: 'ja5-q2',
      },
      {
        id: 'veto',
        kicker: 'July 1832',
        headline: 'The veto',
        body: [
          'Jackson vetoed the bill and turned the issue into a contest between ordinary people and privilege. He called the bank a monopoly that enriched a small number of wealthy stockholders, some of them foreigners, at public expense.[^ja5-2]',
          'His message did not rest only on finance. He warned against laws that helped “to make the rich richer and the potent more powerful.”[^JA10] He accepted that people would differ in talent and wealth but insisted that government should not add artificial advantages. The message spoke directly to voters, which was new for a veto, and it made a complex banking question into a moral one.',
        ],
        visual: { kind: 'quote', citationId: 'JA10' },
        checkId: 'ja5-q3',
      },
      {
        id: 'court',
        kicker: 'The Court',
        headline: 'Who reads the Constitution?',
        body: [
          'One objection was that the question had been settled. In McCulloch v. Maryland the Supreme Court had ruled that Congress could create a national bank. Jackson answered that each branch must judge the Constitution for itself and that a president was not bound to sign a bill he believed unconstitutional.[^ja5-3]',
          'Voters had the next word. In 1832 Jackson defeated Clay with nearly 53 percent of the popular vote.[^ja5-1] He took the result as approval of his war on the bank and of his broader claim to speak for the people. Opponents took it as further proof that he recognized no limit on his own judgment.',
        ],
        visual: { kind: 'quote', citationId: 'JA11' },
        checkId: 'ja5-q4',
      },
      {
        id: 'deposits',
        kicker: '1833',
        headline: 'Moving the money',
        body: [
          'Jackson did not wait for the charter to run out. In 1833 he ordered that federal money no longer be deposited in the national bank, and it went instead into selected state banks, which critics called pet banks.[^ja5-1]',
          'Biddle struck back by cutting loans and calling in debts, hoping that the pain would force the government to retreat. Businesses suffered, but the move seemed to confirm Jackson’s warning that the bank held too much power over the economy.[^ja5-1] Biddle eventually eased the pressure. The bank lost its federal charter in 1836 and soon ceased to matter.',
        ],
        checkId: 'ja5-q5',
      },
      {
        id: 'specie',
        kicker: '1836',
        headline: 'Gold and silver only',
        body: [
          'Without the national bank as a brake, state banks lent freely, and speculation in western land surged. Jackson grew alarmed at sales paid for with doubtful paper. In 1836 he issued the Specie Circular, which required buyers of public land to pay in gold or silver.[^ja5-1]',
          'The order was meant to cool the boom and protect the government from worthless notes. It also drew coin out of eastern banks and into western land offices just as credit was tightening.[^ja5-1] When trouble arrived from abroad soon afterward, many banks did not have enough coin to meet the demands on them.',
        ],
        checkId: 'ja5-q6',
      },
    ],
    debate: {
      question: 'Was Jackson right to kill the bank?',
      agreed: 'He vetoed its charter and moved its money.[^ja5-1]',
      positions: [
        {
          label: 'The bank',
          claim: 'It steadied money and credit.',
          evidence: ['It was made to stabilize banking.[^ja5-1]', 'The Court had upheld it.[^ja5-3]'],
        },
        {
          label: 'Its enemies',
          claim: 'It gave special power to a few.',
          evidence: ['Jackson called it a monopoly.[^ja5-2]', 'Foreigners held much stock.[^ja5-2]'],
        },
      ],
    },
    evidence: ['JA10', 'JA11'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Jackson vetoes the new charter', date: '1832' },
            { label: 'Jackson wins a second term', date: '1832' },
            { label: 'Federal deposits move to state banks', date: '1833' },
            { label: 'The Specie Circular is issued', date: '1836' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did the bank war matter politically?',
          starters: ['Jackson', 'Voters', 'This'],
          checklist: ['Mentions the veto', 'Mentions parties or voters'],
          model: 'Jackson framed it as the people against the rich. Voters rewarded him. This sharpened the split that produced the Whigs.',
        },
        {
          kind: 'explain',
          prompt: 'How did the bank war hurt the economy?',
          starters: ['Money moved', 'Banks', 'So'],
          checklist: ['Mentions deposits or specie', 'Mentions credit'],
          model: 'Money moved to state banks, which lent freely. Then coin became scarce. So the economy was open to a crash.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'JA10',
          intro: 'Read this phrase from the veto, then answer the questions.',
          questions: [
            {
              id: 'ja5-s1',
              question: 'Jackson objects to laws that',
              options: ['tax the wealthy far more heavily than the poor', 'open the West to settlers', 'free the enslaved', 'give extra advantage to the powerful'],
              correctIndex: 3,
              rationale: 'He speaks of making the rich richer.',
            },
            {
              id: 'ja5-s2',
              question: 'The phrase reflects which political idea?',
              options: ['Rule by a small class that inherits its power', 'A larger role for banks', 'Equal protection without special privilege', 'Loyalty to Britain'],
              correctIndex: 2,
              rationale: 'He argued government should treat people alike.',
            },
            {
              id: 'ja5-s3',
              question: 'A historian would note that the message was',
              options: ['also a campaign document', 'a secret note to a friend', 'a court ruling', 'a treaty with France'],
              correctIndex: 0,
              rationale: 'It came during the 1832 campaign.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'JA11',
          intro: 'Answer (a), (b), and (c) using the passage and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe Jackson’s claim.', model: 'Each official must judge the Constitution for himself.' },
            { label: 'b', prompt: 'Briefly explain ONE Court ruling he was answering.', model: 'McCulloch had upheld the national bank.' },
            { label: 'c', prompt: 'Briefly explain ONE reason critics objected.', model: 'They feared a president who ignored the courts.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which the bank war changed the economy from 1832 to 1836.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Say how big the effect was.' },
            { label: 'Context', hint: 'The bank since 1816.' },
            { label: 'Cause', hint: 'Veto and moved money.' },
            { label: 'Effect', hint: 'Loose credit and a land boom.' },
            { label: 'Complexity', hint: 'Add other causes such as cotton and British loans.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'Jackson made a bank into a test of who government served.[^ja5-2]',
      'His victory left the money system weaker just before a crash.[^ja5-1]',
    ],
    keyEvents: [
      { date: '1832', title: 'Veto', detail: 'Jackson rejects a new charter.' },
      { date: '1832', title: 'Reelection', detail: 'He beats Clay.' },
      { date: '1833', title: 'Deposits', detail: 'Money moves to state banks.' },
      { date: '1836', title: 'Specie Circular', detail: 'Coin required for land.' },
    ],
  },
  washington: {
    keyActors: ['Andrew Jackson', 'Thomas Hart Benton'],
    strategicObjective: 'Break the bank’s power.',
    underlyingAssumptions: ['It serves the rich.[^ja5-2]'],
    internalDebates: ['Where to keep federal money.[^ja5-1]'],
    homeFrontConstraints: ['Congress favored the bank.[^ja5-1]'],
  },
  hanoi: {
    keyActors: ['Nicholas Biddle', 'Henry Clay'],
    strategicObjective: 'Keep a national bank.',
    underlyingAssumptions: ['It steadies money.[^ja5-1]'],
    internalDebates: ['How hard to fight back.[^ja5-1]'],
    homeFrontConstraints: ['The president could veto.[^ja5-1]'],
  },
  causalChain: {
    decision: { actor: 'Biddle', action: 'He cut back loans after the deposits left.', date: '1833' },
    assumption: { premise: 'Pressure would force Jackson to back down.', blindSpot: 'Business pain would turn people against the bank.' },
    result: { immediate: 'Credit tightened.', counterAction: 'Jackson stood firm.' },
    unintendedConsequence: 'The bank lost the fight.',
    nextDecision: 'Who would steady the money now?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'What happened when the boom ended?', framing: 'The next president inherited a panic.' },
  citations: ['JA10', 'JA11', 'ja5-1', 'ja5-2', 'ja5-3'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
