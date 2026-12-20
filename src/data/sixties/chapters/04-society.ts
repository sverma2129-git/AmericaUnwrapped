import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'sixties-great-society',
  number: 4,
  timeframe: '1964–1968',
  leadImageId: 'appalachia',
  title: 'The Great Society',
  subtitle: 'A war on poverty, Medicare, schools, immigration and court rulings',
  summary: 'Johnson aimed to end poverty and widen opportunity. New laws funded schools, health care and job training. The courts widened the rights of the accused, and critics objected.',
  layout: 'layered',
  sideLabels: ['Government help', 'Limited government'],
  story: {
    objectives: {
      ah1: ['Explain the war on poverty', 'Explain major laws', 'Explain the opposition'],
      apush: ['Explain Great Society programs (Topic 8.9)', 'Explain the role of courts (Topic 8.11)', 'Explain conservative opposition (Topic 8.9)'],
    },
    beats: [
      {
        id: 'poverty',
        imageId: 'appalachia',
        kicker: '1964',
        headline: 'War on poverty',
        body: [
          'Johnson wanted to build what he called the Great Society. In the midst of plenty, many Americans were still poor. He declared a war on poverty.',
          'The Economic Opportunity Act of 1964 created new programs to train workers and help poor areas.[^sx4-1] Job programs taught trades to young people, and Head Start prepared young children for school. Poor residents were invited to help run local programs. Poverty fell in these years, though economists disagree about how much was due to the programs and how much to a growing economy.',
        ],
        checkId: 'sx4-q1',
      },
      {
        id: 'school',
        imageId: 'medicare',
        kicker: '1965',
        headline: 'Schools and health',
        body: [
          'The election of 1964 gave Johnson a huge majority, and laws came fast. The school act of 1965 sent federal money to public schools, with extra help for poor children.[^sx4-1]',
          'Medicare paid medical costs for older Americans, those over sixty-five.[^sx4-1] A companion program, Medicaid, helped many of the poor. Presidents since Truman had sought health coverage without success. These programs greatly widened the role of the federal government in daily life, and they remain central to it today.',
        ],
        checkId: 'sx4-q2',
      },
      {
        id: 'immig',
        kicker: '1965',
        headline: 'Immigration',
        body: [
          'Since the 1920s, immigration law had given large shares to northern and western Europe and small ones to others. Many saw this as unfair and out of step with the fight against discrimination.',
          'The Immigration Act of 1965 ended the rules that favored some Europeans.[^sx4-1] It gave weight to family ties and to skills. Few expected it to change the country much. In fact, over the following decades large numbers came from Asia and Latin America. It is one of the most far reaching laws of the period.',
        ],
        checkId: 'sx4-q3',
      },
      {
        id: 'gideon',
        kicker: '1963',
        headline: 'A lawyer',
        body: [
          'The Supreme Court, led by Chief Justice Earl Warren, was also widening rights. Clarence Gideon, a poor man in Florida, had been tried without a lawyer because he could not pay for one.',
          'In 1963 the Court ruled in his favor. It said that poor defendants in serious cases must be given lawyers, so that “every defendant stands equal before the law.”[^SX06] [^sx4-3] States now had to provide counsel to those who could not afford it.',
        ],
        visual: { kind: 'quote', citationId: 'SX06' },
        checkId: 'sx4-q4',
      },
      {
        id: 'miranda',
        kicker: '1966',
        headline: 'Warnings',
        body: [
          'Police questioning raised a related problem. A suspect who did not know his rights, alone in a room with officers, might feel forced to confess.',
          'In the Miranda case of 1966, the Court said police must warn suspects before questions: they may stay silent, what they say can be used against them and they have a right to a lawyer.[^sx4-4] Critics said the Court was making it harder to fight crime. That complaint became a major theme of conservative politics.',
        ],
        checkId: 'sx4-q5',
      },
      {
        id: 'goldwater',
        kicker: 'Opposition',
        headline: 'A rival view',
        body: [
          'Not everyone wanted a larger federal government. In 1964 Republicans nominated Senator Barry Goldwater of Arizona, who opposed much of the New Deal and voted against the Civil Rights Act.',
          'He said, “Extremism in the defense of liberty is no vice.”[^SX10] [^sx4-2] Many voters found him too extreme, and he lost badly. Yet his rejection of federal programs and his support for states’ rights proved popular in the Deep South.[^sx4-2] His campaign trained a new generation of conservative activists.',
        ],
        visual: { kind: 'quote', citationId: 'SX10' },
        checkId: 'sx4-q6',
      },
    ],
    debate: {
      question: 'Should the government fight poverty?',
      agreed: 'Supporters saw duty. Critics saw overreach.[^sx4-2]',
      positions: [
        {
          label: 'Yes',
          claim: 'Poverty limits opportunity.',
          evidence: ['Programs reached poor areas.[^sx4-1]', 'Older people gained care.[^sx4-1]'],
        },
        {
          label: 'No',
          claim: 'Federal power grew too large.',
          evidence: ['Goldwater rejected such programs.[^sx4-2]', 'States’ rights drew support.[^sx4-2]'],
        },
      ],
    },
    evidence: ['SX06', 'SX10'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Gideon is decided', date: '1963' },
            { label: 'The war on poverty law passes', date: '1964' },
            { label: 'Medicare is created', date: '1965' },
            { label: 'Miranda is decided', date: '1966' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'How did the programs reach the poor?',
          starters: ['They', 'Some', 'So'],
          checklist: ['Mentions training', 'Mentions health or schools'],
          model: 'They offered training and loans. Some paid medical bills. So more people had help.',
        },
        {
          kind: 'explain',
          prompt: 'Why did Gideon matter?',
          starters: ['A poor', 'Now', 'So'],
          checklist: ['Mentions lawyers', 'Mentions equality'],
          model: 'A poor defendant could not hire a lawyer. Now the state must provide one. So trials grew fairer.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'SX10',
          intro: 'Read this sentence, then answer the questions.',
          questions: [
            {
              id: 'sx4-s1',
              question: 'The speaker is defending',
              options: ['a plan for government health care', 'the end of the draft', 'a ban on all taxes', 'a strong conservative position'],
              correctIndex: 3,
              rationale: 'Goldwater.',
            },
            {
              id: 'sx4-s2',
              question: 'He ran against',
              options: ['Lyndon Johnson', 'Richard Nixon', 'John Kennedy', 'Dwight Eisenhower'],
              correctIndex: 0,
              rationale: '1964.',
            },
            {
              id: 'sx4-s3',
              question: 'A later effect of his campaign was',
              options: ['a return of the New Deal', 'the end of the Cold War', 'a new base in the South', 'a ban on states’ rights'],
              correctIndex: 2,
              rationale: 'South.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'SX06',
          intro: 'Answer (a), (b), and (c) using the phrase and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe the principle.', model: 'Equal standing in court.' },
            { label: 'b', prompt: 'Briefly explain ONE way courts expanded rights.', model: 'Lawyers for the poor or police warnings.' },
            { label: 'c', prompt: 'Briefly explain ONE Great Society program.', model: 'Medicare, school aid or job training.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which the Great Society changed the role of government.',
          reasoning: 'Change and continuity',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much.' },
            { label: 'Context', hint: 'New Deal.' },
            { label: 'Change', hint: 'Health, schools, poverty.' },
            { label: 'Continuity', hint: 'Earlier welfare.' },
            { label: 'Complexity', hint: 'Weigh critics.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: ['Laws of the mid-sixties widened federal duties.[^sx4-1]', 'They also drew a conservative answer.[^sx4-2]'],
    keyEvents: [
      { date: '1964', title: 'Poverty', detail: 'A new program.' },
      { date: '1965', title: 'Medicare', detail: 'Health care.' },
      { date: '1966', title: 'Miranda', detail: 'Warnings.' },
      { date: '1964', title: 'Goldwater', detail: 'A rival view.' },
    ],
  },
  washington: {
    keyActors: ['Lyndon Johnson'],
    strategicObjective: 'End poverty.',
    underlyingAssumptions: ['A nation this rich can help all.[^sx4-1]'],
    internalDebates: ['Which programs to fund.[^sx4-1]'],
    homeFrontConstraints: ['Cost and war spending.[^sx4-1]'],
  },
  hanoi: {
    keyActors: ['Barry Goldwater'],
    strategicObjective: 'Limit federal power.',
    underlyingAssumptions: ['Liberty needs defense.[^sx4-2]'],
    internalDebates: ['Whether to oppose programs.[^sx4-2]'],
    homeFrontConstraints: ['A popular president.[^sx4-2]'],
  },
  causalChain: {
    decision: { actor: 'Johnson', action: 'He passed new laws.', date: '1964–1965' },
    assumption: { premise: 'Poverty would stay.', blindSpot: 'Some help would reach people.' },
    result: { immediate: 'Programs began.', counterAction: 'Courts expanded rights.' },
    unintendedConsequence: 'Conservatives organized.',
    nextDecision: 'Why did cities erupt?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'What broke the hope of the mid-decade?', framing: 'Riots, war and assassination.' },
  citations: ['SX06', 'SX10', 'sx4-1', 'sx4-2', 'sx4-3', 'sx4-4'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
