import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'sixties-fracture',
  number: 5,
  timeframe: '1962–1968',
  leadImageId: 'kerner',
  title: 'A country comes apart',
  subtitle: 'Student protest, the war, city riots, Black Power and two killings',
  summary: 'Students protested rules and war. Riots hit many cities and a report warned of division. In 1968 King and Robert Kennedy were killed.',
  layout: 'layered',
  sideLabels: ['Order', 'Protest'],
  story: {
    objectives: {
      ah1: ['Explain student protest', 'Explain the urban riots', 'Explain the shocks of 1968'],
      apush: ['Explain protest movements (Topic 8.12)', 'Explain Black Power (Topic 8.10)', 'Explain the turmoil of 1968 (Topic 8.14)'],
    },
    beats: [
      {
        id: 'newleft',
        kicker: '1962',
        headline: 'Students speak',
        body: [
          'The baby boom filled the colleges. Some students came to feel that their society did not live up to its own words. In 1962 a group called Students for a Democratic Society met in Michigan.[^sx5-1]',
          'Its statement began, “We are people of this generation, bred in at least modest comfort, housed now in universities.”[^SX02] [^sx5-1] It criticized racism, the arms race and a politics that left ordinary people little voice. It called for a democracy in which people took a direct part. This movement came to be called the New Left.',
        ],
        visual: { kind: 'quote', citationId: 'SX02' },
        checkId: 'sx5-q1',
      },
      {
        id: 'campus',
        imageId: 'teach-in',
        kicker: '1964–1965',
        headline: 'Campus protest',
        body: [
          'In 1964 the University of California at Berkeley limited political activity on campus. Students fought back in the Free Speech Movement, which used sit-ins learned from the civil rights struggle.[^sx5-1]',
          'Then protest turned against the war in Vietnam. Professors and students held teach-ins, and in 1965 about twenty thousand people marched for peace in Washington.[^sx5-1] The draft made the war personal for young men. Protest grew larger and angrier, and many older Americans saw it as disloyal.',
        ],
        checkId: 'sx5-q2',
      },
      {
        id: 'power',
        kicker: 'Mid-decade',
        headline: 'Black Power',
        body: [
          'By the mid 1960s some young activists had lost patience with nonviolence and with slow gains. They wanted a tougher approach and called for Black Power.[^sx5-2]',
          'The phrase meant different things. For some it meant pride in Black culture and history. For others it meant political and economic control of Black communities, or armed self defense. The Black Panther Party patrolled against police abuse and ran free breakfasts. Malcolm X, killed in 1965, was a powerful influence. Many white Americans reacted with fear.',
        ],
        checkId: 'sx5-q3',
      },
      {
        id: 'riots',
        imageId: 'kerner',
        kicker: '1964–1968',
        headline: 'Cities burn',
        body: [
          'New laws had not changed life much in city neighborhoods marked by joblessness, poor housing and harsh policing. In August 1965 an arrest in the Watts section of Los Angeles set off days of violence.[^sx5-2]',
          'Riots broke out in many cities in the summers that followed. Between 1964 and 1968 there were 329 in 257 cities.[^sx5-2] Many people died, mostly Black residents, and whole blocks burned. Some saw lawlessness and demanded order. Others saw a revolt against long neglect.',
        ],
        checkId: 'sx5-q4',
      },
      {
        id: 'report',
        kicker: '1968',
        headline: 'A warning',
        body: [
          'Johnson appointed a commission, headed by Governor Otto Kerner of Illinois, to find out why the riots happened. It reported in early 1968.',
          'It wrote, “Our nation is moving toward two societies, one black, one white,” separate and unequal.[^SX07] [^sx5-4] It placed much of the blame on white racism and on conditions that white society had created. It urged large spending on jobs, housing and schools. With the war draining money and many voters angry, little of this was done.',
        ],
        visual: { kind: 'quote', citationId: 'SX07' },
        checkId: 'sx5-q5',
      },
      {
        id: 'shock',
        imageId: 'funeral',
        kicker: 'Spring 1968',
        headline: 'Two killings',
        body: [
          'The year 1968 brought one blow after another. The Tet Offensive in Vietnam, shown on television, shook faith in the war, and Johnson withdrew from the race for president.[^sx5-3]',
          'In April King was shot in Memphis, and riots followed in many cities.[^sx5-2] In June Robert Kennedy, running for president as a critic of the war, was shot after winning California.[^sx5-3] Two leaders who had offered hope to many were gone within weeks. Many Americans felt that the country was coming apart.',
        ],
        checkId: 'sx5-q6',
      },
    ],
    debate: {
      question: 'What caused the unrest?',
      agreed: 'War, discrimination and poverty combined.[^sx5-4]',
      positions: [
        {
          label: 'Discrimination',
          claim: 'Unfair conditions fueled anger.',
          evidence: ['The report named it.[^sx5-4]', 'Black Power arose.[^sx5-2]'],
        },
        { label: 'War and youth', claim: 'The war fed campus revolt.', evidence: ['Teach-ins spread.[^sx5-1]', 'Tet shocked viewers.[^sx5-3]'] },
      ],
    },
    evidence: ['SX07', 'SX02'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Students adopt a manifesto', date: '1962' },
            { label: 'Watts erupts', date: '1965' },
            { label: 'The report is issued', date: '1968' },
            { label: 'King is killed', date: 'April 1968' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did some turn to Black Power?',
          starters: ['Change', 'Some', 'So'],
          checklist: ['Mentions slow change', 'Mentions violence or militancy'],
          model: 'Change felt too slow. Some doubted nonviolence. So they sought a harder line.',
        },
        {
          kind: 'explain',
          prompt: 'Why did 1968 feel like a crisis?',
          starters: ['Tet', 'Leaders', 'So'],
          checklist: ['Mentions war', 'Mentions killings'],
          model: 'The war news shocked viewers. Leaders were killed. So people feared collapse.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'SX07',
          intro: 'Read this sentence, then answer the questions.',
          questions: [
            {
              id: 'sx5-s1',
              question: 'The writers are warning about',
              options: ['a fall in farm prices', 'a new war in Europe', 'the decline of television', 'racial division'],
              correctIndex: 3,
              rationale: 'Division.',
            },
            {
              id: 'sx5-s2',
              question: 'The report was a response to',
              options: ['the Cuban crisis', 'the space race', 'urban riots', 'the highway act'],
              correctIndex: 2,
              rationale: 'Riots.',
            },
            {
              id: 'sx5-s3',
              question: 'One cause the chapter links to the unrest is',
              options: ['discrimination', 'high tariffs', 'free silver', 'rural electrification'],
              correctIndex: 0,
              rationale: 'Bias.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'SX07',
          intro: 'Answer (a), (b), and (c) using the sentence and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe the warning.', model: 'The nation was splitting by race.' },
            { label: 'b', prompt: 'Briefly explain ONE cause.', model: 'Discrimination and poverty.' },
            { label: 'c', prompt: 'Briefly explain ONE other source of turmoil.', model: 'The war or assassinations.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which the late 1960s divided Americans.',
          reasoning: 'Argument',
          scaffold: [
            { label: 'Thesis', hint: 'Say how deep.' },
            { label: 'Context', hint: 'Hopes of 1964.' },
            { label: 'Race', hint: 'Riots and report.' },
            { label: 'War', hint: 'Campus protest.' },
            { label: 'Complexity', hint: 'Compare causes.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: ['Protest spread from campuses to streets.[^sx5-1]', 'Violence and loss marked 1968.[^sx5-3]'],
    keyEvents: [
      { date: '1962', title: 'Port Huron', detail: 'Students speak.' },
      { date: '1965', title: 'Watts', detail: 'Riot.' },
      { date: '1968', title: 'Report', detail: 'Warning.' },
      { date: '1968', title: 'King', detail: 'Killed.' },
    ],
  },
  washington: {
    keyActors: ['Student activists'],
    strategicObjective: 'End the war and rules.',
    underlyingAssumptions: ['Our voice must count.[^sx5-1]'],
    internalDebates: ['How far to go.[^sx5-1]'],
    homeFrontConstraints: ['University rules.[^sx5-1]'],
  },
  hanoi: {
    keyActors: ['Government leaders'],
    strategicObjective: 'Restore order.',
    underlyingAssumptions: ['Violence must stop.[^sx5-4]'],
    internalDebates: ['What to fix first.[^sx5-4]'],
    homeFrontConstraints: ['War costs and anger.[^sx5-3]'],
  },
  causalChain: {
    decision: { actor: 'Activists', action: 'They protested.', date: '1962–1968' },
    assumption: { premise: 'Calm would hold.', blindSpot: 'Conflict would rise.' },
    result: { immediate: 'Campuses protested.', counterAction: 'Cities burned.' },
    unintendedConsequence: 'Leaders were killed.',
    nextDecision: 'Who else claimed rights?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'What other groups organized?', framing: 'Women, Native Americans and others.' },
  citations: ['SX02', 'SX07', 'sx5-1', 'sx5-2', 'sx5-3', 'sx5-4'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
