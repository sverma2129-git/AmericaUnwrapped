import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'new-deal-hoover',
  number: 4,
  timeframe: '1929–1933',
  leadImageId: 'bonus-army',
  title: 'Hoover and the limits of voluntary action',
  subtitle: 'Pledges from business, loans to banks, the Bonus Army and a lost election',
  summary: 'Hoover asked business and charities to help first. He later lent money to banks. Veterans marched for their bonus, and troops drove them out. Voters chose Roosevelt.',
  layout: 'layered',
  sideLabels: ['Voluntary', 'Federal'],
  story: {
    objectives: {
      ah1: ['Explain voluntarism', 'Explain the Bonus Army', 'Explain the 1932 election'],
      apush: [
        'Explain responses to the Depression (Topic 7.9)',
        'Explain debates over government (Topic 7.10)',
        'Explain the election of 1932 (Topic 7.10)',
      ],
    },
    beats: [
      {
        id: 'pledge',
        kicker: '1929',
        headline: 'Ask business to help',
        body: [
          'Herbert Hoover was not idle. He had a strong record as an organizer of relief. But he believed that voluntary action and local help should come first, and that direct federal aid would weaken people’s self reliance.',
          'He urged business leaders to keep wages up and relied on charities and local governments for relief.[^nd4-1] Many firms promised to hold the line, but falling sales soon forced cuts. Charities and city budgets ran dry. The need was far larger than these groups could meet.',
        ],
        checkId: 'nd4-q1',
      },
      {
        id: 'loans',
        imageId: 'hoover-1932',
        kicker: '1932',
        headline: 'Loans for banks',
        body: [
          'As the slump deepened, Hoover went further than earlier presidents had. In 1932 he created the Reconstruction Finance Corporation with 2 billion dollars.[^nd4-1]',
          'It lent money to banks and firms to keep them from failing.[^nd4-1] The hope was that help at the top would flow down as loans and jobs. Critics asked why banks could receive aid while hungry families could not. The agency was important all the same, and Roosevelt later made wide use of it.',
        ],
        checkId: 'nd4-q2',
      },
      {
        id: 'bonus',
        imageId: 'bonus-army',
        kicker: 'Spring 1932',
        headline: 'The Bonus Army',
        body: [
          'Congress had promised veterans of the First World War a bonus, to be paid years later. In the spring of 1932, about fifteen thousand of them came to Washington to ask for early payment.[^nd4-1]',
          'Many were out of work and brought their families. They camped in shacks and tents and called themselves the Bonus Army. The Senate turned down the plan. Some went home, but thousands stayed, with nowhere better to go. They were for the most part orderly, though officials worried about radicals among them.',
        ],
        checkId: 'nd4-q3',
      },
      {
        id: 'troops',
        imageId: 'camp-fire',
        kicker: 'Summer 1932',
        headline: 'Troops clear the camp',
        body: [
          'In late July officials moved to clear the protesters. In a clash, police fired, and two veterans died. Troops under General Douglas MacArthur then drove the marchers out and burned the camp.[^nd4-1]',
          'Soldiers using force against former soldiers shocked much of the public. Newsreels and photographs spread the scene. Hoover had not ordered all that MacArthur did, but he took the blame. The episode fixed an image of a government that did not care, just months before an election.',
        ],
        checkId: 'nd4-q4',
      },
      {
        id: 'creed',
        kicker: 'The campaign',
        headline: 'Two philosophies',
        body: [
          'The campaign of 1932 offered a real choice about what government should do. Hoover warned voters, “It is a contest between two philosophies of government.”[^ND05] [^nd4-3]',
          'He said that Roosevelt’s plans would build a huge federal power that would harm the whole system of free enterprise and local rule.[^nd4-3] Roosevelt promised a new deal and bold trial of new methods, though his plans were often vague. The questions they raised about the size and duty of government are still argued today.',
        ],
        visual: { kind: 'quote', citationId: 'ND05' },
        checkId: 'nd4-q5',
      },
      {
        id: 'vote',
        imageId: 'fdr-1932',
        kicker: 'November 1932',
        headline: 'Roosevelt wins',
        body: [
          'Voters were ready for change. Franklin Roosevelt, the governor of New York, had used a wheelchair since polio, though the public rarely saw it. He projected energy and hope.',
          'He won about twenty three million votes to Hoover’s fifteen million and carried all but six states.[^nd4-2] Democrats gained large majorities in Congress. The result was a rejection of Hoover and also a chance for something new. Banks were failing as the new president waited to take office.',
        ],
        checkId: 'nd4-q6',
      },
    ],
    debate: {
      question: 'Did Hoover do too little?',
      agreed: 'He acted, but within narrow limits.[^nd4-1]',
      positions: [
        {
          label: 'Too little',
          claim: 'People needed direct aid.',
          evidence: ['He refused direct relief.[^nd4-1]', 'The camp was cleared by force.[^nd4-1]'],
        },
        {
          label: 'More than before',
          claim: 'He broke some old habits.',
          evidence: ['He made the loan agency.[^nd4-1]', 'He sought private help.[^nd4-1]'],
        },
      ],
    },
    evidence: ['ND05', 'ND15'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Hoover meets business leaders', date: '1929' },
            { label: 'The loan agency is created', date: 'early 1932' },
            { label: 'The Bonus Army is driven out', date: 'summer 1932' },
            { label: 'Roosevelt wins', date: 'November 1932' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did Hoover resist direct relief?',
          starters: ['He', 'He feared', 'So'],
          checklist: ['Mentions his beliefs', 'Mentions self reliance or government'],
          model: 'He trusted hard work and charity. He feared handouts would weaken people. So he avoided direct aid.',
        },
        {
          kind: 'explain',
          prompt: 'Why did voters turn to Roosevelt?',
          starters: ['Hard times', 'Hoover', 'So'],
          checklist: ['Mentions hardship', 'Mentions a wish for change'],
          model: 'Hard times dragged on. Hoover’s steps seemed weak. So voters chose change.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'ND05',
          intro: 'Read this sentence, then answer the questions.',
          questions: [
            {
              id: 'nd4-s1',
              question: 'The speaker is',
              options: [
                'a veteran who had camped near the river',
                'a farmer who was losing his family land',
                'a banker who wished to close his doors',
                'a president seeking re-election',
              ],
              correctIndex: 3,
              rationale: 'Hoover in 1932.',
            },
            {
              id: 'nd4-s2',
              question: 'He believes the rival plan would',
              options: [
                'change how government works',
                'leave the whole system just as it was',
                'raise the pay of every soldier overnight',
                'end all help that private groups gave',
              ],
              correctIndex: 0,
              rationale: 'He fears new deals.',
            },
            {
              id: 'nd4-s3',
              question: 'Voters answered by',
              options: [
                'returning him to office with ease',
                'refusing altogether to vote in that election',
                'choosing his rival by a wide margin',
                'electing a general from the army',
              ],
              correctIndex: 2,
              rationale: 'Roosevelt won.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'ND05',
          intro: 'Answer (a), (b), and (c) using the sentence and the chapter.',
          parts: [
            {
              label: 'a',
              prompt: 'Briefly describe the two philosophies the speaker means.',
              model: 'Limited government against broad federal action.',
            },
            { label: 'b', prompt: 'Briefly explain ONE Hoover policy.', model: 'Voluntary pledges or loans to banks.' },
            { label: 'c', prompt: 'Briefly explain ONE event that hurt him.', model: 'The clearing of the Bonus Army.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which Hoover’s response differed from earlier federal policy.',
          reasoning: 'Change and continuity',
          scaffold: [
            { label: 'Thesis', hint: 'Say how new it was.' },
            { label: 'Context', hint: 'Republican rule in the 1920s.' },
            { label: 'Change', hint: 'Federal loans.' },
            { label: 'Continuity', hint: 'Faith in business and charity.' },
            { label: 'Complexity', hint: 'Show what drew criticism.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: ['Hoover tried pledges and loans while hardship grew.[^nd4-1]', 'Voters gave his rival a sweeping win.[^nd4-2]'],
    keyEvents: [
      { date: '1929', title: 'Pledges', detail: 'Business is asked to help.' },
      { date: '1932', title: 'RFC', detail: 'Loans to banks.' },
      { date: '1932', title: 'Bonus Army', detail: 'Troops clear the camp.' },
      { date: '1932', title: 'Election', detail: 'Roosevelt wins.' },
    ],
  },
  washington: {
    keyActors: ['Herbert Hoover'],
    strategicObjective: 'Restore confidence without direct relief.',
    underlyingAssumptions: ['Self help builds character.[^nd4-1]'],
    internalDebates: ['How far to go.[^nd4-1]'],
    homeFrontConstraints: ['A deepening slump.[^nd4-1]'],
  },
  hanoi: {
    keyActors: ['Veterans'],
    strategicObjective: 'Receive their bonus now.',
    underlyingAssumptions: ['They had served and were in need.[^nd4-1]'],
    internalDebates: ['Whether to stay in camp.[^nd4-1]'],
    homeFrontConstraints: ['Senate refusal and force.[^nd4-1]'],
  },
  causalChain: {
    decision: { actor: 'Hoover', action: 'He relied on pledges and loans.', date: '1929–1932' },
    assumption: { premise: 'Business would restore growth.', blindSpot: 'Hardship would deepen.' },
    result: { immediate: 'Anger grew.', counterAction: 'Voters chose Roosevelt.' },
    unintendedConsequence: 'A new program began.',
    nextDecision: 'What did the new president do?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'What would the new president try?', framing: 'A rush of laws in the first hundred days.' },
  citations: ['ND05', 'ND15', 'nd4-1', 'nd4-2', 'nd4-3'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
