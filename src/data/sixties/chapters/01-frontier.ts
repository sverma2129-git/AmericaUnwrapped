import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'sixties-frontier',
  number: 1,
  timeframe: '1960–1963',
  leadImageId: 'kennedy',
  title: 'The Kennedy years',
  subtitle: 'A television debate, a call to serve, Cuba and a death in Dallas',
  summary: 'Kennedy won a close race and called for service. He faced crises over Cuba and a race to space. In 1963 he was shot and killed.',
  layout: 'layered',
  sideLabels: ['Hope', 'Danger'],
  story: {
    objectives: {
      ah1: ['Explain the 1960 election', 'Explain the Cuban crises', 'Explain the domestic limits'],
      apush: [
        'Explain the Cold War under Kennedy (Topic 8.7)',
        'Explain politics of the early 1960s (Topic 8.9)',
        'Explain cause and effect (Topic 8.7)',
      ],
    },
    beats: [
      {
        id: 'debate',
        imageId: 'debate',
        kicker: '1960',
        headline: 'On television',
        body: [
          'The election of 1960 matched Senator John F. Kennedy, a Democrat from Massachusetts, against Vice President Richard Nixon. Many voters wondered whether Kennedy was too young, and many feared a Catholic president.[^sx1-1]',
          'The two met in the first televised debate between candidates for president. On the radio, Nixon seemed to win. On television, viewers liked Kennedy better, who looked rested and sure while Nixon looked tired.[^sx1-1] Kennedy won by a very narrow margin. From then on candidates knew that how they appeared on screen could matter as much as what they said.',
        ],
        checkId: 'sx1-q1',
      },
      {
        id: 'serve',
        imageId: 'kennedy',
        kicker: '1961',
        headline: 'A call',
        body: [
          'Kennedy called his program the New Frontier. He spoke of youth, energy and new challenges, from science to the Cold War.',
          'In his inaugural address the new president urged Americans, “ask what you can do for your country.”[^SX01] [^sx1-2] The line asked citizens to think of duty as well as of what government could give them. It inspired many young people. The Peace Corps, which sent volunteers to work abroad, became one result of that spirit. It also served American aims in the contest with Communism.',
        ],
        visual: { kind: 'quote', citationId: 'SX01' },
        checkId: 'sx1-q2',
      },
      {
        id: 'limits',
        kicker: 'At home',
        headline: 'Slow reform',
        body: [
          'Words came more easily than laws. Kennedy had won narrowly, and Congress was not eager to follow him. Southern Democrats, who chaired key committees, joined with Republicans to slow his plans.[^sx1-1]',
          'He needed southern votes, so he moved with care on civil rights.[^sx1-1] His ideas on health care for the old and aid to schools stalled. Protest in the South would in time force his hand. The gap between a president’s hopes and what Congress will pass is a theme worth watching throughout the decade.',
        ],
        checkId: 'sx1-q3',
      },
      {
        id: 'pigs',
        kicker: 'April 1961',
        headline: 'Failed landing',
        body: [
          'In 1959 Fidel Castro had taken power in Cuba, close to the coast of Florida. He seized American property and moved closer to the Soviet Union.',
          'A plan begun under Eisenhower trained Cuban exiles to overthrow him. In April 1961 the exiles, backed by the CIA, landed at the Bay of Pigs and were beaten.[^sx1-1] The expected uprising did not happen. The failure embarrassed Kennedy, strengthened Castro and encouraged Cuba to seek Soviet protection.',
        ],
        checkId: 'sx1-q4',
      },
      {
        id: 'missiles',
        imageId: 'missile-site',
        kicker: 'October 1962',
        headline: 'Missiles',
        body: [
          'In October 1962 American spy planes found that the Soviets were building missile sites in Cuba. Missiles there could strike much of the United States within minutes.',
          'Some advisers urged an air attack or invasion. Kennedy instead ordered a naval quarantine to stop more weapons and warned the Soviets.[^sx1-1] For many days the world feared nuclear war. Then the Soviet leader agreed to remove the missiles. The United States promised not to invade Cuba and quietly agreed to pull its own missiles from Turkey.',
        ],
        checkId: 'sx1-q5',
      },
      {
        id: 'dallas',
        imageId: 'motorcade',
        kicker: 'November 1963',
        headline: 'Dallas',
        body: [
          'On November 22, 1963, Kennedy was riding in an open car through Dallas when he was shot and killed. Vice President Lyndon Johnson became president that same day.[^sx1-1]',
          'Lee Harvey Oswald was arrested and was himself shot two days later, which fed doubts that have never fully gone away. The nation grieved. Johnson, a master of the ways of Congress, used that mood to press for civil rights and other laws. Kennedy’s death thus changed what was possible.',
        ],
        checkId: 'sx1-q6',
      },
    ],
    debate: {
      question: 'Was Kennedy a successful president?',
      agreed: 'He inspired many, but had limited time and mixed results.[^sx1-1]',
      positions: [
        {
          label: 'Successful',
          claim: 'He handled a grave crisis.',
          evidence: ['The missiles left Cuba.[^sx1-1]', 'He called people to serve.[^sx1-2]'],
        },
        { label: 'Limited', claim: 'Much was left undone.', evidence: ['Reform stalled.[^sx1-1]', 'The Cuban landing failed.[^sx1-1]'] },
      ],
    },
    evidence: ['SX01'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'The televised debate airs', date: 'September 1960' },
            { label: 'Exiles land in Cuba', date: 'April 1961' },
            { label: 'The missile crisis occurs', date: 'October 1962' },
            { label: 'Kennedy is shot', date: 'November 1963' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why was the missile crisis so dangerous?',
          starters: ['The missiles', 'Each side', 'So'],
          checklist: ['Mentions Soviet missiles', 'Mentions war'],
          model: 'The missiles were close to the country. Each side risked war. So the world held its breath.',
        },
        {
          kind: 'explain',
          prompt: 'Why was reform slow?',
          starters: ['His', 'Southern', 'So'],
          checklist: ['Mentions Congress', 'Mentions southern Democrats'],
          model: 'His win was narrow. Southern Democrats resisted. So he moved carefully.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'SX01',
          intro: 'Read this phrase, then answer the questions.',
          questions: [
            {
              id: 'sx1-s1',
              question: 'The speaker is urging',
              options: ['a cut in every form of aid', 'an end to all military spending', 'public service', 'a return to the policy of neutrality'],
              correctIndex: 2,
              rationale: 'Service.',
            },
            {
              id: 'sx1-s2',
              question: 'A program in this spirit was',
              options: [
                'a strict ban on all travel to other nations',
                'the closing of public schools',
                'a tax on voting in state races',
                'volunteer work abroad and at home',
              ],
              correctIndex: 3,
              rationale: 'Volunteers.',
            },
            {
              id: 'sx1-s3',
              question: 'The speaker’s rivalry abroad was with',
              options: ['the British Empire', 'the Kingdom of Spain', 'the Soviet Union', 'the government of Canada'],
              correctIndex: 2,
              rationale: 'Cold War.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'SX01',
          intro: 'Answer (a), (b), and (c) using the phrase and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe the appeal.', model: 'Citizens should serve the nation.' },
            { label: 'b', prompt: 'Briefly explain ONE crisis of the period.', model: 'Cuba in 1961 or 1962.' },
            { label: 'c', prompt: 'Briefly explain ONE limit on domestic goals.', model: 'Southern resistance in Congress.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which Cold War crises shaped the Kennedy years.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much.' },
            { label: 'Context', hint: 'Containment.' },
            { label: 'Cuba', hint: 'Two crises.' },
            { label: 'Home', hint: 'Slow reform.' },
            { label: 'Complexity', hint: 'Weigh other goals.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: ['A young president spoke of a new start.[^sx1-2]', 'Crisis abroad and limits at home marked his term.[^sx1-1]'],
    keyEvents: [
      { date: '1960', title: 'Debate', detail: 'TV matters.' },
      { date: '1961', title: 'Pigs', detail: 'Landing fails.' },
      { date: '1962', title: 'Missiles', detail: 'Crisis.' },
      { date: '1963', title: 'Dallas', detail: 'Death.' },
    ],
  },
  washington: {
    keyActors: ['John Kennedy'],
    strategicObjective: 'Stand firm and avoid war.',
    underlyingAssumptions: ['The missiles must go.[^sx1-1]'],
    internalDebates: ['How to respond.[^sx1-1]'],
    homeFrontConstraints: ['The risk of war.[^sx1-1]'],
  },
  hanoi: {
    keyActors: ['Nikita Khrushchev'],
    strategicObjective: 'Protect Cuba and Soviet standing.',
    underlyingAssumptions: ['Missiles defend an ally.[^sx1-1]'],
    internalDebates: ['Whether to back down.[^sx1-1]'],
    homeFrontConstraints: ['American ships.[^sx1-1]'],
  },
  causalChain: {
    decision: { actor: 'Kennedy', action: 'He ordered a quarantine.', date: '1962' },
    assumption: { premise: 'War might follow.', blindSpot: 'A way out was found.' },
    result: { immediate: 'Ships blocked the island.', counterAction: 'The Soviets withdrew.' },
    unintendedConsequence: 'Leaders sought calm.',
    nextDecision: 'What happened on the streets at home?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'How did civil rights activists force action?', framing: 'Sit-ins, rides and marches.' },
  citations: ['SX01', 'sx1-1', 'sx1-2'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
