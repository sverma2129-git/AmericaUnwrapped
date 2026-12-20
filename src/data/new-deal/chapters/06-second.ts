import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'new-deal-second',
  number: 6,
  timeframe: '1934–1937',
  leadImageId: 'social-security',
  title: 'Critics and the second New Deal',
  subtitle: 'Share Our Wealth, Social Security, labor rights and a huge victory',
  summary: 'Critics on the right and left attacked the New Deal. Roosevelt added Social Security, more jobs and labor rights. He won again by a huge margin.',
  layout: 'layered',
  sideLabels: ['Critics', 'Supporters'],
  story: {
    objectives: {
      ah1: ['Explain the critics', 'Explain new protections', 'Explain the labor surge'],
      apush: ['Explain critiques of the New Deal (Topic 7.10)', 'Explain long term reforms (Topic 7.10)', 'Explain labor and politics (Topic 7.10)'],
    },
    beats: [
      {
        id: 'critics',
        kicker: 'Right and left',
        headline: 'Attacks',
        body: [
          'By 1934 the economy was better, but far from well. The New Deal now came under fire from two sides.[^nd6-1]',
          'On the right, the Liberty League, backed by wealthy business figures, said it went too far and threatened freedom and property. On the left, others said it did too little. Francis Townsend called for pensions for the old. The radio priest Charles Coughlin attacked bankers. The writer Upton Sinclair ran for governor of California on a plan to end poverty.[^nd6-1]',
        ],
        checkId: 'nd6-q1',
      },
      {
        id: 'long',
        imageId: 'long',
        kicker: 'Louisiana',
        headline: 'Share Our Wealth',
        body: [
          'The most powerful challenger was Senator Huey Long of Louisiana. His Share Our Wealth plan would tax great fortunes and give each family a basic income. He said, “We have to limit fortunes.”[^ND08] [^nd6-3]',
          'Millions joined his clubs. Long had built roads and schools in Louisiana, and he had also ruled the state with a heavy hand. He seemed likely to run for president, but he was shot dead in 1935.[^nd6-1] Pressure from such movements helped push Roosevelt to act more boldly.',
        ],
        visual: { kind: 'quote', citationId: 'ND08' },
        checkId: 'nd6-q2',
      },
      {
        id: 'security',
        imageId: 'social-security',
        kicker: '1935',
        headline: 'Social Security',
        body: [
          'In 1935 came a second burst of reform, often called the Second New Deal. The Works Progress Administration hired millions. The most lasting law was the Social Security Act.[^nd6-1]',
          'It gave pensions to the old, pay to the jobless and aid to some children and people with disabilities. Workers and employers paid into the pension system. It left out farm workers and household servants.[^nd6-1] Those jobs employed many Black Americans and women, so millions were excluded at the start.',
        ],
        checkId: 'nd6-q3',
      },
      {
        id: 'wagner',
        kicker: '1935',
        headline: 'Labor’s charter',
        body: [
          'Workers also gained new power. The Wagner Act of 1935 backed their right to form unions. It gave them “the right to self-organization.”[^ND09] [^nd6-1]',
          'Employers had to bargain with unions that workers chose, and many unfair tactics were banned. A new board enforced the law. The government had often sided with employers in the past. Now it protected organizing. John L. Lewis led a new group, the Congress of Industrial Organizations, which set out to organize whole industries, skilled and unskilled alike.[^nd6-2]',
        ],
        visual: { kind: 'quote', citationId: 'ND09' },
        checkId: 'nd6-q4',
      },
      {
        id: 'sitdown',
        imageId: 'sit-down',
        kicker: '1937',
        headline: 'Sit down at Flint',
        body: [
          'A law on paper did not make companies bargain. Workers used a bold method in Flint, Michigan. Late in 1936 auto workers stayed inside their plant and refused to leave.[^nd6-2]',
          'Because they held the machines, the company could not easily bring in other workers. Families and supporters passed food through the windows. In early 1937 General Motors agreed to recognize the union.[^nd6-2] Union membership then grew quickly in steel, autos and other industries, though some employers resisted with violence.',
        ],
        checkId: 'nd6-q5',
      },
      {
        id: 'landslide',
        kicker: '1936',
        headline: 'A landslide',
        body: [
          'The election of 1936 was a test of the whole program. In accepting his party’s nomination, Roosevelt said his people had “a rendezvous with destiny.”[^ND10]',
          'He beat the Republican Alf Landon by 523 electoral votes to 8.[^nd6-1] His support joined city workers, union members, many immigrants and their children, Black voters who left the party of Lincoln, white Southerners, farmers and liberals. This New Deal coalition would shape elections for decades, though its members did not always agree.',
        ],
        visual: { kind: 'quote', citationId: 'ND10' },
        checkId: 'nd6-q6',
      },
    ],
    debate: {
      question: 'Did the second New Deal save capitalism or challenge it?',
      agreed: 'It reformed the system without replacing it.[^nd6-1]',
      positions: [
        {
          label: 'Saved',
          claim: 'It eased pressure for more radical plans.',
          evidence: ['Private firms remained.[^nd6-1]', 'Critics lost ground.[^nd6-1]'],
        },
        {
          label: 'Challenged',
          claim: 'It gave workers and the old new power.',
          evidence: ['Unions grew.[^nd6-2]', 'Pensions were created.[^nd6-1]'],
        },
      ],
    },
    evidence: ['ND08', 'ND09'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Long launches his program', date: '1934' },
            { label: 'Social Security passes', date: '1935' },
            { label: 'Roosevelt wins again', date: '1936' },
            { label: 'Flint workers win recognition', date: '1937' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did Roosevelt launch a second wave?',
          starters: ['Critics', 'The courts', 'So'],
          checklist: ['Mentions critics or courts', 'Mentions new laws'],
          model: 'Critics said help was too small. Courts had struck down laws. So he pushed new ones.',
        },
        {
          kind: 'explain',
          prompt: 'How did the labor law help unions?',
          starters: ['It', 'Workers', 'So'],
          checklist: ['Mentions the right to organize', 'Mentions bargaining'],
          model: 'It guaranteed the right to organize. Workers could bargain together. So unions grew fast.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'ND09',
          intro: 'Read this phrase, then answer the questions.',
          questions: [
            {
              id: 'nd6-s1',
              question: 'The law containing these words aimed to',
              options: [
                'shut down every union in the nation',
                'lower the pay of factory workers',
                'protect union activity',
                'end the right of firms to hire anyone',
              ],
              correctIndex: 2,
              rationale: 'Protection.',
            },
            {
              id: 'nd6-s2',
              question: 'One result was',
              options: [
                'the end of all strikes for years',
                'a surge in union membership',
                'a sharp drop in factory output for good',
                'the closing of every car plant',
              ],
              correctIndex: 1,
              rationale: 'Unions grew.',
            },
            {
              id: 'nd6-s3',
              question: 'A tactic used soon after was',
              options: ['the sit down strike', 'the boycott of British goods', 'the petition to a foreign king', 'the march to a mountain fort'],
              correctIndex: 0,
              rationale: 'Flint.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'ND08',
          intro: 'Answer (a), (b), and (c) using the sentence and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe what the speaker wants.', model: 'Limits on large fortunes to help others.' },
            { label: 'b', prompt: 'Briefly explain ONE other critic.', model: 'The Liberty League, Townsend, Coughlin or Sinclair.' },
            { label: 'c', prompt: 'Briefly explain ONE response by the president.', model: 'Social Security, work relief or labor rights.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which critics shaped the New Deal.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much they mattered.' },
            { label: 'Context', hint: 'Early programs.' },
            { label: 'Pressure', hint: 'Long and others.' },
            { label: 'Response', hint: '1935 laws.' },
            { label: 'Complexity', hint: 'Courts and unions.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: ['Pressure from critics helped bring a second round of laws.[^nd6-1]', 'Workers and voters backed the change.[^nd6-2] [^nd6-1]'],
    keyEvents: [
      { date: '1935', title: 'Social Security', detail: 'Pensions begin.' },
      { date: '1935', title: 'Wagner Act', detail: 'Unions protected.' },
      { date: '1936', title: 'Landslide', detail: 'Roosevelt wins.' },
      { date: '1937', title: 'Flint', detail: 'Auto workers win.' },
    ],
  },
  washington: {
    keyActors: ['Huey Long'],
    strategicObjective: 'Share the nation’s wealth.',
    underlyingAssumptions: ['Fortunes are too large.[^nd6-3]'],
    internalDebates: ['Whether to run for president.[^nd6-1]'],
    homeFrontConstraints: ['His death.[^nd6-1]'],
  },
  hanoi: {
    keyActors: ['Auto workers'],
    strategicObjective: 'Win recognition for their union.',
    underlyingAssumptions: ['Holding the plant gives power.[^nd6-2]'],
    internalDebates: ['How long to stay.[^nd6-2]'],
    homeFrontConstraints: ['Company resistance.[^nd6-2]'],
  },
  causalChain: {
    decision: { actor: 'Congress', action: 'It passed the labor act.', date: '1935' },
    assumption: { premise: 'Unions would stay weak.', blindSpot: 'They would grow.' },
    result: { immediate: 'Workers organized.', counterAction: 'Flint won.' },
    unintendedConsequence: 'Labor joined the coalition.',
    nextDecision: 'What went wrong next?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'What limits did the New Deal hit?', framing: 'A court fight, a new slump and unequal benefits.' },
  citations: ['ND08', 'ND09', 'ND10', 'nd6-1', 'nd6-2', 'nd6-3'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
