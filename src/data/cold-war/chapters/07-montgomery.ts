import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'cold-war-montgomery',
  number: 7,
  timeframe: '1955–1956',
  leadImageId: 'parks',
  title: 'Montgomery walks',
  subtitle: 'Emmett Till, Rosa Parks, a boycott and a young minister',
  summary: 'A boy’s murder shocked the nation. In Montgomery, a woman refused to give up her seat. Black residents walked for more than a year, and the buses were desegregated.',
  layout: 'layered',
  sideLabels: ['Protest', 'Law'],
  story: {
    objectives: {
      ah1: ['Explain the boycott', 'Explain grassroots action', 'Explain the outcome'],
      apush: ['Explain grassroots activism (Topic 8.6)', 'Explain the Montgomery boycott (Topic 8.6)', 'Analyze a primary source (Topic 8.6)'],
    },
    beats: [
      {
        id: 'till',
        kicker: 'August 1955',
        headline: 'A murder',
        body: [
          'In August 1955 Emmett Till, a fourteen year old from Chicago, was visiting relatives in Mississippi. After he was accused of speaking improperly to a white woman, white men seized and killed him.[^kw7-1]',
          'His mother, Mamie Till, chose an open casket so the world could see what had been done.[^kw7-1] Photographs spread the story. An all white jury let the accused men go free. Many young people who saw those pictures later joined the movement.',
        ],
        checkId: 'kw7-q1',
      },
      {
        id: 'pattern',
        kicker: 'Daily life',
        headline: 'A way of life',
        body: [
          'Daily life in the South was built to remind Black people of a lower place. Schools, waiting rooms and seats on buses were separated by race.',
          'Rosa Parks wrote that segregation was “a complete and solid pattern as a way of life.”[^KW13] [^kw7-2] On Montgomery’s buses, Black riders paid the same fare, sat in the back and had to give up seats to whites. Drivers could be rude and cruel. Because it happened every day, the bus became a place where resistance could touch almost everyone.',
        ],
        visual: { kind: 'quote', citationId: 'KW13' },
        checkId: 'kw7-q2',
      },
      {
        id: 'arrest',
        imageId: 'parks',
        kicker: 'December 1955',
        headline: 'A refusal',
        body: [
          'On December 1, 1955, Parks refused to give up her seat to a white man and was arrested.[^kw7-1] She is sometimes described as simply tired. That leaves out much.',
          'Parks was an experienced member of the NAACP who had worked for years on cases of injustice.[^kw7-1] Her act was a deliberate choice by someone who knew the risks. Local leaders had been waiting for a strong case to challenge the bus law, and her standing in the community made her an ideal person to rally around.',
        ],
        checkId: 'kw7-q3',
      },
      {
        id: 'women',
        kicker: 'Organizing',
        headline: 'Women act',
        body: [
          'Action came within hours. The Women’s Political Council, a group of Black women, had already complained about the buses. Its members spread the word and called for a boycott.[^kw7-1]',
          'Ministers and activists formed an association to run it. They chose a young pastor, Martin Luther King, Jr., to lead. King became a leader of national note.[^kw7-1] He urged nonviolent protest, drawing on his Christian faith.',
        ],
        checkId: 'kw7-q4',
      },
      {
        id: 'walk',
        imageId: 'boycott',
        kicker: '381 days',
        headline: 'They walked',
        body: [
          'The boycott lasted far longer than anyone expected. The textbook says “Most walked to and from school, work, and church for 381 days.”[^KW14] [^kw7-1]',
          'Churches raised money and organized car pools. City officials arrested leaders, and bombs struck the homes of King and others. The bus company lost much of its income, since most of its riders were Black. The boycott worked because thousands of ordinary people, many of them women who rode to domestic jobs, kept at it day after day.',
        ],
        visual: { kind: 'quote', citationId: 'KW14' },
        checkId: 'kw7-q5',
      },
      {
        id: 'win',
        imageId: 'king',
        kicker: '1956',
        headline: 'Victory',
        body: [
          'While people walked, lawyers went to court. A federal court ruled the bus segregation law illegal, and the Supreme Court agreed.[^kw7-1]',
          'In December 1956 the buses were desegregated.[^kw7-1] The victory joined two methods, mass action and legal challenge. It also brought King to national attention and led to a new group of southern ministers to carry the work on. White violence did not stop, and most of public life was still segregated. But a whole community had shown what it could do.',
        ],
        checkId: 'kw7-q6',
      },
    ],
    debate: {
      question: 'Was the victory won by the streets or the courts?',
      agreed: 'Both mattered.[^kw7-1]',
      positions: [
        {
          label: 'Streets',
          claim: 'The boycott kept pressure on.',
          evidence: ['People walked for over a year.[^kw7-1]', 'Women organized it.[^kw7-1]'],
        },
        { label: 'Courts', claim: 'Judges made it law.', evidence: ['A federal court ruled.[^kw7-1]', 'The high court agreed.[^kw7-1]'] },
      ],
    },
    evidence: ['KW13', 'KW14'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Emmett Till is murdered', date: 'August 1955' },
            { label: 'Parks is arrested', date: 'December 1955' },
            { label: 'A federal court rules', date: 'June 1956' },
            { label: 'Buses are desegregated', date: 'December 1956' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'How did the boycott work?',
          starters: ['Residents', 'They', 'So'],
          checklist: ['Mentions walking or rides', 'Mentions money or buses'],
          model: 'Residents stayed off the buses. They walked and shared rides. So the city lost fares.',
        },
        {
          kind: 'explain',
          prompt: 'Why was organization vital?',
          starters: ['Women', 'Leaders', 'So'],
          checklist: ['Mentions a council', 'Mentions King'],
          model: 'Women printed notices and planned. Leaders such as King spoke. So the effort held.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'KW13',
          intro: 'Read this sentence, then answer the questions.',
          questions: [
            {
              id: 'kw7-s1',
              question: 'The writer is describing',
              options: ['the growth of new suburbs', 'the depth of segregation', 'the fear of nuclear war', 'the rise of rock and roll'],
              correctIndex: 1,
              rationale: 'Parks.',
            },
            {
              id: 'kw7-s2',
              question: 'The protest that followed targeted',
              options: ['public schools', 'city buses', 'national parks', 'factory wages'],
              correctIndex: 1,
              rationale: 'Buses.',
            },
            {
              id: 'kw7-s3',
              question: 'A leader who emerged was',
              options: ['Senator Joseph McCarthy', 'George Marshall', 'William Levitt', 'Martin Luther King'],
              correctIndex: 3,
              rationale: 'King.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'KW14',
          intro: 'Answer (a), (b), and (c) using the sentence and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe the action.', model: 'Walking and sharing rides to avoid buses.' },
            { label: 'b', prompt: 'Briefly explain ONE cause of it.', model: 'The arrest of Rosa Parks and unfair rules.' },
            { label: 'c', prompt: 'Briefly explain ONE result.', model: 'Desegregated buses and a new leader.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which the Montgomery boycott marked a new phase of the movement.',
          reasoning: 'Change and continuity',
          scaffold: [
            { label: 'Thesis', hint: 'Say what was new.' },
            { label: 'Context', hint: 'Court cases.' },
            { label: 'Change', hint: 'Mass action.' },
            { label: 'Continuity', hint: 'Legal strategy.' },
            { label: 'Complexity', hint: 'Compare both.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: ['Violence and daily insult built toward action.[^kw7-1]', 'A boycott and a court ruling won a victory.[^kw7-1]'],
    keyEvents: [
      { date: '1955', title: 'Till', detail: 'A murder.' },
      { date: '1955', title: 'Parks', detail: 'Arrest.' },
      { date: '1956', title: 'Court', detail: 'Ruling.' },
      { date: '1956', title: 'Buses', detail: 'Desegregated.' },
    ],
  },
  washington: {
    keyActors: ['Rosa Parks'],
    strategicObjective: 'Refuse unfair rules.',
    underlyingAssumptions: ['This is a way of life to change.[^kw7-2]'],
    internalDebates: ['Whether to stay seated.[^kw7-1]'],
    homeFrontConstraints: ['Arrest and threats.[^kw7-1]'],
  },
  hanoi: {
    keyActors: ['Montgomery residents'],
    strategicObjective: 'Keep the boycott going.',
    underlyingAssumptions: ['We can walk to win.[^kw7-1]'],
    internalDebates: ['Whether to hold out.[^kw7-1]'],
    homeFrontConstraints: ['Long distances.[^kw7-1]'],
  },
  causalChain: {
    decision: { actor: 'Parks', action: 'She refused to move.', date: '1955' },
    assumption: { premise: 'Rules would go on.', blindSpot: 'A boycott would start.' },
    result: { immediate: 'People walked.', counterAction: 'Courts ruled.' },
    unintendedConsequence: 'A movement grew.',
    nextDecision: 'What came in the 1960s?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'How did the movement grow after 1956?', framing: 'Sit-ins, marches and new laws.' },
  citations: ['KW13', 'KW14', 'kw7-1', 'kw7-2'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
