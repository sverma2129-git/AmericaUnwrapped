import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'global-new-order',
  number: 1,
  timeframe: '1989–1992',
  leadImageId: 'wall',
  title: 'After the Cold War',
  subtitle: 'The Berlin Wall, the Soviet collapse, the Gulf War and troubles at home',
  summary: 'The Berlin Wall opened and the Soviet Union broke apart. The United States led a war to free Kuwait. At home, money worries grew.',
  layout: 'layered',
  sideLabels: ['New power', 'New limits'],
  story: {
    objectives: {
      ah1: ['Explain the end of the Cold War', 'Explain the Gulf War', 'Explain troubles at home'],
      apush: ['Explain the end of the Cold War (Topic 9.3)', 'Explain a changing economy (Topic 9.4)', 'Explain cause and effect (Topic 9.3)'],
    },
    beats: [
      {
        id: 'wall',
        imageId: 'wall',
        kicker: 'November 1989',
        headline: 'A wall opens',
        body: [
          'For about forty years the Cold War had shaped American policy. Then, with surprising speed, it began to unravel. The Soviet leader Mikhail Gorbachev loosened controls and would not use force to hold on to Eastern Europe. One Communist government after another fell.',
          'In Berlin, where a wall had divided the city since 1961, “peaceful protesters in East Germany marched through checkpoints at the Berlin Wall.”[^GZ01] [^gz1-1] It was November 1989. People climbed on the wall and broke off pieces.',
        ],
        visual: { kind: 'quote', citationId: 'GZ01' },
        checkId: 'gz1-q1',
      },
      {
        id: 'collapse',
        imageId: 'bush-gorbachev',
        kicker: '1991',
        headline: 'The Soviets fall',
        body: [
          'The changes reached the Soviet Union itself. Its economy was failing, and its many peoples pressed for more control of their own affairs. Hard line officials tried to seize power in 1991 and failed.',
          'By December 1991 the Soviet Union had broken apart into separate nations. The Cold War was over.[^gz1-1] The United States was left as the only superpower. That brought relief and new questions. Without a single great enemy, Americans had to decide what their power was for and when to use it.',
        ],
        checkId: 'gz1-q2',
      },
      {
        id: 'panama',
        kicker: 'December 1989',
        headline: 'Panama',
        body: [
          'President George H. W. Bush had served as vice president under Reagan and had long experience in foreign affairs. One early test was close to home.',
          'Panama’s ruler, Manuel Noriega, had become a problem for American policy. In December 1989 Bush sent troops to Panama. They removed him.[^gz1-1] The action showed that the end of the Cold War would not end American use of force in Latin America.',
        ],
        checkId: 'gz1-q3',
      },
      {
        id: 'gulf',
        imageId: 'desert-storm',
        kicker: '1990–1991',
        headline: 'The Gulf War',
        body: [
          'In August 1990 Iraq, under Saddam Hussein, seized Kuwait, a land rich in oil.[^gz1-1] Leaders feared that he might next threaten Saudi Arabia and gain a hold on much of the world’s supply.',
          'Bush built a coalition of thirty-four countries, with support from the United Nations.[^gz1-1] In early 1991 the operation called Desert Storm began with weeks of air attacks, followed by a very short ground war that drove Iraq’s army out. American losses were light. Saddam stayed in power, which later became a matter of dispute.',
        ],
        checkId: 'gz1-q4',
      },
      {
        id: 'ada',
        imageId: 'ada',
        kicker: '1990',
        headline: 'A rights law',
        body: [
          'At home, one of the important laws of these years came with support from both parties. Activists with disabilities had long pressed for equal access to jobs, schools and public places.',
          'Bush backed and signed the Americans with Disabilities Act in 1990. It banned discrimination against people with disabilities and required reasonable changes to make jobs and public places open to them.[^gz1-1] The law applied ideas from the civil rights movement to a new group. Its effects can be seen in buildings and streets across the country.',
        ],
        checkId: 'gz1-q5',
      },
      {
        id: 'debt',
        kicker: 'At home',
        headline: 'Debt and doubt',
        body: [
          'Large budget deficits left over from the 1980s troubled the country. The government owed more each year, and many voters worried about money.[^gz1-1]',
          'Bush had promised no new taxes. In 1990 he agreed to raise some in a deal to reduce the deficit, which angered many in his own party. A recession then raised unemployment. Though he had been very popular after the Gulf War, the economy now weighed him down. By the 1992 election many voters wanted a change.',
        ],
        checkId: 'gz1-q6',
      },
    ],
    debate: {
      question: 'Did the end of the Cold War make the world safer?',
      agreed: 'One great danger ended, but new ones appeared.[^gz1-1]',
      positions: [
        { label: 'Safer', claim: 'The great rivalry ended.', evidence: ['The wall opened.[^GZ01]', 'The Soviet state collapsed.[^gz1-1]'] },
        { label: 'Not safer', claim: 'War still came.', evidence: ['Iraq seized Kuwait.[^gz1-1]', 'Troops fought abroad.[^gz1-1]'] },
      ],
    },
    evidence: ['GZ01'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'The Berlin Wall opens', date: 'November 1989' },
            { label: 'Troops enter Panama', date: 'December 1989' },
            { label: 'Iraq invades Kuwait', date: 'August 1990' },
            { label: 'The Soviet Union collapses', date: 'December 1991' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did the Gulf War matter?',
          starters: ['Iraq', 'The allies', 'So'],
          checklist: ['Mentions Kuwait', 'Mentions allies'],
          model: 'Iraq took Kuwait. The allies forced it out. So American power looked great.',
        },
        {
          kind: 'explain',
          prompt: 'Why did Bush face trouble at home?',
          starters: ['The debt', 'Voters', 'So'],
          checklist: ['Mentions debt', 'Mentions the economy'],
          model: 'The debt was large. Voters felt worried. So his support fell.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'GZ01',
          intro: 'Read this sentence, then answer the questions.',
          questions: [
            {
              id: 'gz1-s1',
              question: 'The event described happened in',
              options: ['1945', '1962', '1989', '2001'],
              correctIndex: 2,
              rationale: '1989.',
            },
            {
              id: 'gz1-s2',
              question: 'It was part of',
              options: ['the building of the New Deal', 'the start of the Korean War', 'the passage of the Great Society', 'the fall of communism in Europe'],
              correctIndex: 3,
              rationale: 'Collapse.',
            },
            {
              id: 'gz1-s3',
              question: 'A result soon after was',
              options: ['the start of the Vietnam War', 'a new Berlin airlift', 'the end of the Soviet Union', 'the Cuban missile crisis'],
              correctIndex: 2,
              rationale: '1991.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'GZ01',
          intro: 'Answer (a), (b), and (c) using the sentence and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe the event.', model: 'East Germans crossed the wall.' },
            { label: 'b', prompt: 'Briefly explain ONE later change.', model: 'The Soviet Union collapsed.' },
            { label: 'c', prompt: 'Briefly explain ONE later use of American force.', model: 'Panama or the Gulf War.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which the end of the Cold War changed the American role in the world.',
          reasoning: 'Change and continuity',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much.' },
            { label: 'Context', hint: 'Containment.' },
            { label: 'Change', hint: 'No rival.' },
            { label: 'Continuity', hint: 'Use of force.' },
            { label: 'Complexity', hint: 'Weigh costs.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: ['The long rivalry ended faster than most expected.[^gz1-1]', 'The United States stood as the one great power.[^gz1-1]'],
    keyEvents: [
      { date: '1989', title: 'Wall', detail: 'It opens.' },
      { date: '1990', title: 'Kuwait', detail: 'Invaded.' },
      { date: '1991', title: 'War', detail: 'Iraq is pushed out.' },
      { date: '1991', title: 'Soviets', detail: 'Collapse.' },
    ],
  },
  washington: {
    keyActors: ['George H. W. Bush'],
    strategicObjective: 'Lead a world with one great power.',
    underlyingAssumptions: ['Invasion must not stand.[^gz1-1]'],
    internalDebates: ['How to use power.[^gz1-1]'],
    homeFrontConstraints: ['Debt at home.[^gz1-1]'],
  },
  hanoi: {
    keyActors: ['Saddam Hussein'],
    strategicObjective: 'Seize oil wealth.',
    underlyingAssumptions: ['Kuwait has wealth.[^gz1-1]'],
    internalDebates: ['Whether to leave.[^gz1-1]'],
    homeFrontConstraints: ['A large alliance.[^gz1-1]'],
  },
  causalChain: {
    decision: { actor: 'Iraq', action: 'It seized Kuwait.', date: '1990' },
    assumption: { premise: 'Allies would stand aside.', blindSpot: 'They would act.' },
    result: { immediate: 'A group formed.', counterAction: 'War followed.' },
    unintendedConsequence: 'Iraq left.',
    nextDecision: 'What did voters think at home?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'Who won the 1992 election?', framing: 'Bill Clinton, who stressed the economy.' },
  citations: ['GZ01', 'gz1-1'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
