import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'cold-war-affluence',
  number: 4,
  timeframe: '1945–1960',
  leadImageId: 'levittown',
  title: 'The affluent society',
  subtitle: 'The GI Bill, suburbs, a baby boom and new highways',
  summary: 'Veterans used the GI Bill for school and homes. New suburbs rose, births jumped and highways spread. Not everyone shared the gains.',
  layout: 'layered',
  sideLabels: ['Gains', 'Gaps'],
  story: {
    objectives: {
      ah1: ['Explain the GI Bill', 'Explain suburban growth', 'Explain unequal access'],
      apush: ['Explain postwar growth (Topic 8.4)', 'Explain the GI Bill (Topic 8.4)', 'Explain who was left out (Topic 8.4)'],
    },
    beats: [
      {
        id: 'gibill',
        kicker: '1944 law',
        headline: 'For veterans',
        body: [
          'Many feared that the end of the war would bring back the Depression. Instead the country entered a long boom. One reason was help for the millions coming home.',
          'The GI Bill paid unemployment benefits to veterans and helped them with school, training and home loans.[^kw4-1] Colleges filled with students who could never have afforded them. Cheap loans let young families buy houses and start businesses. The law helped build a much larger middle class, a clear case of federal action shaping everyday life.',
        ],
        checkId: 'kw4-q1',
      },
      {
        id: 'gaps',
        kicker: 'Unequal',
        headline: 'Not for all',
        body: [
          'The benefits were not shared equally. The law was often run by local officials and private banks, who could treat applicants very differently.',
          'Black veterans could study only at schools that would take them, and in the South most white colleges would not.[^kw4-1] Many also found it hard to get home loans. Gay and lesbian service members who had been discharged for that reason were shut out.[^kw4-1] A program that lifted millions could also widen old gaps between groups.',
        ],
        checkId: 'kw4-q2',
      },
      {
        id: 'suburbs',
        imageId: 'levittown',
        kicker: '1947',
        headline: 'Suburbs',
        body: [
          'Housing was badly short after the war. The builder William Levitt answered by making houses the way Ford made cars. Parts were made in advance and workers moved from lot to lot doing one task.',
          'Beginning in 1947 he built rows of low cost homes at Levittown, on Long Island near New York City. They sold for about 8,000 dollars, and they sold fast.[^kw4-2] Suburbs spread across the country. The new suburbs were largely white.',
        ],
        checkId: 'kw4-q3',
      },
      {
        id: 'boom',
        kicker: '1946–1964',
        headline: 'Baby boom',
        body: [
          'Young couples married early and had children. Authors note that married couples “gave birth to the largest generation in U.S. history to date.”[^KW09] [^kw4-2]',
          'This baby boom lasted from 1946 to 1964.[^kw4-2] It created demand for houses, schools, toys and appliances. The ideal was a father with a job and a mother at home. Many families did not fit it. About 40 percent of wives with young children sought paid work.[^kw4-2] The boomers later shaped the politics and culture of the 1960s.',
        ],
        visual: { kind: 'quote', citationId: 'KW09' },
        checkId: 'kw4-q4',
      },
      {
        id: 'roads',
        kicker: '1956',
        headline: 'Highways',
        body: [
          'Cars made the suburbs possible, and new roads tied them together. In 1956 Congress funded a huge system of interstate highways, planned at 41,000 miles.[^kw4-3]',
          'Supporters said it would help trade, ease travel and allow troops and city dwellers to move in an emergency. The federal government paid most of the cost. Highways sped growth in suburbs and new regions. They also drew people and business away from city centers, and some routes cut straight through Black and poor neighborhoods.',
        ],
        checkId: 'kw4-q5',
      },
      {
        id: 'kitchen',
        imageId: 'kitchen',
        kicker: '1959',
        headline: 'A boast',
        body: [
          'American plenty became a weapon in the Cold War. In 1959 Vice President Richard Nixon visited an American exhibit in Moscow and argued with the Soviet leader Nikita Khrushchev beside a model kitchen.',
          'Nixon praised American life, with its appliances and choices. He asked, “can only the rich in the United States afford such things?”[^KW08] His point was that ordinary workers could buy them. The claim was broadly true for many families and left out many others. Both leaders used daily life to argue that their system was better.',
        ],
        visual: { kind: 'quote', citationId: 'KW08' },
        checkId: 'kw4-q6',
      },
    ],
    debate: {
      question: 'Was the postwar boom shared?',
      agreed: 'Many gained, but rules left others out.[^kw4-1]',
      positions: [
        {
          label: 'Shared',
          claim: 'Workers bought homes and cars.',
          evidence: ['The GI Bill opened doors.[^kw4-1]', 'Cheap houses sold fast.[^kw4-2]'],
        },
        {
          label: 'Unequal',
          claim: 'Race and other rules limited access.',
          evidence: ['Schools shut out some.[^kw4-1]', 'Poverty remained.[^kw4-2]'],
        },
      ],
    },
    evidence: ['KW08', 'KW09'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'The GI Bill is signed', date: '1944' },
            { label: 'Levittown opens', date: '1947' },
            { label: 'The highway act passes', date: '1956' },
            { label: 'Nixon speaks in Moscow', date: '1959' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'How did the GI Bill change lives?',
          starters: ['It', 'Many', 'So'],
          checklist: ['Mentions school', 'Mentions homes'],
          model: 'It paid for study and loans. Many veterans used both. So a middle class grew.',
        },
        {
          kind: 'explain',
          prompt: 'Why did suburbs grow?',
          starters: ['Builders', 'Roads', 'So'],
          checklist: ['Mentions Levitt or cheap homes', 'Mentions roads or cars'],
          model: 'Builders made cheap houses. Roads made commuting easy. So families moved out.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'KW09',
          intro: 'Read this sentence, then answer the questions.',
          questions: [
            {
              id: 'kw4-s1',
              question: 'The authors are describing',
              options: ['the great migration', 'the dust bowl years', 'the draft of soldiers', 'the baby boom'],
              correctIndex: 3,
              rationale: 'Births.',
            },
            {
              id: 'kw4-s2',
              question: 'One effect of this trend was',
              options: [
                'new demand for schools and houses',
                'a sharp fall in school building',
                'the closing of most suburbs',
                'a shortage of workers in the 1940s',
              ],
              correctIndex: 0,
              rationale: 'Demand.',
            },
            {
              id: 'kw4-s3',
              question: 'A force that supported it was',
              options: ['the outbreak of another great world war', 'a ban on all marriage', 'economic security after the war', 'the loss of most jobs'],
              correctIndex: 2,
              rationale: 'Prosperity.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'KW08',
          intro: 'Answer (a), (b), and (c) using the question and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe the claim behind it.', model: 'Ordinary workers could afford goods.' },
            { label: 'b', prompt: 'Briefly explain ONE reason living standards rose.', model: 'The GI Bill, growth or cheap housing.' },
            { label: 'c', prompt: 'Briefly explain ONE group left out.', model: 'Black veterans and others barred by rules.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which postwar prosperity changed American life.',
          reasoning: 'Change and continuity',
          scaffold: [
            { label: 'Thesis', hint: 'Say how deep the change was.' },
            { label: 'Context', hint: 'Depression and war.' },
            { label: 'Change', hint: 'Suburbs and births.' },
            { label: 'Continuity', hint: 'Unequal access.' },
            { label: 'Complexity', hint: 'Compare groups.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: ['Public aid and private building remade where people lived.[^kw4-2]', 'The gains skipped some groups.[^kw4-1]'],
    keyEvents: [
      { date: '1944', title: 'GI Bill', detail: 'Signed.' },
      { date: '1947', title: 'Levittown', detail: 'Houses sold.' },
      { date: '1956', title: 'Highways', detail: 'Funded.' },
      { date: '1959', title: 'Moscow', detail: 'Nixon speaks.' },
    ],
  },
  washington: {
    keyActors: ['William Levitt'],
    strategicObjective: 'Build homes fast and cheap.',
    underlyingAssumptions: ['Families need houses.[^kw4-2]'],
    internalDebates: ['How to build at scale.[^kw4-2]'],
    homeFrontConstraints: ['Demand outran supply.[^kw4-2]'],
  },
  hanoi: {
    keyActors: ['Black veterans'],
    strategicObjective: 'Use earned benefits.',
    underlyingAssumptions: ['We served the nation.[^kw4-1]'],
    internalDebates: ['Where to study.[^kw4-1]'],
    homeFrontConstraints: ['Schools that barred us.[^kw4-1]'],
  },
  causalChain: {
    decision: { actor: 'Congress', action: 'It passed the GI Bill.', date: '1944' },
    assumption: { premise: 'Veterans would struggle.', blindSpot: 'Many would get a start.' },
    result: { immediate: 'Students filled colleges.', counterAction: 'Suburbs grew.' },
    unintendedConsequence: 'Roads followed.',
    nextDecision: 'What did people watch and hear?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'How did popular culture change?', framing: 'Music and youth challenged elders.' },
  citations: ['KW08', 'KW09', 'kw4-1', 'kw4-2', 'kw4-3'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
