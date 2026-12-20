import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'new-deal-limits',
  number: 7,
  timeframe: '1937–1940',
  leadImageId: 'court-bill',
  title: 'Limits and legacy',
  subtitle: 'Court packing, a new slump, unequal benefits and a changed government',
  summary: 'Roosevelt tried to add judges and lost. Spending cuts brought a new slump. Many Black Americans were left out. The government’s role had grown for good.',
  layout: 'layered',
  sideLabels: ['Success', 'Limits'],
  story: {
    objectives: {
      ah1: ['Explain court packing', 'Explain the 1937 recession', 'Weigh the legacy'],
      apush: ['Explain limits of the New Deal (Topic 7.10)', 'Explain its legacy (Topic 7.10)', 'Compare interpretations (Topic 7.10)'],
    },
    beats: [
      {
        id: 'promise',
        imageId: 'inaugural-1937',
        kicker: '1937',
        headline: 'Unfinished work',
        body: [
          'Roosevelt began his second term with great political strength. He did not claim that the job was done. In his inaugural address of 1937 he saw “one-third of a nation” still in need.[^ND11]',
          'He meant people who were badly housed, clothed and fed. The words set a large goal. They also admitted how much remained after four years of effort. What followed was a run of setbacks, and the pace of reform slowed sharply.',
        ],
        visual: { kind: 'quote', citationId: 'ND11' },
        checkId: 'nd7-q1',
      },
      {
        id: 'court',
        imageId: 'court-bill',
        kicker: '1937',
        headline: 'The court plan',
        body: [
          'The Supreme Court had struck down important New Deal laws. Roosevelt asked Congress to let him add a justice for each one over seventy who stayed on, up to six new seats.[^nd7-1]',
          'He spoke of helping an overworked Court, but most people saw an effort to change its rulings. Congress balked, even in his own party.[^nd7-1] Many feared damage to the independence of judges. The Court soon upheld major laws, so he gained some of what he wanted, but he lost much political strength.',
        ],
        checkId: 'nd7-q2',
      },
      {
        id: 'recession',
        kicker: '1937',
        headline: 'A new slump',
        body: [
          'By 1937 production had recovered a good deal. Hoping to balance the budget, the administration cut spending.[^nd7-1]',
          'A sharp recession followed. Millions more lost their jobs.[^nd7-1] Roosevelt returned to spending, and the economy improved again. The episode is often cited in debates about whether government spending can support recovery. Full employment did not return until the huge outlays of the Second World War.',
        ],
        checkId: 'nd7-q3',
      },
      {
        id: 'wage',
        kicker: '1938',
        headline: 'A floor for work',
        body: [
          'One more major law passed before reform stalled. The Fair Labor Standards Act of 1938 set a national minimum wage and limited child labor.[^nd7-1]',
          'It also set standard hours, with extra pay for overtime. The first minimum was low, and many kinds of work were not covered. Southern members of Congress had fought the bill, since low wages drew industry to their region. Even so, the principle that Washington could set a floor for work was now law.',
        ],
        checkId: 'nd7-q4',
      },
      {
        id: 'race',
        imageId: 'bethune',
        kicker: 'Left out',
        headline: 'Unequal gains',
        body: [
          'Black Americans gained jobs and relief from the New Deal, but often got less than whites. Local officials could deny them aid, and Roosevelt would not risk Southern votes to pass a law against lynching.[^nd7-1]',
          'Some advisers pushed from inside. Mary McLeod Bethune led Black affairs in a youth agency. She called democracy “a goal towards which our nation is marching.”[^ND12] [^nd7-1] Native Americans saw a change too, as a 1934 law ended the policy of forced assimilation.[^nd7-2]',
        ],
        visual: { kind: 'quote', citationId: 'ND12' },
        checkId: 'nd7-q5',
      },
      {
        id: 'legacy',
        imageId: 'perkins',
        kicker: 'What lasted',
        headline: 'A bigger government',
        body: [
          'The New Deal did not end the Depression by itself. It did change what Americans expected of their government. Frances Perkins, the Secretary of Labor, became the first woman in a cabinet.[^nd7-1]',
          'Washington now took charge of economic stability. It insured bank deposits, watched the stock market, paid old age pensions and protected unions.[^nd7-1] Supporters say it saved capitalism and democracy. Critics say it gave the federal government too much power. A strong essay weighs both relief and limits.',
        ],
        checkId: 'nd7-q6',
      },
    ],
    debate: {
      question: 'Was the New Deal a success?',
      agreed: 'It built protections but did not end the slump or inequality.[^nd7-1]',
      positions: [
        {
          label: 'Success',
          claim: 'It saved homes and farms and set standards.',
          evidence: ['Wages got a floor.[^nd7-1]', 'Washington took responsibility.[^nd7-1]'],
        },
        { label: 'Limited', claim: 'Recovery was slow and uneven.', evidence: ['A recession returned.[^nd7-1]', 'Many were left out.[^nd7-1]'] },
      ],
    },
    evidence: ['ND11', 'ND12'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Roosevelt names the one third', date: 'January 1937' },
            { label: 'The court plan is defeated', date: '1937' },
            { label: 'A recession hits', date: 'later 1937' },
            { label: 'The wage law passes', date: '1938' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did the court plan anger people?',
          starters: ['It', 'Some', 'So'],
          checklist: ['Mentions power of the president', 'Mentions the courts'],
          model: 'It would add friendly judges. Some feared too much power. So it failed.',
        },
        {
          kind: 'explain',
          prompt: 'Why were many Black Americans left out?',
          starters: ['Some', 'Hiring', 'So'],
          checklist: ['Names a program', 'Mentions bias or job type'],
          model: 'Some laws skipped farm and home work. Hiring was also unfair. So many gained little.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'ND11',
          intro: 'Read this sentence, then answer the questions.',
          questions: [
            {
              id: 'nd7-s1',
              question: 'The speaker’s main point is that',
              options: [
                'the nation had never been so wealthy',
                'many still lacked basic needs',
                'aid should end at the start of the term',
                'only foreign lands had poor citizens',
              ],
              correctIndex: 1,
              rationale: 'Poverty remains.',
            },
            {
              id: 'nd7-s2',
              question: 'An action he took soon after was',
              options: ['closing every bank in the land', 'asking to add justices', 'sending troops to Latin America', 'ending the tax on all incomes'],
              correctIndex: 1,
              rationale: 'Court plan.',
            },
            {
              id: 'nd7-s3',
              question: 'A later law that fit his concern',
              options: ['banned all unions from factories', 'sold the national parks to firms', 'cut off all aid to the jobless', 'set a minimum wage'],
              correctIndex: 3,
              rationale: 'Standards.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'ND12',
          intro: 'Answer (a), (b), and (c) using the phrase and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe what Bethune means.', model: 'Equal democracy was a goal not yet met.' },
            {
              label: 'b',
              prompt: 'Briefly explain ONE way New Deal programs excluded Black Americans.',
              model: 'Bias in hiring or the leaving out of farm and domestic workers.',
            },
            { label: 'c', prompt: 'Briefly explain ONE lasting change.', model: 'Social Security, the minimum wage or a larger federal role.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which the New Deal changed American society.',
          reasoning: 'Change and continuity',
          scaffold: [
            { label: 'Thesis', hint: 'Weigh change against limits.' },
            { label: 'Context', hint: 'Hoover years.' },
            { label: 'Change', hint: 'Safety net and labor rights.' },
            { label: 'Continuity', hint: 'Race and private ownership.' },
            { label: 'Complexity', hint: 'Short and long term.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: ['A court fight and a new slump slowed the reform drive.[^nd7-1]', 'Much of the new government role lasted.[^nd7-1]'],
    keyEvents: [
      { date: '1937', title: 'Court plan', detail: 'It fails.' },
      { date: '1937', title: 'Recession', detail: 'Jobs vanish.' },
      { date: '1938', title: 'Wage law', detail: 'A floor is set.' },
      { date: '1940', title: 'War nears', detail: 'Attention turns abroad.' },
    ],
  },
  washington: {
    keyActors: ['Franklin Roosevelt'],
    strategicObjective: 'Protect New Deal laws from the courts.',
    underlyingAssumptions: ['More judges would help.[^nd7-1]'],
    internalDebates: ['How boldly to act.[^nd7-1]'],
    homeFrontConstraints: ['His own party objected.[^nd7-1]'],
  },
  hanoi: {
    keyActors: ['Mary McLeod Bethune'],
    strategicObjective: 'Open New Deal programs to Black youth.',
    underlyingAssumptions: ['Democracy must include all.[^nd7-1]'],
    internalDebates: ['Whether to work inside government.[^nd7-1]'],
    homeFrontConstraints: ['Unequal hiring.[^nd7-1]'],
  },
  causalChain: {
    decision: { actor: 'Roosevelt', action: 'He cut spending to balance the books.', date: '1937' },
    assumption: { premise: 'Recovery would continue.', blindSpot: 'A new slump would come.' },
    result: { immediate: 'Jobs were lost.', counterAction: 'Spending resumed as war neared.' },
    unintendedConsequence: 'The debate over the New Deal went on.',
    nextDecision: 'What happened abroad?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'What was rising overseas?', framing: 'Dictators and war.' },
  citations: ['ND11', 'ND12', 'nd7-1', 'nd7-2'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
