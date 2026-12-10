import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'gilded-south',
  number: 6,
  timeframe: '1877–1898',
  leadImageId: 'ida-wells',
  title: 'The New South and Jim Crow',
  subtitle: 'Promises of industry, segregation and resistance',
  summary: 'Southern leaders promised a New South of factories and trade. At the same time, white governments took away Black voting rights and passed Jim Crow laws. In 1896 the Supreme Court allowed segregation. Black leaders such as Ida B. Wells and Booker T. Washington answered in different ways.',
  isLandmark: true,
  layout: 'layered',
  sideLabels: ['Promises', 'Realities'],
  story: {
    objectives: {
      ah1: [
        'Describe the idea of a New South',
        'Explain what Jim Crow laws and Plessy v. Ferguson did',
        'Compare how Ida B. Wells and Booker T. Washington responded',
      ],
      apush: [
        'Explain how the South changed and stayed the same after 1877 (Topic 6.4)',
        'Explain how segregation and violence limited African Americans (Topic 6.4)',
        'Compare the arguments of two sources (Skill 3.C)',
      ],
    },
    beats: [
      {
        id: 'newsouth',
        kicker: '1886',
        headline: 'A New South?',
        body: [
          'In 1886, editor Henry Grady told a New York crowd that the old South of slavery was dead. He promoted factories and trade.[^ga6-1]',
          'But white Southern leaders also took away Black voting rights and passed laws to segregate public life.[^ga6-1]',
        ],
        checkId: 'ga6-q1',
      },
      {
        id: 'terror',
        imageId: 'ida-wells',
        kicker: '1880s–1890s',
        headline: 'Lynching',
        body: [
          'White mobs killed about 5,000 Black Americans by lynching between the 1880s and the 1950s.[^ga6-2]',
          'In 1892, after three of her friends were killed in Memphis, Ida B. Wells published Southern Horrors. It exposed the false excuses for lynching.[^ga6-3]',
        ],
        checkId: 'ga6-q2',
      },
      {
        id: 'atlanta',
        imageId: 'booker-washington',
        kicker: '1895',
        headline: 'The Atlanta speech',
        body: [
          'In 1895 Booker T. Washington spoke at an exposition in Atlanta.[^ga6-6] He said: “In all things that are purely social we can be as separate as the fingers, yet one as the hand in all things essential to mutual progress.”[^GA08]',
          'Some called it a compromise. Historians still argue about it.[^ga6-6]',
        ],
        visual: { kind: 'quote', citationId: 'GA08' },
        checkId: 'ga6-q3',
      },
      {
        id: 'plessy',
        imageId: 'plessy-court',
        kicker: '1896',
        headline: 'Plessy v. Ferguson',
        body: [
          'A Louisiana law required “equal but separate accommodations for the white and colored races” on trains.[^GA10] In 1896 the Supreme Court upheld it.[^ga6-4]',
          'Only Justice Harlan disagreed. He wrote: “Our constitution is color-blind, and neither knows nor tolerates classes among citizens.”[^GA09]',
        ],
        visual: { kind: 'quote', citationId: 'GA09' },
        checkId: 'ga6-q4',
      },
      {
        id: 'wilmington',
        kicker: '1898',
        headline: 'Wilmington',
        body: [
          'In 1898, armed white men attacked the Black neighborhood of Wilmington, North Carolina. They killed dozens and forced city leaders to resign.[^ga6-5]',
          'Segregation and violence would shape the South for decades.',
        ],
        visual: { kind: 'consequence' },
        checkId: 'ga6-q5',
      },
    ],
    debate: {
      question: 'What was the best response to Jim Crow?',
      agreed: 'Black Southerners faced segregation and violence.[^ga6-2]',
      positions: [
        {
          label: 'Build up first',
          claim: 'Washington argued that economic progress would come before equal rights.',
          evidence: ['He accepted social separation for now.[^GA08]', 'He spoke for cooperation in Atlanta.[^ga6-6]'],
        },
        {
          label: 'Protest now',
          claim: 'Others argued that violence and unjust laws must be exposed and fought.',
          evidence: ['Wells documented lynching.[^ga6-3]', 'Harlan called segregation against the Constitution.[^GA09]'],
        },
      ],
    },
    evidence: ['GA08', 'GA09', 'GA10'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Grady speaks of a New South', date: '1886' },
            { label: 'Louisiana passes its Separate Car Act', date: '1890' },
            { label: 'Wells publishes Southern Horrors', date: '1892' },
            { label: 'Washington speaks in Atlanta', date: '1895' },
            { label: 'The Court decides Plessy v. Ferguson', date: '1896' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why is the New South called a promise and a contradiction?',
          starters: ['Leaders promised', 'At the same time', 'So'],
          checklist: ['Mentions industry', 'Mentions segregation or lost voting rights'],
          model: 'Leaders promised factories and trade. At the same time, they passed Jim Crow laws and took away Black voting rights. So the South changed in some ways but not in others.',
        },
        {
          kind: 'explain',
          prompt: 'What did Plessy v. Ferguson decide?',
          starters: ['A Louisiana law', 'The Court', 'This allowed'],
          checklist: ['Mentions separate train cars', 'Mentions segregation laws'],
          model: 'A Louisiana law required separate train cars for Black and white riders. The Court upheld it in 1896. This allowed segregation laws across the South.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'GA09',
          intro: 'Read Harlan’s words, then answer the questions.',
          questions: [
            {
              id: 'ga6-s1',
              question: 'What is Harlan’s argument?',
              options: [
                'States may separate races',
                'The Constitution does not allow classes of citizens',
                'Trains should be banned',
                'Courts should stay silent',
              ],
              correctIndex: 1,
              rationale: 'He calls the Constitution color-blind.',
            },
            {
              id: 'ga6-s2',
              question: 'How did the Court’s majority rule?',
              options: ['It upheld the segregation law', 'It struck down the law', 'It refused the case', 'It banned all railroads'],
              correctIndex: 0,
              rationale: 'Harlan was the lone dissent.',
            },
            {
              id: 'ga6-s3',
              question: 'When did the Court later reject Plessy?',
              options: ['In the Civil War', 'In 1877', 'In Brown v. Board of Education, 1954', 'In 1896'],
              correctIndex: 2,
              rationale: 'Brown overturned it for schools.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'GA08',
          intro: 'Answer (a), (b), and (c) using Washington’s words.',
          parts: [
            {
              label: 'a',
              prompt: 'Briefly describe Washington’s proposal.',
              model: 'Black and white Southerners would be separate socially but cooperate economically.',
            },
            {
              label: 'b',
              prompt: 'Briefly explain ONE reason he made this proposal.',
              model: 'He hoped economic progress would win respect in a violent, segregated South.',
            },
            { label: 'c', prompt: 'Briefly explain ONE different response to Jim Crow.', model: 'Ida B. Wells exposed lynching and demanded justice.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which the South changed between 1877 and 1898.',
          reasoning: 'Continuity and change',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much changed.' },
            { label: 'Context', hint: 'The end of Reconstruction.' },
            { label: 'Evidence one', hint: 'New industry and the New South idea.' },
            { label: 'Evidence two', hint: 'Jim Crow, lost voting rights and violence.' },
            { label: 'Complexity', hint: 'Weigh change against continuity.' },
          ],
        },
      ],
    },
  },
  landmarkMoment: {
    bannerTitle: 'A lone dissent',
    dateline: '1896',
    location: 'Washington, D.C.',
    quote: CITATION_REGISTRY.GA09.exactQuotation!,
    quoteCitationId: 'GA09',
    quoteSpeaker: 'Justice John Marshall Harlan',
    quoteContext: 'Harlan’s dissent in Plessy v. Ferguson',
  },
  whatHappened: {
    narrative: [
      'Southern leaders promised industry while building segregation.[^ga6-1]',
      'The Court allowed segregation, and Black leaders responded in different ways.[^ga6-4][^GA08]',
    ],
    keyEvents: [
      { date: '1886', title: 'New South speech', detail: 'Grady promotes a new economy.' },
      { date: '1892', title: 'Southern Horrors', detail: 'Wells exposes lynching.' },
      { date: '1895', title: 'Atlanta speech', detail: 'Washington proposes a bargain.' },
      { date: '1896', title: 'Plessy v. Ferguson', detail: 'The Court upholds segregation.' },
    ],
  },
  washington: {
    keyActors: ['Black Southerners', 'Ida B. Wells', 'Booker T. Washington'],
    strategicObjective: 'Gain safety, work and equal rights.',
    underlyingAssumptions: ['The law should protect all citizens.[^GA09]'],
    internalDebates: ['Whether to protest or build up first.[^ga6-6]'],
    homeFrontConstraints: ['Violence made open protest dangerous.[^ga6-2]'],
  },
  hanoi: {
    keyActors: ['White Southern leaders', 'State lawmakers', 'The Supreme Court'],
    strategicObjective: 'Build industry while keeping white control.',
    underlyingAssumptions: ['Segregation was legal if facilities were called equal.[^GA10]'],
    internalDebates: ['How far to go in taking away rights.[^ga6-1]'],
    homeFrontConstraints: ['Some voices, like Harlan’s, objected.[^GA09]'],
  },
  causalChain: {
    decision: { actor: 'The Supreme Court', action: 'It upheld a law requiring separate train cars.', date: '1896' },
    assumption: { premise: 'Separate could be equal.', blindSpot: 'Separate facilities were rarely equal.' },
    result: { immediate: 'States passed more segregation laws.', counterAction: 'Black leaders protested and organized.' },
    unintendedConsequence: 'Legal segregation lasted until the 1950s and 1960s.',
    nextDecision: 'Who would challenge the powerful in national politics?',
  },
  primaryDocuments: [],
  nextQuestion: {
    question: 'Could farmers change national politics?',
    framing: 'Farmers formed a new party and took on the gold standard. Chapter 7 follows them.',
  },
  citations: ['GA08', 'GA09', 'GA10', 'ga6-1', 'ga6-2', 'ga6-3', 'ga6-4', 'ga6-5', 'ga6-6'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
